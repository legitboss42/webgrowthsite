/* Real proof without fabricated metrics from the approved Services comp:
   three evidence cards, each labeled with its honest proof type (Client
   Build, In-House SEO Platform, Live Internal Workflow), plus the
   honesty note under the grid. Copy is verbatim from the comp. */

import Link from "next/link";

export default function ProofSection() {
  return (
    <section id="proof" className="wg-reveal py-20 lg:py-24">
      <div className="gold-divider mx-auto mb-16 max-w-7xl" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B89B62]">
            Project Evidence
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-[#F4F6F9] sm:text-4xl">
            Services Backed by Live Websites, Platforms, and Working Workflows
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {/* J Luxe Medical Aesthetics */}
          <article className="studio-glass flex flex-col justify-between overflow-hidden rounded-2xl">
            <div>
              <div className="flex items-center justify-between border-b border-white/[0.06] bg-[#05070A] px-5 py-3 font-mono text-[10px]">
                <span className="text-[#A9B4C6]">jluxemedicalaesthetics.com</span>
                <span className="rounded-full border border-[#DEC48E]/40 bg-[#B89B62]/20 px-2 py-0.5 text-[#DEC48E]">
                  Client Build | Live Site
                </span>
              </div>
              <div className="space-y-3 p-6">
                <h3 className="font-display text-xl font-bold text-[#F4F6F9]">
                  J Luxe Medical Aesthetics
                </h3>
                <p className="text-sm leading-relaxed text-[#A9B4C6]">
                  Rebuilt for treatment clarity, a calmer trust-focused layout, and a streamlined
                  consultation path for London clinic visitors.
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-white/[0.06] px-6 py-4 font-mono text-xs">
              <Link
                href="/blog/jluxe-medical-aesthetics-case-study/"
                className="text-[#DEC48E] hover:underline"
              >
                Read case study -&gt;
              </Link>
              <a
                href="https://www.jluxemedicalaesthetics.com/"
                target="_blank"
                rel="noopener"
                className="text-[#A9B4C6] hover:text-[#F4F6F9]"
              >
                Live site
              </a>
            </div>
          </article>

          {/* NOUN Compass */}
          <article className="studio-glass flex flex-col justify-between overflow-hidden rounded-2xl">
            <div>
              <div className="flex items-center justify-between border-b border-white/[0.06] bg-[#05070A] px-5 py-3 font-mono text-[10px]">
                <span className="text-[#A9B4C6]">nouncompass.me</span>
                <span className="rounded-full border border-[#DEC48E]/40 bg-[#B89B62]/20 px-2 py-0.5 text-[#DEC48E]">
                  In-House SEO Platform
                </span>
              </div>
              <div className="space-y-3 p-6">
                <h3 className="font-display text-xl font-bold text-[#F4F6F9]">NOUN Compass</h3>
                <p className="text-sm leading-relaxed text-[#A9B4C6]">
                  Built and managed by Web Growth, indexing 2,582 course codes alongside 59
                  published student guides and practical study tools.
                </p>
              </div>
            </div>
            <div className="border-t border-white/[0.06] px-6 py-4 font-mono text-xs">
              <a
                href="https://nouncompass.me/"
                target="_blank"
                rel="noopener"
                className="text-[#DEC48E] hover:underline"
              >
                Visit nouncompass.me -&gt;
              </a>
            </div>
          </article>

          {/* Blog-to-Social Content Engine */}
          <article className="studio-glass flex flex-col justify-between overflow-hidden rounded-2xl">
            <div>
              <div className="flex items-center justify-between border-b border-white/[0.06] bg-[#05070A] px-5 py-3 font-mono text-[10px]">
                <span className="text-[#A9B4C6]">webgrowth.info/blog</span>
                <span className="rounded-full border border-[#DEC48E]/40 bg-[#B89B62]/20 px-2 py-0.5 text-[#DEC48E]">
                  Live Internal Workflow
                </span>
              </div>
              <div className="space-y-3 p-6">
                <h3 className="font-display text-xl font-bold text-[#F4F6F9]">
                  Blog-to-Social Content Engine
                </h3>
                <p className="text-sm leading-relaxed text-[#A9B4C6]">
                  Practical multi-channel content automation built in-house to convert one
                  published article into Facebook, Instagram, and TikTok drafts with human review.
                </p>
              </div>
            </div>
            <div className="border-t border-white/[0.06] px-6 py-4 font-mono text-xs">
              <Link
                href="/blog/how-we-automate-blog-to-social-content/"
                className="text-[#DEC48E] hover:underline"
              >
                Read workflow guide -&gt;
              </Link>
            </div>
          </article>
        </div>

        <p className="mt-6 rounded-xl border border-white/[0.07] bg-[#0A0F18]/80 px-4 py-3 font-mono text-xs text-[#A9B4C6]">
          Outcomes describe delivered architecture and implementation improvements. Unless a case
          study cites a baseline, date range, and measurement source, they are not claims of
          guaranteed traffic or revenue.
        </p>
      </div>
    </section>
  );
}