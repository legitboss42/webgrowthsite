"use client";

import { useRef, useState } from "react";

/* Section 4 of the approved AI Setup comp: draggable structured vs ad-hoc
   comparison. Server-rendered default is the 50/50 split (the frozen comp
   state); the island only moves the clip divider after hydration. */
const snapButtons = [
  { pct: 12, label: "Show Ad-Hoc AI" },
  { pct: 50, label: "50/50 Split" },
  { pct: 88, label: "Show Web Growth Setup" },
];

const snapActive =
  "rounded-lg border border-[#DEC48E]/45 bg-[#132E4D] px-3 py-2 text-xs font-medium text-[#DEC48E] transition";
const snapIdle =
  "rounded-lg px-3 py-2 text-xs font-medium text-[#A9B4C6] transition hover:text-[#F4F6F9]";

const growthPoints = [
  {
    tag: "01 / BOTTLENECK FIRST",
    text: "Starts with your highest-friction daily task instead of chasing random AI tools.",
  },
  {
    tag: "02 / BRAND GROUNDED",
    text: "Grounded strictly in your real services, pricing ranges, and brand voice.",
  },
  {
    tag: "03 / NATIVE INTEGRATION",
    text: "Runs inside your existing WhatsApp, email, and calendar with zero copy-pasting.",
  },
  {
    tag: "04 / GUARDRAILS & HANDOVER",
    text: "Human approval on customer-facing exceptions plus documented handover your team uses.",
  },
];

const adHocPoints = [
  {
    tag: "01 / TOOL OVERLOAD",
    text: "Starting with random tools and subscriptions instead of fixing one business bottleneck.",
  },
  {
    tag: "02 / GENERIC ANSWERS",
    text: "Generic, off-brand replies that miss your real services and pricing boundaries.",
  },
  {
    tag: "03 / MANUAL COPY-PASTE",
    text: "Manual copy-pasting between chat tabs with no CRM logging or calendar sync.",
  },
  {
    tag: "04 / PRIVACY GAPS",
    text: "Unclear data privacy boundaries and no written guide for staff to follow.",
  },
];

export default function CompareSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const [pct, setPct] = useState(50);
  const [snap, setSnap] = useState<number | null>(50);

  const setClamped = (next: number) => {
    setPct(Math.max(4, Math.min(96, next)));
  };

  const updateFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    setClamped(((clientX - rect.left) / Math.max(1, rect.width)) * 100);
    setSnap(null);
  };

  return (
    <section id="compare" className="wg-reveal py-20 lg:py-24">
      <div className="gold-divider mx-auto mb-16 max-w-7xl" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B89B62]">
              STRUCTURED VS. AD-HOC
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#F4F6F9] sm:text-4xl">
              Trying AI Prompts Alone vs. Structured Business AI Setup
            </h2>
            <p className="mt-2 text-sm text-[#A9B4C6] sm:text-base">
              Drag the gold laser divider left or right to compare disconnected AI chat tabs against
              a grounded Web Growth implementation.
            </p>
          </div>
          <div className="inline-flex flex-wrap self-start rounded-xl border border-[#B89B62]/30 bg-[#0A0F18] p-1 lg:self-auto">
            {snapButtons.map((btn) => (
              <button
                key={btn.pct}
                type="button"
                className={snap === btn.pct ? snapActive : snapIdle}
                onClick={() => {
                  setPct(btn.pct);
                  setSnap(btn.pct);
                }}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        <div
          ref={containerRef}
          className="relative h-[460px] w-full cursor-ew-resize touch-none select-none overflow-hidden rounded-3xl border border-[#B89B62]/35 bg-[#05070A] shadow-[0_32px_80px_-24px_rgba(0,0,0,0.96)] sm:h-[400px]"
          onPointerDown={(e) => {
            draggingRef.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            updateFromClientX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (!draggingRef.current) return;
            updateFromClientX(e.clientX);
          }}
          onPointerUp={() => {
            draggingRef.current = false;
          }}
          onPointerCancel={() => {
            draggingRef.current = false;
          }}
        >
          {/* Base layer: Web Growth Practical AI Setup */}
          <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-br from-[#132E4D]/75 via-[#0A0F18] to-[#05070A] p-6 sm:p-10">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#DEC48E]/45 bg-[#B89B62]/20 px-3 py-1 font-mono text-[11px] text-[#DEC48E]">
                Web Growth Practical AI Setup
              </span>
              <span className="font-mono text-[11px] text-[#DEC48E]">Connected & Owned</span>
            </div>

            <div className="my-auto grid grid-cols-1 gap-3.5 py-4 text-xs sm:grid-cols-2 sm:text-sm">
              {growthPoints.map((point) => (
                <div key={point.tag} className="rounded-xl border border-[#DEC48E]/35 bg-[#05070A]/80 p-4">
                  <span className="mb-1 block font-mono text-[10px] text-[#DEC48E]">{point.tag}</span>
                  <p className="text-[#F4F6F9]">{point.text}</p>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-white/[0.08] pt-3 font-mono text-xs text-[#DEC48E]">
              <span>Zero Tool Sprawl</span>
              <span>Predictable Monthly Usage</span>
            </div>
          </div>

          {/* Clipped overlay: Figuring Out AI Alone */}
          <div
            className="absolute inset-0 flex flex-col justify-between bg-gradient-to-br from-[#0D1E33] via-[#0A0F18] to-[#05070A] p-6 sm:p-10"
            style={{ clipPath: `inset(0 ${(100 - pct).toFixed(2)}% 0 0)` }}
          >
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 font-mono text-[11px] text-[#A9B4C6]">
                Figuring Out AI Alone
              </span>
              <span className="font-mono text-[11px] text-[#A9B4C6]">Disconnected Tabs</span>
            </div>

            <div className="my-auto grid grid-cols-1 gap-3.5 py-4 text-xs sm:grid-cols-2 sm:text-sm">
              {adHocPoints.map((point) => (
                <div key={point.tag} className="rounded-xl border border-white/10 bg-[#05070A]/90 p-4">
                  <span className="mb-1 block font-mono text-[10px] text-[#A9B4C6]">{point.tag}</span>
                  <p className="text-[#A9B4C6]">{point.text}</p>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-white/[0.06] pt-3 font-mono text-xs text-[#A9B4C6]">
              <span>Wasted Weekly Hours</span>
              <span>Inconsistent Customer Replies</span>
            </div>
          </div>

          {/* Gold laser divider handle */}
          <div
            className="pointer-events-none absolute bottom-0 top-0 z-20"
            style={{ left: `${pct.toFixed(2)}%`, transform: "translateX(-50%)" }}
          >
            <div className="h-full w-[2px] bg-gradient-to-b from-transparent via-[#DEC48E] to-transparent shadow-[0_0_20px_#DEC48E,0_0_8px_#F4F6F9]" />
            <span
              className="laser-spark absolute -left-[2px] top-[28%] h-1.5 w-1.5 rounded-full bg-[#F4F6F9]"
              style={{ animationDelay: "0s" }}
            />
            <span
              className="laser-spark absolute -left-[1px] top-[66%] h-1 w-1 rounded-full bg-[#DEC48E]"
              style={{ animationDelay: "1s" }}
            />
            <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#DEC48E] bg-[#0A0F18] shadow-[0_0_24px_rgba(222,196,142,0.5)]">
              <svg className="w-5 h-5 text-[#F4F6F9]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l-3 3 3 3M16 9l3 3-3 3" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}