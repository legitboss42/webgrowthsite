"use client";

import { useState } from "react";
import { aiSetupFaqs, type AiSetupFaq } from "@/lib/ai-setup-faqs";

export type { AiSetupFaq };
export { aiSetupFaqs };

/* The six FAQ items from the approved comp, verbatim. The data lives in a
   server-safe module so the page can build the FAQPage JSON-LD schema on
   the server; the island SSRs every question and answer (closed answers
   stay in the DOM behind the hidden attribute), item 0 open is the frozen
   comp state, and the island only toggles which item is open after
   hydration. */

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
                <div
                  hidden={!open}
                  className="border-t border-white/[0.07] px-5 pb-5 pt-3 text-sm leading-relaxed text-[#A9B4C6] sm:px-6"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}