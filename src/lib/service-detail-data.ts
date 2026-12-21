/* Service detail content for the four routes mockup 09 designs. Every
   string is verbatim from the approved comp's serviceData block; the
   dynamic template in src/app/services/[slug]/page.tsx renders these on
   the server so headings, FAQs, internal links, and JSON-LD never depend
   on client JS. The H1 is stored as three parts so the gold-silk span
   stays typed markup instead of an HTML string. */

export type ServiceDeliverable = {
  num: string;
  title: string;
  desc: string;
};

export type ServiceFaq = {
  question: string;
  answer: string;
};

export type ServiceLinkCard = {
  title: string;
  desc: string;
  href: string;
};

export type ServiceDetailKey = "maintenance" | "redesign" | "design" | "seo";

export type ServiceDetail = {
  key: ServiceDetailKey;
  slug: string;
  serviceType: string;
  breadcrumb: string;
  badge: string;
  seoTitle: string;
  seoDesc: string;
  seoKw: string;
  h1: { before: string; gold: string; after: string };
  lead: string;
  timeline: string;
  starting: string;
  entry: string;
  flow: [string, string, string];
  fit: string[];
  excl: string[];
  deliverables: ServiceDeliverable[];
  tool: ServiceLinkCard;
  guide: ServiceLinkCard;
  proof: ServiceLinkCard;
  faqs: ServiceFaq[];
  bottomTitle: string;
  switcherLabel: string;
};

export const SERVICE_DETAIL_KEYS: ServiceDetailKey[] = [
  "maintenance",
  "redesign",
  "design",
  "seo",
];

