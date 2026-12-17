import Link from "next/link";
import ScopeStudio from "@/components/pricing/ScopeStudio";

/* First viewport of the approved pricing comp (mockup 04). Static server
   markup for the positioning column; the scope studio is a client island
   whose first paint is the frozen comp state (Growth tier). Copy is
   verbatim from the comp; the debug prefix in the comp's kicker pill is
   not product UI, so the pill renders 'TRANSPARENT PRICING' only. Height
   is content driven, never viewport units. */
export default function PricingHero() {
  return (
    <section className="relative pb-20 pt-10 lg:pb-24 lg:pt-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left column */}
          <div className="space-y-5 lg:col-span-5">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#B89B62]/35 bg-[#0D1E33]/85 px-3.5 py-1.5">
              <span className="status-pulse h-2 w-2 rounded-full bg-[#DEC48E]" />
              <span className="font-mono text-[10.5px] font-medium tracking-wide text-[#DEC48E]">
                TRANSPARENT PRICING
              </span>
            </div>

            <h1 className="font-display text-3xl font-extrabold leading-[1.08] text-[#F4F6F9] sm:text-5xl xl:text-[3.05rem]">
              Transparent <span className="text-gold-silk">Website and Business AI</span> Pricing
              Without Hidden Lock-In.
            </h1>

            <p className="text-base leading-relaxed text-[#A9B4C6] sm:text-[17px]">
              Clear starting tiers for business websites alongside scoped AI setup for small
              businesses, readiness audits, and monthly care plans. You own your code, domain, and
              AI accounts from day one.
            </p>

            <div className="flex flex-col gap-3.5 pt-1 sm:flex-row">
              <Link
                href="/contact/"
                className="btn-gold inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-center text-sm font-semibold"
              >
                Book a Scope &amp; AI Review -&gt;
              </Link>
              <Link
                href="#pricing-tiers"
                className="btn-glass inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-center text-sm font-semibold"
              >
                Compare Packages
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-2.5 border-t border-[#B89B62]/20 pt-5 text-xs text-[#A9B4C6] sm:grid-cols-3">
              <div className="flex items-start gap-2">
                <span className="mt-0.5 text-[#DEC48E]">&#10003;</span>
                <span>Fixed Scope Before Build</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="mt-0.5 text-[#DEC48E]">&#10003;</span>
                <span>Zero AI API Markup</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="mt-0.5 text-[#DEC48E]">&#10003;</span>
                <span>Realistic 2 to 8 Week Delivery</span>
              </div>
            </div>
          </div>

          {/* Right column: interactive scope and investment studio */}
          <div id="scope-studio" className="lg:col-span-7">
            <ScopeStudio />
          </div>
        </div>
      </div>
    </section>
  );
}