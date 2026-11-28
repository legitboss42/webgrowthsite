import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { getDefaultWhatsAppWorkspace } from "@/lib/whatsapp/workspaces";
import { normalizeWhatsAppRecipient, sendWhatsAppText } from "@/lib/whatsapp/send";
import { createSupabaseWhatsAppStore, getSupabaseWhatsAppReplyContext, resolveSupabaseWhatsAppQuotedMessageId } from "@/lib/whatsapp/store";

export const runtime = "nodejs";

function fail(reason: string, status: number) {
  return NextResponse.json({ ok: false, meta: { reason } }, { status });
}

export async function POST(request: Request) {
  const secret = process.env.WA_BRIDGE_SECRET?.trim();
  const supplied = Buffer.from(request.headers.get("authorization") || "");
  const expected = Buffer.from("Bearer " + (secret || ""));
  if (!secret || supplied.length !== expected.length || !timingSafeEqual(supplied, expected)) return fail("UNAUTHORIZED", 401);
  const body = await request.json().catch(() => null);
  if (!body || body.brand !== "webgrowth" || typeof body.to_phone !== "string" || typeof body.text !== "string" || !body.text.trim() || body.text.trim().length > 4096 || (body.reply_to_wamid != null && typeof body.reply_to_wamid !== "string")) return fail("INVALID_INPUT", 400);
  const recipient = normalizeWhatsAppRecipient(body.to_phone);
  if (!recipient) return fail("INVALID_RECIPIENT", 400);
  const url = process.env.SUPABASE_URL?.trim();
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !serviceRoleKey) return fail("NOT_CONFIGURED", 503);
  try {
    const workspace = await getDefaultWhatsAppWorkspace();
    if (!workspace || workspace.status !== "ACTIVE") return fail("WORKSPACE_UNAVAILABLE", 503);
    const options = { url, serviceRoleKey, workspaceId: workspace.id };
    const headers = { apikey: serviceRoleKey, Authorization: "Bearer " + serviceRoleKey };
    const base = url.replace(/\/$/, "") + "/rest/v1/";
    const scope = "workspace_id=eq." + encodeURIComponent(workspace.id);
    const response = await fetch(base + "whatsapp_contacts?" + scope + "&wa_id=eq." + encodeURIComponent(recipient) + "&select=id,opt_in_status&limit=1", { headers, cache: "no-store" });
    if (!response.ok) return fail("CONTACT_LOOKUP_FAILED", 503);
    const [contact] = await response.json() as Array<{ id: string; opt_in_status?: string }>;
    if (!contact) return fail("CONTACT_NOT_FOUND", 404);
    if (contact.opt_in_status?.toLowerCase().replace(/-/g, "_") === "opted_out") return fail("CONTACT_OPTED_OUT", 409);
    const conversations = await fetch(base + "whatsapp_conversations?" + scope + "&contact_id=eq." + encodeURIComponent(contact.id) + "&status=eq.open&select=id&order=last_message_at.desc&limit=1", { headers, cache: "no-store" });
    if (!conversations.ok) return fail("CONVERSATION_LOOKUP_FAILED", 503);
    const [conversation] = await conversations.json() as Array<{ id: string }>;
    if (!conversation) return fail("OPEN_CONVERSATION_REQUIRED", 409);
    const context = await getSupabaseWhatsAppReplyContext(options, conversation.id, recipient);
    if (!context) return fail("REPLY_CONTEXT_REQUIRED", 409);
    const quote = body.reply_to_wamid?.trim();
    if (quote && !await resolveSupabaseWhatsAppQuotedMessageId(options, conversation.id, quote)) return fail("INVALID_REPLY_CONTEXT", 400);
    const sent = await sendWhatsAppText({ to: recipient, text: body.text.trim(), customerMessageTimestamp: context.customerMessageTimestamp, replyToMessageId: quote || undefined }, { workspaceId: workspace.id });
    if (!sent.sent) return NextResponse.json({ ok: false, meta: sent }, { status: sent.reason === "SERVICE_WINDOW_CLOSED" ? 409 : 502 });
    const meta = { messageId: sent.messageId, messages: [{ id: sent.messageId }] };
    try {
      await createSupabaseWhatsAppStore(options).recordOutbound({ conversationId: conversation.id, messageId: sent.messageId, waId: recipient, text: body.text.trim(), timestamp: Math.floor(Date.now() / 1000) });
    } catch {
      console.error("Agent-ops outbound accepted by Meta but persistence failed", { messageId: sent.messageId });
      return NextResponse.json({ ok: true, meta: { ...meta, persisted: false } });
    }
    return NextResponse.json({ ok: true, meta: { ...meta, persisted: true } });
  } catch {
    console.error("Agent-ops outbound bridge failed");
    return fail("BRIDGE_ERROR", 503);
  }
}
