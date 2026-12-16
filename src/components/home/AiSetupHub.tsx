import WgCrest from "./WgCrest";
import IslandBeam from "./IslandBeam";

/* Section 4 of the approved comp: Practical AI Setup hub with the animated
   beam integration diagram (3 input nodes -> crest -> 3 output nodes) and 4
   deliverable cards. SSR renders the default "all channels active" state;
   node isolation interaction lands in the motion phase. The comp's demo
   quote containing an official package price is replaced per the honesty
   rule (no official prices on public pages). */

const inputNodes = [
  { id: "l1", label: "Input 01", name: "WhatsApp Business" },
  { id: "l2", label: "Input 02", name: "Website Enquiry Form" },
  { id: "l3", label: "Input 03", name: "Instagram / Direct Messages" },
];

const outputNodes = [
  { id: "r1", label: "Output 01", name: "Google Calendar Booking" },
  { id: "r2", label: "Output 02", name: "CRM & Pipeline Sync" },
  { id: "r3", label: "Output 03", name: "Email & Owner Alerts" },
];

export default function AiSetupHub() {
  return (
    <section id="ai-setup" className="wg-reveal py-20 lg:py-24">
      <IslandBeam />
      <div className="gold-divider mx-auto mb-16 max-w-7xl" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B89B62]">
            Flagship AI Implementation
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-[#F4F6F9] sm:text-4xl">
            Practical AI Setup for Small and Growing Businesses
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#A9B4C6]">
            Connect your enquiry channels to your calendar, CRM, and team alerts through one
            grounded system. Click any node below to trace its live path.
          </p>
        </div>

        {/* Beam integration architecture diagram */}
        <div className="studio-glass border-beam mt-10 overflow-hidden rounded-3xl p-5 sm:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#DEC48E]">
              Live Business AI Integration Hub
            </span>
            <span id="beamStatusLabel" className="font-mono text-[11px] text-[#A9B4C6]">
              All 6 workflow channels active (Click any node to isolate)
            </span>
          </div>

          <div className="relative grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            {/* SVG cubic bezier glass tracks + animated gold beams (desktop) */}
            <svg
              id="beamSvg"
              className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full lg:block"
              viewBox="0 0 1000 320"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="goldBeamGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#132E4D" stopOpacity="0" />
                  <stop offset="45%" stopColor="#B89B62" stopOpacity="0.9" />
                  <stop offset="80%" stopColor="#F1DFB6" stopOpacity="1" />
                  <stop offset="100%" stopColor="#DEC48E" stopOpacity="0" />
                </linearGradient>
              </defs>
              {/* Base glass tracks (left -> center) */}
              <path d="M 275 52 C 375 52, 390 160, 462 160" fill="none" stroke="rgba(184,155,98,0.22)" strokeWidth="1.5" />
              <path d="M 275 160 C 360 160, 390 160, 462 160" fill="none" stroke="rgba(184,155,98,0.22)" strokeWidth="1.5" />
              <path d="M 275 268 C 375 268, 390 160, 462 160" fill="none" stroke="rgba(184,155,98,0.22)" strokeWidth="1.5" />
              {/* Base glass tracks (center -> right) */}
              <path d="M 538 160 C 610 160, 625 52, 725 52" fill="none" stroke="rgba(184,155,98,0.22)" strokeWidth="1.5" />
              <path d="M 538 160 C 610 160, 640 160, 725 160" fill="none" stroke="rgba(184,155,98,0.22)" strokeWidth="1.5" />
              <path d="M 538 160 C 610 160, 625 268, 725 268" fill="none" stroke="rgba(184,155,98,0.22)" strokeWidth="1.5" />

              {/* Animated glowing light beams */}
              <path data-beam="l1" d="M 275 52 C 375 52, 390 160, 462 160" fill="none" stroke="url(#goldBeamGrad)" strokeWidth="2.6" strokeLinecap="round" className="beam-pulse" style={{ animationDelay: "0s" }} />
              <path data-beam="l2" d="M 275 160 C 360 160, 390 160, 462 160" fill="none" stroke="url(#goldBeamGrad)" strokeWidth="2.6" strokeLinecap="round" className="beam-pulse" style={{ animationDelay: "0.8s" }} />
              <path data-beam="l3" d="M 275 268 C 375 268, 390 160, 462 160" fill="none" stroke="url(#goldBeamGrad)" strokeWidth="2.6" strokeLinecap="round" className="beam-pulse" style={{ animationDelay: "1.6s" }} />
              <path data-beam="r1" d="M 538 160 C 610 160, 625 52, 725 52" fill="none" stroke="url(#goldBeamGrad)" strokeWidth="2.6" strokeLinecap="round" className="beam-pulse" style={{ animationDelay: "0.4s" }} />
              <path data-beam="r2" d="M 538 160 C 610 160, 640 160, 725 160" fill="none" stroke="url(#goldBeamGrad)" strokeWidth="2.6" strokeLinecap="round" className="beam-pulse" style={{ animationDelay: "1.2s" }} />
              <path data-beam="r3" d="M 538 160 C 610 160, 625 268, 725 268" fill="none" stroke="url(#goldBeamGrad)" strokeWidth="2.6" strokeLinecap="round" className="beam-pulse" style={{ animationDelay: "2.0s" }} />
            </svg>

            {/* Left input nodes */}
            <div className="relative z-10 space-y-4 lg:col-span-3">
              {inputNodes.map((node) => (
                <button
                  key={node.id}
                  data-node={node.id}
                  type="button"
                  className="beam-node w-full rounded-xl border border-[#B89B62]/30 bg-[#05070A]/90 px-4 py-3.5 text-left transition hover:border-[#DEC48E]"
                >
                  <span className="block font-mono text-[10px] text-[#DEC48E]">{node.label}</span>
                  <span className="font-display text-sm font-semibold text-[#F4F6F9]">
                    {node.name}
                  </span>
                </button>
              ))}
            </div>

            {/* Center AI core node with official crest */}
            <div className="relative z-10 flex flex-col items-center justify-center py-4 lg:col-span-6">
              <button
                data-node="all"
                type="button"
                className="beam-node group relative flex h-28 w-28 items-center justify-center rounded-full border-2 border-[#DEC48E]/70 bg-[#05070A] shadow-[0_0_50px_rgba(184,155,98,0.34)] transition-transform duration-300 hover:scale-105"
                aria-label="Reset all workflow beams"
              >
                <svg className="h-20 w-20 drop-shadow-[0_0_16px_rgba(222,196,142,0.4)]">
                  <use href="#wg-crest" />
                </svg>
              </button>
              <span className="mt-3 font-mono text-[11px] uppercase tracking-widest text-[#DEC48E]">
                Web Growth AI Core
              </span>
              <span className="mt-0.5 text-xs text-[#A9B4C6]">
                Grounded in Your Approved Business Docs
              </span>
            </div>

            {/* Right output nodes */}
            <div className="relative z-10 space-y-4 lg:col-span-3">
              {outputNodes.map((node) => (
                <button
                  key={node.id}
                  data-node={node.id}
                  type="button"
                  className="beam-node w-full rounded-xl border border-[#B89B62]/30 bg-[#05070A]/90 px-4 py-3.5 text-left transition hover:border-[#DEC48E]"
                >
                  <span className="block font-mono text-[10px] text-[#DEC48E]">{node.label}</span>
                  <span className="font-display text-sm font-semibold text-[#F4F6F9]">
                    {node.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 4 deliverable cards */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="card-3d-wrap" data-tilt-card>
            <div className="card-3d studio-glass border-beam flex h-full flex-col justify-between gap-5 rounded-2xl p-6">
              <div>
                <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#DEC48E]">
                  01 / Conversations
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-[#F4F6F9]">
                  WhatsApp and Lead Qualification AI
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A9B4C6]">
                  Respond to pricing, service, and availability questions across WhatsApp Business
                  and website chat within seconds, while escalating custom enquiries to you.
                </p>
              </div>
              <div className="card-3d-depth space-y-1.5 rounded-xl border border-white/[0.08] bg-[#05070A] p-3.5 font-mono text-[11px]">
                <div className="flex justify-between text-[#A9B4C6]">
                  <span>WhatsApp Business</span>
                  <span className="text-[#DEC48E]">SOP Grounded</span>
                </div>
                <div className="text-[#F4F6F9]">
                  &quot;Custom quotes follow your discovery call. Would you like to book a
                  review?&quot;
                </div>
              </div>
            </div>
          </div>

          <div className="card-3d-wrap" data-tilt-card>
            <div className="card-3d studio-glass flex h-full flex-col justify-between gap-5 rounded-2xl p-6">
              <div>
                <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#DEC48E]">
                  02 / Scheduling
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-[#F4F6F9]">
                  24/7 AI Booking and Calendar Sync
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A9B4C6]">
                  Check live Google or Outlook Calendar openings, lock confirmed consultation slots
                  automatically, and send timely pre-call reminders.
                </p>
              </div>
              <div className="card-3d-depth rounded-xl border border-white/[0.08] bg-[#05070A] p-3.5 font-mono text-[11px]">
                <div className="mb-2 flex justify-between text-[#A9B4C6]">
                  <span>Calendar Sync</span>
                  <span className="text-[#DEC48E]">Reminder Active</span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <span className="rounded bg-white/[0.04] py-1 text-[#A9B4C6]">10:00</span>
                  <span className="rounded border border-[#DEC48E]/50 bg-[#132E4D] py-1 text-[#F1DFB6]">
                    14:00
                  </span>
                  <span className="rounded bg-white/[0.04] py-1 text-[#A9B4C6]">16:30</span>
                </div>
              </div>
            </div>
          </div>

          <div className="card-3d-wrap" data-tilt-card>
            <div className="card-3d studio-glass flex h-full flex-col justify-between gap-5 rounded-2xl p-6">
              <div>
                <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#DEC48E]">
                  03 / Pipeline
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-[#F4F6F9]">
                  CRM, Email, and Follow Up Automation
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A9B4C6]">
                  Log every website enquiry and chat lead directly into your CRM with clean tags,
                  automated follow up drafts, and instant owner alerts.
                </p>
              </div>
              <div className="card-3d-depth flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#05070A] p-3.5 font-mono text-[11px]">
                <div>
                  <div className="text-[#F4F6F9]">Lead #412 / Redesign</div>
                  <div className="text-[10px] text-[#A9B4C6]">
                    Follow up draft ready for approval
                  </div>
                </div>
                <span className="rounded-full border border-[#DEC48E]/40 bg-[#B89B62]/20 px-2.5 py-1 text-[10px] text-[#F1DFB6]">
                  Qualified
                </span>
              </div>
            </div>
          </div>

          <div className="card-3d-wrap" data-tilt-card>
            <div className="card-3d studio-glass flex h-full flex-col justify-between gap-5 rounded-2xl p-6">
              <div>
                <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#DEC48E]">
                  04 / Operations
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-[#F4F6F9]">
                  Internal Knowledge and Reporting Assistants
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A9B4C6]">
                  Organize company SOPs, onboarding guides, and weekly metrics into private
                  internal assistants owned completely by your business.
                </p>
              </div>
              <div className="card-3d-depth space-y-1 rounded-xl border border-white/[0.08] bg-[#05070A] p-3.5 font-mono text-[11px]">
                <div className="flex justify-between text-[#A9B4C6]">
                  <span>Weekly Digest</span>
                  <span className="text-[#DEC48E]">Private Account</span>
                </div>
                <div className="text-[#F4F6F9]">
                  Demo digest: 14 enquiries logged / 6 calls booked / 0 missed chats
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}