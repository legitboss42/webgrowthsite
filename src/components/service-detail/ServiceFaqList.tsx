"use client";

import { useState } from "react";
import type { ServiceFaq } from "@/lib/service-detail-data";

/* The service FAQ accordion (comp section 09.5). The server render SSRs
   every question and answer with the comp's frozen open state (item 0
   open); closed answers stay in the DOM behind the hidden attribute so
   crawlers and the FAQPage JSON-LD never drift from the visible copy.
   The same discipline as the shipped FAQ and pricing islands. */

export default function ServiceFaqList({ faqs }: { faqs: ServiceFaq[] }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="space-y-3">
      {faqs.map((item, idx) => {
        const isOpen = idx === open;
        return (
          <div
            key={item.question}
            className={`studio-glass rounded-2xl border ${
              isOpen ? "border-[#DEC48E]/50" : "border-white/[0.08]"
            }`}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              className="wg-focus flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
              onClick={() => setOpen(isOpen ? -1 : idx)}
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
              className="border-t border-white/[0.07] px-5 pb-5 pt-3 text-sm leading-relaxed text-[#A9B4C6] sm:px-6"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}