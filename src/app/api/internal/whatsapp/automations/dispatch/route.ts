import { NextResponse } from "next/server";
import { dispatchWhatsAppAutomationEvent, resumeWhatsAppAutomationQuestion, secureAutomationSecretEqual, type WhatsAppAutomationEvent } from "@/lib/whatsapp/automationRuntime";
import { getCachedActiveWhatsAppWorkspaceIds, getCachedWhatsAppProcessorSecret } from "@/lib/whatsapp/processorConfig";
import { runWithWhatsAppWorkspace } from "@/lib/whatsapp/workspaceContext";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EVENT_TYPES = new Set([
  "CONVERSATION_OPENED", "NEW_MESSAGE", "KEYWORD", "TAG_ADDED", "CRM_STAGE_CHANGED",
  "CONVERSATION_ASSIGNED", "MISSED_CALL", "NO_CUSTOMER_REPLY", "NO_AGENT_REPLY",
  "BUSINESS_HOURS", "WEBHOOK", "WHATSAPP_FLOW_STARTED", "WHATSAPP_FLOW_COMPLETED", "NEW_CONTACT",
]);

function cleanId(value: unknown) {
  return typeof value === "string" && /^[0-9a-f-]{20,100}$/i.test(value.trim()) ? value.trim() : undefined;
}

function cleanWaId(value: unknown) {
  return typeof value === "string" && /^\+?[0-9]{8,20}$/.test(value.trim()) ? value.trim().replace(/^\+/, "") : undefined;
}

/**
 * Internal test/ops dispatcher. Fires a real automation event in production so
 * workflows can be validated end-to-end (including Meta sends) without Meta
 * signatures or a human sending messages. Guarded by the processor secret.
 */
export async function POST(request: Request) {
  const supplied = request.headers.get("x-webgrowth-automation-secret")?.trim() || "";
  const expected = await getCachedWhatsAppProcessorSecret();
  if (!secureAutomationSecretEqual(supplied, expected)) return NextResponse.json({ error: "Invalid automation processor secret." }, { status: 401 });

  let body: Record<string, unknown> = {};
  try { body = (await request.json()) as Record<string, unknown>; } catch { return NextResponse.json({ error: "Body must be JSON." }, { status: 400 }); }

  const type = typeof body.type === "string" ? body.type.trim().toUpperCase() : "";
  if (!EVENT_TYPES.has(type)) return NextResponse.json({ error: `Unsupported event type: ${type || "(none)"}.` }, { status: 400 });

  const workspaceId = cleanId(body.workspaceId) || (await getCachedActiveWhatsAppWorkspaceIds())[0];
  if (!workspaceId) return NextResponse.json({ error: "No active WhatsApp workspace." }, { status: 400 });

  const event: WhatsAppAutomationEvent = {
    type: type as WhatsAppAutomationEvent["type"],
    eventKey: typeof body.eventKey === "string" && body.eventKey.trim() ? body.eventKey.trim().slice(0, 180) : `internal-dispatch:${Date.now()}:${Math.random().toString(36).slice(2, 10)}`,
    triggerValue: typeof body.triggerValue === "string" ? body.triggerValue.slice(0, 180) : undefined,
    contactId: cleanId(body.contactId),
    conversationId: cleanId(body.conversationId),
    waId: cleanWaId(body.waId),
    payload: (body.payload && typeof body.payload === "object" && !Array.isArray(body.payload) ? body.payload : {}) as Record<string, unknown>,
    message: (body.message && typeof body.message === "object" && !Array.isArray(body.message) ? body.message : undefined) as WhatsAppAutomationEvent["message"],
  };

  // Interactive replies resume a pending ASK_QUESTION job instead of dispatching
  // a fresh event — mirror the production webhook so button/list choices work.
  const interactiveReplyId = typeof event.payload?.interactiveReplyId === "string" ? (event.payload.interactiveReplyId as string).trim() : "";
  if (type === "NEW_MESSAGE" && interactiveReplyId && event.waId) {
    const resumed = await runWithWhatsAppWorkspace(workspaceId, () => resumeWhatsAppAutomationQuestion({
      waId: event.waId!,
      messageId: typeof event.message?.id === "string" ? event.message.id : event.eventKey,
      replyId: interactiveReplyId,
      replyTitle: typeof event.payload?.interactiveReplyTitle === "string" ? (event.payload.interactiveReplyTitle as string) : undefined,
      replyDescription: typeof event.payload?.interactiveReplyDescription === "string" ? (event.payload.interactiveReplyDescription as string) : undefined,
      timestamp: typeof event.message?.timestamp === "number" ? event.message.timestamp : undefined,
    }));
    if (resumed.resumed > 0) return NextResponse.json({ ok: true, workspaceId, eventKey: event.eventKey, started: resumed.resumed, skipped: 0, failed: 0, resumed: true });
    if ("failed" in resumed && resumed.failed) return NextResponse.json({ ok: false, workspaceId, eventKey: event.eventKey, started: 0, skipped: 0, failed: 1 }, { status: 500 });
  }

  const result = await runWithWhatsAppWorkspace(workspaceId, () => dispatchWhatsAppAutomationEvent(event));
  return NextResponse.json({ ok: true, workspaceId, eventKey: event.eventKey, ...result });
}
