import assert from "node:assert/strict";
import test from "node:test";
import { createHmac } from "node:crypto";
import {
  isValidMetaSignature,
  parseWhatsAppWebhook,
  processWhatsAppWebhook,
  verifyWebhook,
} from "./webhook";

test("returns the Meta challenge only for the configured verify token", async () => {
  const response = verifyWebhook(new URL("https://webgrowth.info/api/whatsapp/webhook?hub.mode=subscribe&hub.verify_token=expected&hub.challenge=abc"), "expected");
  assert.equal(response.status, 200);
  assert.equal(await response.text(), "abc");
});

test("rejects invalid webhook verification and signatures", () => {
  assert.equal(verifyWebhook(new URL("https://x/?hub.mode=subscribe&hub.verify_token=wrong&hub.challenge=abc"), "expected").status, 403);
  assert.equal(isValidMetaSignature("{}", "sha256=bad", "secret"), false);
});

test("normalizes an inbound text message and a delivery status", () => {
  const payload = {
    object: "whatsapp_business_account",
    entry: [{ changes: [{ value: {
      contacts: [{ wa_id: "2348000000000", profile: { name: "Ada" } }],
      messages: [{ id: "wamid.inbound", from: "2348000000000", timestamp: "1800000000", type: "text", text: { body: "Please show me your portfolio" } }],
      statuses: [{ id: "wamid.outbound", status: "delivered", timestamp: "1800000001", recipient_id: "2348000000000" }],
    } }] }],
  };
  const parsed = parseWhatsAppWebhook(payload);
  assert.equal(parsed.messages[0]?.messageId, "wamid.inbound");
  assert.equal(parsed.messages[0]?.displayName, "Ada");
  assert.equal(parsed.statuses[0]?.status, "delivered");
});

test("normalizes an inbound WhatsApp voice note with its media id", () => {
  const payload = {
    object: "whatsapp_business_account",
    entry: [{ changes: [{ value: {
      contacts: [{ wa_id: "2348000000000", profile: { name: "Ada" } }],
      messages: [{
        id: "wamid.voice",
        from: "2348000000000",
        timestamp: "1800000000",
        type: "audio",
        audio: { id: "media-voice-1", mime_type: "audio/ogg; codecs=opus", sha256: "hash", voice: true },
      }],
    } }] }],
  };

  const parsed = parseWhatsAppWebhook(payload);

  assert.deepEqual(parsed.messages[0], {
    messageId: "wamid.voice",
    bridgePayload: { event_id: "wamid.voice", brand: "webgrowth", wa_id: "2348000000000", from_phone: "+2348000000000", contact_name: "Ada", message_type: "audio", text: "", timestamp: "1800000000", context_wa_id: "" },
    waId: "2348000000000",
    displayName: "Ada",
    text: undefined,
    timestamp: 1_800_000_000,
    type: "audio",
    mediaId: "media-voice-1",
    mediaMimeType: "audio/ogg; codecs=opus",
    mediaSha256: "hash",
    mediaVoice: true,
    mediaFilename: undefined,
  });
});

test("normalizes inbound image, video and document media metadata", () => {
  const payload = {
    object: "whatsapp_business_account",
    entry: [{ changes: [{ value: {
      contacts: [{ wa_id: "2348000000000", profile: { name: "Ada" } }],
      messages: [
        { id: "wamid.image", from: "2348000000000", timestamp: "1800000000", type: "image", image: { id: "media-image", mime_type: "image/jpeg", sha256: "image-hash", caption: "Photo" } },
        { id: "wamid.video", from: "2348000000000", timestamp: "1800000001", type: "video", video: { id: "media-video", mime_type: "video/mp4", sha256: "video-hash", caption: "Clip" } },
        { id: "wamid.document", from: "2348000000000", timestamp: "1800000002", type: "document", document: { id: "media-document", mime_type: "application/pdf", sha256: "document-hash", filename: "Proposal.pdf", caption: "Proposal" } },
      ],
    } }] }],
  };

  const parsed = parseWhatsAppWebhook(payload);
  assert.equal(parsed.messages[0]?.mediaId, "media-image");
  assert.equal(parsed.messages[0]?.text, "Photo");
  assert.equal(parsed.messages[1]?.mediaId, "media-video");
  assert.equal(parsed.messages[1]?.text, "Clip");
  assert.equal(parsed.messages[2]?.mediaId, "media-document");
  assert.equal(parsed.messages[2]?.mediaFilename, "Proposal.pdf");
  assert.equal(parsed.messages[2]?.text, "Proposal");
});

test("keeps the useful Meta detail for a failed media status", () => {
  const payload = {
    object: "whatsapp_business_account",
    entry: [{ changes: [{ value: {
      statuses: [{
        id: "wamid.voice-out",
        status: "failed",
        timestamp: "1800000001",
        recipient_id: "2348000000000",
        errors: [{
          code: 131053,
          title: "Media upload error",
          error_data: { details: "Media file scrutiny for the file failed with mediaEngineStatus: 0" },
        }],
      }],
    } }] }],
  };

  const parsed = parseWhatsAppWebhook(payload);
  assert.equal(parsed.statuses[0]?.status, "failed");
  assert.match(parsed.statuses[0]?.error || "", /131053/);
  assert.match(parsed.statuses[0]?.error || "", /mediaEngineStatus: 0/);
});

