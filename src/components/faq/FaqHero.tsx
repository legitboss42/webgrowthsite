import Link from "next/link";
import FaqSearchStudio from "@/components/faq/FaqSearchStudio";

/* First viewport of the approved FAQ comp (mockup 08). The left column
   is static server markup; the search and quick-jump card on the right
   is a client island wired to the shared FAQ studio state. Copy is
   verbatim from the comp; the debug prefix in the kicker pill is not
   product UI, so the pill renders the label only. The timeline clarity
   note links to the shipped pricing page, the source of every timeline
   quoted below it. */

const chips = [
  "01 Realistic 2 to 8 Week Timelines",
  "02 100% Client Ownership",
  "03 Zero AI API Markup",
];

export default function FaqHero() {
  return (
    <section className="relative pb-14 pt-10 lg:pb-16 lg:pt-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left column */}
          <div className="space-y-5 lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#B89B62]/35 bg-[#0A0F18] px-3.5 py-1.5">
              <span className="status-pulse h-2 w-2 rounded-full bg-[#DEC48E]" />
              <span className="font-mono text-[10.5px] font-medium tracking-wide text-[#DEC48E]">
                CLEAR ANSWERS &amp; OBJECTIONS
              </span>
            </div>

            <h1 className="font-display text-3xl font-extrabold leading-none text-[#F4F6F9] sm:text-5xl xl:text-[3.05rem]">
              Clear Answers on{" "}
              <span className="text-gold-silk">
                Pricing, Timelines, Ownership, and Business AI
              </span>
              .
            </h1>

            <p className="text-base leading-relaxed text-[#A9B4C6] sm:text-[17px]">
              Direct, plain-English answers for business owners deciding
              whether Web Growth is the right fit for a website build,
              redesign, SEO cleanup, or AI workflow setup. No vague sales
              copy.
            </p>

            <div className="flex flex-wrap gap-2.5 font-mono text-xs text-[#DEC48E]">
              {chips.map((chip) => (
                <span
                  key={chip}
                  className="rounded-lg border border-[#B89B62]/30 bg-[#0A0E16] px-3 py-1.5"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>

          {/* Right column: Search & Quick-Jump Control Card */}
          <div className="lg:col-span-6">
            <FaqSearchStudio />
          </div>
        </div>

        {/* Editorial consistency note: timelines align with the published
            pricing tiers, no retired delivery claims anywhere on the page. */}
        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-[#B89B62]/30 bg-[#0A0E16]/90 px-5 py-3.5">
          <span className="mt-0.5 shrink-0 font-mono text-[11px] text-[#DEC48E]">
            [TIMELINE CLARITY]
          </span>
          <p className="text-xs leading-relaxed text-[#A9B4C6] sm:text-sm">
            Every project timeline below aligns directly with our published{" "}
            <Link
              href="/pricing/"
              className="text-[#DEC48E] hover:underline"
            >
              Pricing &amp; Scope
            </Link>{" "}
            tiers: 2 to 3 weeks for Foundation websites, 3 to 5 weeks for
            Growth builds, 5 to 8 weeks for Platform builds, and 1 to 2
            weeks for focused single-workflow AI setups.
          </p>
        </div>
      </div>
    </section>
  );
}