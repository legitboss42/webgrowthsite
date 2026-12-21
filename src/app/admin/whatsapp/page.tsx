import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { cookies } from "next/headers";
import GoogleAdminPrompt from "@/components/auth/GoogleAdminPrompt";
import { getDefaultAdminGoogleEmail, getGoogleClientId, isGoogleAuthConfigured } from "@/lib/googleAuth";
import ContactAvatar from "@/components/whatsapp/ContactAvatar";
import { WhatsAppIcon, type WhatsAppIconName } from "@/components/whatsapp/icons";
import { hasWhatsAppAdminAccess } from "./auth";
import { countWhatsAppRows, getWhatsAppSenderConfig, readWhatsAppRows } from "./data";
import {
  describeWhatsAppMessagingTier,
  describeWhatsAppQuality,
  fetchWhatsAppPhoneNumbers,
  findConfiguredWhatsAppSender,
} from "@/lib/whatsapp/phoneNumbers";
import type { WhatsAppLeadRow } from "./dashboard";
import {
  buildWhatsAppActivitySeries,
  buildWhatsAppChartGeometry,
  buildWhatsAppOverviewMetrics,
  formatWhatsAppMetric,
  getWhatsAppActivityMax,
  type WhatsAppActivityMessage,
} from "./overview";
import { loadWhatsAppSettings } from "@/lib/whatsapp/settingsStore";

export const metadata: Metadata = {
  title: "WhatsApp Overview | Web Growth",
  robots: { index: false, follow: false },
};

const CHART_WIDTH = 640;
const CHART_HEIGHT = 170;

/* Mono state word shared by the queue, the conversation rows and the
   integration status. Status is never colour alone: every state carries a word. */
const STATE_WORD =
  "inline-flex flex-none items-center gap-1.5 rounded-md px-1.5 py-0.5 font-mono text-[0.6875rem] font-medium uppercase tracking-[.08em]";

async function getConversationSummaries(): Promise<{ rows: WhatsAppLeadRow[]; ok: boolean }> {
  const rows = await readWhatsAppRows<Record<string, unknown>>(
    `whatsapp_conversations?select=id,status,intent,human_review_required,last_message_at,whatsapp_contacts!inner(wa_id,display_name,business_name,website,source,lead_temperature)&order=last_message_at.desc`,
  );
  if (!rows) return { rows: [], ok: false };

  return {
    ok: true,
    rows: rows.map((row) => {
      const contact = row.whatsapp_contacts as Record<string, unknown> | undefined;
      return {
        id: String(row.id),
        status: String(row.status || "open"),
        intent: typeof row.intent === "string" ? row.intent : undefined,
        human_review_required: row.human_review_required === true,
        last_message_at: typeof row.last_message_at === "string" ? row.last_message_at : undefined,
        wa_id: String(contact?.wa_id || ""),
        display_name: typeof contact?.display_name === "string" ? contact.display_name : undefined,
        // Selected only so the fallback avatar here matches the one the conversations and
        // contacts pages draw for the same person.
        business_name: typeof contact?.business_name === "string" ? contact.business_name : undefined,
        website: typeof contact?.website === "string" ? contact.website : undefined,
        source: typeof contact?.source === "string" ? contact.source : undefined,
        lead_temperature:
          contact?.lead_temperature === "HOT" || contact?.lead_temperature === "WARM"
            ? contact.lead_temperature
            : "COLD",
      };
    }),
  };
}

async function getRecentActivity(sinceIso: string): Promise<WhatsAppActivityMessage[]> {
  const rows = await readWhatsAppRows<Record<string, unknown>>(
    `whatsapp_messages?select=direction,message_timestamp&message_timestamp=gte.${encodeURIComponent(
      sinceIso,
    )}&order=message_timestamp.asc&limit=10000`,
  );
  if (!rows) return [];

  return rows.map((row) => ({
    direction: row.direction === "outbound" ? "outbound" : "inbound",
    message_timestamp: typeof row.message_timestamp === "string" ? row.message_timestamp : undefined,
  }));
}

