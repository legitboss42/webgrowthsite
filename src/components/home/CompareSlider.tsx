/* Section 3 of the approved comp: draggable compare slider, Manual Workflows
   vs. Practical AI Setup. The 50/50 default state is server rendered (left
   pane clipped, handle centered); drag and snap interactions land in the
   motion phase. Copy is verbatim from the comp. */

import IslandCompare from "./IslandCompare";

export default function CompareSlider() {
  return (
    <section id="compare" className="wg-reveal py-20 lg:py-24">
      <IslandCompare />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B89B62]">
              Interactive Split Comparison
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#F4F6F9] sm:text-4xl">
              Manual Workflows vs. Practical AI Setup
            </h2>
            <p className="mt-2 text-sm text-[#A9B4C6] sm:text-base">
              Drag the gold laser divider left or right to compare an unassisted inbox against a
              connected Web Growth AI setup.
            </p>
          </div>
          {/* Quick-Snap Buttons */}
          <div className="inline-flex self-start rounded-xl border border-[#B89B62]/30 bg-[#0A0F18] p-1 lg:self-auto">
            <button
              data-snap="12"
              type="button"
              className="snap-btn rounded-lg px-3.5 py-2 text-xs font-medium text-[#A9B4C6] transition hover:text-[#F4F6F9]"
            >
              Show Manual
            </button>
            <button
              data-snap="50"
              type="button"
              className="snap-btn rounded-lg border border-[#DEC48E]/45 bg-[#132E4D] px-3.5 py-2 text-xs font-medium text-[#DEC48E]"
            >
              50/50 Split
            </button>
            <button
              data-snap="88"
              type="button"
              className="snap-btn rounded-lg px-3.5 py-2 text-xs font-medium text-[#A9B4C6] transition hover:text-[#F4F6F9]"
            >
              Show AI Setup
            </button>
          </div>
        </div>

        {/* Draggable Compare Container */}
        <div
          id="compareContainer"
          className="relative h-[460px] w-full touch-none select-none overflow-hidden rounded-3xl border border-[#B89B62]/35 bg-[#05070A] shadow-[0_32px_80px_-24px_rgba(0,0,0,0.96)] sm:h-[420px]"
        >
          {/* RIGHT BASE LAYER: Practical AI Setup by Web Growth */}
          <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-br from-[#0D1E33] via-[#0A0F18] to-[#05070A] p-5 sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#DEC48E]/45 bg-[#B89B62]/20 px-3 py-1 font-mono text-[11px] text-[#DEC48E]">
                <span className="status-pulse h-1.5 w-1.5 rounded-full bg-[#DEC48E]" />
                Practical AI Setup by Web Growth
              </span>
              <span className="font-mono text-[11px] text-[#DEC48E]">Avg Reply: 3 sec</span>
            </div>

            <div className="my-auto grid grid-cols-1 gap-4 py-4 md:grid-cols-3">
              <div className="space-y-2 rounded-2xl border border-[#DEC48E]/35 bg-[#05070A]/80 p-4">
                <div className="flex items-center justify-between font-mono text-[10px] text-[#DEC48E]">
                  <span>WhatsApp Business</span>
                  <span>Replied in 3s</span>
                </div>
                <p className="text-xs leading-relaxed text-[#F4F6F9]">
                  &quot;Hello! Our consultation slots for Thursday 2:00 PM are open. I have
                  reserved it provisionally for you.&quot;
                </p>
                <span className="inline-block rounded bg-[#132E4D] px-2 py-0.5 font-mono text-[9.5px] text-[#DEC48E]">
                  Qualified Lead Summary Sent
                </span>
              </div>

              <div className="space-y-2 rounded-2xl border border-[#DEC48E]/35 bg-[#05070A]/80 p-4">
                <div className="flex items-center justify-between font-mono text-[10px] text-[#DEC48E]">
                  <span>Google Calendar</span>
                  <span>Confirmed</span>
                </div>
                <div className="rounded-lg border border-[#DEC48E]/40 bg-[#132E4D]/80 p-2.5 text-xs text-[#F4F6F9]">
                  Thu 17 Dec, 14:00 WAT<br />
                  <span className="text-[11px] text-[#A9B4C6]">
                    Automated 24h reminder queued
                  </span>
                </div>
              </div>

              <div className="space-y-2 rounded-2xl border border-[#DEC48E]/35 bg-[#05070A]/80 p-4">
                <div className="flex items-center justify-between font-mono text-[10px] text-[#DEC48E]">
                  <span>CRM &amp; Owner Control</span>
                  <span>Synced</span>
                </div>
                <div className="text-xs font-medium text-[#F4F6F9]">
                  Deal #412 Logged Automatically
                </div>
                <p className="text-[11px] text-[#A9B4C6]">
                  Custom quote draft sitting in your Human Approval queue. Zero manual copy paste.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-white/[0.08] pt-3 font-mono text-xs text-[#DEC48E]">
              <span>0 Missed Evening Enquiries</span>
              <span>Full Human Oversight</span>
            </div>
          </div>

          {/* LEFT CLIPPED OVERLAY LAYER: Manual Workflows */}
          <div
            id="compareLeftPane"
            className="absolute inset-0 flex flex-col justify-between bg-gradient-to-br from-[#0A0F18] via-[#070B12] to-[#05070A] p-5 sm:p-8"
            style={{ clipPath: "inset(0 50% 0 0)" }}
          >
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 font-mono text-[11px] text-[#A9B4C6]">
                Manual Workflows (Without AI)
              </span>
              <span className="font-mono text-[11px] text-[#A9B4C6]">Wait Time: 4+ hours</span>
            </div>

            <div className="my-auto grid grid-cols-1 gap-4 py-4 md:grid-cols-3">
              <div className="space-y-2 rounded-2xl border border-white/10 bg-[#05070A]/90 p-4">
                <div className="flex items-center justify-between font-mono text-[10px] text-[#A9B4C6]">
                  <span>WhatsApp Inbox</span>
                  <span className="rounded bg-white/10 px-1.5 py-0.5 text-[#F4F6F9]">
                    9 Unread
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[#A9B4C6]">
                  &quot;Hello, is anyone available to share your pricing?&quot; (Sent 4h 18m ago,
                  unread)
                </p>
                <span className="inline-block rounded bg-white/[0.05] px-2 py-0.5 font-mono text-[9.5px] text-[#A9B4C6]">
                  Prospect Messaged Competitor
                </span>
              </div>

              <div className="space-y-2 rounded-2xl border border-white/10 bg-[#05070A]/90 p-4">
                <div className="flex items-center justify-between font-mono text-[10px] text-[#A9B4C6]">
                  <span>Evening Enquiries</span>
                  <span>Missed</span>
                </div>
                <div className="rounded-lg border border-white/[0.07] bg-white/[0.03] p-2.5 text-xs text-[#A9B4C6]">
                  3 website forms waiting since 7:40 PM.<br />
                  <span className="text-[11px]">Manual back and forth starts tomorrow.</span>
                </div>
              </div>

              <div className="space-y-2 rounded-2xl border border-white/10 bg-[#05070A]/90 p-4">
                <div className="flex items-center justify-between font-mono text-[10px] text-[#A9B4C6]">
                  <span>Spreadsheet Admin</span>
                  <span>Delayed</span>
                </div>
                <div className="text-xs font-medium text-[#A9B4C6]">
                  Manual Copy Paste Required
                </div>
                <p className="text-[11px] text-[#A9B4C6]/80">
                  Phone numbers scattered across chats. Follow ups forgotten during busy days.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-white/[0.06] pt-3 font-mono text-xs text-[#A9B4C6]">
              <span>Slow Evening &amp; Weekend Replies</span>
              <span>Repetitive Admin Bottleneck</span>
            </div>
          </div>

          {/* Glowing Vertical Brushed-Gold Laser Divider + Tactile Knurled Handle */}
          <div
            id="compareHandle"
            className="pointer-events-none absolute top-0 bottom-0 z-20"
            style={{ left: "50%", transform: "translateX(-50%)" }}
          >
            <div className="h-full w-[2px] bg-gradient-to-b from-transparent via-[#DEC48E] to-transparent shadow-[0_0_20px_#DEC48E,0_0_8px_#F1DFB6]" />
            {/* Specular Shimmer Sparks */}
            <span
              className="laser-spark absolute top-[28%] -left-[2px] h-1.5 w-1.5 rounded-full bg-[#F1DFB6]"
              style={{ animationDelay: "0s" }}
            />
            <span
              className="laser-spark absolute top-[62%] -left-[1px] h-1 w-1 rounded-full bg-[#DEC48E]"
              style={{ animationDelay: "0.9s" }}
            />
            <span
              className="laser-spark absolute top-[78%] -left-[2px] h-1.5 w-1.5 rounded-full bg-[#B89B62]"
              style={{ animationDelay: "1.5s" }}
            />

            {/* Tactile Knurled Circular Drag Handle */}
            <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#DEC48E] bg-[#0A0F18] shadow-[0_0_24px_rgba(222,196,142,0.5)]">
              <svg
                className="h-5 w-5 text-[#F1DFB6]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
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