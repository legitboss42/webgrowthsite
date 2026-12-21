import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import GoogleAdminPrompt from "@/components/auth/GoogleAdminPrompt";
import { getDefaultAdminGoogleEmail, getGoogleClientId, isGoogleAuthConfigured } from "@/lib/googleAuth";
import ContactAvatar from "@/components/whatsapp/ContactAvatar";
import MessageStatus from "@/components/whatsapp/MessageStatus";
import { WhatsAppIcon } from "@/components/whatsapp/icons";
import { loadWhatsAppSettings } from "@/lib/whatsapp/settingsStore";
import {
  canWhatsAppRoleViewAllConversations,
  normalizeWhatsAppTeamMember,
  type WhatsAppTeamMember,
} from "@/lib/whatsapp/teamModel";
import { getWhatsAppWorkspaceAccess } from "../auth";
import WhatsAppInboxAutoRefresh from "../AutoRefresh";
import ConversationAssignment from "../ConversationAssignment";
import MarkConversationRead from "../MarkConversationRead";
import MessageMedia, { hasRenderableWhatsAppMedia } from "../MessageMedia";
import OutboundQueueProvider, { PendingOutboundList } from "../OutboundQueue";
import ReplyComposer from "../ReplyComposer";
import ReplyTargetProvider, { ReplyToButton } from "../ReplyTarget";
import { readWhatsAppRows } from "../data";
import {
  buildWhatsAppDashboardModel,
  buildWhatsAppReplyComposerState,
  type WhatsAppLeadFilter,
  type WhatsAppLeadMessage,
  type WhatsAppLeadRow,
  type WhatsAppReplyComposerState,
} from "../dashboard";
import {
  canUseWhatsAppQuickReply,
  normalizeWhatsAppQuickReplyRow,
  sortWhatsAppQuickReplies,
  type WhatsAppQuickReply,
} from "../quickRepliesModel";

export const metadata: Metadata = {
  title: "WhatsApp Conversations | Web Growth",
  robots: { index: false, follow: false },
};

const filters: WhatsAppLeadFilter[] = ["ALL", "HOT", "WARM", "REVIEW", "PRICING", "MEETING", "PROPOSAL"];
type MobilePanel = "list" | "thread" | "contact";
type InboxScope = "all" | "mine" | "unassigned" | "others";
type LifecycleFilter = "all" | "open" | "closed";

const supervisorScopes: Array<{ value: InboxScope; label: string }> = [
  { value: "all", label: "All" },
  { value: "mine", label: "Mine" },
  { value: "unassigned", label: "Unassigned" },
  { value: "others", label: "Others" },
];
const agentScopes: Array<{ value: InboxScope; label: string }> = [
  { value: "mine", label: "Mine" },
  { value: "unassigned", label: "Unassigned" },
];

type WhatsAppInboxState = {
  conversationId: string;
  unreadCount: number;
  latestMessage?: WhatsAppLeadMessage;
};

function normalizeCustomFields(value: unknown) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return undefined;
  const fields = Object.fromEntries(
    Object.entries(value as Record<string, unknown>)
      .filter((entry): entry is [string, string] => typeof entry[1] === "string")
      .map(([key, field]) => [key, field.trim()]),
  );
  return Object.keys(fields).length ? fields : undefined;
}

async function getLeads(): Promise<WhatsAppLeadRow[]> {
  const rows = await readWhatsAppRows<Record<string, unknown>>(
    `whatsapp_conversations?select=id,status,intent,human_review_required,last_message_at,first_message_at,assigned_to,assigned_member_id,whatsapp_contacts!inner(wa_id,display_name,business_name,email,phone,website,source,lead_temperature,custom_fields)&order=last_message_at.desc`,
  );
  if (!rows) return [];

  return rows.map((row) => {
    const contact = row.whatsapp_contacts as Record<string, unknown> | undefined;
    return {
      id: String(row.id),
      status: String(row.status || "open"),
      intent: typeof row.intent === "string" ? row.intent : undefined,
      human_review_required: row.human_review_required === true,
      last_message_at: typeof row.last_message_at === "string" ? row.last_message_at : undefined,
      first_message_at: typeof row.first_message_at === "string" ? row.first_message_at : undefined,
      assigned_to: typeof row.assigned_to === "string" ? row.assigned_to : undefined,
      assigned_member_id: typeof row.assigned_member_id === "string" ? row.assigned_member_id : undefined,
      wa_id: String(contact?.wa_id || ""),
      display_name: typeof contact?.display_name === "string" ? contact.display_name : undefined,
      business_name: typeof contact?.business_name === "string" ? contact.business_name : undefined,
      email: typeof contact?.email === "string" ? contact.email : undefined,
      phone: typeof contact?.phone === "string" ? contact.phone : undefined,
      website: typeof contact?.website === "string" ? contact.website : undefined,
      source: typeof contact?.source === "string" ? contact.source : undefined,
      custom_fields: normalizeCustomFields(contact?.custom_fields),
      lead_temperature:
        contact?.lead_temperature === "HOT" || contact?.lead_temperature === "WARM"
          ? contact.lead_temperature
          : "COLD",
    };
  });
}

