import Link from "next/link";
import CaseStage from "@/components/portfolio/CaseStage";

/* First viewport of the approved portfolio comp (mockup 05). Static server
   markup for the positioning column; the case-study stage is a client island
   whose first paint is the frozen comp state (J Luxe tab). Copy is verbatim
   from the comp; the debug prefix in the comp's kicker pill is not product
   UI, so the pill renders 'CASE STUDIES & PROOF' only. Height is content
   driven, never viewport units. */
export default function PortfolioHero() {
  return (
    <section className="relative pb-16 pt-10 lg:pb-20 lg:pt-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left column */}
          <div className="space-y-5 lg:col-span-5">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#B89B62]/35 bg-[#0D1E33]/85 px-3.5 py-1.5">
              <span className="status-pulse h-2 w-2 rounded-full bg-[#DEC48E]" />
              <span className="font-mono text-[10.5px] font-medium tracking-wide text-[#DEC48E]">
                CASE STUDIES &amp; PROOF
              </span>
            </div>

            <h1 className="font-display text-3xl font-extrabold leading-[1] text-[#F4F6F9] sm:text-5xl xl:text-[3.05rem]">
              Selected <span className="text-gold-silk">Websites, Platforms, and AI Workflows</span>{" "}
              Without Inflated Claims.
            </h1>

            <p className="text-base leading-relaxed text-[#A9B4C6] sm:text-[17px]">
              Explore real client builds, in-house SEO platforms, working automation pipelines,
              and clearly labeled concept previews built around trust, clarity, and action.
            </p>

            <div className="flex flex-col gap-3.5 pt-1 sm:flex-row">
              <Link
                href="/contact/"
                className="btn-gold inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-center text-sm font-semibold"
              >
                Discuss Your Project -&gt;
              </Link>
              <Link
                href="#portfolio-grid"
                className="btn-glass inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-center text-sm font-semibold"
              >
                Browse All Work
              </Link>
            </div>
          </div>

          {/* Right column: interactive case-study stage */}
          <div className="lg:col-span-7">
            <CaseStage />
          </div>
        </div>

        {/* Explicit accountability notice banner */}
        <div className="mt-10 flex items-start gap-3 rounded-2xl border border-[#B89B62]/30 bg-[#0A0E16]/92 px-5 py-4">
          <span className="mt-0.5 shrink-0 font-mono text-xs text-[#DEC48E]">[ACCOUNTABILITY]</span>
          <p className="text-xs leading-relaxed text-[#A9B4C6] sm:text-sm">
            Portfolio outcomes describe delivered design and implementation improvements. Unless a
            case study names a baseline, date range, and measurement source, they are not claims of
            measured traffic, ranking, revenue, or conversion gains.
          </p>
        </div>
      </div>
    </section>
  );
}