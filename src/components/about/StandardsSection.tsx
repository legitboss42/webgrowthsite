/* Comp section 07.4: the six operating standards. Cards carry the
   card-3d classes so the page-level IslandTilt binds the pointer tilt;
   server HTML carries every card, copy verbatim from the approved comp. */

const standards = [
  {
    label: "01 / POSITIONING",
    title: "Clarity Before Decoration",
    body: "Every section exists to make your offer, proof, and next step easier to understand, not to show off visual clutter.",
    beam: false,
  },
  {
    label: "02 / SPEED",
    title: "Performance as Trust",
    body: "Fast mobile loading, stable layout shifts, and clean engineering directly shape how credible a business feels on first visit.",
    beam: false,
  },
  {
    label: "03 / ARCHITECTURE",
    title: "Search and Conversion Together",
    body: "Crawlable HTML, clean metadata, and internal linking work hand in hand with clear enquiry and booking paths after the click.",
    beam: false,
  },
  {
    label: "04 / BUSINESS AI",
    title: "No AI Theatre",
    body: "Practical AI workflows built around real leads, bookings, and repetitive admin, with human approval guardrails and direct client ownership.",
    beam: true,
  },
  {
    label: "05 / COMMERCIAL FIT",
    title: "Responsible Monetization",
    body: "Revenue systems respect policy, user experience, and long-term brand value rather than short-term gimmicks.",
    beam: false,
  },
  {
    label: "06 / ACCOUNTABILITY",
    title: "No Fake Claims",
    body: "Web Growth avoids fabricated metrics, invented testimonials, and unrealistic ranking guarantees. Boundaries are stated upfront.",
    beam: false,
  },
];

export default function StandardsSection() {
  return (
    <section className="wg-reveal py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B89B62]">
            WORKING PHILOSOPHY
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-[#F4F6F9] sm:text-4xl">
            The Standards Behind Every Build
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {standards.map((item) => (
            <div key={item.label} className="card-3d-wrap">
              <article
                className={`card-3d studio-glass h-full space-y-2.5 rounded-2xl p-6 ${
                  item.beam ? "border-beam" : ""
                }`}
              >
                <span className="font-mono text-xs text-[#DEC48E]">{item.label}</span>
                <h3 className="font-display text-lg font-bold text-[#F4F6F9]">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#A9B4C6]">{item.body}</p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}