import Link from "next/link";
import IslandServiceTabs from "./IslandServiceTabs";

/* Section 6 of the approved comp: services directory with three pillar tabs
   and all 12 service links crawlable in the DOM. The server renders the
   default "ai" pillar filter state (matching cards at full opacity, others
   dimmed); tab switching lands in the motion phase. Copy is verbatim from
   the comp, with links converted to relative Next.js routes. */

type ServiceCard = {
  href: string;
  cat: "ai" | "web" | "seo";
  kicker: string;
  kickerTone: "gold" | "bronze";
  title: string;
  body: string;
};

const serviceCards: ServiceCard[] = [
  {
    href: "/services/ai-setup-for-businesses/",
    cat: "ai",
    kicker: "AI Setup / Flagship",
    kickerTone: "gold",
    title: "AI Setup for Businesses",
    body: "WhatsApp and website AI replies, booking sync, and human approved automation.",
  },
  {
    href: "/services/business-automation/",
    cat: "ai",
    kicker: "AI Setup / Workflows",
    kickerTone: "bronze",
    title: "Business Automation",
    body: "Connect forms, CRM updates, follow up emails, and reporting into one system.",
  },
  {
    href: "/services/business-website-design/",
    cat: "web",
    kicker: "Websites / Core",
    kickerTone: "gold",
    title: "Business Website Design",
    body: "Strategy led business websites engineered for trust, mobile speed, and leads.",
  },
  {
    href: "/services/website-redesign/",
    cat: "web",
    kicker: "Websites / Rebuild",
    kickerTone: "bronze",
    title: "Website Redesign",
    body: "Upgrade outdated sites into fast, high-trust Next.js conversion platforms.",
  },
  {
    href: "/services/landing-page-design/",
    cat: "web",
    kicker: "Websites / Campaigns",
    kickerTone: "bronze",
    title: "Landing Page Design",
    body: "Focused campaign and ad landing pages built for message match and conversion.",
  },
  {
    href: "/services/ecommerce-website-design/",
    cat: "web",
    kicker: "Websites / Commerce",
    kickerTone: "bronze",
    title: "eCommerce Website Design",
    body: "Clear product browsing, checkout trust, and direct WhatsApp ordering paths.",
  },
  {
    href: "/services/search-engine-optimisation/",
    cat: "seo",
    kicker: "Growth / Search",
    kickerTone: "gold",
    title: "Search Engine Optimisation",
    body: "Technical SEO, cleaner service pages, and stronger local search visibility.",
  },
  {
    href: "/services/website-maintenance/",
    cat: "seo",
    kicker: "Growth / Care",
    kickerTone: "bronze",
    title: "Website Maintenance",
    body: "Monthly updates, uptime checks, backups, and reliable technical care.",
  },
  {
    href: "/services/website-audit/",
    cat: "seo",
    kicker: "Growth / Diagnosis",
    kickerTone: "bronze",
    title: "Website Audit",
    body: "Prioritized technical, SEO, and conversion roadmap before rebuilding.",
  },
  {
    href: "/services/performance-optimisation/",
    cat: "seo",
    kicker: "Growth / Speed",
    kickerTone: "bronze",
    title: "Performance Optimisation",
    body: "Faster mobile load times and Core Web Vitals fixes that protect conversion.",
  },
  {
    href: "/services/analytics-tracking-setup/",
    cat: "seo",
    kicker: "Growth / Data",
    kickerTone: "bronze",
    title: "Analytics & Tracking Setup",
    body: "Verified GA4, Search Console, and conversion event tracking without noise.",
  },
  {
    href: "/services/google-my-business-setup-optimisation/",
    cat: "seo",
    kicker: "Growth / Local",
    kickerTone: "bronze",
    title: "Google Business Profile Setup",
    body: "Local Maps visibility and structured business profile optimisation.",
  },
];

const pillars = [
  { id: "ai", label: "AI Setup and Automation" },
  { id: "web", label: "Websites and Redesign" },
  { id: "seo", label: "SEO, Speed, and Maintenance" },
];

export default function ServicesPillars() {
  return (
    <section id="services" className="wg-reveal py-20 lg:py-24">
      <IslandServiceTabs />
      <div className="gold-divider mx-auto mb-16 max-w-7xl" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B89B62]">
              Services Directory
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#F4F6F9] sm:text-4xl">
              Web Design, SEO, and AI Automation Services
            </h2>
          </div>

          <div className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-[#B89B62]/25 bg-[#0A0F18] p-1.5">
            {pillars.map((pillar, index) => {
              const on = index === 0;
              return (
                <button
                  key={pillar.id}
                  data-pillar={pillar.id}
                  type="button"
                  className={`service-tab-btn rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                    on
                      ? "border border-[#DEC48E]/45 bg-[#132E4D] text-[#F1DFB6]"
                      : "border border-transparent text-[#A9B4C6] hover:text-[#F4F6F9]"
                  }`}
                >
                  {pillar.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {serviceCards.map((card) => {
            const match = card.cat === "ai";
            return (
              <Link
                key={card.href}
                href={card.href}
                data-cat={card.cat}
                data-seo-link={card.href}
                className={`service-card studio-glass flex flex-col justify-between rounded-2xl p-6 transition ${
                  match ? "border-[#DEC48E]/50" : ""
                }`}
                style={{ order: match ? "0" : "1", opacity: match ? "1" : "0.35" }}
              >
                <div>
                  <span
                    className={`font-mono text-[10px] uppercase ${
                      card.kickerTone === "gold" ? "text-[#DEC48E]" : "text-[#B89B62]"
                    }`}
                  >
                    {card.kicker}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#F4F6F9]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#A9B4C6]">{card.body}</p>
                </div>
                <span className="mt-5 font-mono text-xs text-[#DEC48E]">
                  Explore service -&gt;
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}