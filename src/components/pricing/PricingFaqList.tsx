"use client";

import { useState } from "react";
import { pricingFaqs } from "@/lib/pricing-faqs";

export type { PricingFaq } from "@/lib/pricing-faqs";

/* The four pricing and ownership FAQs from the approved comp, verbatim.
   The data lives in a server-safe module so the page can build the
   FAQPage JSON-LD on the server; the accordion island SSRs every question
   and answer (closed answers stay in the DOM behind the hidden attribute)
   with the first item open, the comp's frozen state. */

export default function PricingFaqList() {
  const [open, setOpen] = useState(0);

  return (
    <div className="mt-8 space-y-3">
      {pricingFaqs.map((item, i) => {
        const isOpen = i === open;
        return (
          <div
            key={item.question}
            className={`studio-glass rounded-2xl border ${isOpen ? "border-[#DEC48E]/50" : "border-white/[0.08]"}`}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
              onClick={() => setOpen(isOpen ? -1 : i)}
            >
              <span className="font-display text-sm font-semibold text-[#F4F6F9] sm:text-base">
                {item.question}
              </span>
              <span className="shrink-0 font-mono text-sm text-[#DEC48E]">
                {isOpen ? "-" : "+"}
              </span>
            </button>
            <div
              hidden={!isOpen}
              className="border-t border-white/[0.07] px-5 pt-3 pb-5 text-sm leading-relaxed text-[#A9B4C6] sm:px-6"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}