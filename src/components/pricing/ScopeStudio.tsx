"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import OrbCanvas, { type OrbCanvasHandle } from "@/components/home/OrbCanvas";

/* Interactive Scope & Investment Studio from the approved pricing comp
   (mockup 04). Server-rendered first paint is the frozen comp state:
   Growth tier, Starter AI Workflow included, Monthly Care optional. The
   island only swaps tier, toggles, and the readout after hydration; the
   logic mirrors the comp's estimator one to one. */

type WebTier = "none" | "foundation" | "growth" | "platform";

const tierButtons: { id: WebTier; label: string }[] = [
  { id: "none", label: "AI Only ($0)" },
  { id: "foundation", label: "Foundation ($1,500+)" },
  { id: "growth", label: "Growth ($3,500+)" },
  { id: "platform", label: "Platform ($6,500+)" },
];

const webMap: Record<WebTier, { price: string; time: string }> = {
  none: { price: "Scoped After Review", time: "1 to 2 weeks" },
  foundation: { price: "From $1,500", time: "2 to 3 weeks" },
  growth: { price: "From $3,500", time: "3 to 5 weeks" },
  platform: { price: "From $6,500", time: "5 to 8 weeks" },
};

const selectedChip =
  "rounded-xl border border-[#DEC48E]/60 bg-[#132E4D] px-3 py-2.5 text-xs font-semibold text-[#DEC48E] transition";
const idleChip =
  "rounded-xl border border-white/10 bg-[#0A0F18] px-3 py-2.5 text-xs font-medium text-[#A9B4C6] transition hover:border-[#B89B62]/50";
const toggleOn =
  "flex items-center justify-between gap-3 rounded-xl border border-[#DEC48E]/55 bg-[#132E4D]/65 p-3.5 text-left transition";
const toggleOff =
  "flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0A0F18] p-3.5 text-left transition hover:border-[#B89B62]/50";
const badgeOn =
  "rounded bg-[#B89B62]/25 px-2 py-0.5 font-mono text-[10px] text-[#DEC48E] border border-[#DEC48E]/50";
const badgeOff =
  "rounded bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] text-[#A9B4C6]";

export default function ScopeStudio() {
  const orbRef = useRef<OrbCanvasHandle>(null);
  const [web, setWeb] = useState<WebTier>("growth");
  const [ai, setAi] = useState(true);
  const [care, setCare] = useState(false);

  const base = webMap[web];
  let label = base.price;
  if (web !== "none" && ai) label += " + AI Scope";
  if (care) label += " + Monthly Care";
  const timeline = `Typical Timeline: ${base.time}${care ? " (+ ongoing monthly care)" : ""}`;

  const pick = (next: WebTier) => {
    setWeb(next);
    orbRef.current?.pulse();
  };

  return (
    <div className="studio-glass border-beam overflow-hidden rounded-2xl shadow-[0_36px_90px_-24px_rgba(0,0,0,0.96)]">
      {/* Studio header with the WebGL2 fluid orb */}
      <div className="flex items-center justify-between gap-4 border-b border-[#B89B62]/20 bg-[#0A0F18]/95 px-4 py-3.5 sm:px-5">
        <div className="flex items-center gap-3.5">
          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-[#DEC48E]/45 bg-[#05070A] shadow-[0_0_22px_rgba(184,155,98,0.28)]">
            <OrbCanvas ref={orbRef} />
          </div>
          <div>
            <span className="font-display block text-sm font-bold text-[#F4F6F9]">
              Interactive Scope &amp; Investment Studio
            </span>
            <span className="font-mono text-[10px] text-[#A9B4C6]">
              Toggle your website tier, AI workflow, and care plan to estimate scope
            </span>
          </div>
        </div>
        <span className="hidden items-center gap-1.5 rounded-full border border-[#DEC48E]/40 bg-[#132E4D] px-2.5 py-1 font-mono text-[10px] text-[#DEC48E] sm:inline-flex">
          Live Estimate
        </span>
      </div>

      {/* Estimator controls */}
      <div className="space-y-5 bg-[#05070A]/60 p-5 sm:p-6">
        {/* Row 1: Website tier */}
        <div>
          <span className="mb-2 block font-mono text-[10.5px] uppercase tracking-wider text-[#DEC48E]">
            1. Website Build Tier
          </span>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {tierButtons.map((tier) => (
              <button
                key={tier.id}
                type="button"
                aria-pressed={web === tier.id}
                className={web === tier.id ? selectedChip : idleChip}
                onClick={() => pick(tier.id)}
              >
                {tier.label}
              </button>
            ))}
          </div>
        </div>

        {/* Row 2: Optional AI workflow and monthly care */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="button"
            aria-pressed={ai}
            className={ai ? toggleOn : toggleOff}
            onClick={() => setAi((v) => !v)}
          >
            <span>
              <span className="font-display block text-xs font-bold text-[#F4F6F9]">
                + Starter AI Workflow
              </span>
              <span className="font-mono text-[10px] text-[#A9B4C6]">
                WhatsApp, Booking, or CRM Sync
              </span>
            </span>
            <span className={ai ? badgeOn : badgeOff}>{ai ? "Included" : "Optional"}</span>
          </button>

          <button
            type="button"
            aria-pressed={care}
            className={care ? toggleOn : toggleOff}
            onClick={() => setCare((v) => !v)}
          >
            <span>
              <span className="font-display block text-xs font-bold text-[#F4F6F9]">
                + Monthly Care Plan
              </span>
              <span className="font-mono text-[10px] text-[#A9B4C6]">
                Maintenance, backups &amp; SEO hygiene
              </span>
            </span>
            <span className={care ? badgeOn : badgeOff}>{care ? "Added" : "Optional"}</span>
          </button>
        </div>

        {/* Live output readout */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#B89B62]/30 bg-[#05070A] p-4 sm:flex-row sm:items-center sm:p-5">
          <div className="space-y-1">
            <span className="block font-mono text-[10px] uppercase tracking-wider text-[#A9B4C6]">
              Estimated Starting Scope
            </span>
            <div className="font-display text-2xl font-extrabold text-[#DEC48E] sm:text-3xl">
              {label}
            </div>
            <div className="font-mono text-xs text-[#F4F6F9]">{timeline}</div>
          </div>
          <Link
            href="/contact/"
            className="btn-gold shrink-0 rounded-xl px-5 py-3 text-center text-xs font-semibold"
          >
            Confirm Exact Scope -&gt;
          </Link>
        </div>
      </div>
    </div>
  );
}