"use client";

import { useEffect, useRef, useState } from "react";
import OrbCanvas, { type OrbCanvasHandle } from "@/components/home/OrbCanvas";
import WgCrest from "@/components/home/WgCrest";

type DiagOutput = { tag: string; name: string; href: string };

type DiagPreset = {
  inPath: string;
  status: string;
  jumpHref: string;
  jumpText: string;
  outputs: DiagOutput[];
};

/* The four bottleneck presets from the approved comp, verbatim. Preset 0 is
   the frozen comp state and the server-rendered first paint; the island only
   swaps beams, outputs, and the ticker after hydration. */
const presets: DiagPreset[] = [
  {
    inPath: "M 275 44 C 335 44, 345 160, 385 160",
    status: "1 workflow live in 1 to 2 weeks | Human review enabled",
    jumpHref: "#pillar-ai",
    jumpText: "Jump to Pillar 01 ->",
    outputs: [
      { tag: "Flagship", name: "AI Setup for Businesses", href: "/services/ai-setup-for-businesses/" },
      { tag: "Scheduling", name: "Booking Platform Integration", href: "/services/booking-platform-setup-integration/" },
      { tag: "Pipeline", name: "CRM System Setup", href: "/services/crm-system-setup-configuration/" },
    ],
  },
  {
    inPath: "M 275 120 C 330 120, 345 160, 385 160",
    status: "Scope-first rebuild | Mobile & Core Web Vitals ready",
    jumpHref: "#pillar-web",
    jumpText: "Jump to Pillar 02 ->",
    outputs: [
      { tag: "Rebuild", name: "Website Redesign", href: "/services/website-redesign/" },
      { tag: "Conversion", name: "Landing Page Design", href: "/services/landing-page-design/" },
      { tag: "Speed", name: "Performance Optimisation", href: "/services/performance-optimisation/" },
    ],
  },
  {
    inPath: "M 275 200 C 330 200, 345 160, 385 160",
    status: "Technical SEO + ongoing care",
    jumpHref: "#pillar-seo",
    jumpText: "Jump to Pillar 03 ->",
    outputs: [
      { tag: "Search", name: "Search Engine Optimisation (SEO)", href: "/services/search-engine-optimisation/" },
      { tag: "Recurring", name: "Website Maintenance and Support", href: "/services/website-maintenance/" },
      { tag: "Local Maps", name: "Google Business Profile", href: "/services/google-my-business-setup-optimisation/" },
    ],
  },
  {
    inPath: "M 275 276 C 335 276, 345 160, 385 160",
    status: "Automated routing + clean handover",
    jumpHref: "#pillar-ai",
    jumpText: "Jump to Pillar 01 ->",
    outputs: [
      { tag: "Flagship", name: "AI Setup for Businesses", href: "/services/ai-setup-for-businesses/" },
      { tag: "Workflows", name: "Business Automation", href: "/services/business-automation/" },
      { tag: "Nurture", name: "Email Marketing Setup", href: "/services/email-marketing-setup-strategy/" },
    ],
  },
];

const ACTIVE_BTN =
  "w-full text-left rounded-xl px-3.5 py-2.5 bg-[#132E4D]/85 border border-[#DEC48E]/60 transition";
const IDLE_BTN =
  "w-full text-left rounded-xl px-3.5 py-2.5 bg-[#0A0F18] border border-white/[0.08] hover:border-[#B89B62]/50 transition";