function formatRelative(value: string | undefined, now: number) {
  if (!value) return "—";
  const parsed = Date.parse(value);
  if (!Number.isFinite(parsed)) return "—";

  const diffMinutes = Math.round((now - parsed) / 60000);
  if (diffMinutes < 1) return "just now";
  if (diffMinutes < 60) return `${diffMinutes}m ago`;
  const diffHours = Math.round(diffMinutes / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.round(diffHours / 24);
  if (diffDays < 30) return `${diffDays}d ago`;
  return new Date(parsed).toLocaleDateString();
}

/* Rows, not cards: avatar, name, second line, time, state word. The queue
   brightens its hairline; the main list keeps it at rest. */
function ConversationRow({
  lead,
  now,
  accent = false,
}: {
  lead: WhatsAppLeadRow;
  now: number;
  accent?: boolean;
}) {
  return (
    <li className={accent ? "border-t border-rule-strong first:border-t-0" : "border-t border-rule first:border-t-0"}>
      <Link
        href={`/admin/whatsapp/conversations/?lead=${encodeURIComponent(lead.id)}`}
        className="flex items-center gap-3 rounded-md px-2 py-2.5 transition hover:bg-ledger-tint/40"
      >
        <ContactAvatar
          identity={{
            displayName: lead.display_name,
            businessName: lead.business_name,
            waId: lead.wa_id,
          }}
          size="sm"
        />
        <span className="min-w-0 flex-1">
          <span className="flex min-w-0 items-center gap-2">
            {accent ? (
              <span aria-hidden="true" className="h-1.5 w-1.5 flex-none rounded-full bg-brass shadow-[0_0_0_3px_rgba(184,155,98,.12)]" />
            ) : null}
            <span className="truncate text-[0.8125rem] font-medium text-ink">
              {lead.display_name || "Unknown"}
            </span>
          </span>
          <span className="mt-0.5 block truncate text-[0.75rem] text-ink-faint">
            {lead.intent || lead.wa_id}
          </span>
        </span>
        <span className="flex flex-none flex-col items-end gap-1">
          <span className="text-[0.6875rem] tabular-nums text-ink-faint">
            {formatRelative(lead.last_message_at, now)}
          </span>
          <ConversationState lead={lead} />
        </span>
      </Link>
    </li>
  );
}

function ConversationState({ lead }: { lead: WhatsAppLeadRow }) {
  if (lead.human_review_required) {
    return <span className={`${STATE_WORD} bg-brass-tint text-[#4a3410]`}>Needs you</span>;
  }
  if (lead.status === "open") {
    return <span className={`${STATE_WORD} bg-ledger-tint text-ink`}>Open</span>;
  }
  return <span className={`${STATE_WORD} text-ink-faint`}>Closed</span>;
}

/* Streaming fallback for the queue and list while the server renders. */
function OverviewSkeleton() {
  const rows = (count: number, tone: string) => (
    <div className="mt-3 space-y-2">
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className={`h-11 animate-pulse rounded-lg ${tone}`} />
      ))}
    </div>
  );

  return (
    <div className="px-4 py-5 sm:px-6 sm:py-6">
      <div className="flex items-center justify-between gap-3">
        <div className="h-4 w-24 animate-pulse rounded bg-rule" />
        <div className="h-3 w-64 animate-pulse rounded bg-rule" />
      </div>
      <section className="mt-4 rounded-xl border border-rule bg-paper-sunk p-3 sm:p-4">
        <div className="h-3 w-28 animate-pulse rounded bg-rule" />
        {rows(3, "bg-rule/60")}
      </section>
      <section className="mt-4 rounded-xl border border-rule bg-paper-raised p-3 sm:p-4">
        <div className="h-3 w-40 animate-pulse rounded bg-rule" />
        {rows(4, "bg-rule/40")}
      </section>
    </div>
  );
}