test("accepts a correct Meta signature", () => {
  const raw = '{"object":"whatsapp_business_account"}';
  const signature = `sha256=${createHmac("sha256", "secret").update(raw).digest("hex")}`;
  assert.equal(isValidMetaSignature(raw, signature, "secret"), true);
});

test("processes an inbound message only once and updates delivery status", async () => {
  const recorded: string[] = [];
  const payload = {
    object: "whatsapp_business_account",
    entry: [{ changes: [{ value: {
      contacts: [{ wa_id: "2348000000000", profile: { name: "Ada" } }],
      messages: [{ id: "wamid.inbound", from: "2348000000000", timestamp: "1800000000", type: "text", text: { body: "Portfolio please" } }],
      statuses: [{ id: "wamid.outbound", status: "delivered", timestamp: "1800000001" }],
    } }] }],
  };
  await processWhatsAppWebhook(payload, {
    async recordInbound(message) { recorded.push(`in:${message.messageId}`); return { duplicate: false }; },
    async updateMessageStatus(messageId, status) { recorded.push(`status:${messageId}:${status}`); },
  });
  assert.deepEqual(recorded, ["in:wamid.inbound", "status:wamid.outbound:delivered"]);
});

test("sends one safe portfolio reply and never replies to a duplicate event", async () => {
  const replies: string[] = [];
  const payload = {
    object: "whatsapp_business_account",
    entry: [{ changes: [{ value: { messages: [{ id: "wamid.portfolio", from: "2348000000000", timestamp: "1800000000", type: "text", text: { body: "Can I see your portfolio?" } }] } }] }],
  };
  const store = {
    async recordInbound() { return { duplicate: replies.length > 0 }; },
    async updateMessageStatus() {},
    async recordOutbound() {},
  };
  const send = async ({ text }: { text: string }) => { replies.push(text); return { sent: true as const, messageId: "wamid.reply" }; };
  await processWhatsAppWebhook(payload, store, send);
  await processWhatsAppWebhook(payload, store, send);
  assert.equal(replies.length, 1);
  assert.match(replies[0] || "", /webgrowth\.info\/portfolio/);
});

test("a message matching an operator spam keyword is stored but never auto-replied to", async () => {
  const replies: string[] = [];
  const stored: string[] = [];
  const payload = {
    object: "whatsapp_business_account",
    entry: [{ changes: [{ value: { messages: [{ id: "wamid.spam", from: "2348000000000", timestamp: "1800000000", type: "text", text: { body: "Cheap loan, what is your price?" } }] } }] }],
  };
  const store = {
    async recordInbound(message: { messageId: string }) { stored.push(message.messageId); return { duplicate: false }; },
    async updateMessageStatus() {},
    async recordOutbound() {},
  };
  const send = async ({ text }: { text: string }) => { replies.push(text); return { sent: true as const, messageId: "wamid.reply" }; };

  await processWhatsAppWebhook(payload, store, send);
  assert.equal(replies.length, 1);

  await processWhatsAppWebhook(payload, store, send, { leadKeywords: { hot: [], warm: [], spam: ["loan"] } });
  assert.equal(replies.length, 1, "the spam keyword must suppress the auto-reply");
  assert.deepEqual(stored, ["wamid.spam", "wamid.spam"], "the message is still recorded either way");
});

test("bridge hook runs only after successful nonduplicate persistence", async () => {
  const order: string[] = [];
  const payload = { object: "whatsapp_business_account", entry: [{ changes: [{ value: { messages: [{ id: "wamid.bridge", from: "2348000000000", timestamp: "1800000000", type: "button", button: { text: "Yes" }, context: { id: "wamid.original" } }] } }] }] };
  const store = { async recordInbound() { order.push("persist"); return { duplicate: order.length > 2 }; }, async updateMessageStatus() {} };
  const options = { onInboundPersisted(message: ReturnType<typeof parseWhatsAppWebhook>["messages"][number]) {
    order.push("forward");
    assert.equal(message.bridgePayload?.text, "Yes");
    assert.equal(message.bridgePayload?.context_wa_id, "wamid.original");
  } };
  await processWhatsAppWebhook(payload, store, undefined, options);
  await processWhatsAppWebhook(payload, store, undefined, options);
  assert.deepEqual(order, ["persist", "forward", "persist"]);
});


test("Web Growth legacy replies are opt-in and disabled by default", async () => {
  const { legacyWhatsAppRepliesEnabled } = await import("./webhook");
  assert.equal(legacyWhatsAppRepliesEnabled("web-growth"), false);
  assert.equal(legacyWhatsAppRepliesEnabled("web-growth", "false"), false);
  assert.equal(legacyWhatsAppRepliesEnabled("web-growth", "true"), true);
  assert.equal(legacyWhatsAppRepliesEnabled("another-workspace", "false"), true);
  const order: string[] = [];
  const payload = { object: "whatsapp_business_account", entry: [{ changes: [{ value: { messages: [{ id: "wamid.service", from: "2348000000000", timestamp: "1800000000", type: "text", text: { body: "What services do you offer?" } }], statuses: [{ id: "wamid.out", status: "delivered", timestamp: "1800000001" }] } }] }] };
  await processWhatsAppWebhook(payload, { async recordInbound() { order.push("persist"); return { duplicate: false }; }, async updateMessageStatus() { order.push("status"); } }, async () => { throw new Error("Unexpected local reply"); }, { onInboundPersisted() { order.push("forward"); }, async shouldUseSafeReply() { return legacyWhatsAppRepliesEnabled("web-growth", "false"); } });
  assert.deepEqual(order, ["persist", "forward", "status"]);
});
