"use client";

import { useState } from "react";
import WgCrest from "@/components/home/WgCrest";

/* Section 3 of the approved AI Setup comp: the connected-stack diagram.
   Server-rendered default is the Full AI Pipeline view; the island only
   swaps the banner text and the Guardrail Core highlight when the owner
   toggles the cost-saving rule filter mode. */
const inputs = [
  { tag: "INPUT 01", name: "Website Forms" },
  { tag: "INPUT 02", name: "WhatsApp Business" },
  { tag: "INPUT 03", name: "Email Inbox" },
  { tag: "INPUT 04", name: "Social Enquiries" },
];

const outputs = [
  { tag: "OUTPUT 01", name: "Calendar Bookings" },
  { tag: "OUTPUT 02", name: "CRM & Sheets" },
  { tag: "OUTPUT 03", name: "Staff Alerts" },
  { tag: "OUTPUT 04", name: "Audit Logs" },
];

const toggleActive =
  "rounded-xl border border-[#DEC48E]/45 bg-[#132E4D] px-3.5 py-2 text-xs font-semibold text-[#DEC48E] transition";
const toggleIdle =
  "rounded-xl border border-transparent px-3.5 py-2 text-xs font-semibold text-[#A9B4C6] transition hover:text-[#F4F6F9]";

const beamPathsIn = [
  "M 260 45 C 350 45, 375 180, 445 180",
  "M 260 135 C 345 135, 375 180, 445 180",
  "M 260 225 C 345 225, 375 180, 445 180",
  "M 260 315 C 350 315, 375 180, 445 180",
];

const beamPathsOut = [
  "M 555 180 C 625 180, 650 45, 740 45",
  "M 555 180 C 625 180, 655 135, 740 135",
  "M 555 180 C 625 180, 655 225, 740 225",
  "M 555 180 C 625 180, 650 315, 740 315",
];

