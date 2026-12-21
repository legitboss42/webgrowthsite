/**
 * WhatsApp workflow test harness.
 *
 * Runs the REAL automation dispatcher in-process against production Supabase, so
 * workflows can be validated without Meta signatures or a human sending messages.
 *
 *   npx tsx scripts/whatsapp-workflow-harness.ts open            # simulate first inbound message
 *   npx tsx scripts/whatsapp-workflow-harness.ts reply <id>      # simulate a button/list choice
 *   npx tsx scripts/whatsapp-workflow-harness.ts text "bye"      # simulate free text (keyword triggers)
 *   npx tsx scripts/whatsapp-workflow-harness.ts tag WG_ROUTE_SEO  # fire TAG_ADDED directly
 *   npx tsx scripts/whatsapp-workflow-harness.ts drain           # run the queue processor
 *   npx tsx scripts/whatsapp-workflow-harness.ts report          # recent runs + events
 *
 * Requires SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in the environment.
 *
 * Set WG_PROD_DISPATCH_URL + WG_PROD_DISPATCH_SECRET to fire events at the
 * production internal dispatcher instead of locally — production holds the Meta
 * token, so outbound sends actually execute. Without it, events run in-process
 * and sending fails with NOT_CONFIGURED (routing logic still validated).
 */

import { dispatchWhatsAppAutomationEvent } from "../src/lib/whatsapp/automationRuntime";
import { processWhatsAppAutomationQueue } from "../src/lib/whatsapp/automationRuntime";
import { runWithWhatsAppWorkspace } from "../src/lib/whatsapp/workspaceContext";

const WORKSPACE_ID = process.env.WG_WORKSPACE_ID?.trim() || "514d88ca-3b92-4225-ae4c-b23cef26a611";
const WA_ID = process.env.WG_TEST_WA_ID?.trim() || "2348067089087";
const PROD_DISPATCH_URL = (process.env.WG_PROD_DISPATCH_URL || "").trim();
const PROD_DISPATCH_SECRET = (process.env.WG_PROD_DISPATCH_SECRET || "").trim();

/** Fire an event at production's internal dispatcher; returns its result. */
async function prodDispatch(event: Record<string, unknown>): Promise<Record<string, unknown>> {
  const res = await fetch(`${PROD_DISPATCH_URL.replace(/\/$/, "")}/api/internal/whatsapp/automations/dispatch`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-webgrowth-automation-secret": PROD_DISPATCH_SECRET },
    body: JSON.stringify({ workspaceId: WORKSPACE_ID, ...event }),
  });
  const body = await res.json().catch(() => null) as Record<string, unknown> | null;
  if (!res.ok) throw new Error(`Production dispatch failed (${res.status}): ${JSON.stringify(body).slice(0, 300)}`);
  return body || {};
}

/** Dispatch locally or via production depending on configuration. */
async function dispatch(event: Record<string, unknown>): Promise<Record<string, unknown>> {
  if (PROD_DISPATCH_URL && PROD_DISPATCH_SECRET) return prodDispatch(event);
  return dispatchWhatsAppAutomationEvent(event as never) as Promise<Record<string, unknown>>;
}

function mustEnv(name: string) {
  const value = process.env[name]?.trim();
  if (!value) throw new Error(`Missing ${name}. Export it before running the harness.`);
  return value;
}

const SUPABASE_URL = (process.env.SUPABASE_URL || "").replace(/\/$/, "");
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

