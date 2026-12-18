"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import TurnstileWidget from "@/components/TurnstileWidget";
import { trackEvent } from "@/lib/analytics";
import { buildWhatsAppUrl } from "@/lib/site";
import {
  buildRecommendation,
  buildTriageWhatsAppMessage,
  contactBottleneckOptions,
  contactFocusOptions,
  initialBottleneck,
  initialFocus,
  initialRecommendation,
  type ContactBottleneck,
  type ContactFocus,
} from "@/lib/contact-data";

/* The comp's triage & enquiry studio as a client island. First paint is the
   frozen comp state: AI Setup focus, Slow WhatsApp bottleneck, and the
   selection-derived recommendation line the comp's triage JS renders on
   load. Submitting posts to the existing
   /api/forms/notify endpoint (same contract as the legacy contact form:
   Turnstile token, honeypot, structured fields) and confirms inline; the
   WhatsApp button deep-links with the current selections. No alert(). */

type Status = "idle" | "sending" | "success" | "error";

const focusActive =
  "rounded-xl border border-[#DEC48E]/60 bg-[#132E4D] px-4 py-3 text-left text-xs font-semibold text-[#DEC48E] transition";
const focusIdle =
  "rounded-xl border border-white/10 bg-[#0A0F18] px-4 py-3 text-left text-xs font-semibold text-[#A9B4C6] transition hover:border-[#B89B62]/50";
const bottleActive =
  "rounded-xl border border-[#DEC48E]/50 bg-[#132E4D]/75 px-4 py-2.5 text-left text-xs text-[#F4F6F9] transition";
const bottleIdle =
  "rounded-xl border border-white/10 bg-[#0A0F18] px-4 py-2.5 text-left text-xs text-[#A9B4C6] transition hover:border-[#B89B62]/50";
const fieldClass =
  "w-full rounded-xl border border-white/15 bg-[#05070A] px-4 py-3 text-xs text-[#F4F6F9] placeholder-[#A9B4C6] focus:border-[#DEC48E] focus:outline-none sm:text-sm";

