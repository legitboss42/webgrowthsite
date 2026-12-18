"use client";

import { useRef, useState } from "react";
import OrbCanvas, { type OrbCanvasHandle } from "@/components/home/OrbCanvas";
import { lensItems, lensTabLabels } from "@/lib/about-data";

/* The About page's Architecture Lens studio as a client island. First paint
   is the frozen comp state: discipline 01 (Clarity Before Decoration) with
   its chain nodes and guardrail, so the server HTML already carries the
   visible copy. Switching a tab re-renders the stage from lensItems and
   pulses the orb; reduced motion keeps the orb static (OrbCanvas freezes
   its time uniform and draws a single frame). */

const tabActive =
  "rounded-lg border border-[#DEC48E]/50 bg-[#132E4D] px-3 py-1.5 text-xs font-medium text-[#DEC48E]";
const tabIdle =
  "rounded-lg border border-transparent bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-[#A9B4C6] transition hover:text-[#F4F6F9]";

export default function LensStudio() {
  const orbRef = useRef<OrbCanvasHandle>(null);
  const [tab, setTab] = useState(0);
  const item = lensItems[tab];

  const selectTab = (idx: number) => {
    setTab(idx);
    orbRef.current?.pulse(1);
  };

  return (
    <div className="studio-glass border-beam overflow-hidden rounded-2xl shadow-[0_36px_90px_-24px_rgba(0,0,0,0.96)]">
      {/* Panel header with the fluid orb */}
      <div className="flex items-center justify-between gap-4 border-b border-[#B89B62]/20 bg-[#0A0F18]/95 px-4 py-3.5 sm:px-5">
        <div className="flex items-center gap-3.5">
          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-[#DEC48E]/45 bg-[#05070A] shadow-[0_0_22px_rgba(184,155,98,0.28)]">
            <OrbCanvas ref={orbRef} />
          </div>
          <div>
            <span className="block font-display text-sm font-bold text-[#F4F6F9]">
              The Web Growth Architecture Lens
            </span>
            <span className="font-mono text-[10px] text-[#A9B4C6]">
              Inspect how strategy, engineering, and AI connect under one roof
            </span>
          </div>
        </div>
        <span className="hidden items-center gap-1.5 rounded-full border border-[#DEC48E]/40 bg-[#132E4D] px-2.5 py-1 font-mono text-[10px] text-[#DEC48E] sm:inline-flex">
          SEO / UX / CRO / AI
        </span>
      </div>

      {/* Discipline tabs */}
      <div className="flex flex-wrap gap-2 border-b border-white/[0.06] bg-[#05070A]/80 px-4 pb-2.5 pt-3">
        {lensTabLabels.map((label, idx) => (
          <button
            key={label}
            type="button"
            onClick={() => selectTab(idx)}
            aria-pressed={idx === tab}
            className={idx === tab ? tabActive : tabIdle}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Lens stage: first paint is discipline 01, verbatim from the comp */}
      <div className="space-y-5 bg-[#070B12] p-5 sm:p-6">
        <div>
          <span className="block font-mono text-[10px] uppercase tracking-wider text-[#B89B62]">
            {item.eyebrow}
          </span>
          <h2 className="mt-1 font-display text-xl font-bold text-[#F4F6F9] sm:text-2xl">
            {item.title}
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-[#A9B4C6] sm:text-sm">
            {item.desc}
          </p>
        </div>

        {/* Connected execution chain with the pulsing beam */}
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#05070A] p-4">
          <span className="mb-3 block font-mono text-[9.5px] uppercase tracking-wider text-[#B89B62]">
            Connected Execution Chain
          </span>
          <div className="relative grid grid-cols-1 items-center gap-3 sm:grid-cols-3">
            <svg
              className="pointer-events-none absolute inset-0 hidden h-full w-full sm:block"
              viewBox="0 0 600 60"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="lensBeamGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#132E4D" stopOpacity="0" />
                  <stop offset="50%" stopColor="#DEC48E" stopOpacity="1" />
                  <stop offset="100%" stopColor="#B89B62" stopOpacity="0" />
                </linearGradient>
              </defs>
              <line
                x1="160"
                y1="30"
                x2="440"
                y2="30"
                stroke="rgba(184,155,98,0.22)"
                strokeWidth="1.5"
              />
              <line
                x1="160"
                y1="30"
                x2="440"
                y2="30"
                stroke="url(#lensBeamGrad)"
                strokeWidth="2.5"
                className="beam-pulse"
              />
            </svg>
            <div className="relative z-10 rounded-xl border border-[#B89B62]/30 bg-[#0A0F18] px-3 py-2.5 text-center font-mono text-[11px] text-[#F4F6F9]">
              {item.n1}
            </div>
            <div className="relative z-10 rounded-xl border border-[#DEC48E]/55 bg-[#132E4D] px-3 py-2.5 text-center font-mono text-[11px] text-[#DEC48E]">
              {item.n2}
            </div>
            <div className="relative z-10 rounded-xl border border-[#B89B62]/30 bg-[#0A0F18] px-3 py-2.5 text-center font-mono text-[11px] text-[#F4F6F9]">
              {item.n3}
            </div>
          </div>
        </div>

        {/* Guardrail row */}
        <div className="flex flex-col justify-between gap-2 rounded-xl border border-[#B89B62]/25 bg-[#0A0F18] px-4 py-3 text-xs sm:flex-row sm:items-center">
          <span className="font-mono text-[#DEC48E]">{item.guardrail}</span>
          <span className="font-mono text-[10.5px] text-[#A9B4C6]">
            Founder-reviewed before launch
          </span>
        </div>
      </div>
    </div>
  );
}