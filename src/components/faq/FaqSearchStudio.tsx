"use client";

import { useFaqStudio } from "@/components/faq/FaqStudioProvider";
import { faqCategories } from "@/lib/faq-data";

/* The comp's Search & Quick-Jump Control Card (right hero column).
   Fully client-side filtering engine: search matches question, answer,
   and category label; the count badge, category pills, and Expand All
   button drive the shared provider state that the accordion list reads. */

const activePill =
  "rounded-lg border border-[#DEC48E]/50 bg-[#132E4D] px-3 py-1.5 text-xs font-semibold text-[#DEC48E]";
const idlePill =
  "rounded-lg border border-white/10 bg-[#05070A] px-3 py-1.5 text-xs font-medium text-[#A9B4C6] hover:text-[#F4F6F9]";

export default function FaqSearchStudio() {
  const {
    query,
    setQuery,
    category,
    setCategory,
    allExpanded,
    toggleAllExpanded,
    visible,
  } = useFaqStudio();

  const count = visible.length;

  return (
    <div className="studio-glass border-beam space-y-5 rounded-2xl p-6">
      <div className="flex items-center justify-between gap-2">
        <span className="font-display text-base font-bold text-[#F4F6F9]">
          Search Questions Instantly
        </span>
        <span className="rounded-full border border-[#DEC48E]/40 bg-[#132E4D] px-2.5 py-0.5 font-mono text-[11px] text-[#DEC48E]">
          {count} {count === 1 ? "Answer" : "Answers"}
        </span>
      </div>

      <div className="relative">
        <label className="sr-only" htmlFor="faq-search">
          Search the frequently asked questions
        </label>
        <input
          id="faq-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search e.g. timeline, ownership, WhatsApp AI, API cost, refund..."
          className="w-full rounded-xl border border-[#B89B62]/35 bg-[#05070A] py-3.5 pl-4 pr-10 text-sm text-[#F4F6F9] placeholder-[#A9B4C6] focus:border-[#DEC48E] focus:outline-none"
        />
        <svg
          className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B89B62]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          aria-pressed={category === "all"}
          className={category === "all" ? activePill : idlePill}
          onClick={() => setCategory("all")}
        >
          All Topics
        </button>
        {faqCategories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            aria-pressed={category === cat.id}
            className={category === cat.id ? activePill : idlePill}
            onClick={() => setCategory(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-white/[0.08] pt-3 text-xs">
        <span className="font-mono text-[#A9B4C6]">
          Timeline policy synced with /pricing/
        </span>
        <button
          type="button"
          className="whitespace-nowrap font-mono text-[#DEC48E] hover:underline"
          onClick={toggleAllExpanded}
        >
          {allExpanded ? "Collapse All" : "Expand All"}
        </button>
      </div>
    </div>
  );
}