async function getActiveTeamMembers(): Promise<WhatsAppTeamMember[]> {
  const rows = await readWhatsAppRows<Record<string, unknown>>(
    "whatsapp_team_members?active=eq.true&select=id,google_email,display_name,role,availability,active,google_user_id,last_seen_at,created_at,updated_at&order=display_name.asc",
  );
  if (!rows) return [];
  return rows.map(normalizeWhatsAppTeamMember);
}

const MESSAGE_COLUMNS =
  "id,whatsapp_message_id,conversation_id,direction,message_type,message_text,message_timestamp,delivery_status,media_id,media_mime_type,media_voice,media_filename";

async function readConversationMessageRows(conversationId: string) {
  const scope = `whatsapp_messages?conversation_id=eq.${encodeURIComponent(conversationId)}`;
  const withError = await readWhatsAppRows<Record<string, unknown>>(
    `${scope}&select=${MESSAGE_COLUMNS},delivery_error&order=message_timestamp.asc`,
  );
  if (withError) return withError;
  return readWhatsAppRows<Record<string, unknown>>(
    `${scope}&select=${MESSAGE_COLUMNS}&order=message_timestamp.asc`,
  );
}

async function getConversationMessages(conversationId: string | undefined): Promise<WhatsAppLeadMessage[]> {
  if (!conversationId) return [];
  const rows = await readConversationMessageRows(conversationId);
  if (!rows) return [];

  return rows.map((row) => ({
    id: String(row.id),
    whatsapp_message_id: typeof row.whatsapp_message_id === "string" ? row.whatsapp_message_id : undefined,
    conversation_id: String(row.conversation_id || conversationId),
    direction: row.direction === "outbound" ? "outbound" : "inbound",
    message_type: typeof row.message_type === "string" ? row.message_type : undefined,
    message_text: typeof row.message_text === "string" ? row.message_text : undefined,
    message_timestamp: typeof row.message_timestamp === "string" ? row.message_timestamp : undefined,
    delivery_status: typeof row.delivery_status === "string" ? row.delivery_status : undefined,
    delivery_error: typeof row.delivery_error === "string" ? row.delivery_error : undefined,
    media_id: typeof row.media_id === "string" ? row.media_id : undefined,
    media_mime_type: typeof row.media_mime_type === "string" ? row.media_mime_type : undefined,
    media_voice: row.media_voice === true,
    media_filename: typeof row.media_filename === "string" ? row.media_filename : undefined,
  }));
}

async function getInboxStates(): Promise<WhatsAppInboxState[]> {
  const rows = await readWhatsAppRows<Record<string, unknown>>(
    "whatsapp_conversation_inbox_state?select=conversation_id,unread_count,latest_message_row_id,latest_message_id,latest_direction,latest_message_type,latest_message_text,latest_message_timestamp,latest_media_voice,latest_media_filename",
  );
  if (!rows) return [];

  return rows.map((row) => {
    const conversationId = String(row.conversation_id || "");
    const latestRowId = typeof row.latest_message_row_id === "string" ? row.latest_message_row_id : "";
    const latestMessage = latestRowId
      ? {
          id: latestRowId,
          whatsapp_message_id: typeof row.latest_message_id === "string" ? row.latest_message_id : undefined,
          conversation_id: conversationId,
          direction: row.latest_direction === "outbound" ? ("outbound" as const) : ("inbound" as const),
          message_type: typeof row.latest_message_type === "string" ? row.latest_message_type : undefined,
          message_text: typeof row.latest_message_text === "string" ? row.latest_message_text : undefined,
          message_timestamp: typeof row.latest_message_timestamp === "string" ? row.latest_message_timestamp : undefined,
          media_voice: row.latest_media_voice === true,
          media_filename: typeof row.latest_media_filename === "string" ? row.latest_media_filename : undefined,
        }
      : undefined;

    return {
      conversationId,
      unreadCount: Math.max(0, Number(row.unread_count) || 0),
      latestMessage,
    };
  });
}

