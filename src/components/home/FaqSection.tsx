/* Section 10 of the approved comp: five common questions. Native details
   accordion (no JS required, works with SSR and honors reduced motion via
   the .wg-faq-item CSS guards). First item open by default to match the
   comp's initial render. Copy is verbatim from the comp; the same array
   feeds the FAQPage JSON-LD schema on the homepage. */

export const homepageFaqs = [
  {
    question: "Can we start with just one AI workflow first?",
    answer:
      "Yes. Most small businesses get the fastest return by starting with one focused workflow, such as instant WhatsApp enquiry replies, 24/7 booking sync, or automatic CRM lead logging, before expanding.",
  },
  {
    question: "How do human approval guardrails and business data safety work?",
    answer:
      "Your AI assistant is strictly grounded in your approved business documents and pricing ranges. Custom quotes, sensitive replies, and social publishing stay behind human approval checkpoints inside your own private accounts.",
  },
  {
    question: "What are the realistic timelines for a business website or redesign?",
    answer:
      "Website builds and redesigns typically take 2 to 8 weeks depending on whether you choose Foundation, Growth, or Platform scope, matching our Pricing page. Starter AI workflows usually take 1 to 2 weeks.",
  },
  {
    question: "Who owns the website code, domain, and AI workflow accounts?",
    answer:
      "You own everything. Your domain, hosting, Next.js codebase, CRM, and AI workflow accounts are set up under your business name so you are never locked into an agency.",
  },
  {
    question: "Do we need in house technical staff to run the system?",
    answer:
      "No. We handle setup, testing, and clear handover training so non-technical owners and staff can approve drafts, manage bookings, and review weekly summaries comfortably.",
  },
];

export default function FaqSection() {
  return (
    <section id="faq" className="wg-reveal py-20 lg:py-24">
      <div className="gold-divider mx-auto mb-16 max-w-7xl" />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B89B62]">
          Clear Answers
        </span>
        <h2 className="mt-3 font-display text-3xl font-bold text-[#F4F6F9] sm:text-4xl">
          Common Questions About Websites and AI Setup
        </h2>

        <div id="faqAccordion" className="mt-8 space-y-3">
          {homepageFaqs.map((faq, index) => {
            const open = index === 0;
            return (
              <details
                key={faq.question}
                name="wg-faq"
                className="wg-faq-item studio-glass rounded-2xl border border-white/[0.08]"
                open={open}
              >
                <summary className="flex items-center justify-between gap-4 px-5 py-4 sm:px-6">
                  <span className="font-display text-sm font-semibold text-[#F4F6F9] sm:text-base">
                    {faq.question}
                  </span>
                  <span className="shrink-0 font-mono text-sm text-[#DEC48E]">
                    <span className="wg-faq-mark-closed">+</span>
                    <span className="wg-faq-mark-open">-</span>
                  </span>
                </summary>
                <div className="border-t border-white/[0.07] px-5 pb-5 pt-3 text-sm leading-relaxed text-[#A9B4C6] sm:px-6">
                  {faq.answer}
                </div>
              </details>
            );
          })}
        </div>
      </div>
    </section>
  );
}