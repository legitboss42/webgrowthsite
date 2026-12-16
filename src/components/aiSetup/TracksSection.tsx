import Link from "next/link";

/* Section 5 of the approved AI Setup comp: three engagement tracks plus
   the transparent scope bar. Static server markup. Per the no-prices
   decision the comp's "$1,500 / $3,500 / $6,500" parenthetical is
   dropped; the bar points at the pricing page instead. Delivery
   ranges stay within the approved tier ranges. */
export default function TracksSection() {
  return (
    <section id="tracks" className="wg-reveal py-20 lg:py-24">
      <div className="gold-divider mx-auto mb-16 max-w-7xl" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B89B62]">
            ENGAGEMENT TRACKS
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-[#F4F6F9] sm:text-4xl">
            Flexible Ways to Introduce AI Into Your Business
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Track 01 */}
          <div className="card-3d-wrap">
            <article className="card-3d studio-glass flex h-full flex-col justify-between gap-6 rounded-3xl p-7">
              <div className="space-y-4">
                <span className="block font-mono text-[10.5px] text-[#B89B62]">TRACK 01 / FIRST WORKFLOW</span>
                <h3 className="font-display text-2xl font-bold text-[#F4F6F9]">Single Workflow AI Starter</h3>
                <p className="text-sm leading-relaxed text-[#A9B4C6]">
                  For businesses testing AI for the first time on one clear job like WhatsApp lead
                  capture, booking automation, or inbox triage.
                </p>
                <div className="space-y-2 pt-2 font-mono text-xs text-[#F4F6F9]">
                  <div className="flex justify-between border-b border-white/[0.06] py-1.5">
                    <span className="text-[#A9B4C6]">Typical Delivery</span>
                    <span className="text-[#DEC48E]">1 to 2 Weeks</span>
                  </div>
                  <div className="flex justify-between border-b border-white/[0.06] py-1.5">
                    <span className="text-[#A9B4C6]">Pricing Model</span>
                    <span className="text-[#DEC48E]">Fixed Scope After Review</span>
                  </div>
                </div>
                <ul className="space-y-2 pt-1 text-xs text-[#A9B4C6]">
                  <li>+ 1 priority workflow built in your accounts</li>
                  <li>+ Rule-first filtering + business doc grounding</li>
                  <li>+ Human approval gate + staff handover guide</li>
                </ul>
              </div>
              <Link
                href="/contact?service=ai-starter"
                className="btn-glass inline-flex items-center justify-center rounded-xl px-5 py-3 text-xs font-semibold"
              >
                Request Starter Scope -&gt;
              </Link>
            </article>
          </div>

          {/* Track 02: featured with border beam */}
          <div className="card-3d-wrap">
            <article className="card-3d studio-glass border-beam flex h-full flex-col justify-between gap-6 rounded-3xl p-7">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10.5px] text-[#DEC48E]">TRACK 02 / MOST COMPLETE</span>
                  <span className="rounded-full border border-[#DEC48E]/45 bg-[#B89B62]/20 px-2.5 py-0.5 font-mono text-[9.5px] text-[#DEC48E]">
                    Featured
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold text-[#F4F6F9]">Connected Website + AI System</h3>
                <p className="text-sm leading-relaxed text-[#A9B4C6]">
                  For growing teams combining a high-converting website or landing page with
                  multi-step AI lead qualification, calendar booking, and CRM sync.
                </p>
                <div className="space-y-2 pt-2 font-mono text-xs text-[#F4F6F9]">
                  <div className="flex justify-between border-b border-white/[0.06] py-1.5">
                    <span className="text-[#A9B4C6]">Typical Delivery</span>
                    <span className="text-[#DEC48E]">2 to 3 Weeks</span>
                  </div>
                  <div className="flex justify-between border-b border-white/[0.06] py-1.5">
                    <span className="text-[#A9B4C6]">Pricing Model</span>
                    <span className="text-[#DEC48E]">Fixed Scope After Review</span>
                  </div>
                </div>
                <ul className="space-y-2 pt-1 text-xs text-[#A9B4C6]">
                  <li>+ Conversion website or landing page integration</li>
                  <li>+ Multi-step WhatsApp, booking, and CRM sync</li>
                  <li>+ End-to-end sandbox QA & team onboarding</li>
                </ul>
              </div>
              <Link
                href="/contact?service=website-ai-system"
                className="btn-gold inline-flex items-center justify-center rounded-xl px-5 py-3.5 text-xs font-semibold"
              >
                Book an AI Readiness Review -&gt;
              </Link>
            </article>
          </div>

          {/* Track 03 */}
          <div className="card-3d-wrap">
            <article className="card-3d studio-glass flex h-full flex-col justify-between gap-6 rounded-3xl p-7">
              <div className="space-y-4">
                <span className="block font-mono text-[10.5px] text-[#B89B62]">TRACK 03 / OPTIONAL CARE</span>
                <h3 className="font-display text-2xl font-bold text-[#F4F6F9]">Ongoing AI Care & Monitoring</h3>
                <p className="text-sm leading-relaxed text-[#A9B4C6]">
                  Optional monthly care after launch covering workflow checks, prompt and rule
                  tuning, API cost hygiene, and adding one new automation as needs evolve.
                </p>
                <div className="space-y-2 pt-2 font-mono text-xs text-[#F4F6F9]">
                  <div className="flex justify-between border-b border-white/[0.06] py-1.5">
                    <span className="text-[#A9B4C6]">Commitment</span>
                    <span className="text-[#DEC48E]">No Long-Term Lock-In</span>
                  </div>
                  <div className="flex justify-between border-b border-white/[0.06] py-1.5">
                    <span className="text-[#A9B4C6]">Billing</span>
                    <span className="text-[#DEC48E]">Optional Monthly Retainer</span>
                  </div>
                </div>
                <ul className="space-y-2 pt-1 text-xs text-[#A9B4C6]">
                  <li>+ Monthly workflow health & error checks</li>
                  <li>+ Rule filter & API cost hygiene reviews</li>
                  <li>+ 1 new workflow refinement each month</li>
                </ul>
              </div>
              <Link
                href="/contact?service=ai-care"
                className="btn-glass inline-flex items-center justify-center rounded-xl px-5 py-3 text-xs font-semibold"
              >
                Ask About Ongoing Care -&gt;
              </Link>
            </article>
          </div>
        </div>

        {/* Transparent scope & direct API ownership bar */}
        <div className="mt-6 space-y-3 rounded-2xl border border-[#B89B62]/30 bg-[#0A0F18]/90 p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <p className="max-w-3xl text-xs leading-relaxed text-[#A9B4C6] sm:text-sm">
              <strong className="text-[#F4F6F9]">Transparent Scope & Zero API Markup:</strong> Final AI
              setup scope and fixed fee are confirmed upfront after your AI Readiness Review. Clients
              pay AI API providers directly under their own accounts with zero markup from Web Growth.
            </p>
            <Link
              href="/pricing/"
              className="shrink-0 font-mono text-xs text-[#DEC48E] hover:underline"
            >
              View Website Pricing -&gt;
            </Link>
          </div>
          <div className="flex flex-col justify-between gap-2 border-t border-white/[0.07] pt-3 text-xs text-[#A9B4C6] sm:flex-row sm:items-center">
            <span>
              <strong className="text-[#F4F6F9]">Done-for-You Service vs. Software:</strong> This page
              covers custom AI implementation built for your business. Interested in our upcoming
              self-serve software?
            </span>
            <Link href="/automation/" className="shrink-0 font-mono text-xs text-[#DEC48E] hover:underline">
              Web Growth Automation Waitlist -&gt;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}