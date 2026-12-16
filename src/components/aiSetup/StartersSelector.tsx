"use client";

import Link from "next/link";
import { useState } from "react";

type BizType = {
  tag: string;
  label: string;
  drain: string;
  workflow: string;
  tools: string[];
  checkpoint: string;
};

/* The four business-model blueprints from the approved comp, verbatim.
   Index 0 (Clinics) is the frozen comp state and the server-rendered
   first paint; the island only swaps the blueprint after hydration. */
const bizTypes: BizType[] = [
  {
    tag: "01 / HEALTH & CARE",
    label: "Clinics, Salons & Wellness",
    drain:
      "Front desk staff answering repeated treatment price, location, and appointment availability messages late into the evening.",
    workflow: "WhatsApp & Website AI Booking Assistant with automated pre-visit reminders.",
    tools: ["WhatsApp Business", "Google Calendar", "Website Form", "CRM Sheet"],
    checkpoint:
      "Routine treatment FAQs and open slots confirm automatically; medical questions or custom packages escalate to your coordinator.",
  },
  {
    tag: "02 / B2B SERVICES",
    label: "Agencies & Consultants",
    drain:
      "Unstructured discovery enquiries sitting in Gmail/Outlook while senior staff manually chase budgets and schedule calls.",
    workflow: "Inbox Triage AI + Website Lead Qualifier synced with Calendar and CRM.",
    tools: ["Gmail / Outlook", "Website Form", "Google Calendar", "CRM Pipeline"],
    checkpoint:
      "AI sorts enquiries and drafts warm scope replies; every proposal and custom quote waits for partner sign-off.",
  },
  {
    tag: "03 / PROPERTY",
    label: "Real Estate & Property Teams",
    drain:
      "High-volume property viewing requests arriving across WhatsApp and social DMs without budget or location qualification.",
    workflow: "WhatsApp Lead Qualification AI + Inspection Booking Scheduler.",
    tools: ["WhatsApp Business", "Social Enquiries", "CRM", "Google Calendar"],
    checkpoint:
      "AI collects preferred area, budget range, and viewing time; agents approve final inspection schedules before dispatch.",
  },
  {
    tag: "04 / LOCAL TRADE",
    label: "Retail & Local Service Shops",
    drain:
      "Missed orders and delayed quotes when staff are busy serving walk-in customers or fulfilling deliveries.",
    workflow: "Rule-First Price List & Order Capture AI on WhatsApp and Website.",
    tools: ["WhatsApp Business", "Website", "Order Sheet / CRM", "Staff Alerts"],
    checkpoint:
      "Standard product availability and delivery zones answer instantly via rules; bulk or custom orders pause for owner approval.",
  },
];

export default function StartersSelector() {
  const [idx, setIdx] = useState(0);
  const item = bizTypes[idx];

  return (
    <div>
      <div className="mt-10 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4" role="tablist" aria-label="Business Type Selector">
        {bizTypes.map((biz, i) => {
          const on = i === idx;
          return (
            <button
              key={biz.tag}
              type="button"
              role="tab"
              aria-selected={on}
              className={
                on
                  ? "studio-glass rounded-2xl border-[#DEC48E]/60 p-4 text-left transition"
                  : "studio-glass rounded-2xl p-4 text-left transition hover:border-[#DEC48E]/50"
              }
              onClick={() => setIdx(i)}
            >
              <span className={`block font-mono text-[10px] ${on ? "text-[#DEC48E]" : "text-[#A9B4C6]"}`}>
                {biz.tag}
              </span>
              <span className="mt-1 block font-display text-sm font-bold text-[#F4F6F9] sm:text-base">
                {biz.label}
              </span>
            </button>
          );
        })}
      </div>

      <div className="studio-glass border-beam mt-6 rounded-3xl p-6 sm:p-8">
        <div key={idx} className="fade-slide-in grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            <div>
              <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#DEC48E]">
                Starter Blueprint / {item.label}
              </span>
              <h3 className="mt-1 font-display text-xl font-bold text-[#F4F6F9] sm:text-2xl">
                {item.workflow}
              </h3>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-white/[0.08] bg-[#05070A] p-4">
                <span className="block font-mono text-[10px] uppercase text-[#B89B62]">Top Time Drain</span>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A9B4C6] sm:text-sm">{item.drain}</p>
              </div>
              <div className="rounded-xl border border-white/[0.08] bg-[#05070A] p-4">
                <span className="block font-mono text-[10px] uppercase text-[#B89B62]">
                  Exact Human Approval Checkpoint
                </span>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A9B4C6] sm:text-sm">{item.checkpoint}</p>
              </div>
            </div>
          </div>
          <div className="space-y-4 rounded-2xl border border-[#B89B62]/25 bg-[#05070A] p-5 lg:col-span-4">
            <span className="block font-mono text-[10px] uppercase tracking-wider text-[#DEC48E]">
              Connected Tools
            </span>
            <div className="flex flex-wrap gap-2">
              {item.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-lg border border-[#B89B62]/30 bg-[#0D1E33] px-2.5 py-1 font-mono text-[11px] text-[#F4F6F9]"
                >
                  {tool}
                </span>
              ))}
            </div>
            <Link
              href="/contact?service=ai-setup"
              className="btn-gold inline-flex w-full items-center justify-center rounded-xl px-4 py-3 text-xs font-semibold"
            >
              Map This Workflow -&gt;
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}