function filterLeadsByScope(leads: WhatsAppLeadRow[], scope: InboxScope, memberId: string | null) {
  if (scope === "unassigned") return leads.filter((lead) => !lead.assigned_member_id);
  if (scope === "mine") return memberId ? leads.filter((lead) => lead.assigned_member_id === memberId) : [];
  if (scope === "others") return leads.filter((lead) => Boolean(lead.assigned_member_id) && lead.assigned_member_id !== memberId);
  return leads;
}

function filterLeadsByLifecycle(leads: WhatsAppLeadRow[], lifecycle: LifecycleFilter) {
  if (lifecycle === "all") return leads;
  return leads.filter((lead) => String(lead.status || "open").toLowerCase() === lifecycle);
}

function formatDateTime(value: string | undefined) {
  if (!value) return "—";
  return new Date(value).toLocaleString();
}

async function getQuickReplies(memberId: string | null): Promise<WhatsAppQuickReply[]> {
  const mediaRows = await readWhatsAppRows<Record<string, unknown>>(
    "whatsapp_quick_replies?select=id,shortcut,title,body,scope,category,owner_member_id,created_by_member_id,media_kind,media_path,media_filename,media_mime_type,media_size&order=category.asc,shortcut.asc",
  );
  if (mediaRows !== null) {
    return sortWhatsAppQuickReplies(
      mediaRows.map(normalizeWhatsAppQuickReplyRow).filter((reply) => canUseWhatsAppQuickReply(reply, memberId)),
    );
  }

  const stage4Rows = await readWhatsAppRows<Record<string, unknown>>(
    "whatsapp_quick_replies?select=id,shortcut,title,body,scope,category,owner_member_id,created_by_member_id&order=category.asc,shortcut.asc",
  );
  if (stage4Rows !== null) {
    return sortWhatsAppQuickReplies(
      stage4Rows.map(normalizeWhatsAppQuickReplyRow).filter((reply) => canUseWhatsAppQuickReply(reply, memberId)),
    );
  }

  const legacy = await readWhatsAppRows<Record<string, unknown>>(
    "whatsapp_quick_replies?select=id,shortcut,title,body&order=shortcut.asc",
  );
  return sortWhatsAppQuickReplies((legacy || []).map(normalizeWhatsAppQuickReplyRow));
}

