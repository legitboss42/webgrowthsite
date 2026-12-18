import FaqAccordionList from "@/components/faq/FaqAccordionList";

/* Section 08.2 of the approved FAQ comp: the heading is static server
   copy; the list island SSRs every question and answer with the
   comp's frozen open state. */
export default function FaqAccordionSection() {
  return (
    <section className="wg-reveal py-10 lg:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-6 font-display text-2xl font-bold text-[#F4F6F9] sm:text-3xl">
          Frequently Asked Questions
        </h2>
        <FaqAccordionList />
      </div>
    </section>
  );
}