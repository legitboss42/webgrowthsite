import PricingFaqList from "@/components/pricing/PricingFaqList";

/* Section 6 of the approved pricing comp: the centered pricing and
   ownership FAQ. The heading block is static server copy; the accordion
   island SSRs the first item open. */
export default function PricingFaqSection() {
  return (
    <section className="wg-reveal py-16 lg:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B89B62]">
          PRICING &amp; OWNERSHIP FAQ
        </span>
        <h2 className="mt-3 font-display text-3xl font-bold text-[#F4F6F9] sm:text-4xl">
          Clear Answers on Timelines, Billing, and Ownership
        </h2>
        <PricingFaqList />
      </div>
    </section>
  );
}