async function rest<T>(pathAndQuery: string, init?: RequestInit): Promise<{ ok: boolean; rows: T[]; message?: string }> {
  if (!SUPABASE_URL || !SERVICE_KEY) throw new Error("Supabase credentials missing.");
  const scoped = pathAndQuery.includes("workspace_id") ? pathAndQuery : `${pathAndQuery}${pathAndQuery.includes("?") ? "&" : "?"}workspace_id=eq.${WORKSPACE_ID}`;
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${scoped}`, {
    ...init,
    headers: { apikey: SERVICE_KEY, Authorization: `Bearer ${SERVICE_KEY}`, "Content-Type": "application/json", Prefer: "return=representation", ...(init?.headers || {}) },
  });
  const body = await res.text();
  if (!res.ok) return { ok: false, rows: [], message: `${res.status} ${body.slice(0, 300)}` };
  let rows: T[] = [];
  try { rows = JSON.parse(body) as T[]; } catch { /* empty body */ }
  return { ok: true, rows };
}

async function contactId() {
  const found = await rest<{ id: string }>(`whatsapp_contacts?wa_id=eq.${WA_ID}&select=id&limit=1`);
  return found.rows[0]?.id;
}

async function ensureContact() {
  const existing = await contactId();
  if (existing) return existing;
  const created = await rest<{ id: string }>("whatsapp_contacts", {
    method: "POST",
    body: JSON.stringify({ wa_id: WA_ID, display_name: "Harness Test", opt_in_status: "OPTED_IN" }),
  });
  if (!created.ok) throw new Error(`Could not create contact: ${created.message}`);
  return created.rows[0].id;
}

async function openConversation(contactId: string) {
  const existing = await rest<{ id: string }>(`whatsapp_conversations?contact_id=eq.${contactId}&select=id,status&order=last_message_at.desc&limit=1`);
  if (existing.rows[0]) {
    // Reset to closed so CONVERSATION_OPENED fires, exactly like a genuinely new customer.
    await rest("whatsapp_conversations", { method: "PATCH", body: JSON.stringify({ status: "closed" }) }).catch(() => {});
    const patched = await fetch(`${SUPABASE_URL}/rest/v1/whatsapp_conversations?id=eq.${existing.rows[0].id}`, {
      method: "PATCH",
      headers: { apikey: SERVICE_KEY, Authorization: `Bearer ${SERVICE_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ status: "closed" }),
    });
    if (!patched.ok) console.warn("Could not reset conversation to closed:", patched.status);
    return existing.rows[0].id;
  }
  const created = await rest<{ id: string }>("whatsapp_conversations", {
    method: "POST",
    body: JSON.stringify({ contact_id: contactId, status: "closed", ai_handling_mode: "HUMAN" }),
  });
  if (!created.ok) throw new Error(`Could not create conversation: ${created.message}`);
  return created.rows[0].id;
}

async function recordInbound(messageId: string, text: string) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/whatsapp_messages`, {
    method: "POST",
    headers: { apikey: SERVICE_KEY, Authorization: `Bearer ${SERVICE_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      conversation_id: (await rest<{ id: string }>(`whatsapp_conversations?contact_id=eq.${await contactId()}&select=id&order=last_message_at.desc&limit=1`)).rows[0]?.id,
      direction: "inbound", message_text: text, whatsapp_message_id: messageId,
      message_type: "text", delivery_status: "delivered", message_timestamp: new Date().toISOString(), created_at: new Date().toISOString(),
      workspace_id: WORKSPACE_ID,
    }),
  });
  if (!res.ok) console.warn("recordInbound:", res.status, (await res.text()).slice(0, 200));
}

async function report(messageId?: string) {
  const filter = messageId ? `&trigger_event_key=like.*${messageId}*` : "";
  const runs = await rest<{ id: string; status: string; trigger_type: string; automation_id: string; error_message: string | null; created_at: string }>(
    `whatsapp_automation_runs?select=id,status,trigger_type,automation_id,error_message,created_at&order=created_at.desc&limit=10${filter}`,
  );
  if (!runs.ok) { console.error("report failed:", runs.message); return; }
  console.log(`\n=== ${runs.rows.length} run(s) ===`);
  for (const run of runs.rows) {
    const auto = await rest<{ name: string }>(`whatsapp_automations?id=eq.${run.automation_id}&select=name&limit=1`);
    console.log(`[${run.status}] ${auto.rows[0]?.name || run.automation_id} (${run.trigger_type})${run.error_message ? ` — ${run.error_message}` : ""}`);
    const events = await rest<{ event_type: string; status: string; error_message: string | null }>(
      `whatsapp_automation_events?run_id=eq.${run.id}&select=event_type,status,error_message&order=id.asc`,
    );
    for (const e of events.rows) console.log(`    ${e.status.padEnd(7)} ${e.event_type}${e.error_message ? ` — ${e.error_message}` : ""}`);
  }
}

