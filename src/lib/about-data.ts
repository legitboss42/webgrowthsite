/* Lens data for the About page's Architecture Lens studio, verbatim from
   the approved comp's frozen state (mockup 07 lensItems). The first entry is
   the comp's first paint and must render in the server HTML. */

export type LensItem = {
  eyebrow: string;
  title: string;
  desc: string;
  n1: string;
  n2: string;
  n3: string;
  guardrail: string;
};

export const lensItems: LensItem[] = [
  {
    eyebrow: "DISCIPLINE 01 / WEBSITES & CONVERSION",
    title: "Clarity Before Decoration",
    desc: "We structure headlines, service hierarchies, proof blocks, and enquiry paths around real buyer objections so visitors understand why to trust you within seconds.",
    n1: "Offer & Buyer Audit",
    n2: "Conversion Architecture",
    n3: "Verified Enquiry Path",
    guardrail: "Standard: Core content always stays server-rendered and crawlable.",
  },
  {
    eyebrow: "DISCIPLINE 02 / TECHNICAL SEO & SPEED",
    title: "Performance as Credibility",
    desc: "Clean Next.js routing, semantic HTML, JSON-LD schema, anti-cannibalization keyword maps, and Core Web Vitals protection are engineered into the foundation, never tacked on later.",
    n1: "Clean HTML & Schema",
    n2: "Core Web Vitals",
    n3: "Search Console Growth",
    guardrail: "Standard: Measured via Search Console and GA4, never fabricated claims.",
  },
  {
    eyebrow: "DISCIPLINE 03 / PRACTICAL BUSINESS AI",
    title: "Workflows Built Around Real Operations",
    desc: "From WhatsApp lead qualification to 24/7 booking sync and CRM follow-ups, every AI setup runs on your own accounts with human approval gates before sensitive actions go out.",
    n1: "Lead / Inbox Trigger",
    n2: "Rule-First AI Logic",
    n3: "Human Approval & Sync",
    guardrail: "Standard: Zero AI API markup and 100% client ownership.",
  },
];

export const lensTabLabels = [
  "01 Websites & Conversion",
  "02 Technical SEO & Speed",
  "03 Practical Business AI",
] as const;