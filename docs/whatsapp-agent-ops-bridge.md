# Agent-ops WhatsApp bridge

Inbound: signed Meta webhook, persisted nonduplicate messages for the web-growth workspace only, then Next.js after() POST to https://command.webgrowth.info/ops-wa/inbound. Set AGENT_OPS_API_TOKEN to the agent-ops inbound bearer token. Ten-second timeout; failures logged without payloads or secrets. Best effort, no durable retry queue.

Outbound: POST https://webgrowth.info/api/whatsapp/bridge-send/ with Authorization: Bearer WA_BRIDGE_SECRET and JSON brand (webgrowth), to_phone, text, optional reply_to_wamid. Existing Nigerian recipient normalization, open conversation and 24-hour service window enforced. Existing workspace credentials and outbound store reused. Response ok/meta contains Meta message ID and persisted flag; do not resend on persisted:false. No raw Meta response or secrets returned. Existing AI and automation replies remain enabled; coordinate ownership before activation. No database migration.

Acceptance pending: run npm run test:whatsapp and typecheck; verify missing/wrong bearer 401, invalid input 400, valid inbound and outbound with controlled test contact, status receipts, duplicate webhook, cross-workspace isolation and failure logs. Configure both server-only Vercel secrets before approved deployment. Do not blindly retry outbound requests after ambiguous network failures.


2026-11-28: Production promotion failed in next/font/google (null reading '1'); all 230 WhatsApp tests passed. Vendored original font families from google/fonts with OFL licenses and switched root layout to next/font/local. Full build and live bridge acceptance pending. No production promotion authorized by this fix.


2026-11-28: WA_LEGACY_AUTO_REPLY defaults to false for web-growth; only explicit true restores webhook-local fallback, AI, message/missed-call automation and flow completion automation. Other workspaces unchanged. Inbound persistence, forwarding, campaign opt-out bookkeeping, flow CRM mapping, receipts and notifications remain active. Existing queued jobs, scheduled campaigns and non-webhook triggers are not cancelled by this flag. Preview verification pending; production release requires approval.
