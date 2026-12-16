/* Right-sized scope compare from the approved Services comp: Option A
   (single workflow or service start) vs Option B (connected website + AI
   system) behind a draggable gold laser divider. The 50/50 split state is
   server rendered exactly as the comp freezes it; drag and snap-button
   interactions land in the motion phase. Copy is verbatim from the comp. */

export default function ScopeCompare() {
  return (
    <section id="scope-compare" className="wg-reveal py-20 lg:py-24">
      <div className="gold-divider mx-auto mb-16 max-w-7xl" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B89B62]">
              Right-Sized Scope
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#F4F6F9] sm:text-4xl">
              Start With One Focused Workflow or Build a Connected Growth System
            </h2>
            <p className="mt-2 text-sm text-[#A9B4C6] sm:text-base">
              Businesses newly incorporating AI do not need an expensive enterprise overhaul to
              begin. Drag the gold divider to compare both starting paths.
            </p>
          </div>
          <div className="inline-flex flex-wrap self-start rounded-xl border border-[#B89B62]/30 bg-[#0A0F18] p-1 lg:self-auto">
            <button
              type="button"
              data-snap="12"
              className="snap-btn rounded-lg px-3 py-2 text-xs font-medium text-[#A9B4C6] transition hover:text-[#F4F6F9]"
            >
              View Single Workflow Start
            </button>
            <button
              type="button"
              data-snap="50"
              className="snap-btn rounded-lg border border-[#DEC48E]/45 bg-[#132E4D] px-3 py-2 text-xs font-medium text-[#DEC48E] transition"
            >
              Split 50/50
            </button>
            <button
              type="button"
              data-snap="88"
              className="snap-btn rounded-lg px-3 py-2 text-xs font-medium text-[#A9B4C6] transition hover:text-[#F4F6F9]"
            >
              View Connected Growth System
            </button>
          </div>
        </div>

        {/* Draggable compare container, frozen at the comp 50/50 state */}
        <div
          id="compareContainer"
          className="relative flex w-full select-none flex-col gap-4 overflow-hidden rounded-3xl border border-[#B89B62]/35 bg-[#05070A] shadow-[0_32px_80px_-24px_rgba(0,0,0,0.96)] md:block md:h-[460px] md:gap-0"
        >
          {/* Right base layer: Option B connected system */}
          <div className="order-2 flex flex-col justify-between bg-gradient-to-br from-[#132E4D]/75 via-[#0A0F18] to-[#05070A] p-6 sm:p-10 md:absolute md:inset-0">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#DEC48E]/45 bg-[#B89B62]/20 px-3 py-1 font-mono text-[11px] text-[#DEC48E]">
                Option B: Connected Website + AI System
              </span>
              <span className="font-mono text-[11px] text-[#DEC48E]">Unified Growth Stack</span>
            </div>

            <div className="my-auto grid grid-cols-1 gap-4 py-4 md:grid-cols-3">
              <div className="space-y-1.5 rounded-2xl border border-[#DEC48E]/35 bg-[#05070A]/80 p-4">
                <div className="font-mono text-[10px] text-[#DEC48E]">01 / Website &amp; SEO</div>
                <div className="font-display text-sm font-bold text-[#F4F6F9]">
                  Conversion Website + Technical SEO
                </div>
                <p className="text-xs text-[#A9B4C6]">
                  Fast Next.js pages, clean service architecture, and verified GA4 tracking.
                </p>
              </div>
              <div className="space-y-1.5 rounded-2xl border border-[#DEC48E]/35 bg-[#05070A]/80 p-4">
                <div className="font-mono text-[10px] text-[#DEC48E]">02 / AI Workflows</div>
                <div className="font-display text-sm font-bold text-[#F4F6F9]">
                  AI Enquiry &amp; Booking Sync
                </div>
                <p className="text-xs text-[#A9B4C6]">
                  WhatsApp and web triage connected directly to Google Calendar and your CRM.
                </p>
              </div>
              <div className="space-y-1.5 rounded-2xl border border-[#DEC48E]/35 bg-[#05070A]/80 p-4">
                <div className="font-mono text-[10px] text-[#DEC48E]">03 / Compounding</div>
                <div className="font-display text-sm font-bold text-[#F4F6F9]">
                  Ongoing Care &amp; Support
                </div>
                <p className="text-xs text-[#A9B4C6]">
                  Monthly maintenance, SEO refinement, and reliable workflow monitoring.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-white/[0.08] pt-3 font-mono text-xs text-[#DEC48E]">
              <span>Built as one connected system</span>
              <span>Ideal for full redesigns &amp; scale</span>
            </div>
          </div>

          {/* Left clipped overlay: Option A single start, comp-frozen at 50% */}
          <div className="order-1 flex flex-col justify-between bg-gradient-to-br from-[#132E4D]/35 via-[#0A0F18] to-[#05070A] p-6 sm:p-10 md:absolute md:inset-0 md:[clip-path:inset(0_50%_0_0)]">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 font-mono text-[11px] text-[#F4F6F9]">
                Option A: Single Workflow or Service Start
              </span>
              <span className="font-mono text-[11px] text-[#A9B4C6]">Low-Friction Entry</span>
            </div>

            <div className="my-auto grid grid-cols-1 gap-4 py-4 md:grid-cols-3">
              <div className="space-y-1.5 rounded-2xl border border-white/10 bg-[#05070A]/90 p-4">
                <div className="font-mono text-[10px] text-[#A9B4C6]">01 / Focused Target</div>
                <div className="font-display text-sm font-bold text-[#F4F6F9]">
                  Pick 1 Priority Bottleneck
                </div>
                <p className="text-xs text-[#A9B4C6]">
                  Start with WhatsApp AI replies, a Website Audit, or Monthly Maintenance.
                </p>
              </div>
              <div className="space-y-1.5 rounded-2xl border border-white/10 bg-[#05070A]/90 p-4">
                <div className="font-mono text-[10px] text-[#A9B4C6]">02 / Fast Turnaround</div>
                <div className="font-display text-sm font-bold text-[#F4F6F9]">
                  Lower Upfront Investment
                </div>
                <p className="text-xs text-[#A9B4C6]">
                  Prove measurable value quickly without disrupting your team or existing tools.
                </p>
              </div>
              <div className="space-y-1.5 rounded-2xl border border-white/10 bg-[#05070A]/90 p-4">
                <div className="font-mono text-[10px] text-[#A9B4C6]">03 / Expand Safely</div>
                <div className="font-display text-sm font-bold text-[#F4F6F9]">
                  Expand Only When Ready
                </div>
                <p className="text-xs text-[#A9B4C6]">
                  Add booking sync, CRM routing, or a website rebuild once the first win is live.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-white/[0.06] pt-3 font-mono text-xs text-[#A9B4C6]">
              <span>Zero disruption to staff</span>
              <span>Ideal for first-time AI adopters</span>
            </div>
          </div>

          {/* Gold laser divider handle, centered at the comp 50/50 state */}
          <div
            className="pointer-events-none absolute top-0 bottom-0 z-20 hidden md:block"
            style={{ left: "50%", transform: "translateX(-50%)" }}
          >
            <div className="h-full w-[2px] bg-gradient-to-b from-transparent via-[#DEC48E] to-transparent shadow-[0_0_20px_#DEC48E,0_0_8px_#F4F6F9]" />
            <span
              className="laser-spark absolute top-[28%] -left-[2px] h-1.5 w-1.5 rounded-full bg-[#F4F6F9]"
              style={{ animationDelay: "0s" }}
            />
            <span
              className="laser-spark absolute top-[68%] -left-[1px] h-1 w-1 rounded-full bg-[#DEC48E]"
              style={{ animationDelay: "1s" }}
            />
            <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#DEC48E] bg-[#0A0F18] shadow-[0_0_24px_rgba(222,196,142,0.5)]">
              <svg
                className="h-5 w-5 text-[#F4F6F9]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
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