async function OverviewContent() {
  const cookieStore = await cookies();
  const unlocked = hasWhatsAppAdminAccess(cookieStore);

  if (!unlocked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#05070A] px-4 py-16 text-white">
        <div className="w-full max-w-4xl">
          <GoogleAdminPrompt
            nextPath="/admin/whatsapp/"
            adminEmail={getDefaultAdminGoogleEmail()}
            clientId={getGoogleClientId()}
            googleReady={isGoogleAuthConfigured()}
          />
        </div>
      </div>
    );
  }

  const now = Date.now();
  // The activity window is an operator setting. Loaded before the counts because the
  // range query depends on it; the in-process cache keeps this to one round trip a minute.
  const { settings } = await loadWhatsAppSettings();
  const activityDays = settings.console.activityWindowDays;
  const sinceIso = new Date(now - (activityDays - 1) * 24 * 60 * 60 * 1000).toISOString();
  const sender = getWhatsAppSenderConfig();

  const [conversationResult, activityMessages, contacts, messagesSent, messagesReceived] =
    await Promise.all([
      getConversationSummaries(),
      getRecentActivity(sinceIso),
      countWhatsAppRows("whatsapp_contacts?select=id"),
      countWhatsAppRows("whatsapp_messages?select=id&direction=eq.outbound"),
      countWhatsAppRows("whatsapp_messages?select=id&direction=eq.inbound"),
    ]);
  const leads = conversationResult.rows;

  // Quality rating, messaging limit, and the display number live at Meta, not in our
  // database. Cached briefly so the overview does not hit the Graph API on every load.
  const phoneResult = await fetchWhatsAppPhoneNumbers({ revalidateSeconds: 300 });
  const senderNumber = phoneResult.ok ? findConfiguredWhatsAppSender(phoneResult.phoneNumbers) : null;

  const metrics = buildWhatsAppOverviewMetrics({
    leads,
    contacts,
    messagesSent,
    messagesReceived,
    senderConnected: sender.senderConnected,
  });

  const series = buildWhatsAppActivitySeries({ messages: activityMessages, days: activityDays, now });
  const activityMax = getWhatsAppActivityMax(series);
  const sentGeometry = buildWhatsAppChartGeometry(
    series.map((point) => point.sent),
    { width: CHART_WIDTH, height: CHART_HEIGHT, max: activityMax },
  );
  const receivedGeometry = buildWhatsAppChartGeometry(
    series.map((point) => point.received),
    { width: CHART_WIDTH, height: CHART_HEIGHT, max: activityMax },
  );
  const hasActivity = activityMax > 0;
  const needsYou = leads.filter((lead) => lead.human_review_required);
  const recentConversations = leads.slice(0, 6);

  // Ambient counts live beside the title in mono, so the page still answers
  // "how are we doing" without promoting any number to a hero metric.
  const ambient = [
    { label: "Conv", value: metrics.conversations },
    { label: "Open", value: metrics.openConversations },
    { label: "Sent", value: metrics.messagesSent },
    { label: "Rec", value: metrics.messagesReceived },
    { label: "Hot", value: metrics.hotLeads },
  ];

  const configRows = [
    { label: "Sender credentials", ok: sender.senderConnected, okText: "Connected", badText: "Not configured" },
    { label: "Webhook verify token", ok: sender.webhookVerifyConfigured, okText: "Configured", badText: "Missing" },
    { label: "Signature app secret", ok: sender.appSecretConfigured, okText: "Configured", badText: "Missing" },
  ];

  return (
    <div className="wg-rise px-4 py-5 sm:px-6 sm:py-6">
      {/* Ambient counts beside the top-bar title: the page still answers
          "how are we doing" without promoting any number to a hero metric. */}
      <div className="flex justify-end">
        <p className="font-mono text-[0.6875rem] uppercase tracking-[.08em] tabular-nums text-ink-faint">
          {ambient.map((item, index) => (
            <span key={item.label}>
              {index > 0 ? (
                <span aria-hidden="true" className="mx-1.5 text-rule-strong">
                  ·
                </span>
              ) : null}
              {item.label} {formatWhatsAppMetric(item.value)}
            </span>
          ))}
        </p>
      </div>

      {conversationResult.ok ? null : (
        <div
          role="alert"
          className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700"
        >
          <span>Conversations could not be loaded — the queue below may be incomplete.</span>
          <Link
            href="/admin/whatsapp/"
            className="font-mono text-[0.6875rem] uppercase tracking-[.08em] underline underline-offset-4"
          >
            Retry
          </Link>
        </div>
      )}

      {/* The page opens on the queue, not on numbers. */}
      <section aria-labelledby="needs-you-heading" className="mt-4 rounded-xl border border-rule bg-paper-sunk p-3 sm:p-4">
        <div className="flex items-center justify-between gap-3 px-1">
          <h2 id="needs-you-heading" className="text-[0.8125rem] font-semibold text-ink">
            Needs you
          </h2>
          <span
            className={
              needsYou.length
                ? `${STATE_WORD} bg-brass-tint text-[#4a3410]`
                : `${STATE_WORD} text-ink-faint`
            }
          >
            {formatWhatsAppMetric(needsYou.length)} {needsYou.length === 1 ? "thread" : "threads"}
          </span>
        </div>
        {needsYou.length ? (
          <ul className="mt-2">
            {needsYou.map((lead) => (
              <ConversationRow key={lead.id} lead={lead} now={now} accent />
            ))}
          </ul>
        ) : (
          <p className="mt-2 rounded-lg border border-dashed border-rule-strong px-4 py-6 text-center text-xs text-ink-faint">
            Queue clear — nothing needs you right now.
          </p>
        )}
      </section>

      <section aria-labelledby="recent-heading" className="mt-4 rounded-xl border border-rule bg-paper-raised p-3 sm:p-4">
        <div className="flex items-center justify-between gap-3 px-1">
          <h2 id="recent-heading" className="text-[0.8125rem] font-semibold text-ink">
            Recent conversations
          </h2>
          <Link
            href="/admin/whatsapp/conversations/"
            className="text-xs font-medium text-brass underline decoration-brass/30 underline-offset-4 hover:text-brass-tint"
          >
            View all
          </Link>
        </div>
        {recentConversations.length ? (
          <ul className="mt-2">
            {recentConversations.map((lead) => (
              <ConversationRow key={lead.id} lead={lead} now={now} />
            ))}
          </ul>
        ) : (
          <p className="mt-2 rounded-lg border border-dashed border-rule-strong px-4 py-8 text-center text-sm text-ink-faint">
            No WhatsApp conversations stored yet.
          </p>
        )}
      </section>

      {/* System health is checked once, so it sits below the fold and stays quiet. */}
      <div className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,1.6fr)_minmax(300px,1fr)]">
        <section className="min-w-0 rounded-xl border border-rule bg-paper-raised p-4 sm:p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-[0.8125rem] font-semibold text-ink">Messages performance</h2>
              <p className="mt-0.5 text-xs text-ink-faint">
                Sent vs received · last {activityDays} days (UTC)
              </p>
            </div>
            <div className="flex items-center gap-4 font-mono text-[0.6875rem] uppercase tracking-[.08em] text-ink-faint">
              <span className="inline-flex items-center gap-1.5">
                <span aria-hidden="true" className="h-0.5 w-4 rounded-full bg-ledger-bright" />
                Sent
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span aria-hidden="true" className="h-0.5 w-4 rounded-full bg-brass" />
                Received
              </span>
            </div>
          </div>

          {hasActivity ? (
            <>
              <div className="mt-4 overflow-x-auto">
                <svg
                  viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
                  className="h-44 w-full min-w-[420px]"
                  role="img"
                  aria-label={`Messages sent and received per day over the last ${activityDays} days. Peak of ${activityMax} messages in a day.`}
                >
                  {[0, 0.25, 0.5, 0.75, 1].map((fraction) => (
                    <line
                      key={fraction}
                      x1={0}
                      x2={CHART_WIDTH}
                      y1={CHART_HEIGHT * fraction}
                      y2={CHART_HEIGHT * fraction}
                      stroke="currentColor"
                      strokeWidth={1}
                      className="text-rule"
                    />
                  ))}
                  <path d={receivedGeometry.area} className="fill-brass/10" />
                  <path d={sentGeometry.area} className="fill-ledger-bright/10" />
                  <path
                    d={receivedGeometry.line}
                    fill="none"
                    strokeWidth={2.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="stroke-brass"
                  />
                  <path
                    d={sentGeometry.line}
                    fill="none"
                    strokeWidth={2.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="stroke-ledger-bright"
                  />
                  {receivedGeometry.last ? (
                    <circle cx={receivedGeometry.last.x} cy={receivedGeometry.last.y} r={4} className="fill-brass" />
                  ) : null}
                  {sentGeometry.last ? (
                    <circle
                      cx={sentGeometry.last.x}
                      cy={sentGeometry.last.y}
                      r={4}
                      className="fill-ledger-bright"
                    />
                  ) : null}
                </svg>
              </div>
              <div className="mt-2 flex justify-between font-mono text-[0.6875rem] tabular-nums text-ink-faint">
                <span>{series[0]?.label}</span>
                <span>{series[Math.floor(series.length / 2)]?.label}</span>
                <span>{series[series.length - 1]?.label}</span>
              </div>
              <p className="mt-3 text-xs text-ink-faint">
                Peak day: {activityMax} message{activityMax === 1 ? "" : "s"}
              </p>
            </>
          ) : (
            <div className="mt-4 rounded-lg border border-dashed border-rule-strong px-4 py-12 text-center">
              <p className="text-sm text-ink-soft">No messages in the last {activityDays} days.</p>
              <p className="mt-1 text-xs text-ink-faint">
                This chart fills in from stored WhatsApp messages as conversations come in.
              </p>
            </div>
          )}
        </section>

        <section className="min-w-0 rounded-xl border border-rule bg-paper-raised p-4 sm:p-5">
          <h2 className="text-[0.8125rem] font-semibold text-ink">Integration status</h2>
          <p className="mt-0.5 text-xs text-ink-faint">Read from server configuration</p>

          <dl className="mt-3">
            {configRows.map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between gap-3 border-t border-rule py-2.5 text-sm first:border-t-0"
              >
                <dt className="text-ink-faint">{row.label}</dt>
                <dd
                  className={
                    row.ok
                      ? `${STATE_WORD} text-brass`
                      : `${STATE_WORD} text-ink-faint`
                  }
                >
                  <span
                    aria-hidden="true"
                    className={
                      row.ok
                        ? "h-2 w-2 rounded-full bg-brass shadow-[0_0_0_3px_rgba(184,155,98,.12)]"
                        : "h-2 w-2 rounded-full border border-rule-strong bg-transparent"
                    }
                  />
                  {row.ok ? row.okText : row.badText}
                </dd>
              </div>
            ))}
            <div className="flex items-center justify-between gap-3 border-t border-rule py-2.5 text-sm">
              <dt className="text-ink-faint">Graph API version</dt>
              <dd className="font-mono text-xs text-ink">{sender.graphApiVersion}</dd>
            </div>
            <div className="flex items-center justify-between gap-3 border-t border-rule py-2.5 text-sm">
              <dt className="text-ink-faint">Last activity</dt>
              <dd className="font-mono text-xs tabular-nums text-ink">
                {formatRelative(metrics.lastActivityAt, now)}
              </dd>
            </div>

            {/* Live from Meta. Absent only when the Graph API is unreachable. */}
            {senderNumber ? (
              <>
                <div className="flex items-center justify-between gap-3 border-t border-rule py-2.5 text-sm">
                  <dt className="text-ink-faint">Sender number</dt>
                  <dd className="font-mono text-xs text-ink">
                    {senderNumber.displayPhoneNumber || "—"}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3 border-t border-rule py-2.5 text-sm">
                  <dt className="text-ink-faint">Quality rating</dt>
                  <dd
                    className={`font-medium ${
                      senderNumber.qualityRating === "GREEN"
                        ? "text-brass"
                        : senderNumber.qualityRating === "RED"
                          ? "text-rose-700"
                          : "text-ink"
                    }`}
                  >
                    {describeWhatsAppQuality(senderNumber.qualityRating)}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3 border-t border-rule py-2.5 text-sm">
                  <dt className="flex-none text-ink-faint">Messaging limit</dt>
                  <dd className="min-w-0 text-right text-ink">
                    {describeWhatsAppMessagingTier(senderNumber.messagingLimitTier) || "—"}
                  </dd>
                </div>
              </>
            ) : null}
          </dl>

          <Link
            href="/admin/whatsapp/phone-numbers/"
            className="mt-3 inline-flex text-xs font-medium text-brass underline decoration-brass/30 underline-offset-4 hover:text-brass-tint"
          >
            {senderNumber ? "All phone number details" : "Check phone number status"}
          </Link>
        </section>
      </div>
    </div>
  );
}

export default function WhatsAppOverviewPage() {
  return (
    <Suspense fallback={<OverviewSkeleton />}>
      <OverviewContent />
    </Suspense>
  );
}
