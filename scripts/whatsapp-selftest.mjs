#!/usr/bin/env node
/**
 * WhatsApp workflow self-test harness.
 *
 * Fires synthetic inbound webhooks at the production endpoint so workflows can be
 * validated end-to-end without a human sending messages by hand.
 *
 * Requires META_APP_SECRET in the environment (the webhook verifies signatures).
 * Pull it locally with:  vercel env pull .env.selftest --environment=production
 * then:                  set -a; source .env.selftest; set +a
 *
 * Usage:
 *   node scripts/whatsapp-selftest.mjs --text "Hello" [--wa-id 2348067089087]
 *   node scripts/whatsapp-selftest.mjs --reply <replyId> --title "Business website"
 *   node scripts/whatsapp-selftest.mjs --wait 20          # seconds to poll results
 */

import { createHmac, randomBytes } from "node:crypto";
import { readFileSync } from "node:fs";

const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, cur, i, arr) => {
    if (cur.startsWith("--")) acc.push([cur.slice(2), arr[i + 1] && !arr[i + 1].startsWith("--") ? arr[i + 1] : "true"]);
    return acc;
  }, []),
);

const WEBHOOK_URL = process.env.WG_WEBHOOK_URL || "https://webgrowth.info/api/whatsapp/webhook/";
const SUPABASE_URL = (process.env.SUPABASE_URL || "").replace(/\/$/, "");
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
const APP_SECRET = process.env.META_APP_SECRET || "";
const PHONE_NUMBER_ID = process.env.WG_PHONE_NUMBER_ID || "1192139290658384";

const waId = args["wa-id"] || "2348067089087";
const waitSeconds = Number(args.wait || 20);
const text = args.text || null;
const replyId = args.reply || null;
const replyTitle = args.title || null;

if (!APP_SECRET) {
  console.error("Missing META_APP_SECRET. Run: vercel env pull .env.selftest --environment=production");
  process.exit(2);
}

const messageId = `TEST_${Date.now()}_${randomBytes(6).toString("hex")}`;
const timestamp = Math.floor(Date.now() / 1000);

function buildPayload() {
  const message = {
    from: waId,
    id: messageId,
    timestamp: String(timestamp),
    type: replyId ? "interactive" : "text",
  };
  if (replyId) {
    message.interactive = {
      type: "button_reply",
      button_reply: { id: replyId, title: replyTitle || replyId },
    };
  } else {
    message.text = { body: text || "Hello" };
  }
  return {
    object: "whatsapp_business_account",
    entry: [
      {
        id: "TEST_ENTRY",
        changes: [
          {
            value: {
              messaging_product: "whatsapp",
              metadata: { display_phone_number: "2348067089087", phone_number_id: PHONE_NUMBER_ID },
              contacts: [{ profile: { name: "Self Test" }, wa_id: waId }],
              messages: [message],
            },
            field: "messages",
          },
        ],
      },
    ],
  };
}

function sign(body) {
  return "sha256=" + createHmac("sha256", APP_SECRET).update(body).digest("hex");
}

async function send() {
  const body = JSON.stringify(buildPayload());
  const res = await fetch(WEBHOOK_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-hub-signature-256": sign(body),
    },
    body,
  });
  const json = await res.json().catch(() => ({}));
  console.log(`POST ${WEBHOOK_URL} -> ${res.status}`, JSON.stringify(json));
  if (!res.ok) process.exitCode = 1;
  return { messageId, waId };
}

async function sql(query) {
  const url = `${SUPABASE_URL}/pg/query`;
  const res = await fetch(url, {
    method: "POST",
    headers: { apikey: SERVICE_KEY, Authorization: `Bearer ${SERVICE_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query }),
  });
  if (!res.ok) return null;
  return res.json();
}

async function report(messageId) {
  if (!SUPABASE_URL || !SERVICE_KEY) {
    console.log("\n(no Supabase creds — skipping DB report)");
    return;
  }
  const q = `select r.status, a.name as automation, r.trigger_type, r.error_message,
      (select count(*) from whatsapp_automation_events e where e.run_id=r.id) as events
    from whatsapp_automation_runs r join whatsapp_automations a on a.id=r.automation_id
    where r.trigger_event_key like '%${messageId}%' or r.context->>'message' like '%${messageId}%'
    order by r.created_at asc`;
  const rows = await sql(q);
  console.log("\n--- automation runs for this message ---");
  console.log(rows ? JSON.stringify(rows, null, 2) : "(query failed — check creds)");
}

const sent = await send();
console.log(`\nWaiting ${waitSeconds}s for the queue processor to run...`);
await new Promise((r) => setTimeout(r, waitSeconds * 1000));
await report(sent.messageId);