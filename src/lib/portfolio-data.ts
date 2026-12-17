/* Server-safe data for the approved portfolio comp (mockup 05). The copy is
   verbatim from the approved comp; the category filter, the three case-stage
   tabs, and the decision framework all read from here so the server HTML and
   the client islands never disagree. Honest-proof rule: no measured outcome
   appears unless the copy itself names a baseline, date range, and source. */

export type PortfolioCategory = "client" | "inhouse" | "ai" | "preview";

export type PortfolioCardLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type PortfolioCard = {
  slug: string;
  title: string;
  category: PortfolioCategory;
  categoryLabel: string;
  urlBar: string;
  description: string;
  cover: string;
  coverAlt: string;
  links: PortfolioCardLink[];
};

export const portfolioCards: PortfolioCard[] = [
  {
    slug: "jluxe",
    title: "J Luxe Medical Aesthetics",
    category: "client",
    categoryLabel: "Client Build",
    urlBar: "jluxemedicalaesthetics.com",
    description:
      "London medical aesthetics clinic rebuilt for treatment clarity, a calmer first impression, and a clearer booking, call, and enquiry flow.",
    cover: "/images/portfolio/jluxe-cover.webp",
    coverAlt:
      "Composite view of the J Luxe Medical Aesthetics website across desktop, tablet, and mobile",
    links: [
      { label: "Read case study ->", href: "/blog/jluxe-medical-aesthetics-case-study/" },
      { label: "Live site", href: "https://www.jluxemedicalaesthetics.com/", external: true },
    ],
  },
  {
    slug: "nouncompass",
    title: "NOUN Compass",
    category: "inhouse",
    categoryLabel: "In-House Platform",
    urlBar: "nouncompass.me",
    description:
      "Built and managed by Web Growth. Independent student platform indexing 2,582 course codes, 59 guides, and CGPA, fee, and study tools. Verified Search Console baseline (Nov 7 to Dec 4, 2026): 445 organic clicks.",
    cover: "/images/portfolio/nouncompass-cover.webp",
    coverAlt:
      "Composite view of the NOUN Compass platform across desktop, tablet, and mobile",
    links: [
      { label: "Visit nouncompass.me ->", href: "https://nouncompass.me/", external: true },
    ],
  },
  {
    slug: "blog-to-social",
    title: "Blog-to-Social Automation Engine",
    category: "ai",
    categoryLabel: "AI & Automation",
    urlBar: "Live Internal System",
    description:
      "Internal automation pipeline converting one published Academy guide into tailored Facebook, Instagram, and TikTok drafts with human approval checkpoints.",
    cover: "/images/portfolio/blog-to-social-cover.webp",
    coverAlt:
      "Composite view of the Blog-to-Social workflow guide article across desktop, tablet, and mobile",
    links: [
      { label: "Read workflow guide ->", href: "/blog/how-we-automate-blog-to-social-content/" },
    ],
  },
  {
    slug: "tlc-interiors",
    title: "TLC Interiors Limited",
    category: "preview",
    categoryLabel: "Concept Preview",
    urlBar: "tlc-interiors-limited.vercel.app",
    description:
      "Premium presentation, service clarity, and a mobile-ready contact flow tailored for interior design buyers.",
    cover: "/images/portfolio/tlc-interiors-cover.webp",
    coverAlt:
      "Composite view of the TLC Interiors Limited website across desktop, tablet, and mobile",
    links: [
      { label: "Open preview ->", href: "https://tlc-interiors-limited.vercel.app/", external: true },
    ],
  },
  {
    slug: "treats-by-ann",
    title: "Treats by Ann",
    category: "preview",
    categoryLabel: "Concept Preview",
    urlBar: "treats-by-ann.vercel.app",
    description:
      "E-commerce concept focused on product visibility, a direct WhatsApp ordering path, and a cleaner browsing flow.",
    cover: "/images/portfolio/treats-by-ann-cover.webp",
    coverAlt:
      "Composite view of the Treats by Ann storefront across desktop, tablet, and mobile",
    links: [
      { label: "Open preview ->", href: "https://treats-by-ann.vercel.app/", external: true },
    ],
  },
  {
    slug: "i-fitness",
    title: "i-Fitness",
    category: "preview",
    categoryLabel: "Concept Preview",
    urlBar: "i-fitness-preview.vercel.app",
    description:
      "Membership clarity, branch-first discovery journey, and a mobile-friendly sign-up flow for gym prospects.",
    cover: "/images/portfolio/i-fitness-cover.webp",
    coverAlt: "Composite view of the i-Fitness website across desktop, tablet, and mobile",
    links: [
      { label: "Open preview ->", href: "https://i-fitness-preview.vercel.app/", external: true },
    ],
  },
  {
    slug: "base-yield",
    title: "BaseYield",
    category: "preview",
    categoryLabel: "Concept Preview",
    urlBar: "base-yield-eight.vercel.app",
    description:
      "Digital-finance product concept built for product clarity, clean MVP framing, and cross-device consistency.",
    cover: "/images/portfolio/base-yield-cover.webp",
    coverAlt: "Composite view of the BaseYield product site across desktop, tablet, and mobile",
    links: [
      { label: "Open preview ->", href: "https://base-yield-eight.vercel.app/", external: true },
    ],
  },
];