export const serviceDetails: Record<ServiceDetailKey, ServiceDetail> = {
  "maintenance": {
    key: "maintenance",
    slug: "/services/website-maintenance/",
    serviceType: "Website Maintenance",
    breadcrumb: "Website Maintenance",
    badge: "RECURRING CARE / /services/website-maintenance/",
    seoTitle: "Small Business Website Maintenance & Support Services | Web Growth",
    seoDesc: "Monthly website maintenance plans covering updates, backups, uptime monitoring, Core Web Vitals protection, and technical SEO hygiene for business websites.",
    seoKw: "small business website maintenance services, monthly website maintenance plan, website care and support retainer",
    h1: { before: "Small Business ", gold: "Website Maintenance", after: " That Protects Speed, Uptime, and Leads." },
    lead: "Keep your business-critical website updated, backed up, fast on mobile, and free of silent broken forms or SEO regressions without hiring an in-house developer.",
    timeline: "Monthly Retainer (No Lock-In)",
    starting: "Scoped by Site Stack",
    entry: "Site Health Baseline Check",
    flow: ["Monthly Audit & Backups", "Updates & Speed Hygiene", "Verified Report & Fixes"],
    fit: [
      "You rely on your website for enquiries or bookings and cannot afford silent downtime or broken forms.",
      "Your team lacks time to monitor updates, SSL, backups, and Core Web Vitals every month.",
      "You want steady technical SEO hygiene after launching a new website or redesign.",
    ],
    excl: [
      "Full site rebuilds or brand-new custom web applications (scoped separately as project builds).",
      "Paid ad management, social media management, or third-party hosting invoices.",
      "Unrealistic guarantees of instant Google Page 1 rankings from maintenance alone.",
    ],
    deliverables: [
    {
      num: "01",
      title: "Scheduled Backups & Restore Drills",
      desc: "Automated off-site backups and recovery verification so an accidental break never costs your business data.",
    },
    {
      num: "02",
      title: "Dependency, CMS & Security Updates",
      desc: "Tested updates to Next.js packages, frameworks, or plugins in staging before deploying live.",
    },
    {
      num: "03",
      title: "Form, WhatsApp & Booking Checks",
      desc: "Monthly end-to-end tests on contact forms, WhatsApp links, and conversion tracking so leads never drop.",
    },
    {
      num: "04",
      title: "Core Web Vitals & Speed Protection",
      desc: "Ongoing checks on image weight, layout shift, and mobile load speed to keep user experience sharp.",
    },
    {
      num: "05",
      title: "Technical SEO & 404 Cleanup",
      desc: "Monitoring Search Console crawl errors, sitemap integrity, canonicals, and broken internal links.",
    },
    {
      num: "06",
      title: "Plain-English Monthly Care Log",
      desc: "A concise written summary of what was checked, updated, and recommended next with zero filler.",
    },
    ],
    tool: { title: "Website Launch & QA Checklist", desc: "Run a quick pre-launch and hygiene check across SEO, analytics, trust, and conversion readiness.", href: "https://webgrowth.info/tools/website-launch-checklist/" },
    guide: { title: "Website Maintenance Plans: What a Small Business Should Expect Each Month", desc: "Our highest-impression Academy guide breaking down real maintenance scope, costs, and warning signs.", href: "https://webgrowth.info/blog/small-business-website-maintenance-plan/" },
    proof: { title: "NOUN Compass (Ongoing Platform Operations)", desc: "Built and maintained continuously by Web Growth across 2,582 indexed course codes and 59 student guides.", href: "https://nouncompass.me/" },
    faqs: [
    { question: "Do I have to sign a 12-month maintenance contract?", answer: "No. Monthly maintenance runs without long-term lock-in, and all domains, repositories, and hosting accounts remain under your ownership." },
    { question: "Does website maintenance include small content or copy edits?", answer: "Yes. Standard plans include scheduled minor text, image, and CTA updates each month, while larger new pages or features are quoted transparently beforehand." },
    { question: "What platforms do you maintain?", answer: "We specialize in Next.js, modern static/Jamstack builds, and clean small-business websites. We inspect your stack first before confirming care scope." },
    { question: "Will maintenance also watch for 404 errors and broken tracking?", answer: "Yes. Checking broken URLs, GA4/Search Console health, and enquiry form delivery is a core part of monthly maintenance." },
    ],
    bottomTitle: "Ready to stop worrying about silent website breaks?",
    switcherLabel: "Website Maintenance",
  },
  "redesign": {
    key: "redesign",
    slug: "/services/website-redesign/",
    serviceType: "Website Redesign",
    breadcrumb: "Website Redesign",
    badge: "CONVERSION REBUILD / /services/website-redesign/",
    seoTitle: "Small Business Website Redesign Service | Conversion & SEO Safe | Web Growth",
    seoDesc: "Upgrade an outdated or low-converting website into a fast, trustworthy growth platform while protecting your existing SEO rankings and URLs.",
    seoKw: "small business website redesign service, conversion focused website redesign, SEO safe website migration",
    h1: { before: "Website ", gold: "Redesign", after: " Built to Fix Trust Gaps Without Losing SEO Equity." },
    lead: "For businesses whose current website feels outdated, loads slowly on mobile, or fails to turn visitors into enquiries. We rebuild structure, copy clarity, speed, and conversion paths with strict redirect protection.",
    timeline: "3 to 5 Weeks (Typical)",
    starting: "From $3,500 (Growth)",
    entry: "Conversion & SEO Audit",
    flow: ["Leak & Redirect Audit", "UX, Copy & Next.js Rebuild", "301 Map & Launch QA"],
    fit: [
      "Your business has outgrown its old website and looks less credible online than in person.",
      "Visitors land on your site but bounce quickly without calling, messaging, or submitting enquiries.",
      "You want a modern rebuild without accidentally wiping out existing Google rankings.",
    ],
    excl: [
      "Cosmetic color swaps that leave broken navigation, weak copy, and slow hosting untouched.",
      "Logo or full offline brand identity creation unless explicitly added to scope.",
      "Unverified traffic or sales increase guarantees.",
    ],
    deliverables: [
    {
      num: "01",
      title: "Conversion & Funnel Diagnosis",
      desc: "Pinpoint exactly where your current homepage, service pages, and contact flow lose qualified prospects.",
    },
    {
      num: "02",
      title: "SEO Migration & 301 Redirect Map",
      desc: "Preserve working URLs, metadata, and search equity so rankings do not drop during launch.",
    },
    {
      num: "03",
      title: "Information Architecture & Copy Polish",
      desc: "Reorganize services, proof, and CTAs around how real buyers compare options.",
    },
    {
      num: "04",
      title: "Mobile-First Next.js & Tailwind Build",
      desc: "Clean, fast, crawlable frontend engineered for Core Web Vitals and long-term maintainability.",
    },
    {
      num: "05",
      title: "Lead Routing & Optional AI Hookup",
      desc: "Wire forms, WhatsApp pathways, calendar booking, and optional AI follow-up cleanly.",
    },
    {
      num: "06",
      title: "Verified Analytics & Launch QA",
      desc: "Confirm GA4 events, Search Console sitemap indexing, and mobile responsiveness before go-live.",
    },
    ],
    tool: { title: "Homepage Conversion Checklist", desc: "Score your current homepage for messaging clarity, trust signals, structure, and CTA flow.", href: "https://webgrowth.info/tools/homepage-checklist/" },
    guide: { title: "Small Business Website Redesign Checklist: What to Fix Before You Rebuild", desc: "Step-by-step framework for avoiding costly redesign mistakes and protecting search traffic.", href: "https://webgrowth.info/blog/small-business-website-redesign-checklist/" },
    proof: { title: "J Luxe Medical Aesthetics (Client Rebuild)", desc: "London medical aesthetics clinic rebuilt for treatment clarity, calmer presentation, and cleaner booking paths.", href: "https://webgrowth.info/blog/jluxe-medical-aesthetics-case-study/" },
    faqs: [
    { question: "Will redesigning my website hurt my Google rankings?", answer: "Not when migrated properly. We audit existing indexed URLs, preserve strong slugs, map 301 redirects for any changed paths, and verify sitemaps at launch." },
    { question: "How long does a business website redesign take?", answer: "Most redesigns run 3 to 5 weeks depending on page count, content readiness, and integrations." },
    { question: "Can we keep our existing domain and email addresses?", answer: "Yes. Your domain and email stay untouched and under your control throughout the redesign and launch." },
    { question: "Do we have to rewrite all our website copy ourselves?", answer: "No. We guide page structure, headlines, and conversion messaging based on your real offer and client questions." },
    ],
    bottomTitle: "Ready to replace an outdated site with a clearer conversion system?",
    switcherLabel: "Website Redesign",
  },
  "design": {
    key: "design",
    slug: "/services/business-website-design/",
    serviceType: "Website Design",
    breadcrumb: "Business Website Design",
    badge: "FLAGSHIP BUILD / /services/business-website-design/",
    seoTitle: "Business Website Design Service | Fast, SEO-Ready Websites | Web Growth",
    seoDesc: "Custom business website design engineered for credibility, mobile speed, technical SEO foundations, and qualified enquiries. Built for Nigeria, UK, and international SMBs.",
    seoKw: "business website design service, small business website development, conversion focused business website",
    h1: { before: "Business ", gold: "Website Design", after: " Engineered for Credibility and Qualified Enquiries." },
    lead: "A clear, fast, search-ready website built around your offer, buyer questions, and enquiry path from day one so your business looks established and easy to work with.",
    timeline: "2 to 5 Weeks (Foundation / Growth)",
    starting: "From $1,500 (Foundation)",
    entry: "Scope & Offer Alignment",
    flow: ["Offer & IA Blueprint", "Custom Design & Build", "SEO, Tracking & Handover"],
    fit: [
      "You have a real service or product offer and need a credible primary website that supports sales.",
      "You want clean Next.js performance and built-in SEO structure instead of a bloated template.",
      "You want direct WhatsApp, form, or booking conversion paths connected from launch.",
    ],
    excl: [
      "48-hour generic template dumps with placeholder copy.",
      "Ongoing paid ads or daily social media posting.",
      "Hidden agency hosting lock-in where you cannot access your own files or domain.",
    ],
    deliverables: [
    {
      num: "01",
      title: "Strategic Page & Offer Blueprint",
      desc: "Map homepage, service pages, trust proof, and FAQ flow before visual design starts.",
    },
    {
      num: "02",
      title: "Custom Responsive UI Craft",
      desc: "Distinctive visual hierarchy tailored to your market across mobile, tablet, and desktop.",
    },
    {
      num: "03",
      title: "Technical SEO Foundations",
      desc: "Semantic headings, unique metadata, structured schema, clean URLs, and XML sitemaps.",
    },
    {
      num: "04",
      title: "Enquiry, WhatsApp & Booking Paths",
      desc: "Frictionless contact forms, WhatsApp routing, and calendar integration tested on mobile.",
    },
    {
      num: "05",
      title: "GA4 & Search Console Wiring",
      desc: "Clean analytics setup so you can measure real user engagement and enquiry actions.",
    },
    {
      num: "06",
      title: "Full Handover & Documentation",
      desc: "100% ownership of code, domain, and hosting with a walkthrough for your team.",
    },
    ],
    tool: { title: "Website Cost Calculator", desc: "Estimate likely website scope and investment based on page count, integrations, and content readiness.", href: "https://webgrowth.info/tools/website-cost-calculator/" },
    guide: { title: "How to Build a Small Business Website That Converts", desc: "Practical guide to structuring offers, proof, and CTAs so visitors take action.", href: "https://webgrowth.info/blog/how-to-build-a-small-business-website-that-converts/" },
    proof: { title: "J Luxe Medical Aesthetics & Concept Previews", desc: "Inspect real client delivery alongside clearly labeled industry website concepts.", href: "https://webgrowth.info/portfolio/" },
    faqs: [
    { question: "What is the starting investment for a business website?", answer: "Foundation business websites start from $1,500 (2 to 3 weeks), Growth websites from $3,500 (3 to 5 weeks), and Platform builds from $6,500 (5 to 8 weeks)." },
    { question: "Do I own my website and domain after launch?", answer: "Yes. Everything is set up under accounts you control so you retain 100% ownership." },
    { question: "Can you add AI automation like WhatsApp replies later?", answer: "Yes. Every website is architected cleanly so you can launch now and layer WhatsApp AI, booking sync, or CRM automation whenever you are ready." },
    { question: "How many revision rounds are included?", answer: "Two focused revision rounds are included so feedback stays sharp and timelines stay predictable." },
    ],
    bottomTitle: "Ready to build a business website that earns trust from the first click?",
    switcherLabel: "Business Website Design",
  },
  "seo": {
    key: "seo",
    slug: "/services/search-engine-optimisation/",
    serviceType: "Search Engine Optimization",
    breadcrumb: "Technical SEO",
    badge: "SEARCH INFRASTRUCTURE / /services/search-engine-optimisation/",
    seoTitle: "Technical & Local SEO Services for Service Businesses | Web Growth",
    seoDesc: "Practical technical SEO, service-page optimization, Search Console diagnostics, and internal linking for service businesses that need qualified search enquiries.",
    seoKw: "SEO service for service businesses, technical SEO setup, small business SEO agency",
    h1: { before: "Practical ", gold: "Search Engine Optimisation", after: " Built Around Buyer Intent." },
    lead: "SEO for service businesses that already have a real offer and need cleaner indexability, sharper service pages, stronger local relevance, and measurable Search Console progress without black-hat gimmicks.",
    timeline: "One-Time Foundation or Monthly",
    starting: "Audit First or Scoped Setup",
    entry: "GSC & Crawl Diagnosis",
    flow: ["Crawl & GSC Audit", "On-Page & Schema Fixes", "Internal Links & Tracking"],
    fit: [
      "Your site has impressions in Google Search Console but struggles to earn clicks or reach page one.",
      "Your service pages lack clear keyword targeting, structured metadata, or internal link support.",
      "You want honest, evidence-backed SEO grounded in Search Console and GA4 data.",
    ],
    excl: [
      "Spammy bulk backlink blasts or mass auto-generated AI filler blog posts.",
      "Guaranteed \"#1 on Google in 30 days\" claims.",
      "Vanity traffic reporting disconnected from real service enquiries.",
    ],
    deliverables: [
    {
      num: "01",
      title: "Technical Crawl & Indexability Audit",
      desc: "Fix canonicals, robots directives, XML sitemaps, redirect chains, and 404 leaks.",
    },
    {
      num: "02",
      title: "Commercial Keyword & Anti-Cannibalization Map",
      desc: "Assign one clear primary keyword per commercial page so your routes stop competing.",
    },
    {
      num: "03",
      title: "Title, Meta & Heading Rewrites",
      desc: "Improve click-through rates on pages already ranking on pages 1 to 3 in Search Console.",
    },
    {
      num: "04",
      title: "JSON-LD Structured Data Setup",
      desc: "Implement clean Organization, Service, FAQPage, and BreadcrumbList schema.",
    },
    {
      num: "05",
      title: "Strategic Internal Linking Architecture",
      desc: "Connect Academy guides, free tools, and regional hubs cleanly into your commercial service pages.",
    },
    {
      num: "06",
      title: "Search Console & GA4 Attribution Review",
      desc: "Measure real impressions, clicks, and enquiry actions instead of vanity scores.",
    },
    ],
    tool: { title: "Sitemap Validator & Meta Generator", desc: "Validate your XML sitemap structure and draft cleaner search snippets right away.", href: "https://webgrowth.info/tools/sitemap-validator/" },
    guide: { title: "What Should Small-Business SEO Cost Each Month? Scope, Deliverables, and Red Flags", desc: "Understand what legitimate monthly SEO actually includes and how to spot empty retainers.", href: "https://webgrowth.info/blog/small-business-seo-monthly-cost/" },
    proof: { title: "NOUN Compass (Verified GSC Baseline)", desc: "In-house Web Growth platform recording 445 organic clicks and 20,497 impressions in Search Console (Nov 7 to Dec 4, 2026).", href: "https://nouncompass.me/" },
    faqs: [
    { question: "Do you guarantee Page 1 rankings on Google?", answer: "No. No honest SEO practitioner controls Google algorithms. We fix verified technical blockers, align pages to real search intent, and track progress transparently in Search Console." },
    { question: "Can we start with a one-time SEO foundation instead of a monthly retainer?", answer: "Yes. Many businesses start with a Website & SEO Audit or a one-time technical and on-page foundation setup before deciding whether monthly iteration makes sense." },
    { question: "How do you measure SEO progress?", answer: "We track verified Google Search Console impressions, query positions, CTR, and GA4 engaged sessions and enquiry actions." },
    { question: "Do you also optimize Google Business Profile for Lagos businesses?", answer: "Yes. Local profile optimization and geo-targeted service pages can be paired with your core SEO setup." },
    ],
    bottomTitle: "Ready to turn silent search impressions into qualified enquiries?",
    switcherLabel: "Technical SEO",
  },
};

export const serviceRouteKeys: Record<string, ServiceDetailKey> = {
  "website-maintenance": "maintenance",
  "website-redesign": "redesign",
  "business-website-design": "design",
  "search-engine-optimisation": "seo",
};

export function getServiceDetail(slug: string): ServiceDetail | null {
  const key = serviceRouteKeys[slug];
  return key ? serviceDetails[key] : null;
}
