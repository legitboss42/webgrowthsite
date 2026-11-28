import { createHmac, timingSafeEqual } from "node:crypto";
import { classifyWhatsAppIntent } from "./classify";
import { sanitizeWhatsAppStatusError } from "./messageStatus";
import type { WhatsAppLeadKeywordRules } from "./settings";

export type NormalizedIncomingMessage = {
  messageId: string;
  bridgePayload?: { event_id: string; brand: "webgrowth"; wa_id: string; from_phone: string; contact_name: string; message_type: string; text: string; timestamp: string; context_wa_id: string };
  waId: string;
  displayName?: string;
  text?: string;
  timestamp: number;
  type: string;
  mediaId?: string;
  mediaMimeType?: string;
  mediaSha256?: string;
  mediaVoice?: boolean;
  mediaFilename?: string;
  interactiveReplyId?: string;
  interactiveReplyTitle?: string;
  interactiveReplyDescription?: string;
};

export type NormalizedStatus = {
  messageId: string;
  waId?: string;
  status: string;
  timestamp: number;
  error?: string;
};

export function verifyWebhook(url: URL, verifyToken: string) {
  const mode = url.searchParams.get("hub.mode");
  const suppliedToken = url.searchParams.get("hub.verify_token");
  const challenge = url.searchParams.get("hub.challenge");
  if (mode === "subscribe" && challenge && suppliedToken && verifyToken && suppliedToken === verifyToken) {
    return new Response(challenge, { status: 200, headers: { "content-type": "text/plain" } });
  }
  return new Response("Forbidden", { status: 403 });
}

export function isValidMetaSignature(rawBody: string, suppliedSignature: string | null, appSecret: string) {
  if (!suppliedSignature || !appSecret || !suppliedSignature.startsWith("sha256=")) return false;
  const expected = `sha256=${createHmac("sha256", appSecret).update(rawBody).digest("hex")}`;
  const expectedBuffer = Buffer.from(expected, "utf8");
  const suppliedBuffer = Buffer.from(suppliedSignature, "utf8");
  return expectedBuffer.length === suppliedBuffer.length && timingSafeEqual(expectedBuffer, suppliedBuffer);
}

type UnknownRecord = Record<string, unknown>;
function asRecord(value: unknown): UnknownRecord | null {
  return value && typeof value === "object" && !Array.isArray(value) ? value as UnknownRecord : null;
}
function getIncomingMedia(item: UnknownRecord, type: string) {
  if (type !== "audio" && type !== "image" && type !== "video" && type !== "document") return null;
  return asRecord(item[type]);
}
function getInteractiveReply(item: UnknownRecord) {
  if (item.type !== "interactive") return null;
  const interactive = asRecord(item.interactive);
  const replyType = typeof interactive?.type === "string" ? interactive.type : "";
  if (replyType !== "button_reply" && replyType !== "list_reply") return null;
  const reply = asRecord(interactive?.[replyType]);
  if (!reply || typeof reply.id !== "string" || typeof reply.title !== "string") return null;
  return {
    id: reply.id,
    title: reply.title,
    description: typeof reply.description === "string" ? reply.description : undefined,
  };
}

export function parseWhatsAppWebhook(payload: unknown): { messages: NormalizedIncomingMessage[]; statuses: NormalizedStatus[] } {
  const root = asRecord(payload);
  if (!root || root.object !== "whatsapp_business_account" || !Array.isArray(root.entry)) throw new Error("Invalid WhatsApp webhook payload");
  const messages: NormalizedIncomingMessage[] = [];
  const statuses: NormalizedStatus[] = [];
  for (const entry of root.entry) {
    const entryRecord = asRecord(entry);
    if (!entryRecord || !Array.isArray(entryRecord.changes)) continue;
    for (const change of entryRecord.changes) {
      const value = asRecord(asRecord(change)?.value);
      if (!value) continue;
      const names = new Map<string, string>();
      if (Array.isArray(value.contacts)) for (const contact of value.contacts) {
        const item = asRecord(contact); const profile = asRecord(item?.profile);
        if (typeof item?.wa_id === "string" && typeof profile?.name === "string") names.set(item.wa_id, profile.name);
      }
      if (Array.isArray(value.messages)) for (const message of value.messages) {
        const item = asRecord(message);
        const text = asRecord(item?.text);
        if (typeof item?.id !== "string" || typeof item?.from !== "string" || typeof item?.timestamp !== "string" || typeof item?.type !== "string") continue;
        const media = getIncomingMedia(item, item.type);
        const interactive = getInteractiveReply(item);
        const body = typeof text?.body === "string"
          ? text.body
          : typeof media?.caption === "string"
            ? media.caption
            : interactive?.title;
        messages.push({
          messageId: item.id,
          bridgePayload: {
            event_id: item.id, brand: "webgrowth", wa_id: item.from,
            from_phone: "+" + item.from.replace(/^\+/, ""),
            contact_name: names.get(item.from) || "",
            message_type: item.type || "text",
            text: String(text?.body || asRecord(item.button)?.text || asRecord(asRecord(item.interactive)?.button_reply)?.title || ""),
            timestamp: item.timestamp || new Date().toISOString(),
            context_wa_id: String(asRecord(item.context)?.id || ""),
          },
          waId: item.from,
          displayName: names.get(item.from),
          text: body,
          timestamp: Number(item.timestamp),
          type: item.type,
          mediaId: typeof media?.id === "string" ? media.id : undefined,
          mediaMimeType: typeof media?.mime_type === "string" ? media.mime_type : undefined,
          mediaSha256: typeof media?.sha256 === "string" ? media.sha256 : undefined,
          mediaVoice: item.type === "audio" && media?.voice === true,
          mediaFilename: typeof media?.filename === "string" ? media.filename : undefined,
          ...(interactive ? {
            interactiveReplyId: interactive.id,
            interactiveReplyTitle: interactive.title,
            ...(interactive.description ? { interactiveReplyDescription: interactive.description } : {}),
          } : {}),
        });
      }
      if (Array.isArray(value.statuses)) for (const status of value.statuses) {
        const item = asRecord(status);
        if (typeof item?.id !== "string" || typeof item?.status !== "string" || typeof item?.timestamp !== "string") continue;
        const failure = Array.isArray(item.errors) ? asRecord(item.errors[0]) : null;
        const failureData = asRecord(failure?.error_data);
        const error = failure ? sanitizeWhatsAppStatusError({
          code: typeof failure.code === "number" ? failure.code : undefined,
          title: typeof failure.title === "string" ? failure.title : undefined,
          details: typeof failureData?.details === "string" ? failureData.details : undefined,
        }) : undefined;
        statuses.push({ messageId: item.id, waId: typeof item.recipient_id === "string" ? item.recipient_id : undefined, status: item.status, timestamp: Number(item.timestamp), error });
      }
    }
  }
  return { messages, statuses };
}

