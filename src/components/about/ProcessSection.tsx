import Link from "next/link";

/* Comp section 07.5: the three-stage decision journey with the sweeping
   progress rail, plus the trust and accountability cross-links. The
   mockup's data-switch-page FAQ button becomes a real link to /faq/
   (phase decision). Copy verbatim from the approved comp. */

const stages = [
  {
    label: "01 / DIAGNOSIS",
    title: "Understand the business before the interface",
    body: "Work starts with your offer, buyer objections, operational bottlenecks, and commercial goals. Design and automation follow that logic.",
  },
  {
    label: "02 / CONVERSION",
    title: "Build the trust path",
    body: "Show clearly why the business is credible, what the visitor should do next, and why taking that action is low-friction and safe.",
  },
  {
    label: "03 / INFRASTRUCTURE",
    title: "Protect the growth foundation",
    body: "Routes, metadata, internal links, speed, accessibility, GA4 tracking, and AI workflow handover are built in as core quality.",
  },
];

export default function ProcessSection() {
  return (
    <section className="wg-reveal py-16 lg:py-24">
      <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B89B62]">
            HOW WE WORK
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-[#F4F6F9] sm:text-4xl">
            Build Around the Decision Journey
          </h2>
          <div className="relative mb-6 mt-8 hidden h-[2px] w-full overflow-hidden rounded-full bg-white/[0.08] lg:block">
            <div className="progress-sweep absolute left-0 top-0 h-full w-1/3 bg-gradient-to-r from-transparent via-[#DEC48E] to-transparent" />
          </div>
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3 lg:mt-0">
            {stages.map((stage) => (
              <div key={stage.label} className="studio-glass space-y-2 rounded-2xl p-6">
                <span className="font-mono text-xs text-[#DEC48E]">{stage.label}</span>
                <h3 className="font-display text-lg font-bold text-[#F4F6F9]">
                  {stage.title}
                </h3>
                <p className="text-sm text-[#A9B4C6]">{stage.body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Trust & Accountability Cross-Links */}
        <div className="flex flex-col justify-between gap-6 rounded-3xl border border-[#B89B62]/30 bg-[#0A0F18]/90 p-6 sm:p-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-1.5">
            <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#DEC48E]">
              TRUST &amp; ACCOUNTABILITY
            </span>
            <h3 className="font-display text-xl font-bold text-[#F4F6F9] sm:text-2xl">
              No fake claims. No hidden standards.
            </h3>
            <p className="text-sm text-[#A9B4C6]">
              Review our published standards, legal boundaries, and live project
              proof before starting any engagement.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/editorial-policy/"
              className="btn-glass inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-xs font-semibold"
            >
              Editorial Policy
            </Link>
            <Link
              href="/disclaimer/"
              className="btn-glass inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-xs font-semibold"
            >
              Disclaimer
            </Link>
            <Link
              href="/faq/"
              className="btn-gold inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold"
            >
              Read Full FAQ -&gt;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}