export default function DiagnosticStudio() {
  const [idx, setIdx] = useState(0);
  const [locked, setLocked] = useState(false);
  const orbRef = useRef<OrbCanvasHandle>(null);
  const reducedRef = useRef(false);

  useEffect(() => {
    reducedRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  /* 8s cycle like the comp; frozen on the first click and never auto-runs
     when the visitor asked for reduced motion. */
  useEffect(() => {
    if (locked || reducedRef.current) return;
    const t = window.setTimeout(() => setIdx((i) => (i + 1) % presets.length), 8000);
    return () => window.clearTimeout(t);
  }, [idx, locked]);

  const p = presets[idx];

  return (
    <div className="studio-glass border-beam overflow-hidden rounded-2xl shadow-[0_36px_90px_-24px_rgba(0,0,0,0.96)]">
      {/* Studio header with the fluid orb */}
      <div className="flex items-center justify-between gap-4 border-b border-[#B89B62]/20 bg-[#0A0F18]/95 px-4 py-3.5 sm:px-5">
        <div className="flex items-center gap-3.5">
          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-[#DEC48E]/45 bg-[#05070A] shadow-[0_0_22px_rgba(184,155,98,0.28)]">
            <OrbCanvas ref={orbRef} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-sm font-bold text-[#F4F6F9]">
                Service Path Diagnostic Studio
              </span>
              <span className="hidden items-center gap-1 rounded-full border border-[#DEC48E]/40 bg-[#132E4D] px-2 py-0.5 font-mono text-[9.5px] text-[#DEC48E] sm:inline-flex">
                <span className="status-pulse h-1.5 w-1.5 rounded-full bg-[#DEC48E]" />
                Live Routing
              </span>
            </div>
            <p className="mt-0.5 font-mono text-[10px] text-[#A9B4C6]">
              Select a business bottleneck to trace your recommended 3-service stack
            </p>
          </div>
        </div>
        <div className="hidden items-center gap-1.5 sm:flex">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#DEC48E]/80" />
        </div>
      </div>

      {/* Beam routing canvas */}
      <div className="relative bg-[#05070A]/70 p-4 sm:p-6">
        <div className="relative grid grid-cols-1 items-center gap-5 md:grid-cols-12">
          <svg
            className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full md:block"
            viewBox="0 0 800 320"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="svcDiagGoldBeam" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#132E4D" stopOpacity="0" />
                <stop offset="45%" stopColor="#B89B62" stopOpacity="0.9" />
                <stop offset="80%" stopColor="#F4F6F9" stopOpacity="1" />
                <stop offset="100%" stopColor="#DEC48E" stopOpacity="0" />
              </linearGradient>
            </defs>
            {/* Left to center tracks */}
            <path d="M 275 44 C 335 44, 345 160, 385 160" fill="none" stroke="rgba(184,155,98,0.2)" strokeWidth="1.5" />
            <path d="M 275 120 C 330 120, 345 160, 385 160" fill="none" stroke="rgba(184,155,98,0.2)" strokeWidth="1.5" />
            <path d="M 275 200 C 330 200, 345 160, 385 160" fill="none" stroke="rgba(184,155,98,0.2)" strokeWidth="1.5" />
            <path d="M 275 276 C 335 276, 345 160, 385 160" fill="none" stroke="rgba(184,155,98,0.2)" strokeWidth="1.5" />
            {/* Active input beam */}
            <path
              d={p.inPath}
              fill="none"
              stroke="url(#svcDiagGoldBeam)"
              strokeWidth="2.8"
              strokeLinecap="round"
              className="beam-pulse"
            />
            {/* Center to right output tracks */}
            <path d="M 440 160 C 480 160, 490 64, 535 64" fill="none" stroke="rgba(184,155,98,0.22)" strokeWidth="1.5" />
            <path d="M 440 160 C 480 160, 490 160, 535 160" fill="none" stroke="rgba(184,155,98,0.22)" strokeWidth="1.5" />
            <path d="M 440 160 C 480 160, 490 256, 535 256" fill="none" stroke="rgba(184,155,98,0.22)" strokeWidth="1.5" />
            {/* Active output beams */}
            <path d="M 440 160 C 480 160, 490 64, 535 64" fill="none" stroke="url(#svcDiagGoldBeam)" strokeWidth="2.6" strokeLinecap="round" className="beam-pulse" style={{ animationDelay: "0.35s" }} />
            <path d="M 440 160 C 480 160, 490 160, 535 160" fill="none" stroke="url(#svcDiagGoldBeam)" strokeWidth="2.6" strokeLinecap="round" className="beam-pulse" style={{ animationDelay: "0.9s" }} />
            <path d="M 440 160 C 480 160, 490 256, 535 256" fill="none" stroke="url(#svcDiagGoldBeam)" strokeWidth="2.6" strokeLinecap="round" className="beam-pulse" style={{ animationDelay: "1.45s" }} />
          </svg>

          {/* Bottleneck presets */}
          <div className="relative z-10 space-y-2.5 md:col-span-5">
            {presets.map((preset, i) => {
              const on = i === idx;
              return (
                <button
                  key={preset.status}
                  type="button"
                  className={on ? ACTIVE_BTN : IDLE_BTN}
                  aria-pressed={on}
                  onClick={() => {
                    setLocked(true);
                    setIdx(i);
                    orbRef.current?.pulse(1);
                  }}
                >
                  <span
                    className={`block font-mono text-[9.5px] ${on ? "text-[#DEC48E]" : "text-[#A9B4C6]"}`}
                  >
                    Bottleneck {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="mt-0.5 block text-xs font-semibold leading-snug text-[#F4F6F9]">
                    {presetLabel(i)}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Crest router hub */}
          <div className="relative z-10 flex flex-col items-center justify-center py-2 md:col-span-2">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#DEC48E]/75 bg-[#05070A] shadow-[0_0_34px_rgba(184,155,98,0.36)]">
              <WgCrest className="h-12 w-12" />
            </div>
            <span className="mt-1.5 font-mono text-[9px] uppercase tracking-widest text-[#DEC48E]">
              Router
            </span>
          </div>

          {/* Recommended service outputs */}
          <div className="relative z-10 space-y-2.5 md:col-span-5">
            {p.outputs.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="block rounded-xl border border-[#DEC48E]/40 bg-[#0A0F18] px-3.5 py-3 transition hover:border-[#DEC48E]"
              >
                <span className="block font-mono text-[9.5px] text-[#DEC48E]">{item.tag}</span>
                <span className="mt-0.5 flex items-center justify-between gap-2 text-xs font-semibold text-[#F4F6F9]">
                  <span>{item.name}</span>
                  <span className="font-mono text-[#DEC48E]">-&gt;</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Live status ticker */}
      <div className="flex flex-col justify-between gap-3 border-t border-[#B89B62]/20 bg-[#0A0F18] px-4 py-3.5 sm:flex-row sm:items-center sm:px-5">
        <div className="flex items-center gap-2 text-xs">
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#DEC48E]" />
          <span className="font-mono text-[11px] text-[#DEC48E]">{p.status}</span>
        </div>
        <a
          href={p.jumpHref}
          className="inline-flex shrink-0 items-center justify-center rounded-lg border border-[#DEC48E]/45 bg-[#132E4D] px-3.5 py-1.5 font-mono text-[11px] text-[#F4F6F9] transition hover:brightness-110"
        >
          {p.jumpText}
        </a>
      </div>
    </div>
  );
}

/* Bottleneck button labels, verbatim from the comp. */
function presetLabel(i: number): string {
  return [
    "Leads wait hours on WhatsApp and web forms",
    "Our website looks dated and brings few enquiries",
    "Our business is invisible on Google and AI search",
    "Manual admin and follow ups slow down the team",
  ][i];
}