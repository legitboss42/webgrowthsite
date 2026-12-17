"use client";

import { useState } from "react";
import Link from "next/link";
import { caseStages } from "@/lib/portfolio-data";

/* Interactive case-study stage from the approved portfolio comp (mockup 05).
   Server-rendered first paint is the frozen comp state: the J Luxe tab, its
   url pill, badge, title, description, beam nodes, and proof note. The island
   only swaps stage content after hydration; the beam trace and tab chrome are
   pure CSS motion with reduced-motion fallbacks in globals.css. */

const activeTab =
  "rounded-lg border border-[#DEC48E]/50 bg-[#132E4D] px-3 py-1.5 text-xs font-medium text-[#DEC48E] transition";
const idleTab =
  "rounded-lg border border-transparent bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-[#A9B4C6] transition hover:text-[#F4F6F9]";

export default function CaseStage() {
  const [stage, setStage] = useState(0);
  const current = caseStages[stage];

  return (
    <div className="studio-glass border-beam overflow-hidden rounded-2xl shadow-[0_36px_90px_-24px_rgba(0,0,0,0.96)]">
      {/* Miniature browser chrome */}
      <div className="flex items-center justify-between gap-3 border-b border-[#B89B62]/20 bg-[#0A0F18] px-4 py-3">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#DEC48E]/80" />
        </div>
        <div className="truncate rounded-md border border-white/10 bg-[#05070A] px-3 py-1 font-mono text-[10.5px] text-[#DEC48E]">
          {current.url}
        </div>
        <span className="shrink-0 rounded-full border border-[#DEC48E]/40 bg-[#B89B62]/20 px-2 py-0.5 font-mono text-[9.5px] text-[#DEC48E]">
          {current.badge}
        </span>
      </div>

      {/* Stage tabs */}
      <div
        role="tablist"
        aria-label="Case study stages"
        className="flex flex-wrap gap-2 border-b border-white/[0.06] bg-[#05070A]/80 px-4 pb-2.5 pt-3"
      >
        {caseStages.map((item, index) => (
          <button
            key={item.tab}
            type="button"
            role="tab"
            aria-selected={index === stage}
            className={index === stage ? activeTab : idleTab}
            onClick={() => setStage(index)}
          >
            {item.tab}
          </button>
        ))}
      </div>

      {/* Stage body with the animated beam workflow trace */}
      <div className="space-y-5 bg-[#070B12] p-5 sm:p-6">
        <div>
          <h2 className="font-display text-xl font-bold text-[#F4F6F9] sm:text-2xl">
            {current.title}
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-[#A9B4C6] sm:text-sm">
            {current.description}
          </p>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#05070A] p-4">
          <span className="mb-3 block font-mono text-[9.5px] uppercase tracking-wider text-[#B89B62]">
            Delivered Architecture Flow
          </span>
          <div className="relative grid grid-cols-1 items-center gap-3 sm:grid-cols-3">
            <svg
              className="pointer-events-none absolute inset-0 hidden h-full w-full sm:block"
              viewBox="0 0 600 60"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="portfolio-stage-beam" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#132E4D" stopOpacity="0" />
                  <stop offset="50%" stopColor="#DEC48E" stopOpacity="1" />
                  <stop offset="100%" stopColor="#B89B62" stopOpacity="0" />
                </linearGradient>
              </defs>
              <line x1="160" y1="30" x2="440" y2="30" stroke="rgba(184,155,98,0.22)" strokeWidth="1.5" />
              <line
                x1="160"
                y1="30"
                x2="440"
                y2="30"
                stroke="url(#portfolio-stage-beam)"
                strokeWidth="2.5"
                className="beam-pulse"
              />
            </svg>
            <div className="relative z-10 rounded-xl border border-[#B89B62]/30 bg-[#0F1622] px-3 py-2.5 text-center font-mono text-[11px] text-[#F4F6F9]">
              {current.nodes[0]}
            </div>
            <div className="relative z-10 rounded-xl border border-[#DEC48E]/55 bg-[#132E4D] px-3 py-2.5 text-center font-mono text-[11px] text-[#DEC48E]">
              {current.nodes[1]}
            </div>
            <div className="relative z-10 rounded-xl border border-[#B89B62]/30 bg-[#0F1622] px-3 py-2.5 text-center font-mono text-[11px] text-[#F4F6F9]">
              {current.nodes[2]}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-2">
          <span className="font-mono text-[11px] text-[#DEC48E]">{current.proof}</span>
          {current.link.external ? (
            <a
              href={current.link.href}
              target="_blank"
              rel="noopener"
              className="font-mono text-xs text-[#F4F6F9] transition hover:text-[#DEC48E]"
            >
              {current.link.label}
            </a>
          ) : (
            <Link
              href={current.link.href}
              className="font-mono text-xs text-[#F4F6F9] transition hover:text-[#DEC48E]"
            >
              {current.link.label}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}