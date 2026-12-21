import Link from "next/link";
import type { ServiceDetail } from "@/lib/service-detail-data";

/* First viewport of the approved service detail comp (mockup 09),
   section 09.1: breadcrumb, route badge, H1 with the gold-silk span,
   lead, dual CTAs, and the scope snapshot card with the animated
   delivery beam. Everything is server markup; the beam pulse is pure
   CSS (wg beam-pulse keyframes) with no client JS. Copy is verbatim
   from the comp's serviceData block. */

export default function ServiceDetailHero({
  detail,
}: {
  detail: ServiceDetail;
}) {
  return (
    <section className="relative pb-16 pt-6 lg:pb-20 lg:pt-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-2 font-mono text-xs text-[#A9B4C6]"
        >
          <Link href="/" className="hover:text-[#F4F6F9]">
            Home
          </Link>
          <span>/</span>
          <Link href="/services/" className="hover:text-[#F4F6F9]">
            Services
          </Link>
          <span>/</span>
          <span className="text-[#DEC48E]">{detail.breadcrumb}</span>
        </nav>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left column */}
          <div className="space-y-5 lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#B89B62]/35 bg-[#0A0F18] px-3.5 py-1.5">
              <span className="status-pulse h-2 w-2 rounded-full bg-[#DEC48E]" />
              <span className="font-mono text-[10.5px] font-medium tracking-wide text-[#DEC48E]">
                {detail.badge}
              </span>
            </div>

            {/* Comp-exact: 48px extrabold, line-height 1 (the mockup's
                leading-[1.08] never generated; text-5xl default applied). */}
            <h1 className="font-display text-3xl font-extrabold leading-none text-[#F4F6F9] sm:text-5xl">
              {detail.h1.before}
              <span className="text-gold-silk">{detail.h1.gold}</span>
              {detail.h1.after}
            </h1>

            <p className="text-base leading-relaxed text-[#A9B4C6] sm:text-[17px]">
              {detail.lead}
            </p>

            <div className="flex flex-col gap-3.5 pt-1 sm:flex-row">
              <Link
                href="/contact/"
                className="btn-gold inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold"
              >
                Request This Scope -&gt;
              </Link>
              <Link
                href="/pricing/"
                className="btn-glass inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold"
              >
                View Starting Tiers
              </Link>
            </div>
          </div>

          {/* Right column: scope snapshot + execution flow */}
          <div className="lg:col-span-6">
            <div className="studio-glass border-beam overflow-hidden rounded-2xl shadow-[0_36px_90px_-24px_rgba(0,0,0,0.96)]">
              <div className="flex items-center justify-between border-b border-[#B89B62]/20 bg-[#0A0E16]/95 px-5 py-3.5">
                <span className="font-display text-sm font-bold text-[#F4F6F9]">
                  Service Scope Snapshot
                </span>
                <span className="font-mono text-[10.5px] text-[#DEC48E]">
                  {detail.slug}
                </span>
              </div>

              <div className="space-y-5 bg-[#0A0F18] p-5 sm:p-6">
                {/* leading-4 on the mono labels: v4 text-xs carries a unitless
                    1.3333 line-height ratio, so a bare text-[10px] child would
                    compute 13.33px; the comp (v3 fixed 16px) needs leading-4. */}
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-xl border border-white/[0.08] bg-[#05070A] p-3.5">
                    <span className="block font-mono text-[10px] leading-4 text-[#A9B4C6]">
                      TYPICAL TIMELINE
                    </span>
                    <span className="mt-1 block font-display text-sm font-bold text-[#F4F6F9]">
                      {detail.timeline}
                    </span>
                  </div>
                  <div className="rounded-xl border border-white/[0.08] bg-[#05070A] p-3.5">
                    <span className="block font-mono text-[10px] leading-4 text-[#A9B4C6]">
                      STARTING PATH
                    </span>
                    <span className="mt-1 block font-display text-sm font-bold text-[#DEC48E]">
                      {detail.starting}
                    </span>
                  </div>
                  <div className="rounded-xl border border-white/[0.08] bg-[#05070A] p-3.5">
                    <span className="block font-mono text-[10px] leading-4 text-[#A9B4C6]">
                      OWNERSHIP
                    </span>
                    <span className="mt-1 block font-display text-sm font-bold text-[#F4F6F9]">
                      100% Client Owned
                    </span>
                  </div>
                  <div className="rounded-xl border border-white/[0.08] bg-[#05070A] p-3.5">
                    <span className="block font-mono text-[10px] leading-4 text-[#A9B4C6]">
                      BEST ENTRY
                    </span>
                    <span className="mt-1 block font-display text-sm font-bold text-[#F4F6F9]">
                      {detail.entry}
                    </span>
                  </div>
                </div>

                {/* Animated beam pipeline */}
                <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#05070A] p-4">
                  <span className="mb-3 block font-mono text-[9.5px] uppercase tracking-wider text-[#B89B62]">
                    Service Delivery Flow
                  </span>
                  <div className="relative grid grid-cols-1 items-center gap-3 sm:grid-cols-3">
                    <svg
                      className="pointer-events-none absolute inset-0 hidden h-full w-full sm:block"
                      viewBox="0 0 600 60"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <defs>
                        <linearGradient
                          id="svcBeamGrad"
                          x1="0%"
                          y1="0%"
                          x2="100%"
                          y2="0%"
                        >
                          <stop
                            offset="0%"
                            stopColor="#132E4D"
                            stopOpacity="0"
                          />
                          <stop
                            offset="50%"
                            stopColor="#DEC48E"
                            stopOpacity="1"
                          />
                          <stop
                            offset="100%"
                            stopColor="#B89B62"
                            stopOpacity="0"
                          />
                        </linearGradient>
                      </defs>
                      <line
                        x1="160"
                        y1="30"
                        x2="440"
                        y2="30"
                        stroke="rgba(184,155,98,0.22)"
                        strokeWidth="1.5"
                      />
                      <line
                        x1="160"
                        y1="30"
                        x2="440"
                        y2="30"
                        stroke="url(#svcBeamGrad)"
                        strokeWidth="2.5"
                        className="beam-pulse"
                      />
                    </svg>
                    <div className="relative z-10 rounded-xl border border-[#B89B62]/30 bg-[#0A0F18] px-3 py-2.5 text-center font-mono text-[11px] text-[#F4F6F9]">
                      {detail.flow[0]}
                    </div>
                    <div className="relative z-10 rounded-xl border border-[#DEC48E]/55 bg-[#132E4D] px-3 py-2.5 text-center font-mono text-[11px] text-[#DEC48E]">
                      {detail.flow[1]}
                    </div>
                    <div className="relative z-10 rounded-xl border border-[#B89B62]/30 bg-[#0A0F18] px-3 py-2.5 text-center font-mono text-[11px] text-[#F4F6F9]">
                      {detail.flow[2]}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}