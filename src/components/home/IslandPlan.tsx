"use client";

import { useEffect } from "react";

/* Section 2 island: starter AI plan selector. Ported from mockup 01's
   "STARTER AI PLAN SELECTOR" block. The server renders scenario 0; this
   island only swaps the recommendation panel and card states on click. */

const scenarios = [
  {
    workflow: "WhatsApp and Website AI Enquiry Assistant",
    scope:
      "1 to 2 weeks including knowledge grounding, WhatsApp Business setup, and live testing.",
    guardrail:
      "Answers strictly from your approved pricing ranges and FAQs, escalating custom quotes to you immediately.",
  },
  {
    workflow: "24/7 AI Booking and Calendar Sync",
    scope:
      "1 week connecting website booking pages, Google or Outlook Calendar, and automated reminders.",
    guardrail:
      "Only books inside hours you explicitly open and never overrides manual calendar blocks.",
  },
  {
    workflow: "Automated CRM Lead Capture and Follow Up",
    scope:
      "1 to 2 weeks wiring website forms, CRM pipelines, contact tagging, and follow up drafts.",
    guardrail:
      "Logs leads automatically while keeping sensitive proposals and discounting behind human approval.",
  },
  {
    workflow: "Content to Social and Reporting Automation",
    scope:
      "2 weeks turning your published guides into scheduled social posts and weekly owner reports.",
    guardrail:
      "Every post and report draft requires your one tap approval before it reaches an audience.",
  },
];

const CARD_ON =
  "scenario-card studio-glass rounded-2xl p-5 text-left transition border-[#DEC48E]/60 hover:border-[#DEC48E]/70";
const CARD_OFF =
  "scenario-card studio-glass rounded-2xl p-5 text-left transition hover:border-[#DEC48E]/50";
const TAG_ON = "font-mono text-[10.5px] text-[#DEC48E]";
const TAG_OFF = "font-mono text-[10.5px] text-[#A9B4C6]";

export default function IslandPlan() {
  useEffect(() => {
    const box = document.getElementById("starterPlanBox");
    const cards = Array.from(document.querySelectorAll<HTMLElement>("[data-scenario]"));
    if (!box || cards.length === 0) return;

    const render = (idx: number) => {
      const s = scenarios[idx];
      if (!s) return;
      cards.forEach((c, i) => {
        const on = i === idx;
        c.className = on ? CARD_ON : CARD_OFF;
        const tag = c.querySelector("span");
        if (tag) tag.className = on ? TAG_ON : TAG_OFF;
      });
      box.innerHTML =
        '<div class="fade-slide-in grid grid-cols-1 items-center gap-6 lg:grid-cols-12">' +
        '<div class="space-y-4 lg:col-span-8">' +
        "<div>" +
        '<span class="font-mono text-[10.5px] uppercase tracking-wider text-[#DEC48E]">Recommended Starter AI Plan</span>' +
        '<h3 class="mt-1 font-display text-xl font-bold text-[#F4F6F9] sm:text-2xl">' +
        s.workflow +
        "</h3>" +
        "</div>" +
        '<div class="grid grid-cols-1 gap-3.5 sm:grid-cols-2">' +
        '<div class="rounded-xl border border-white/[0.08] bg-[#05070A] p-4">' +
        '<span class="block font-mono text-[10px] uppercase text-[#B89B62]">Expected Setup Scope</span>' +
        '<p class="mt-1.5 text-xs leading-relaxed text-[#A9B4C6]">' +
        s.scope +
        "</p>" +
        "</div>" +
        '<div class="rounded-xl border border-white/[0.08] bg-[#05070A] p-4">' +
        '<span class="block font-mono text-[10px] uppercase text-[#B89B62]">Human Approval Guardrail</span>' +
        '<p class="mt-1.5 text-xs leading-relaxed text-[#A9B4C6]">' +
        s.guardrail +
        "</p>" +
        "</div>" +
        "</div>" +
        "</div>" +
        '<div class="flex flex-col justify-center lg:col-span-4">' +
        '<a href="/services/ai-setup-for-businesses/" class="btn-gold inline-flex items-center justify-center rounded-xl px-5 py-3.5 text-center text-sm font-semibold">Explore AI Setup for Businesses -&gt;</a>' +
        '<span class="mt-2 text-center font-mono text-[10px] text-[#A9B4C6]">Full ownership of all accounts and workflows.</span>' +
        "</div>" +
        "</div>";
    };

    const onClick = (e: Event) => {
      const card = (e.target as HTMLElement).closest<HTMLElement>("[data-scenario]");
      if (!card) return;
      render(Number(card.dataset.scenario));
    };

    const container = box.closest("section") ?? document;
    container.addEventListener("click", onClick);
    return () => container.removeEventListener("click", onClick);
  }, []);

  return null;
}