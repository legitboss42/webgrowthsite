import Link from "next/link";
import PriceTabs from "@/components/pricing/PriceTabs";

/* Sections 2 to 4 of the approved pricing comp: the tabbed tiers block
   (all tracks stay crawlable in the DOM; the pills only reorder and dim
   groups). Copy is verbatim from the comp; internal destinations are
   next/link routes, not the mockup's absolute URLs. */

const quoteLink =
  "btn-glass inline-flex items-center justify-center rounded-xl px-5 py-3 text-center text-xs font-semibold";
const goldLink =
  "btn-gold inline-flex items-center justify-center rounded-xl px-5 py-3.5 text-center text-xs font-semibold";
const glassArticle = "studio-glass flex flex-col justify-between gap-5 rounded-3xl p-7";
const kicker = "block font-mono text-[10px] text-[#DEC48E]";
const meta = "font-mono text-xs text-[#DEC48E]";

export default function TiersSection() {
  return (
      <section id="pricing-tiers" className="wg-reveal py-20 lg:py-24">
        <div className="gold-divider mx-auto mb-16 max-w-7xl" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B89B62]">
                CLEAR STARTING TIERS
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold text-[#F4F6F9] sm:text-4xl">
                Website Builds, AI Setup, and Ongoing Care
              </h2>
            </div>
            <PriceTabs />
          </div>

          <div className="mt-12 flex flex-col space-y-14">
            {/* Track 1: website builds */}
            <div data-price-group="web" className="space-y-5 transition-opacity duration-300">
              <div className="flex items-center justify-between border-b border-[#B89B62]/20 pb-2.5">
                <h3 className="font-display text-2xl font-bold text-[#F4F6F9]">Website Builds</h3>
                <span className="font-mono text-xs text-[#A9B4C6]">2 to 8 Weeks Delivery</span>
              </div>
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <article className={`${glassArticle} gap-6 rounded-3xl p-7`}>
                  <div className="space-y-4">
                    <span className="block font-mono text-[10.5px] text-[#B89B62]">FOUNDATION</span>
                    <div className="font-display text-3xl font-extrabold text-[#F4F6F9]">
                      From $1,500
                    </div>
                    <p className="text-sm leading-relaxed text-[#A9B4C6]">
                      Clean, credible business website built for speed, mobile clarity, and direct
                      enquiry capture.
                    </p>
                    <div className="border-y border-white/[0.07] py-2 font-mono text-xs text-[#DEC48E]">
                      Timeline: 2 to 3 weeks
                    </div>
                    <ul className="space-y-2 text-xs text-[#A9B4C6]">
                      <li>+ Core business pages and mobile-first Next.js build</li>
                      <li>+ Foundational on-page SEO and metadata</li>
                      <li>+ Contact form and WhatsApp enquiry routing</li>
                    </ul>
                  </div>
                  <Link href="/contact/?package=Foundation" className={quoteLink}>
                    Request Foundation Quote -&gt;
                  </Link>
                </article>

                <article className="studio-glass border-beam flex flex-col justify-between gap-6 rounded-3xl p-7">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10.5px] text-[#DEC48E]">GROWTH</span>
                      <span className="rounded-full border border-[#DEC48E]/45 bg-[#B89B62]/20 px-2.5 py-0.5 font-mono text-[9.5px] text-[#DEC48E]">
                        Most Popular
                      </span>
                    </div>
                    <div className="font-display text-3xl font-extrabold text-[#F4F6F9]">
                      From $3,500
                    </div>
                    <p className="text-sm leading-relaxed text-[#A9B4C6]">
                      Businesses that need a sharper sales experience, stronger conversion paths,
                      and cleaner marketing infrastructure.
                    </p>
                    <div className="border-y border-white/[0.07] py-2 font-mono text-xs text-[#DEC48E]">
                      Timeline: 3 to 5 weeks
                    </div>
                    <ul className="space-y-2 text-xs text-[#F4F6F9]">
                      <li>+ Expanded information architecture and premium polish</li>
                      <li>+ Sharper service-page and homepage conversion flow</li>
                      <li>+ Deeper SEO, content, and UX refinement</li>
                      <li>+ Analytics, lead-routing, and growth-ready setup</li>
                    </ul>
                  </div>
                  <Link href="/contact/?package=Growth" className={goldLink}>
                    Request Growth Quote -&gt;
                  </Link>
                </article>

                <article className={`${glassArticle} gap-6 rounded-3xl p-7`}>
                  <div className="space-y-4">
                    <span className="block font-mono text-[10.5px] text-[#B89B62]">PLATFORM</span>
                    <div className="font-display text-3xl font-extrabold text-[#F4F6F9]">
                      From $6,500
                    </div>
                    <p className="text-sm leading-relaxed text-[#A9B4C6]">
                      Brands building a full website growth platform with services, academy
                      content, tools, authority assets, and ongoing optimization.
                    </p>
                    <div className="border-y border-white/[0.07] py-2 font-mono text-xs text-[#DEC48E]">
                      Timeline: 5 to 8 weeks
                    </div>
                    <ul className="space-y-2 text-xs text-[#A9B4C6]">
                      <li>+ Multi-hub service, Academy, and free-tool architecture</li>
                      <li>+ Custom interactive workflows and CRM integrations</li>
                      <li>+ Full technical SEO, schema, and launch QA</li>
                    </ul>
                  </div>
                  <Link href="/contact/?package=Platform" className={quoteLink}>
                    Request Platform Quote -&gt;
                  </Link>
                </article>
              </div>
            </div>

            {/* Track 2: AI setup and automation */}
            <div data-price-group="ai" className="space-y-5 transition-opacity duration-300">
              <div className="flex items-center justify-between border-b border-[#B89B62]/20 pb-2.5">
                <h3 className="font-display text-2xl font-bold text-[#F4F6F9]">
                  AI Setup and Automation
                </h3>
                <span className="font-mono text-xs text-[#DEC48E]">Client Owns All API Accounts</span>
              </div>
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <article className={glassArticle}>
                  <div className="space-y-3">
                    <span className={kicker}>ENTRY DIAGNOSTIC</span>
                    <h4 className="font-display text-xl font-bold text-[#F4F6F9]">
                      Website &amp; AI Readiness Audit
                    </h4>
                    <div className={meta}>Low-Friction Entry Scope</div>
                    <p className="text-sm leading-relaxed text-[#A9B4C6]">
                      A written audit of your current site, enquiry flow, and top repetitive
                      bottleneck with a prioritized build roadmap.
                    </p>
                  </div>
                  <Link href="/contact/?service=audit" className={quoteLink}>
                    Request Readiness Audit -&gt;
                  </Link>
                </article>

                <article className={`${glassArticle} border-beam`}>
                  <div className="space-y-3">
                    <span className={kicker}>FIRST-TIME AI ADOPTERS</span>
                    <h4 className="font-display text-xl font-bold text-[#F4F6F9]">
                      Starter Single-Workflow AI Setup
                    </h4>
                    <div className={meta}>1 to 2 Weeks | Confirmed After Review</div>
                    <p className="text-sm leading-relaxed text-[#A9B4C6]">
                      1 focused workflow such as WhatsApp lead AI, 24/7 booking sync, or CRM
                      follow-up with human approval guardrails.
                    </p>
                  </div>
                  <Link
                    href="/services/ai-setup-for-businesses/"
                    className={goldLink}
                  >
                    Explore AI Setup -&gt;
                  </Link>
                </article>

                <article className={glassArticle}>
                  <div className="space-y-3">
                    <span className={kicker}>UNIFIED STACK</span>
                    <h4 className="font-display text-xl font-bold text-[#F4F6F9]">
                      Connected Website + AI System
                    </h4>
                    <div className={meta}>Custom Fixed Scope</div>
                    <p className="text-sm leading-relaxed text-[#A9B4C6]">
                      Combines a fast conversion website with multi-step automated lead capture,
                      calendar booking, and human-in-the-loop controls.
                    </p>
                  </div>
                  <Link href="/contact/?service=connected-system" className={quoteLink}>
                    Scope Connected System -&gt;
                  </Link>
                </article>
              </div>
            </div>

            {/* Track 3: audits and monthly care */}
            <div data-price-group="care" className="space-y-5 transition-opacity duration-300">
              <div className="flex items-center justify-between border-b border-[#B89B62]/20 pb-2.5">
                <h3 className="font-display text-2xl font-bold text-[#F4F6F9]">
                  Audits and Monthly Care
                </h3>
                <span className="font-mono text-xs text-[#A9B4C6]">No Long-Term Lock-In</span>
              </div>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <article className={glassArticle}>
                  <div className="space-y-3">
                    <span className={kicker}>RECURRING CARE</span>
                    <h4 className="font-display text-xl font-bold text-[#F4F6F9]">
                      Monthly Website Maintenance &amp; Support
                    </h4>
                    <p className="text-sm leading-relaxed text-[#A9B4C6]">
                      Ongoing updates, uptime checks, backups, speed protection, and technical
                      care so your website stays reliable every month.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-3">
                    <Link
                      href="/services/website-maintenance/"
                      className="font-mono text-xs text-[#DEC48E] hover:underline"
                    >
                      View Maintenance Service -&gt;
                    </Link>
                    <Link
                      href="/blog/small-business-website-maintenance-plan/"
                      className="font-mono text-[11px] text-[#A9B4C6] hover:text-[#F4F6F9]"
                    >
                      Read Maintenance Guide
                    </Link>
                  </div>
                </article>

                <article className={glassArticle}>
                  <div className="space-y-3">
                    <span className={kicker}>SEARCH GROWTH</span>
                    <h4 className="font-display text-xl font-bold text-[#F4F6F9]">
                      Technical SEO Retainer
                    </h4>
                    <p className="text-sm leading-relaxed text-[#A9B4C6]">
                      Monthly Search Console analysis, technical SEO fixes, service-page
                      optimization, and internal linking without empty promises.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-3">
                    <Link
                      href="/services/search-engine-optimisation/"
                      className="font-mono text-xs text-[#DEC48E] hover:underline"
                    >
                      View SEO Service -&gt;
                    </Link>
                    <Link
                      href="/blog/small-business-seo-monthly-cost/"
                      className="font-mono text-[11px] text-[#A9B4C6] hover:text-[#F4F6F9]"
                    >
                      Read Monthly SEO Cost Guide
                    </Link>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </div>
      </section>
  );
}