export type WebhookProcessorStore = {
  recordInbound(message: NormalizedIncomingMessage): Promise<{ duplicate: boolean }>;
  updateMessageStatus(messageId: string, status: string, error?: string): Promise<void>;
  recordOutbound?(message: { messageId: string; waId: string; text: string; timestamp: number }): Promise<void>;
};
export type WhatsAppTextSender = (input: {
  to: string;
  text: string;
  customerMessageTimestamp: number;
  replyToMessageId?: string;
}) => Promise<{ sent: boolean; messageId?: string }>;

function getSafeReply(text: string | undefined, rules?: WhatsAppLeadKeywordRules) {
  const classification = classifyWhatsAppIntent(text || "", rules);
  if (classification.safeReplyKind === "PORTFOLIO") return "You can view selected Web Growth work here: https://webgrowth.info/portfolio/";
  if (classification.safeReplyKind === "AUDIT") return "Thanks for reaching out. Please send your website URL and tell us the main thing you would like improved.";
  if (classification.safeReplyKind === "SERVICE") return "Web Growth can help with website design, redesigns, ecommerce, SEO, performance, tracking, CRM, and marketing automation. Which service are you considering?";
  if (classification.safeReplyKind === "NEW_LEAD") return "Thanks for contacting Web Growth. What would you like to improve, and do you already have a website?";
  if (classification.safeReplyKind === "ACKNOWLEDGEMENT") return "Thanks, I’ve got the details. I’m reviewing the scope so I can give you an accurate answer rather than guessing.";
  return null;
}

export async function processWhatsAppWebhook(
  payload: unknown,
  store: WebhookProcessorStore,
  send?: WhatsAppTextSender,
  options: {
    leadKeywords?: WhatsAppLeadKeywordRules;
    onInboundPersisted?: (message: NormalizedIncomingMessage) => void;
    shouldUseSafeReply?: (message: NormalizedIncomingMessage) => Promise<boolean>;
  } = {},
) {
  const { messages, statuses } = parseWhatsAppWebhook(payload);
  for (const message of messages) {
    const result = await store.recordInbound(message);
    if (result.duplicate) continue;
    options.onInboundPersisted?.(message);
    const useSafeReply = options.shouldUseSafeReply ? await options.shouldUseSafeReply(message) : true;
    if (!useSafeReply || !send || message.type !== "text") continue;
    const reply = getSafeReply(message.text, options.leadKeywords);
    if (!reply) continue;
    const sent = await send({ to: message.waId, text: reply, customerMessageTimestamp: message.timestamp, replyToMessageId: message.messageId });
    if (sent.sent && sent.messageId && store.recordOutbound) {
      await store.recordOutbound({ messageId: sent.messageId, waId: message.waId, text: reply, timestamp: Math.floor(Date.now() / 1000) });
    }
  }
  for (const status of statuses) await store.updateMessageStatus(status.messageId, status.status, status.error);
  return { messages: messages.length, statuses: statuses.length };
}

// Agent-ops owns Web Growth inbound replies unless explicitly opted back in.
export function legacyWhatsAppRepliesEnabled(workspaceSlug: string, flag?: string): boolean {
  return workspaceSlug !== "web-growth" || flag?.trim().toLowerCase() === "true";
}
