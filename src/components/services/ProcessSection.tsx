/* Four-stage delivery process from the approved Services comp. The
   horizontal gold progress beam is static here (a plain gradient track);
   the scroll sweep animation lands in the motion phase. Copy is verbatim
   from the comp. */

const stages = [
  {
    label: "01 / DIAGNOSE",
    title: "Diagnose",
    copy: "Audit your real business bottlenecks, enquiry leaks, and technical gaps before writing code or installing AI.",
  },
  {
    label: "02 / ARCHITECT",
    title: "Architect",
    copy: "Map your offers, user journeys, human-approval rules, and technical SEO hierarchy into one clear blueprint.",
  },
  {
    label: "03 / BUILD & TEST",
    title: "Build and Test",
    copy: "Implement clean Next.js pages, verified GA4 tracking, and safe AI workflows tested against real customer scenarios.",
  },
  {
    label: "04 / HANDOVER",
    title: "Handover and Support",
    copy: "Plain-English training, 100% client account ownership, and optional monthly maintenance so your team stays in control.",
  },
];

export default function ProcessSection() {
  return (
    <section id="process" className="wg-reveal pb-20 pt-0 lg:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B89B62]">
            How We Work
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-[#F4F6F9] sm:text-4xl">
            A Disciplined Four Stage Implementation Process
          </h2>
        </div>

        {/* Horizontal gold progress beam (static track until the motion phase) */}
        <div className="relative mt-10 mb-6 hidden h-[2px] w-full overflow-hidden rounded-full bg-white/[0.08] lg:block">
          <div className="progress-sweep absolute top-0 left-0 h-full w-1/3 bg-gradient-to-r from-transparent via-[#DEC48E] to-transparent" />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-0 lg:grid-cols-4">
          {stages.map((stage) => (
            <div
              key={stage.label}
              className="studio-glass space-y-3 rounded-2xl p-6 transition hover:border-[#DEC48E]/50"
            >
              <span className="font-mono text-xs text-[#DEC48E]">{stage.label}</span>
              <h3 className="font-display text-xl font-bold text-[#F4F6F9]">{stage.title}</h3>
              <p className="text-sm leading-relaxed text-[#A9B4C6]">{stage.copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}