async function main() {
  const [cmd, ...args] = process.argv.slice(2);
  mustEnv("SUPABASE_URL"); mustEnv("SUPABASE_SERVICE_ROLE_KEY");

  await runWithWhatsAppWorkspace(WORKSPACE_ID, async () => {
    if (cmd === "report") return report();
    if (cmd === "drain") {
      const result = await processWhatsAppAutomationQueue(25);
      console.log("drained:", JSON.stringify(result));
      return;
    }

    const cid = await ensureContact();
    const convId = await openConversation(cid);
    const messageId = `HARNESS_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    console.log(`contact=${cid} conversation=${convId} message=${messageId}`);

    if (cmd === "open") {
      await recordInbound(messageId, args[0] || "Hello");
      // Mirror the production webhook: fire CONVERSATION_OPENED first (if a new
      // conversation was opened), then NEW_MESSAGE — both for the same message.
      const opened = await dispatch({
        type: "CONVERSATION_OPENED",
        eventKey: `conversation-opened:message:${messageId}`,
        contactId: cid, conversationId: convId, waId: WA_ID,
        payload: { origin: "CUSTOMER_MESSAGE", displayName: "Harness Test", openingMessageId: messageId },
        message: { id: messageId, text: args[0] || "Hello", type: "text", timestamp: Math.floor(Date.now() / 1000) },
      });
      console.log("CONVERSATION_OPENED ->", JSON.stringify(opened));
      const result = await dispatch({
        type: "NEW_MESSAGE",
        eventKey: `message:${messageId}`,
        contactId: cid, conversationId: convId, waId: WA_ID,
        payload: { displayName: "Harness Test" },
        message: { id: messageId, text: args[0] || "Hello", type: "text", timestamp: Math.floor(Date.now() / 1000) },
      });
      console.log("NEW_MESSAGE ->", JSON.stringify(result));
    } else if (cmd === "reply") {
      const replyId = args[0];
      await recordInbound(messageId, `choice:${replyId}`);
      const result = await dispatch({
        type: "NEW_MESSAGE",
        eventKey: `message:${messageId}`,
        contactId: cid, conversationId: convId, waId: WA_ID,
        payload: { displayName: "Harness Test", interactiveReplyId: replyId, interactiveReplyTitle: args[1] || replyId },
        message: { id: messageId, text: args[1] || replyId, type: "interactive", timestamp: Math.floor(Date.now() / 1000) },
      });
      console.log("NEW_MESSAGE(interactive) ->", JSON.stringify(result));
    } else if (cmd === "text") {
      const text = args.join(" ") || "hello";
      await recordInbound(messageId, text);
      const result = await dispatch({
        type: "NEW_MESSAGE", eventKey: `message:${messageId}`, contactId: cid, conversationId: convId, waId: WA_ID,
        payload: { displayName: "Harness Test" },
        message: { id: messageId, text, type: "text", timestamp: Math.floor(Date.now() / 1000) },
      });
      console.log("NEW_MESSAGE(text) ->", JSON.stringify(result));
    } else if (cmd === "tag") {
      const tag = args[0];
      if (!tag) throw new Error("Usage: tag <TAG>");
      const result = await dispatch({
        type: "TAG_ADDED", eventKey: `harness:tag:${tag}:${Date.now()}`, triggerValue: tag,
        contactId: cid, conversationId: convId, waId: WA_ID, payload: {},
      });
      console.log("TAG_ADDED ->", JSON.stringify(result));
    } else {
      console.log("Usage: open | reply <id> [title] | text <msg> | tag <TAG> | drain | report");
      return;
    }

    await new Promise((r) => setTimeout(r, 1500));
    await report(messageId);
  });
}

main().catch((error) => { console.error("HARNESS ERROR:", error?.message || error); process.exit(1); });