export default function ArchitectureSection() {
  const [ruleOnly, setRuleOnly] = useState(false);

  return (
    <section id="architecture" className="wg-reveal py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B89B62]">
              INSIDE YOUR CONNECTED AI STACK
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#F4F6F9] sm:text-4xl">
              How Your Website, WhatsApp, and AI Workflows Connect Safely
            </h2>
          </div>

          <div className="inline-flex self-start rounded-2xl border border-[#B89B62]/30 bg-[#0A0F18] p-1.5 lg:self-auto">
            <button
              type="button"
              className={ruleOnly ? toggleIdle : toggleActive}
              onClick={() => setRuleOnly(false)}
            >
              View Mode: Full AI Pipeline
            </button>
            <button
              type="button"
              className={ruleOnly ? toggleActive : toggleIdle}
              onClick={() => setRuleOnly(true)}
            >
              Highlight Cost-Saving Rule Filter
            </button>
          </div>
        </div>

        <div className="studio-glass border-beam mt-10 overflow-hidden rounded-3xl p-5 sm:p-8">
          <div className="mb-6 flex flex-col justify-between gap-2 rounded-xl border border-[#B89B62]/25 bg-[#05070A]/90 px-4 py-3 text-xs sm:flex-row sm:items-center">
            <span className="font-mono text-[#DEC48E]">
              {ruleOnly ? "Cost-Saving Rule Filter Highlighted:" : "Full Pipeline Active:"}
            </span>
            <span className="text-[#A9B4C6]">
              {ruleOnly
                ? "Routine greetings, opening hours, duplicate messages, and fixed price lists resolve via deterministic rules before calling a paid AI model."
                : "4 enquiry channels route through your Guardrail Core into Calendar, CRM, Staff Alerts, and Audit Logs."}
            </span>
          </div>

          <div className="relative grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            {/* Animated beam tracks (desktop) */}
            <svg
              className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full lg:block"
              viewBox="0 0 1000 360"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="archGoldBeam" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#132E4D" stopOpacity="0" />
                  <stop offset="45%" stopColor="#B89B62" stopOpacity="0.9" />
                  <stop offset="80%" stopColor="#F4F6F9" stopOpacity="1" />
                  <stop offset="100%" stopColor="#DEC48E" stopOpacity="0" />
                </linearGradient>
              </defs>
              {beamPathsIn.map((d) => (
                <path key={`in-base-${d}`} d={d} fill="none" stroke="rgba(184,155,98,0.22)" strokeWidth="1.5" />
              ))}
              {beamPathsOut.map((d) => (
                <path key={`out-base-${d}`} d={d} fill="none" stroke="rgba(184,155,98,0.22)" strokeWidth="1.5" />
              ))}
              {beamPathsIn.map((d, i) => (
                <path
                  key={`in-beam-${d}`}
                  d={d}
                  fill="none"
                  stroke="url(#archGoldBeam)"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  className="beam-pulse"
                  style={{ animationDelay: `${i * 0.65}s` }}
                />
              ))}
              {beamPathsOut.map((d, i) => (
                <path
                  key={`out-beam-${d}`}
                  d={d}
                  fill="none"
                  stroke="url(#archGoldBeam)"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  className="beam-pulse"
                  style={{ animationDelay: `${0.35 + i * 0.65}s` }}
                />
              ))}
            </svg>

            {/* Input nodes */}
            <div className="relative z-10 space-y-3 lg:col-span-3">
              {inputs.map((input) => (
                <div key={input.tag} className="rounded-xl border border-[#B89B62]/30 bg-[#05070A]/90 px-4 py-3">
                  <span className="block font-mono text-[9.5px] text-[#DEC48E]">{input.tag}</span>
                  <span className="font-display text-sm font-semibold text-[#F4F6F9]">{input.name}</span>
                </div>
              ))}
            </div>

            {/* Guardrail core */}
            <div className="relative z-10 flex flex-col items-center justify-center py-4 lg:col-span-6">
              <div className="flex h-28 w-28 items-center justify-center rounded-full border-2 border-[#DEC48E]/75 bg-[#05070A] shadow-[0_0_48px_rgba(184,155,98,0.34)]">
                <WgCrest className="h-20 w-20" />
              </div>
              <div className="mt-4 w-full max-w-sm space-y-2">
                <div
                  className={
                    ruleOnly
                      ? "flex items-center justify-between rounded-xl border border-[#DEC48E] bg-[#132E4D] px-3.5 py-2.5 text-xs shadow-[0_0_24px_rgba(222,196,142,0.3)] transition-all duration-300"
                      : "flex items-center justify-between rounded-xl border border-[#B89B62]/35 bg-[#0A0F18] px-3.5 py-2.5 text-xs transition-all duration-300"
                  }
                >
                  <span className="font-semibold text-[#F4F6F9]">1. Rule Filter</span>
                  <span className="font-mono text-[10px] text-[#DEC48E]">Hours / FAQs / $0 LLM</span>
                </div>
                <div
                  className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#0A0F18] px-3.5 py-2.5 text-xs transition-all duration-300"
                  style={{ opacity: ruleOnly ? 0.35 : 1 }}
                >
                  <span className="font-semibold text-[#F4F6F9]">2. Business Knowledge</span>
                  <span className="font-mono text-[10px] text-[#A9B4C6]">Approved Docs Only</span>
                </div>
                <div
                  className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#0A0F18] px-3.5 py-2.5 text-xs transition-all duration-300"
                  style={{ opacity: ruleOnly ? 0.35 : 1 }}
                >
                  <span className="font-semibold text-[#F4F6F9]">3. Human Approval Gate</span>
                  <span className="font-mono text-[10px] text-[#A9B4C6]">Quotes & Exceptions</span>
                </div>
              </div>
            </div>

            {/* Output nodes */}
            <div className="relative z-10 space-y-3 lg:col-span-3">
              {outputs.map((output) => (
                <div key={output.tag} className="rounded-xl border border-[#B89B62]/30 bg-[#05070A]/90 px-4 py-3">
                  <span className="block font-mono text-[9.5px] text-[#DEC48E]">{output.tag}</span>
                  <span className="font-display text-sm font-semibold text-[#F4F6F9]">{output.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}