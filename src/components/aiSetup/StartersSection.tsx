import StartersSelector from "@/components/aiSetup/StartersSelector";

/* Section 2 of the approved AI Setup comp: business-model selector with
   the diagnostic blueprint panel. Heading is static server copy; the
   selector island below SSR-renders the Clinics default. */
export default function StartersSection() {
  return (
    <section id="starters" className="wg-reveal py-20 lg:py-24">
      <div className="gold-divider mx-auto mb-16 max-w-7xl" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B89B62]">
            HOW TO START USING AI IN MY BUSINESS
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-[#F4F6F9] sm:text-4xl">
            Where First-Time Businesses Start With AI Automation
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#A9B4C6]">
            Select your business model to inspect the most common daily time drain, the recommended
            starter AI workflow, connected tools, and exact human approval checkpoint.
          </p>
        </div>
        <StartersSelector />
      </div>
    </section>
  );
}