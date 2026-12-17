export type AiSetupFaq = { question: string; answer: string };

/* The six FAQ items from the approved AI Setup comp, verbatim. Lives in a
   server-safe module (not inside the "use client" accordion) so the page
   can build the FAQPage JSON-LD schema on the server; client and server
   import the same array. */
export const aiSetupFaqs: AiSetupFaq[] = [
  {
    question: "Do I need technical skills or an IT team to use AI in my business?",
    answer:
      "No. Web Growth handles the architecture, integration, testing, and plain-English handover so non-technical owners and staff can approve drafts, check bookings, and review leads without touching code.",
  },
  {
    question: "Will AI send messages or quotes to customers without my approval?",
    answer:
      "No. We design every setup with human-in-the-loop guardrails. Routine FAQs and open booking links follow your approved rules, while custom quotes, sensitive replies, and exceptions pause for your sign-off.",
  },
  {
    question: "Who owns the AI workflows, prompts, and customer data?",
    answer:
      "You own everything. Every workflow, prompt, CRM table, and API key is configured directly inside your business accounts. If you ever stop working with us, your systems keep running.",
  },
  {
    question: "How much do ongoing AI API and tool costs usually run?",
    answer:
      "Because we use deterministic rule filters first for greetings, hours, and fixed FAQs, small businesses typically keep monthly AI API usage very lean. You pay AI providers directly at their published rates with zero markup from us.",
  },
  {
    question: "Can I start with just one workflow like WhatsApp lead replies or bookings?",
    answer:
      "Yes. Starting with one high-friction bottleneck (such as WhatsApp lead capture, 24/7 booking sync, or inbox triage) is the fastest, lowest-risk way to see real value before expanding.",
  },
  {
    question: "How is AI Setup different from the Web Growth Automation platform (/automation/)?",
    answer:
      "AI Setup for Businesses is a custom, done-for-you implementation service built around your existing tools and processes. The Web Growth Automation platform (/automation/) is a separate self-serve software product currently in waitlist.",
  },
];
