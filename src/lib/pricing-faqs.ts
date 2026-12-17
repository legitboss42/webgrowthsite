export type PricingFaq = { question: string; answer: string };

/* The four pricing and ownership FAQs from the approved pricing comp,
   verbatim. Lives in a server-safe module (not inside the "use client"
   accordion) so the page can build the FAQPage JSON-LD schema on the
   server; client and server import the same array. */
export const pricingFaqs: PricingFaq[] = [
  {
    question: "What are the realistic timelines for website builds and AI setup?",
    answer: "Foundation websites typically take 2 to 3 weeks, Growth websites take 3 to 5 weeks, and Platform builds take 5 to 8 weeks. Starter single-workflow AI setups typically launch in 1 to 2 weeks.",
  },
  {
    question: "How do AI API and third-party software costs work?",
    answer: "You pay AI providers directly under your own business accounts at their published rates with zero markup from Web Growth. We design rule-first filters so monthly API usage stays lean.",
  },
  {
    question: "Do I own my website code, domain, and AI workflows?",
    answer: "Yes. Everything is configured inside your own accounts so you retain 100% ownership with zero agency lock-in.",
  },
  {
    question: "Do you guarantee specific Google rankings or revenue figures?",
    answer: "No. We build on clean technical SEO, fast architecture, and practical conversion paths, and we never make fabricated traffic or revenue guarantees.",
  },
];
