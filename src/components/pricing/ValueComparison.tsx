"use client";

import { useCallback, useRef, useState } from "react";

/* Value-comparison drag slider from the approved pricing comp. The SSR
   first paint is the frozen comp state: 50/50 split with the template
   pane clipped to the left half. Drag, touch, and the three snap pills
   (Template Stack / 50/50 Split / Web Growth System) reposition the
   clip-path and the laser handle only; both panes stay in the DOM so
   every line of copy is crawlable. */

const snaps = [
  { pct: 12, label: "Template Stack" },
  { pct: 50, label: "50/50 Split" },
  { pct: 88, label: "Web Growth System" },
];

const pillOn =
  "rounded-lg border border-[#DEC48E]/45 bg-[#132E4D] px-3 py-2 text-xs font-medium text-[#DEC48E]";
const pillOff =
  "rounded-lg px-3 py-2 text-xs font-medium text-[#A9B4C6] transition hover:text-[#F4F6F9]";

export default function ValueComparison() {
  const [pct, setPct] = useState(50);
  const [dragging, setDragging] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);

  const moveTo = useCallback((clientX: number) => {
    const frame = frameRef.current;
    if (!frame) return;
    const rect = frame.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPct(Math.min(94, Math.max(6, next)));
  }, []);

  return (
    <section className="wg-reveal py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B89B62]">
              VALUE COMPARISON
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#F4F6F9] sm:text-4xl">
              Cheap Template + Disconnected Tools vs. Web Growth Connected System
            </h2>
          </div>
          <div className="inline-flex self-start rounded-xl border border-[#B89B62]/30 bg-[#0A0F18] p-1">
            {snaps.map((snap) => (
              <button
                key={snap.pct}
                type="button"
                aria-pressed={pct === snap.pct}
                className={pct === snap.pct ? pillOn : pillOff}
                onClick={() => setPct(snap.pct)}
              >
                {snap.label}
              </button>
            ))}
          </div>
        </div>

        <div
          ref={frameRef}
          className="relative h-[430px] w-full cursor-ew-resize touch-none select-none overflow-hidden rounded-3xl border border-[#B89B62]/35 bg-[#05070A] shadow-[0_32px_80px_-24px_rgba(0,0,0,0.96)] sm:h-[380px]"
          onPointerDown={(e) => {
            (e.target as Element).setPointerCapture?.(e.pointerId);
            setDragging(true);
            moveTo(e.clientX);
          }}
          onPointerMove={(e) => {
            if (dragging) moveTo(e.clientX);
          }}
          onPointerUp={() => setDragging(false)}
          onPointerCancel={() => setDragging(false)}
        >
          {/* Right base: Web Growth Connected System */}
          <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-br from-[#132E4D]/75 via-[#0A0F18] to-[#05070A] p-6 sm:p-10">
            <span className="inline-flex items-center gap-2 self-start rounded-full border border-[#DEC48E]/45 bg-[#B89B62]/20 px-3 py-1 font-mono text-[11px] text-[#DEC48E]">
              Web Growth Connected System
            </span>
            <div className="my-auto grid grid-cols-1 gap-4 py-4 text-xs sm:grid-cols-3 sm:text-sm">
              <div className="rounded-xl border border-[#DEC48E]/35 bg-[#05070A]/80 p-4">
                <strong className="mb-1 block text-[#F4F6F9]">Fast Next.js &amp; SEO</strong>
                <span className="text-[#A9B4C6]">
                  Clean code, structured metadata, and verified GA4 tracking.
                </span>
              </div>
              <div className="rounded-xl border border-[#DEC48E]/35 bg-[#05070A]/80 p-4">
                <strong className="mb-1 block text-[#F4F6F9]">Unified Lead Routing</strong>
                <span className="text-[#A9B4C6]">
                  Website forms, WhatsApp AI, calendar, and CRM synced cleanly.
                </span>
              </div>
              <div className="rounded-xl border border-[#DEC48E]/35 bg-[#05070A]/80 p-4">
                <strong className="mb-1 block text-[#F4F6F9]">100% Ownership</strong>
                <span className="text-[#A9B4C6]">
                  You own the code, domain, and direct AI API accounts.
                </span>
              </div>
            </div>
            <div className="border-t border-white/[0.08] pt-3 font-mono text-xs text-[#DEC48E]">
              Built to compound without monthly platform lock-in
            </div>
          </div>

          {/* Left overlay: cheap template plus disconnected tools */}
          <div
            className="absolute inset-0 flex flex-col justify-between bg-gradient-to-br from-[#0F1622] via-[#0A0F18] to-[#05070A] p-6 sm:p-10"
            style={{ clipPath: `inset(0 ${100 - pct}% 0 0)` }}
          >
            <span className="inline-flex items-center gap-2 self-start rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 font-mono text-[11px] text-[#A9B4C6]">
              Cheap Template + Disconnected Tools
            </span>
            <div className="my-auto grid grid-cols-1 gap-4 py-4 text-xs sm:grid-cols-3 sm:text-sm">
              <div className="rounded-xl border border-white/10 bg-[#05070A]/90 p-4">
                <strong className="mb-1 block text-[#A9B4C6]">Bloated Page Builders</strong>
                <span className="text-[#A9B4C6]/80">
                  Slow mobile load times and broken SEO structure.
                </span>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#05070A]/90 p-4">
                <strong className="mb-1 block text-[#A9B4C6]">Manual Copy-Paste</strong>
                <span className="text-[#A9B4C6]/80">
                  Enquiries lost between email, WhatsApp, and spreadsheets.
                </span>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#05070A]/90 p-4">
                <strong className="mb-1 block text-[#A9B4C6]">Hidden Subscriptions</strong>
                <span className="text-[#A9B4C6]/80">
                  Piled-up SaaS fees and agency account lock-in.
                </span>
              </div>
            </div>
            <div className="border-t border-white/[0.06] pt-3 font-mono text-xs text-[#A9B4C6]">
              Costs more in lost leads and rebuilds later
            </div>
          </div>

          {/* Laser handle */}
          <div
            className="pointer-events-none absolute top-0 bottom-0 z-20"
            style={{ left: `${pct}%`, transform: "translateX(-50%)" }}
          >
            <div className="h-full w-[2px] bg-gradient-to-b from-transparent via-[#DEC48E] to-transparent shadow-[0_0_20px_#DEC48E]" />
            <span className="laser-spark absolute top-[30%] -left-[2px] h-1.5 w-1.5 rounded-full bg-[#F4F6F9]" />
            <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#DEC48E] bg-[#0A0F18] shadow-[0_0_24px_rgba(222,196,142,0.5)]">
              <svg
                className="h-5 w-5 text-[#F4F6F9]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l-3 3 3 3M16 9l3 3-3 3" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}