function formatTime(value: string | undefined) {
  if (!value) return "";
  return new Date(value).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function formatRelative(value: string | undefined, now: number) {
  if (!value) return "";
  const parsed = Date.parse(value);
  if (!Number.isFinite(parsed)) return "";
  const diffMinutes = Math.round((now - parsed) / 60000);
  if (diffMinutes < 1) return "now";
  if (diffMinutes < 60) return `${diffMinutes}m`;
  const diffHours = Math.round(diffMinutes / 60);
  if (diffHours < 24) return `${diffHours}h`;
  const diffDays = Math.round(diffHours / 24);
  if (diffDays < 7) return `${diffDays}d`;
  return new Date(parsed).toLocaleDateString([], { month: "short", day: "numeric" });
}

function getTemperatureClasses(temperature: WhatsAppLeadRow["lead_temperature"]) {
  if (temperature === "HOT") return "bg-rose-50 text-rose-700 ring-1 ring-rose-200";
  if (temperature === "WARM") return "bg-brass-tint text-[#6f4f16] ring-1 ring-brass/25";
  return "bg-paper-sunk text-ink-faint ring-1 ring-rule";
}

function getLifecycleClasses(status: string) {
  return status.toLowerCase() === "closed"
    ? "border-slate-200 bg-slate-100 text-slate-600"
    : "border-emerald-200 bg-emerald-50 text-emerald-700";
}

function getMessageFallbackText(message: WhatsAppLeadMessage) {
  if (message.message_type === "audio") return message.media_voice ? "Voice note" : "Audio message";
  if (message.message_type === "image") return "Image";
  if (message.message_type === "video") return "Video";
  if (message.message_type === "document") return message.media_filename || "Document";
  return "No text content stored.";
}

function getMessagePreview(message: WhatsAppLeadMessage | undefined) {
  if (!message) return "No messages yet";
  const prefix = message.direction === "outbound" ? "You: " : "";
  if (message.message_type === "audio") return `${prefix}${message.media_voice ? "🎙 Voice note" : "🎧 Audio message"}`;
  if (message.message_type === "image") return `${prefix}🖼 ${message.message_text || "Image"}`;
  if (message.message_type === "video") return `${prefix}🎬 ${message.message_text || "Video"}`;
  if (message.message_type === "document") return `${prefix}📄 ${message.message_text || message.media_filename || "Document"}`;
  return `${prefix}${message.message_text || getMessageFallbackText(message)}`;
}

function buildHref(input: { filter: WhatsAppLeadFilter; scope: InboxScope; lifecycle?: LifecycleFilter; leadId?: string; panel?: MobilePanel }) {
  const query = new URLSearchParams();
  if (input.filter !== "ALL") query.set("filter", input.filter);
  if (input.scope !== "all") query.set("scope", input.scope);
  if (input.lifecycle && input.lifecycle !== "all") query.set("lifecycle", input.lifecycle);
  if (input.leadId) query.set("lead", input.leadId);
  if (input.panel === "contact") query.set("panel", "contact");
  const suffix = query.toString();
  return suffix ? `/admin/whatsapp/conversations/?${suffix}` : "/admin/whatsapp/conversations/";
}

function getFilterHref(filter: WhatsAppLeadFilter, scope: InboxScope, lifecycle: LifecycleFilter, selectedLeadId?: string) {
  return buildHref({ filter, scope, lifecycle, leadId: selectedLeadId });
}

function getLeadHref(filter: WhatsAppLeadFilter, scope: InboxScope, lifecycle: LifecycleFilter, leadId: string) {
  return buildHref({ filter, scope, lifecycle, leadId });
}

export default async function WhatsAppConversationsPage({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string; scope?: string; lifecycle?: string; lead?: string; panel?: string }>;
}) {
  const cookieStore = await cookies();
  const access = await getWhatsAppWorkspaceAccess(cookieStore);

  if (!access) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#05070A] px-4 py-16 text-white">
        <div className="w-full max-w-4xl">
          <GoogleAdminPrompt nextPath="/admin/whatsapp/conversations/" adminEmail={getDefaultAdminGoogleEmail()} clientId={getGoogleClientId()} googleReady={isGoogleAuthConfigured()} workspaceTeamAccess />
        </div>
      </div>
    );
  }

  const params = await searchParams;
  const filter = filters.includes(params.filter as WhatsAppLeadFilter) ? (params.filter as WhatsAppLeadFilter) : "ALL";
  const canViewAll = canWhatsAppRoleViewAllConversations(access.role);
  const scopes = canViewAll ? supervisorScopes : agentScopes;
  const requestedScope = params.scope as InboxScope;
  const scope = scopes.some((item) => item.value === requestedScope) ? requestedScope : canViewAll ? "all" : "mine";
  const lifecycle: LifecycleFilter = params.lifecycle === "open" || params.lifecycle === "closed" ? params.lifecycle : "all";

  const [leadRows, quickReplies, inboxStates, settingsLoad, teamMembers] = await Promise.all([
    getLeads(),
    getQuickReplies(access.memberId),
    getInboxStates(),
    loadWhatsAppSettings(),
    getActiveTeamMembers(),
  ]);
  const settings = settingsLoad.settings;
  const scopedLeadRows = filterLeadsByScope(leadRows, scope, access.memberId);
  const lifecycleLeadRows = filterLeadsByLifecycle(scopedLeadRows, lifecycle);
  const initialModel = buildWhatsAppDashboardModel({ leads: lifecycleLeadRows, messages: [], filter, selectedLeadId: params.lead });
  const selectedMessages = await getConversationMessages(initialModel.selectedLead?.id);
  const model = buildWhatsAppDashboardModel({ leads: lifecycleLeadRows, messages: selectedMessages, filter, selectedLeadId: params.lead });

  const lead = model.selectedLead;
  let composerState: WhatsAppReplyComposerState = buildWhatsAppReplyComposerState({
    selectedLead: lead,
    selectedMessages: model.selectedMessages,
    senderConfigured: Boolean(process.env.WHATSAPP_ACCESS_TOKEN?.trim() && process.env.WHATSAPP_PHONE_NUMBER_ID?.trim()),
  });
  if (access.role === "agent" && lead && (!access.memberId || lead.assigned_member_id !== access.memberId)) {
    composerState = { enabled: false, reason: "NOT_ASSIGNED", helperText: "Assign this conversation to yourself before replying." };
  }

  const now = Date.now();
  const mobilePanel: MobilePanel = params.panel === "contact" && lead ? "contact" : params.lead ? "thread" : "list";
  const inboxStateByConversation = new Map(inboxStates.map((state) => [state.conversationId, state]));
  const scopedConversationIds = new Set(lifecycleLeadRows.map((item) => item.id));
  const totalUnread = inboxStates.reduce((sum, state) => sum + (scopedConversationIds.has(state.conversationId) ? state.unreadCount : 0), 0);
  const selectedUnread = lead ? inboxStateByConversation.get(lead.id)?.unreadCount || 0 : 0;
  const memberById = new Map(teamMembers.map((member) => [member.id, member]));
  const currentMember = access.memberId ? memberById.get(access.memberId) : undefined;
  const variableContext = lead
    ? {
        fullName: lead.display_name,
        company: lead.business_name,
        phone: lead.phone || `+${lead.wa_id}`,
        email: lead.email,
        agentName: currentMember?.displayName || access.email.split("@")[0],
        customFields: lead.custom_fields,
      }
    : undefined;

  const storedMessageIds = model.selectedMessages.map((message) => message.whatsapp_message_id).filter((id): id is string => Boolean(id));
  const assignedName = lead?.assigned_member_id ? memberById.get(lead.assigned_member_id)?.displayName || lead.assigned_to || "Assigned" : "Unassigned";

  const contactRows = lead
    ? [
        { label: "Intent", value: lead.intent || "—" },
        { label: "Status", value: lead.status.toUpperCase() },
        { label: "Temperature", value: lead.lead_temperature },
        { label: "Review", value: lead.human_review_required ? "Required" : "Not required" },
        { label: "Source", value: lead.source || "WhatsApp" },
        { label: "Business", value: lead.business_name || "—" },
        { label: "Email", value: lead.email || "—" },
        { label: "Assigned", value: assignedName },
        { label: "First contact", value: formatDateTime(lead.first_message_at) },
        { label: "Last contact", value: formatDateTime(lead.last_message_at) },
      ]
    : [];

  return (
    <div className="flex h-full min-h-0 flex-col lg:flex-row">
      <WhatsAppInboxAutoRefresh refreshSeconds={settings.console.inboxRefreshSeconds} />
      {lead ? <MarkConversationRead conversationId={lead.id} unreadCount={selectedUnread} explicitSelection={Boolean(params.lead)} /> : null}

      <section className={`min-h-0 w-full flex-col lg:flex lg:w-80 lg:flex-none lg:border-r lg:border-rule xl:w-[22rem] ${mobilePanel === "list" ? "flex" : "hidden"}`}>
        <div className="flex-none border-b border-rule px-4 py-3">
          <div className="flex items-baseline justify-between gap-2">
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-semibold text-ink">Conversations</h2>
              {totalUnread > 0 ? <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-ledger-bright px-1.5 py-0.5 text-[0.625rem] font-bold tabular-nums text-white">{totalUnread > 99 ? "99+" : totalUnread}</span> : null}
            </div>
            <span className="text-xs tabular-nums text-ink-faint">{model.filteredLeads.length} of {model.filterCounts.ALL}</span>
          </div>

          <nav aria-label="Assignment scope" className="-mx-4 mt-2.5 overflow-x-auto px-4">
            <div className="flex w-max gap-1.5 pb-1">
              {scopes.map((item) => {
                const active = scope === item.value;
                return <Link key={item.value} href={buildHref({ filter, scope: item.value, lifecycle })} aria-current={active ? "page" : undefined} className={`rounded-full px-2.5 py-1 text-[0.7rem] font-semibold transition ${active ? "bg-ledger-tint text-ledger-bright ring-1 ring-ledger-bright/25" : "border border-rule bg-paper-raised text-ink-soft"}`}>{item.label}</Link>;
              })}
            </div>
          </nav>

          <form action="/admin/whatsapp/conversations/" method="get" className="mt-2 flex items-end gap-2">
            {filter !== "ALL" ? <input type="hidden" name="filter" value={filter} /> : null}
            {scope !== "all" ? <input type="hidden" name="scope" value={scope} /> : null}
            <label className="min-w-0 flex-1 text-[0.65rem] font-semibold uppercase tracking-[.1em] text-ink-faint">Lifecycle
              <select name="lifecycle" defaultValue={lifecycle} className="mt-1 w-full rounded-lg border border-rule bg-paper-raised px-2.5 py-1.5 text-xs font-medium normal-case tracking-normal text-ink">
                <option value="all">All chats</option>
                <option value="open">Open chats</option>
                <option value="closed">Closed chats</option>
              </select>
            </label>
            <button type="submit" className="rounded-lg border border-rule bg-paper-raised px-3 py-1.5 text-xs font-semibold text-ledger">Apply</button>
          </form>

          <nav aria-label="Lead filters" className="-mx-4 mt-1.5 overflow-x-auto px-4">
            <div className="flex w-max gap-1.5 pb-1">
              {filters.map((item) => {
                const active = filter === item;
                return (
                  <Link key={item} href={getFilterHref(item, scope, lifecycle, lead?.id)} aria-current={active ? "page" : undefined} className={`inline-flex flex-none items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.7rem] font-medium transition ${active ? "bg-ledger-bright text-white" : "border border-rule bg-paper-raised text-ink-soft hover:border-rule-strong hover:text-ink"}`}>
                    {item}<span className={`rounded-full px-1 text-[0.625rem] tabular-nums ${active ? "bg-white/20 text-white" : "bg-paper-sunk text-ink-faint"}`}>{model.filterCounts[item]}</span>
                  </Link>
                );
              })}
            </div>
          </nav>
        </div>

        <ul className="min-h-0 flex-1 overflow-y-auto">
          {model.filteredLeads.map((item) => {
            const active = lead?.id === item.id;
            const inboxState = inboxStateByConversation.get(item.id);
            const unreadCount = inboxState?.unreadCount || 0;
            const unread = unreadCount > 0;
            const preview = getMessagePreview(inboxState?.latestMessage);
            const assignee = item.assigned_member_id ? memberById.get(item.assigned_member_id) : null;
            const lifecycleStatus = String(item.status || "open").toLowerCase() === "closed" ? "CLOSED" : "OPEN";
            return (
              <li key={item.id} className="border-b border-rule">
                <Link href={getLeadHref(filter, scope, lifecycle, item.id)} aria-current={active ? "true" : undefined} className={`flex gap-3 px-4 py-3 transition ${active ? "bg-ledger-tint" : unread ? "bg-ledger/10 hover:bg-ledger/15" : "hover:bg-paper-sunk/60"}`}>
                  <ContactAvatar identity={{ displayName: item.display_name, businessName: item.business_name, waId: item.wa_id }} />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2">
                      <span className={`truncate text-sm text-ink ${unread ? "font-bold" : "font-semibold"}`}>{item.display_name || "Unknown"}</span>
                      <span className={`ml-auto flex-none text-[0.65rem] tabular-nums ${unread ? "font-semibold text-ledger" : "text-ink-faint"}`}>{formatRelative(item.last_message_at, now)}</span>
                    </span>
                    <span className="mt-0.5 flex min-w-0 items-center gap-2">
                      <span className={`min-w-0 flex-1 truncate text-xs ${unread ? "font-semibold text-ink" : "text-ink-faint"}`}>{preview}</span>
                      {unread ? <span aria-label={`${unreadCount} unread message${unreadCount === 1 ? "" : "s"}`} className="inline-flex min-w-5 flex-none items-center justify-center rounded-full bg-ledger-bright px-1.5 py-0.5 text-[0.625rem] font-bold tabular-nums text-white">{unreadCount > 99 ? "99+" : unreadCount}</span> : null}
                    </span>
                    <span className="mt-1 flex flex-wrap items-center gap-1">
                      <span className={`rounded-full border px-1.5 py-0.5 text-[0.6rem] font-bold tracking-wide ${getLifecycleClasses(item.status)}`}>{lifecycleStatus}</span>
                      {item.lead_temperature !== "COLD" ? <span className={`rounded-full px-1.5 py-0.5 text-[0.6rem] font-semibold ${getTemperatureClasses(item.lead_temperature)}`}>{item.lead_temperature}</span> : null}
                      {item.human_review_required ? <span className="rounded-full bg-rose-50 px-1.5 py-0.5 text-[0.6rem] font-semibold text-rose-700">Review</span> : null}
                      {item.intent ? <span className="truncate rounded-full bg-paper-sunk px-1.5 py-0.5 text-[0.6rem] text-ink-faint">{item.intent}</span> : null}
                      {canViewAll && assignee ? <span className="max-w-28 truncate rounded-full border border-rule bg-paper px-1.5 py-0.5 text-[0.6rem] text-ink-faint">{assignee.displayName}</span> : null}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
          {model.filteredLeads.length === 0 ? <li className="px-4 py-12 text-center text-sm text-ink-faint">No conversations match this lifecycle/filter view.</li> : null}
        </ul>
      </section>

      <section className={`min-h-0 min-w-0 flex-1 flex-col lg:flex ${mobilePanel === "thread" ? "flex" : "hidden"}`}>
        {lead ? (
          <OutboundQueueProvider key={lead.id} storedMessageIds={storedMessageIds}>
            <ReplyTargetProvider>
              <div className="flex flex-none items-center gap-3 border-b border-rule bg-paper-raised px-4 py-3">
                <Link href={getFilterHref(filter, scope, lifecycle)} className="-ml-1 rounded-lg p-1.5 text-ink-soft transition hover:bg-paper-sunk hover:text-ink lg:hidden"><WhatsAppIcon name="chevronLeft" className="h-5 w-5" /><span className="sr-only">Back to conversations</span></Link>
                <ContactAvatar identity={{ displayName: lead.display_name, businessName: lead.business_name, waId: lead.wa_id }} />
                <div className="min-w-0 flex-1"><div className="flex min-w-0 items-center gap-2"><h2 className="truncate text-sm font-semibold text-ink">{lead.display_name || "Unknown lead"}</h2><span className={`flex-none rounded-full border px-1.5 py-0.5 text-[0.6rem] font-bold tracking-wide ${getLifecycleClasses(lead.status)}`}>{String(lead.status || "open").toLowerCase() === "closed" ? "CLOSED" : "OPEN"}</span></div><p className="truncate font-mono text-[0.7rem] text-ink-faint">{lead.wa_id}</p></div>
                <ConversationAssignment conversationId={lead.id} assignedMemberId={lead.assigned_member_id} viewerMemberId={access.memberId} viewerRole={access.role} members={teamMembers} />
                <span className={`hidden flex-none rounded-full px-2.5 py-1 text-xs font-medium sm:inline-flex ${getTemperatureClasses(lead.lead_temperature)}`}>{lead.lead_temperature}</span>
                <Link href={buildHref({ filter, scope, lifecycle, leadId: lead.id, panel: "contact" })} className="rounded-lg border border-rule px-2.5 py-1.5 text-xs font-medium text-ink-soft transition hover:border-ledger hover:text-ledger lg:hidden">Details</Link>
              </div>

              <div className="min-h-0 flex-1 space-y-2.5 overflow-y-auto bg-paper bg-[radial-gradient(circle_at_1px_1px,rgba(18,74,56,.06)_1px,transparent_0)] bg-[length:24px_24px] px-4 py-4">
                {model.selectedMessages.length ? model.selectedMessages.map((message) => {
                  const outbound = message.direction === "outbound";
                  const showsMedia = hasRenderableWhatsAppMedia(message);
                  return (
                    <article key={message.id} className={`max-w-[min(32rem,85%)] rounded-2xl px-3.5 py-2.5 shadow-sm ${outbound ? "ml-auto rounded-br-md bg-ledger-bright text-white" : "mr-auto rounded-bl-md border border-rule bg-paper-raised text-ink"}`}>
                      {showsMedia ? <MessageMedia message={message} outbound={outbound} /> : null}
                      {message.message_text || !showsMedia ? <p className={`whitespace-pre-wrap text-sm leading-6 ${showsMedia ? "mt-2" : ""}`}>{message.message_text || getMessageFallbackText(message)}</p> : null}
                      <p className={`mt-1 flex items-center justify-end gap-1.5 text-[0.65rem] tabular-nums ${outbound ? "text-white/70" : "text-ink-faint"}`}>
                        <span className="-my-1 mr-auto"><ReplyToButton message={message} contactLabel={lead.display_name || "Customer"} onDark={outbound} /></span>
                        <time dateTime={message.message_timestamp}>{formatTime(message.message_timestamp)}</time>
                        <MessageStatus status={message.delivery_status} direction={message.direction} error={message.delivery_error} onDark={outbound} />
                      </p>
                    </article>
                  );
                }) : <div className="mx-auto mt-8 max-w-sm rounded-lg border border-dashed border-rule-strong bg-paper-raised px-4 py-8 text-center text-sm text-ink-faint">No stored messages for this conversation yet.</div>}
                <PendingOutboundList />
              </div>

              <div className="flex-none border-t border-rule bg-paper-raised">
                <ReplyComposer conversationId={lead.id} waId={lead.wa_id} composerState={composerState} quickReplies={quickReplies} variableContext={variableContext} />
              </div>
            </ReplyTargetProvider>
          </OutboundQueueProvider>
        ) : (
          <div className="flex min-h-0 flex-1 items-center justify-center px-6 py-16">
            <div className="max-w-sm text-center"><span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-paper-sunk text-ink-faint"><WhatsAppIcon name="conversations" className="h-6 w-6" /></span><p className="mt-3 text-sm font-medium text-ink">No conversation selected</p><p className="mt-1 text-xs text-ink-faint">{model.filterCounts.ALL === 0 ? "No conversations are available in this lifecycle view." : "Pick a conversation from the list to read the thread and reply."}</p></div>
          </div>
        )}
      </section>

      <aside className={`min-h-0 w-full flex-col overflow-y-auto lg:flex lg:w-72 lg:flex-none lg:border-l lg:border-rule xl:w-80 ${mobilePanel === "contact" ? "flex" : "hidden"}`}>
        {lead ? (
          <div className="px-4 py-4">
            <div className="flex items-center gap-2 lg:hidden"><Link href={getLeadHref(filter, scope, lifecycle, lead.id)} className="-ml-1 rounded-lg p-1.5 text-ink-soft transition hover:bg-paper-sunk hover:text-ink"><WhatsAppIcon name="chevronLeft" className="h-5 w-5" /><span className="sr-only">Back to conversation</span></Link><span className="text-sm font-semibold text-ink">Contact details</span></div>
            <p className="hidden text-[0.65rem] font-semibold uppercase tracking-[.16em] text-ink-faint lg:block">Contact details</p>
            <div className="mt-4 text-center">
              <ContactAvatar identity={{ displayName: lead.display_name, businessName: lead.business_name, waId: lead.wa_id }} size="lg" labelled className="mx-auto" />
              <p className="mt-2.5 text-sm font-semibold text-ink">{lead.display_name || "Unknown lead"}</p>
              <p className="font-mono text-xs text-ink-faint">{lead.phone || lead.wa_id}</p>
              <span className={`mt-2 inline-flex rounded-full border px-2.5 py-1 text-[0.65rem] font-bold tracking-wide ${getLifecycleClasses(lead.status)}`}>{String(lead.status || "open").toLowerCase() === "closed" ? "CLOSED" : "OPEN"}</span>
              {lead.lead_temperature !== "COLD" ? <span className={`ml-1 mt-2 inline-flex rounded-full px-2.5 py-1 text-[0.65rem] font-semibold ${getTemperatureClasses(lead.lead_temperature)}`}>{lead.lead_temperature} LEAD</span> : null}
            </div>
            {lead.website ? <a href={lead.website} target="_blank" rel="noreferrer" className="mt-4 block truncate rounded-lg border border-rule bg-paper px-3 py-2 text-center text-xs text-ledger underline decoration-ledger/30 underline-offset-4 hover:border-ledger">{lead.website}</a> : null}
            <dl className="mt-4">
              {contactRows.map((row) => <div key={row.label} className="flex items-start justify-between gap-3 border-t border-rule py-2 text-xs first:border-t-0"><dt className="flex-none text-ink-faint">{row.label}</dt><dd className="min-w-0 break-words text-right text-ink">{row.value}</dd></div>)}
            </dl>
            <div className="mt-4 rounded-lg border border-rule bg-paper px-3 py-3"><p className="text-[0.65rem] font-semibold uppercase tracking-[.12em] text-ink-faint">Assignment</p><div className="mt-2"><ConversationAssignment conversationId={lead.id} assignedMemberId={lead.assigned_member_id} viewerMemberId={access.memberId} viewerRole={access.role} members={teamMembers} /></div></div>
            <p className="mt-3 rounded-lg bg-paper px-3 py-2.5 text-[0.7rem] leading-5 text-ink-faint">Internal notes and @mentions are available from the collaboration panel in the conversation workflow.</p>
          </div>
        ) : <div className="px-4 py-8 text-center text-sm text-ink-faint">Select a conversation to see contact details.</div>}
      </aside>
    </div>
  );
}
