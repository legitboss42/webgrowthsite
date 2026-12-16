/* Section 7 of the approved AI Setup comp: the four-step implementation
   roadmap with the flowing gold progress strip. Static server markup. */
const steps = [
  {
    tag: "STEP 01",
    title: "Readiness Audit & Bottleneck Selection",
    text: "Identify the single manual task costing you enquiries or hours and confirm fixed scope upfront.",
  },
  {
    tag: "STEP 02",
    title: "Architecture & Rule Design",
    text: "Map deterministic rules, approved business docs, privacy boundaries, and human sign-off points.",
  },
  {
    tag: "STEP 03",
    title: "Build, Guardrails & Sandbox Tests",
    text: "Wire WhatsApp, email, calendar, and CRM inside your accounts and test edge cases safely.",
  },
  {
    tag: "STEP 04",
    title: "Team Handover & Live Monitoring",
    text: "Deliver plain-English guides so your staff can approve drafts and monitor leads with confidence.",
  },
];

export default function RoadmapSection() {
  return (
    <section id="roadmap" className="wg-reveal py-20 lg:py-24">
      <div className="gold-divider mx-auto mb-16 max-w-7xl" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B89B62]">
            IMPLEMENTATION ROADMAP
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-[#F4F6F9] sm:text-4xl">
            From First Review to Live AI Workflow in Four Clear Steps
          </h2>
        </div>

        <div className="relative mb-6 mt-10 hidden h-[2px] w-full overflow-hidden rounded-full bg-white/[0.08] lg:block">
          <div className="progress-sweep absolute left-0 top-0 h-full w-1/3 bg-gradient-to-r from-transparent via-[#DEC48E] to-transparent" />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-0 lg:grid-cols-4">
          {steps.map((step) => (
            <div key={step.tag} className="studio-glass space-y-2.5 rounded-2xl p-6 transition hover:border-[#DEC48E]/50">
              <span className="font-mono text-xs text-[#DEC48E]">{step.tag}</span>
              <h3 className="font-display text-lg font-bold text-[#F4F6F9]">{step.title}</h3>
              <p className="text-xs leading-relaxed text-[#A9B4C6] sm:text-sm">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}