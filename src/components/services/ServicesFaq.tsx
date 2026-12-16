/* Services FAQ from the approved Services comp: six questions a first-time
   buyer actually asks, native details accordion (SSR-safe, no JS
   required), first item open to match the comp's frozen state. The same
   array feeds the FAQPage JSON-LD schema on the services page. The mockup
   eyebrow was a developer placeholder ("FAQPAGE SCHEMA READY"); the
   shipped eyebrow follows the site convention instead. */

export const servicesFaqs = [
  {
    question: "Can Web Growth handle just one AI workflow or one website service?",
    answer:
      "Yes. You can start with a single focused engagement, such as WhatsApp AI enquiry replies, a Website Audit, Website Redesign, SEO setup, or Monthly Maintenance, without committing to a full overhaul.",
  },
  {
    question: "Do I need technical staff to use an AI setup after handover?",
    answer:
      "No. Every AI setup includes plain-English documentation and practical handover training so non-technical business owners and staff can review drafts, manage bookings, and monitor leads comfortably.",
  },
  {
    question: "Will AI automation replace my team or send unapproved messages to customers?",
    answer:
      "No. Our AI setups are built around human in the loop AI automation. Routine FAQs and booking links are grounded strictly in your approved documents, while custom quotes and sensitive replies wait for human approval.",
  },
  {
    question: "Who owns the website, domains, and AI automation workflows?",
    answer:
      "You own 100% of your domain, hosting, Next.js codebase, CRM, and AI workflow accounts. Everything is configured inside your own business accounts so you are never locked into an agency.",
  },
  {
    question: "How is your AI setup service different from the upcoming Web Growth Automation platform?",
    answer:
      "AI Setup for Businesses is a custom, done-for-you implementation service tailored to your existing tools and processes. The upcoming Web Growth Automation platform is a separate self-serve software product currently in waitlist.",
  },
  {
    question: "Do your services include guaranteed Google rankings or fabricated projections?",
    answer:
      "No. Web Growth builds on real technical SEO, fast architecture, and clear conversion paths. We present honest qualitative outcomes and never promise guaranteed rankings, traffic spikes, or unverified revenue numbers.",
  },
];

export default function ServicesFaq() {
  return (
    <section id="faq" className="wg-reveal py-20 lg:py-24">
      <div className="gold-divider mx-auto mb-16 max-w-7xl" />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B89B62]">
          Services FAQ
        </span>
        <h2 className="mt-3 font-display text-3xl font-bold text-[#F4F6F9] sm:text-4xl">
          Clear Answers Before You Choose a Service
        </h2>

        <div id="faqAccordion" className="mt-8 space-y-3">
          {servicesFaqs.map((faq, index) => {
            const open = index === 0;
            return (
              <details
                key={faq.question}
                name="wg-services-faq"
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