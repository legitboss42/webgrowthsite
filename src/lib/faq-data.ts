export type FaqCategory =
  | "timelines"
  | "pricing"
  | "ownership"
  | "ai"
  | "seo";

export interface FaqItem {
  cat: FaqCategory;
  catLabel: string;
  question: string;
  answer: string;
}

export const faqCategories: { id: FaqCategory; label: string }[] = [
  { id: "timelines", label: "Timelines & Process" },
  { id: "pricing", label: "Pricing & Scope" },
  { id: "ownership", label: "Ownership" },
  { id: "ai", label: "AI Setup & Privacy" },
  { id: "seo", label: "SEO & Support" },
];

/* All fourteen FAQs from the approved FAQ comp (mockup 08), verbatim
   except the first answer: the owner-approved rephrase drops the
   retired "48-hour templates" claim the comp flagged for removal.
   The data lives server-side so the page can emit the FAQPage and
   BreadcrumbList JSON-LD and SSR every question and answer. */
export const faqItems: FaqItem[] = [
  { cat: "timelines", catLabel: "Timelines & Process", question: "How long does it take to build or redesign a business website?", answer: "Realistic timelines match our published pricing tiers: Foundation websites typically take 2 to 3 weeks, Growth websites take 3 to 5 weeks, and full Platform builds take 5 to 8 weeks. We do not rush builds into low-quality template shortcuts." },
  { cat: "timelines", catLabel: "Timelines & Process", question: "How fast can a starter AI workflow go live?", answer: "A focused single-workflow AI setup (such as WhatsApp lead qualification, calendar booking sync, or CRM follow-up) typically takes 1 to 2 weeks from kickoff to tested handover." },
  { cat: "timelines", catLabel: "Timelines & Process", question: "What do you need from me to start?", answer: "Your business details, offer summary, existing brand assets, access to your domain/hosting or tools where needed, and approval on the agreed page or workflow direction." },
  { cat: "timelines", catLabel: "Timelines & Process", question: "How many revisions are included?", answer: "Two focused revision rounds are included at key milestones so feedback stays decisive and your launch timeline stays predictable." },
  { cat: "timelines", catLabel: "Timelines & Process", question: "What happens after I submit an enquiry?", answer: "We review your current website or operational bottleneck personally and reply with practical written observations and a recommended next step. There are no pushy sales scripts." },
  { cat: "pricing", catLabel: "Pricing & Scope", question: "How does Web Growth pricing work?", answer: "Website builds start from $1,500 (Foundation), $3,500 (Growth), and $6,500 (Platform). Standalone AI setups, website audits, and monthly care plans are scoped clearly after reviewing your exact stack and goals." },
  { cat: "pricing", catLabel: "Pricing & Scope", question: "Can I request only one focused service, or combine services?", answer: "Both work. You can book a focused engagement such as a Website Audit, Website Redesign, Technical SEO setup, or single AI workflow, or combine website design and AI setup into one connected scope." },
  { cat: "pricing", catLabel: "Pricing & Scope", question: "Do you offer refunds?", answer: "Refunds are not available once build work starts, which is why scope, deliverables, exclusions, and realistic timing are confirmed in writing before kickoff." },
  { cat: "ownership", catLabel: "Ownership", question: "Do I own my domain, hosting, website code, and AI workflows?", answer: "Yes. You retain 100% ownership. We guide setup and connection, and all domains, hosting accounts, code repositories, and AI API accounts stay under your business control with zero agency lock-in." },
  { cat: "ai", catLabel: "AI Setup & Privacy", question: "How are AI API and third-party software costs billed?", answer: "You pay AI and automation providers directly under your own business accounts at their published rates with zero markup from Web Growth. We engineer rule-first filters so monthly token usage stays lean." },
  { cat: "ai", catLabel: "AI Setup & Privacy", question: "How do you protect our business data and prevent AI mistakes?", answer: "Workflows run inside your own workspace accounts, and sensitive outbound actions (quotes, bulk messages, production changes) include explicit human approval gates and clear fallback rules." },
  { cat: "ai", catLabel: "AI Setup & Privacy", question: "Will my team know how to manage or pause the AI workflows after handover?", answer: "Yes. Every AI setup includes written handover notes and a concise walkthrough showing how to monitor logs, pause automations, or request updates." },
  { cat: "seo", catLabel: "SEO & Support", question: "Is ongoing support and maintenance available after launch?", answer: "Yes. You can add a Monthly Website Maintenance & Support plan or a Technical SEO retainer after launch, with no forced long-term contract." },
  { cat: "seo", catLabel: "SEO & Support", question: "Do you guarantee Google rankings, revenue, or AdSense approval?", answer: "No. Web Growth builds on clean technical SEO, fast performance, and honest conversion paths, and never promises unverified traffic, revenue, or third-party approval guarantees." },
];
