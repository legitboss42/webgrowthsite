import Link from "next/link";
import LensStudio from "@/components/about/LensStudio";

/* First viewport of the approved about comp (mockup 07). Static server
   markup for the hero column; the Architecture Lens panel on the right is
   a client island whose first paint is the frozen comp state (discipline
   01). Copy is verbatim from the comp; the debug prefix in the comp's
   kicker pill is not product UI, so the pill renders the label only. */
export default function AboutHero() {
  return (
    <section className="relative pb-20 pt-10 lg:pb-24 lg:pt-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left column */}
          <div className="space-y-5 lg:col-span-5">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#B89B62]/35 bg-[#0A0F18] px-3.5 py-1.5">
              <span className="status-pulse h-2 w-2 rounded-full bg-[#DEC48E]" />
              <span className="font-mono text-[10.5px] font-medium tracking-wide text-[#DEC48E]">
                ABOUT &amp; FOUNDER
              </span>
            </div>

            <h1 className="font-display text-3xl font-extrabold leading-none text-[#F4F6F9] sm:text-5xl xl:text-[3.05rem]">
              Premium Websites and{" "}
              <span className="text-gold-silk">Practical Business AI</span>, Built
              With Discipline.
            </h1>

            <p className="text-base leading-relaxed text-[#A9B4C6] sm:text-[17px]">
              Web Growth is led by Victorious for business owners who need their
              website and automation systems to do real commercial work. No
              template theatre. No AI hype. Every build connects positioning,
              SEO, speed, and workflow logic around measurable decisions.
            </p>

            <div className="flex flex-col gap-3.5 pt-1 sm:flex-row">
              <Link
                href="/contact/"
                className="btn-gold inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold"
              >
                Request a Website Review -&gt;
              </Link>
              <Link
                href="/portfolio/"
                className="btn-glass inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold"
              >
                View Case Studies
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-2.5 border-t border-[#B89B62]/20 pt-5 text-xs text-[#A9B4C6] sm:grid-cols-3">
              <div className="flex items-start gap-2">
                <span className="text-[#DEC48E]">&#10003;</span>
                <span>Founder-Led Execution</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-[#DEC48E]">&#10003;</span>
                <span>Zero Fabricated Claims</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-[#DEC48E]">&#10003;</span>
                <span>Full Client Ownership</span>
              </div>
            </div>
          </div>

          {/* Right column: interactive architecture lens studio */}
          <div className="lg:col-span-7">
            <LensStudio />
          </div>
        </div>
      </div>
    </section>
  );
}