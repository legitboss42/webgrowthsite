/* Section 5 of the approved comp: six stage growth system timeline. The
   server renders the default state (stage 01 active, progress bar at
   16.66%); stage switching lands as an interaction island in the motion
   phase. Copy is verbatim from the comp. */

import IslandStages from "./IslandStages";

const stages = [
  {
    num: "01",
    name: "Plan",
    detail:
      "Audit your offer, search intent, conversion leaks, and repetitive manual tasks before writing code.",
  },
  {
    num: "02",
    name: "Build",
    detail:
      "Design and develop a fast, mobile first Next.js website structured around buyer trust and clear actions.",
  },
  {
    num: "03",
    name: "Optimise",
    detail:
      "Lock in technical SEO, clean XML sitemaps, metadata, Core Web Vitals, and verified GA4 tracking.",
  },
  {
    num: "04",
    name: "Attract",
    detail:
      "Publish commercial service hubs, practical Academy guides, and free tools that earn relevant search traffic.",
  },
  {
    num: "05",
    name: "Convert",
    detail:
      "Connect WhatsApp AI replies, 24/7 booking sync, and CRM lead follow up so enquiries never go cold.",
  },
  {
    num: "06",
    name: "Monetize",
    detail:
      "Compound long term returns through recurring maintenance, SEO growth, and scalable automation workflows.",
  },
];

export default function GrowthSystem() {
  const active = stages[0];

  return (
    <section id="growth-system" className="wg-reveal py-20 lg:py-24">
      <IslandStages />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B89B62]">
              The Method
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#F4F6F9] sm:text-4xl">
              Our Six Stage Website and AI Growth System
            </h2>
          </div>
          <span className="font-mono text-xs text-[#A9B4C6]">
            Select any stage to inspect deliverables
          </span>
        </div>

        <div className="mt-10">
          <div className="relative mb-5 hidden h-px w-full overflow-hidden bg-white/[0.08] lg:block">
            <div
              id="stageProgressBar"
              className="h-full bg-gradient-to-r from-[#8F7544] via-[#DEC48E] to-[#F1DFB6] transition-all duration-500"
              style={{ width: "16.66%" }}
            />
          </div>
          <div
            id="stageTimeline"
            className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
          >
            {stages.map((stage, index) => {
              const on = index === 0;
              return (
                <button
                  key={stage.num}
                  data-stage={index}
                  type="button"
                  className={`stage-btn studio-glass rounded-xl p-4 text-left ${
                    on
                      ? "border-[#DEC48E]/70 bg-[#132E4D]/50"
                      : "border-white/[0.08]"
                  }`}
                >
                  <span
                    className={`font-mono text-xs ${on ? "text-[#DEC48E]" : "text-[#A9B4C6]"}`}
                  >
                    {stage.num}
                  </span>
                  <div className="mt-1.5 font-display text-base font-bold text-[#F4F6F9]">
                    {stage.name}
                  </div>
                </button>
              );
            })}
          </div>
          <div id="stageDetailPanel" className="studio-glass mt-5 rounded-2xl p-5 sm:p-6">
            <div className="fade-slide-in flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <span className="font-mono text-xs text-[#DEC48E]">
                  Stage {active.num} / {active.name}
                </span>
                <p className="mt-1.5 text-sm text-[#F4F6F9] sm:text-base">
                  {active.detail}
                </p>
              </div>
              <a
                href="/about/"
                className="shrink-0 font-mono text-xs text-[#DEC48E] hover:underline"
              >
                See how we work -&gt;
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}