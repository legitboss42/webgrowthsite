"use client";

import { useState } from "react";

export type AiSetupFaq = { question: string; answer: string };

/* The six FAQ items from the approved comp, verbatim, exported so the
   page can build the FAQPage JSON-LD schema. Item 0 open is the frozen
   comp state; the island only toggles which item is open after
   hydration, and every question and answer is in the server HTML. */
export const aiSetupFaqs: AiSetupFaq[] = [
  {
    question: "Do I need technical skills or an IT team to use AI in my business?",
    answer:
      "No. Web Growth handles the architecture, integration, testing, and plain-English handover so non-technical owners and staff can approve drafts, check bookings, and review leads without touching code.",
  },
  {
    question: "Will AI send messages or quotes to customers without my approval?",
    answer:
      "No. We design every setup with human-in-the-loop guardrails. Routine FAQs and open booking links follow your approved rules, while custom quotes, sensitive replies, and exceptions pause for your sign-off.",
  },
  {
    question: "Who owns the AI workflows, prompts, and customer data?",
    answer:
      "You own everything. Every workflow, prompt, CRM table, and API key is configured directly inside your business accounts. If you ever stop working with us, your systems keep running.",
  },
  {
    question: "How much do ongoing AI API and tool costs usually run?",
    answer:
      "Because we use deterministic rule filters first for greetings, hours, and fixed FAQs, small businesses typically keep monthly AI API usage very lean. You pay AI providers directly at their published rates with zero markup from us.",
  },
  {
    question: "Can I start with just one workflow like WhatsApp lead replies or bookings?",
    answer:
      "Yes. Starting with one high-friction bottleneck (such as WhatsApp lead capture, 24/7 booking sync, or inbox triage) is the fastest, lowest-risk way to see real value before expanding.",
  },
  {
    question: "How is AI Setup different from the Web Growth Automation platform (/automation/)?",
    answer:
      "AI Setup for Businesses is a custom, done-for-you implementation service built around your existing tools and processes. The Web Growth Automation platform (/automation/) is a separate self-serve software product currently in waitlist.",
  },
];

export default function AiSetupFaq() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section id="faq" className="wg-reveal py-20 lg:py-24">
      <div className="gold-divider mx-auto mb-16 max-w-7xl" />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B89B62]">FAQ</span>
        <h2 className="mt-3 font-display text-3xl font-bold text-[#F4F6F9] sm:text-4xl">
          Common Questions About Setting Up AI in Your Business
        </h2>
        <div className="mt-8 space-y-3">
          {aiSetupFaqs.map((item, i) => {
            const open = i === openIdx;
            return (
              <div
                key={item.question}
                className={`studio-glass rounded-2xl border ${open ? "border-[#DEC48E]/50" : "border-white/[0.08]"}`}
              >
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
                  aria-expanded={open}
                  onClick={() => setOpenIdx(open ? -1 : i)}
                >
                  <span className="font-display text-sm font-semibold text-[#F4F6F9] sm:text-base">
                    {item.question}
                  </span>
                  <span className="shrink-0 font-mono text-sm text-[#DEC48E]">{open ? "-" : "+"}</span>
                </button>
                {open ? (
                  <div className="border-t border-white/[0.07] px-5 pb-5 pt-3 text-sm leading-relaxed text-[#A9B4C6] sm:px-6">
                    {item.answer}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}