export type PortfolioFilter = {
  id: PortfolioCategory | "all";
  label: string;
};

export const portfolioFilters: PortfolioFilter[] = [
  { id: "all", label: "All Work (7)" },
  { id: "client", label: "Client Builds" },
  { id: "inhouse", label: "In-House Platforms" },
  { id: "ai", label: "AI & Automation" },
  { id: "preview", label: "Concept Previews" },
];

export type CaseStage = {
  tab: string;
  url: string;
  badge: string;
  title: string;
  description: string;
  nodes: [string, string, string];
  proof: string;
  link: PortfolioCardLink;
};

/* The three tabs of the hero case-study stage. The first tab is the frozen
   comp state, so the island's first paint matches the approved comp. */
export const caseStages: CaseStage[] = [
  {
    tab: "J Luxe Medical Aesthetics",
    url: "https://www.jluxemedicalaesthetics.com/",
    badge: "Client Build",
    title: "J Luxe Medical Aesthetics",
    description:
      "London medical aesthetics clinic rebuilt for treatment clarity, a calmer first impression, and a cleaner consultation booking path across devices.",
    nodes: ["Treatment Clarity", "Trust & UX Rebuild", "Booking & Call Path"],
    proof: "Qualitative outcome: cleaner treatment discovery & mobile booking",
    link: { label: "Inspect Details ->", href: "/blog/jluxe-medical-aesthetics-case-study/" },
  },
  {
    tab: "NOUN Compass",
    url: "https://nouncompass.me/",
    badge: "In-House Platform",
    title: "NOUN Compass",
    description:
      "Independent student platform built and managed by Web Growth, indexing 2,582 course codes, 59 student guides, and practical study/CGPA tools.",
    nodes: ["2,582 Course Codes", "Technical SEO Hub", "445 Organic Clicks"],
    proof: "Verified GSC Baseline (Nov 7 to Dec 4, 2026): 445 clicks",
    link: { label: "Inspect Details ->", href: "https://nouncompass.me/", external: true },
  },
  {
    tab: "Blog-to-Social AI",
    url: "https://webgrowth.info/blog/how-we-automate-blog-to-social-content/",
    badge: "AI & Automation",
    title: "Blog-to-Social Automation Engine",
    description:
      "Live internal pipeline converting one published Academy guide into Facebook, Instagram, and TikTok drafts with human review before publishing.",
    nodes: ["1 Published Guide", "AI Draft Pipeline", "Human Approval Queue"],
    proof: "Live internal system used weekly by Web Growth",
    link: {
      label: "Inspect Details ->",
      href: "/blog/how-we-automate-blog-to-social-content/",
    },
  },
];

export type FrameworkStep = {
  index: string;
  title: string;
  body: string;
};

export const frameworkSteps: FrameworkStep[] = [
  {
    index: "01 / CONTEXT",
    title: "Context",
    body: "Understand the business, offer, audience, and trust gaps before shaping a single screen.",
  },
  {
    index: "02 / STRUCTURE",
    title: "Structure",
    body: "Organise services, products, proof, and calls to action around real buyer decisions.",
  },
  {
    index: "03 / PRESENTATION",
    title: "Presentation",
    body: "Use responsive visuals, hierarchy, and clean spacing to make the brand easier to trust.",
  },
  {
    index: "04 / GROWTH PATH",
    title: "Growth Path",
    body: "Connect the build to SEO, AI booking, ordering, or lead-generation priorities.",
  },
];