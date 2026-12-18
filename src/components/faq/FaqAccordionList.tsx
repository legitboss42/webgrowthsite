"use client";

import Link from "next/link";
import { useFaqStudio } from "@/components/faq/FaqStudioProvider";

/* The complete crawlable FAQ accordion (comp section 08.2). The server
   render SSRs all fourteen questions and answers with the comp's frozen
   open state (items 0, 8, 9 open); closed answers stay in the DOM behind
   the hidden attribute so crawlers see every pair, the same discipline
   as the pricing FAQ island. The empty state renders hidden and appears
   only when a search or filter matches nothing. */

export default function FaqAccordionList() {
  const { visible, isOpen, toggle } = useFaqStudio();

  return (
    <>
      <div className="space-y-3">
        {visible.map(({ item, idx }) => {
          const open = isOpen(idx);
          return (
            <div
              key={item.question}
              className={`studio-glass rounded-2xl border ${
                open ? "border-[#DEC48E]/50" : "border-white/[0.08]"
              }`}
            >
              <button
                type="button"
                aria-expanded={open}
                className="flex w-full items-start justify-between gap-4 px-5 py-4 text-left sm:px-6"
                onClick={() => toggle(idx)}
              >
                <span className="space-y-1">
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-[#B89B62]">
                    {item.catLabel}
                  </span>
                  <span className="block font-display text-sm font-semibold text-[#F4F6F9] sm:text-base">
                    {item.question}
                  </span>
                </span>
                <span className="mt-1 shrink-0 font-mono text-base text-[#DEC48E]">
                  {open ? "-" : "+"}
                </span>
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

      <div
        hidden={visible.length > 0}
        className="studio-glass mt-3 space-y-3 rounded-2xl p-8 text-center"
      >
        <p className="font-display text-lg font-bold text-[#F4F6F9]">
          No matching FAQ found.
        </p>
        <p className="text-sm text-[#A9B4C6]">
          Send your exact question directly to Web Growth via email or
          WhatsApp and get a straight answer.
        </p>
        <Link
          href="/contact/"
          className="btn-gold inline-flex px-5 py-2.5 text-xs font-semibold"
        >
          Ask Us Directly -&gt;
        </Link>
      </div>
    </>
  );
}