export default function TriageStudio() {
  const router = useRouter();
  const [focus, setFocus] = useState<ContactFocus>(initialFocus);
  const [bottleneck, setBottleneck] = useState<ContactBottleneck>(
    initialBottleneck
  );
  const [recommendation, setRecommendation] = useState(initialRecommendation);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [notes, setNotes] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const [status, setStatus] = useState<Status>("idle");
  const [statusMsg, setStatusMsg] = useState("");

  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";
  const isTurnstileEnabled = Boolean(turnstileSiteKey);

  const selectFocus = (next: ContactFocus) => {
    setFocus(next);
    setRecommendation(buildRecommendation(next, bottleneck));
  };

  const selectBottleneck = (next: ContactBottleneck) => {
    setBottleneck(next);
    setRecommendation(buildRecommendation(focus, next));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    if (!name.trim() || !email.trim()) {
      setStatus("error");
      setStatusMsg("Please add your name and work email before sending.");
      return;
    }

    if (isTurnstileEnabled && !turnstileToken) {
      setStatus("error");
      setStatusMsg("Please complete the spam check and try again.");
      return;
    }

    setStatus("sending");
    setStatusMsg("");

    try {
      const response = await fetch("/api/forms/notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: "website_review_request",
          subject: `Website Review Request - ${focus}`,
          turnstileToken: turnstileToken || undefined,
          companyWebsite: honeypot || undefined,
          fields: {
            name,
            email,
            website_url: websiteUrl || undefined,
            help_needed: focus,
            main_issue: bottleneck,
            message: notes || undefined,
            page_path: "/contact/",
          },
        }),
      });

      const data = (await response.json().catch(() => null)) as
        | { error?: string; ok?: boolean; delivery?: string }
        | null;

      if (!response.ok) {
        setStatus("error");
        setStatusMsg(
          data?.error || "Could not send your request right now. Please try again."
        );
        setTurnstileResetKey((current) => current + 1);
        return;
      }

      setStatus("success");
      setStatusMsg(
        data?.delivery === "setup_required"
          ? "Request accepted. Direct email delivery is still being connected, so WhatsApp is the fastest backup path right now."
          : "Request received. Redirecting..."
      );

      trackEvent("generate_lead", {
        form_name: "website_review_request",
        help_needed: focus,
        main_issue: bottleneck,
        page_path: "/contact/",
      });

      setTurnstileResetKey((current) => current + 1);

      window.setTimeout(() => {
        router.push(
          data?.delivery === "setup_required"
            ? "/thank-you/?delivery=setup-required"
            : "/thank-you/"
        );
      }, 700);
    } catch {
      setStatus("error");
      setStatusMsg("Network error. Please try again.");
      setTurnstileResetKey((current) => current + 1);
    }
  };

  return (
    <div className="studio-glass border-beam space-y-6 rounded-3xl p-5 shadow-[0_36px_90px_-24px_rgba(0,0,0,0.96)] sm:p-8">
      {/* Step 1: pick focus */}
      <fieldset>
        <legend className="mb-2.5 block font-mono text-[10.5px] uppercase tracking-wider text-[#DEC48E]">
          Step 1: What is your primary focus?
        </legend>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {contactFocusOptions.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={focus === option}
              className={focus === option ? focusActive : focusIdle}
              onClick={() => selectFocus(option)}
            >
              {option}
            </button>
          ))}
        </div>
      </fieldset>

      {/* Step 2: pick bottleneck */}
      <fieldset>
        <legend className="mb-2.5 block font-mono text-[10.5px] uppercase tracking-wider text-[#DEC48E]">
          Step 2: What is your biggest bottleneck right now?
        </legend>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {contactBottleneckOptions.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={bottleneck === option}
              className={bottleneck === option ? bottleActive : bottleIdle}
              onClick={() => selectBottleneck(option)}
            >
              {option}
            </button>
          ))}
        </div>
      </fieldset>

      {/* Instant recommended starting path */}
      <div className="rounded-2xl border border-[#B89B62]/35 bg-[#05070A] p-4">
        <span className="block font-mono text-[10px] uppercase tracking-wider text-[#DEC48E]">
          Recommended Starting Path
        </span>
        <p aria-live="polite" className="mt-1 text-xs leading-relaxed text-[#F4F6F9] sm:text-sm">
          {recommendation}
        </p>
      </div>

      {/* Step 3: enquiry form + pre-filled WhatsApp */}
      <form className="space-y-3.5" onSubmit={handleSubmit} noValidate>
        <span className="block font-mono text-[10.5px] uppercase tracking-wider text-[#DEC48E]">
          Step 3: Send Your Review Request
        </span>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <input
            type="text"
            required
            autoComplete="name"
            placeholder="Your Name"
            aria-label="Your Name"
            className={fieldClass}
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
          <input
            type="email"
            required
            autoComplete="email"
            placeholder="Work Email"
            aria-label="Work Email"
            className={fieldClass}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </div>
        <input
          type="text"
          inputMode="url"
          placeholder="Current Website URL (optional)"
          aria-label="Current Website URL (optional)"
          className={fieldClass}
          value={websiteUrl}
          onChange={(event) => setWebsiteUrl(event.target.value)}
        />
        <textarea
          rows={2}
          placeholder="Briefly describe what you want fixed or automated..."
          aria-label="Briefly describe what you want fixed or automated"
          className={fieldClass}
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
        />

        {/* Honeypot for automated traffic */}
        <div className="absolute left-[-9999px] top-[-9999px] h-px w-px overflow-hidden" aria-hidden="true">
          <label>
            Company Website
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(event) => setHoneypot(event.target.value)}
            />
          </label>
        </div>

        {isTurnstileEnabled ? (
          <TurnstileWidget
            action="website_review_request"
            onTokenChange={setTurnstileToken}
            resetKey={turnstileResetKey}
            theme="dark"
          />
        ) : null}

        <div className="flex flex-col gap-3 pt-1 sm:flex-row">
          <button
            type="submit"
            disabled={status === "sending"}
            className="btn-gold flex-1 rounded-xl px-6 py-3.5 text-sm font-semibold"
          >
            {status === "sending" ? "Sending..." : "Request Written Review ->"}
          </button>
          <a
            href={buildWhatsAppUrl(buildTriageWhatsAppMessage(focus, bottleneck))}
            target="_blank"
            rel="noopener"
            className="btn-glass inline-flex flex-1 items-center justify-center rounded-xl px-5 py-3.5 text-center text-sm font-semibold"
          >
            Send Pre-Filled WhatsApp
          </a>
        </div>

        {/* Inline confirmation (no alert()) */}
        <div
          role="status"
          aria-live="polite"
          className={
            status === "idle"
              ? "hidden"
              : status === "success"
                ? "rounded-xl border border-[#DEC48E]/50 bg-[#132E4D]/90 px-4 py-3 text-xs text-[#F4F6F9]"
                : status === "error"
                  ? "rounded-xl border border-[#B89B62]/50 bg-[#B89B62]/10 px-4 py-3 text-xs text-[#F4F6F9]"
                  : "rounded-xl border border-white/15 bg-[#0A0F18]/90 px-4 py-3 text-xs text-[#A9B4C6]"
          }
        >
          {statusMsg}
        </div>
      </form>
    </div>
  );
}