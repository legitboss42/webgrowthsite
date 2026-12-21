/* Services directory: the complete 18-service architecture from the
   approved Services comp (mockup 02). Three pillar groups with ids that
   double as jump anchors (#pillar-ai, #pillar-web, #pillar-seo). The
   4-button filter bar is server rendered in its comp state ("All 18
   Services" active); the dimming interaction lands in the motion phase
   while every service link stays crawlable in the SSR HTML. Copy is
   verbatim from the comp. */

import Link from "next/link";

type ServiceCard = {
  slug: string;
  number: string;
  category: string;
  title: string;
  copy: string;
  points: string[];
};

const supportingAiCards: ServiceCard[] = [
  {
    slug: "business-automation",
    number: "02",
    category: "AI & AUTOMATION",
    title: "Business Automation and Workflow Integration",
    copy: "Connect forms, CRM updates, bookings, email alerts, and weekly reporting to remove repetitive manual admin.",
    points: ["+ Workflow mapping", "+ Tool and API integration", "+ Lead routing automation"],
  },
  {
    slug: "marketing-automation-build-implementation",
    number: "03",
    category: "AI & AUTOMATION",
    title: "Marketing Automation Build and Implementation",
    copy: "Automate lead nurture sequences, content distribution workflows, and campaign triggers cleanly.",
    points: ["+ Multi-channel triggers", "+ Automated follow-ups", "+ Clean campaign tracking"],
  },
  {
    slug: "crm-system-setup-configuration",
    number: "04",
    category: "AI & AUTOMATION",
    title: "CRM System Setup and Configuration",
    copy: "Organize every enquiry, deal stage, and follow-up reminder so warm prospects never slip through spreadsheets.",
    points: ["+ Pipeline architecture", "+ Auto lead logging", "+ Team handover rules"],
  },
  {
    slug: "booking-platform-setup-integration",
    number: "05",
    category: "AI & AUTOMATION",
    title: "Booking Platform Setup and Integration",
    copy: "Embed frictionless appointment scheduling synced with live calendars and automated pre-call reminders.",
    points: ["+ Live calendar sync", "+ Automated reminders", "+ Website & WhatsApp links"],
  },
  {
    slug: "email-marketing-setup-strategy",
    number: "06",
    category: "AI & AUTOMATION",
    title: "Email Marketing Setup and Strategy",
    copy: "Build authenticated email capture, welcome sequences, and newsletter foundations that land in the inbox.",
    points: ["+ SPF, DKIM, DMARC setup", "+ Lead nurture sequences", "+ List segmentation"],
  },
];

const websiteCards: ServiceCard[] = [
  {
    slug: "business-website-design",
    number: "07",
    category: "WEBSITES",
    title: "Business Website Design",
    copy: "Strategy-led business website design services built for clearer positioning, faster mobile speed, and qualified enquiries.",
    points: ["+ Mobile-first Next.js", "+ Clear conversion paths", "+ SEO-ready structure"],
  },
  {
    slug: "website-redesign",
    number: "08",
    category: "WEBSITES",
    title: "Website Redesign",
    copy: "Rebuild outdated or slow websites into high-trust platforms while protecting your existing SEO rankings.",
    points: ["+ Safe SEO migration", "+ Stronger trust hierarchy", "+ Modern mobile UX"],
  },
  {
    slug: "landing-page-design",
    number: "09",
    category: "WEBSITES",
    title: "Landing Page Design",
    copy: "Focused campaign and ad landing pages engineered for message match, fast load times, and lead capture.",
    points: ["+ Ad message match", "+ Frictionless forms", "+ Conversion tracking"],
  },
  {
    slug: "ecommerce-website-design",
    number: "10",
    category: "WEBSITES",
    title: "Ecommerce Website Design",
    copy: "Clean product catalogues, trustworthy checkout flows, and optional direct WhatsApp ordering integration.",
    points: ["+ Clear product discovery", "+ Payment integration", "+ Mobile checkout speed"],
  },
  {
    slug: "lead-magnet-strategy-build",
    number: "11",
    category: "WEBSITES",
    title: "Lead Magnet Strategy and Build",
    copy: "Turn practical checklists, calculators, and guides into automated lead capture assets for your funnel.",
    points: ["+ Utility-led capture", "+ Email delivery flow", "+ Service bridge CTAs"],
  },
  {
    slug: "domain-registration-hosting-guidance",
    number: "12",
    category: "WEBSITES",
    title: "Domain, Hosting and Launch Guidance",
    copy: "Clean DNS, SSL, reliable hosting selection, and zero-downtime launch execution under your ownership.",
    points: ["+ Clean DNS & SSL setup", "+ Reliable hosting stack", "+ Full client ownership"],
  },
];

const seoCards: ServiceCard[] = [
  {
    slug: "search-engine-optimisation",
    number: "13",
    category: "SEO & CARE",
    title: "Search Engine Optimisation (SEO)",
    copy: "Technical SEO services, cleaner service pages, and local search architecture built for qualified traffic.",
    points: ["+ Technical SEO fixes", "+ On-page optimisation", "+ Local search structure"],
  },
  {
    slug: "website-audit",
    number: "15",
    category: "SEO & CARE",
    title: "Website Audit and Consultation",
    copy: "Pinpoint what hurts rankings, speed, trust, and enquiries with a prioritized roadmap before you rebuild.",
    points: ["+ SEO & UX diagnosis", "+ Conversion leak check", "+ Prioritized action plan"],
  },
  {
    slug: "performance-optimisation",
    number: "16",
    category: "SEO & CARE",
    title: "Performance Optimisation",
    copy: "Eliminate mobile bottlenecks and protect Core Web Vitals so slow pages stop costing you leads.",
    points: ["+ Core Web Vitals fixes", "+ Asset & script tuning", "+ Faster mobile loads"],
  },
  {
    slug: "analytics-tracking-setup",
    number: "17",
    category: "SEO & CARE",
    title: "Analytics and Tracking Setup",
    copy: "Configure clean GA4, Search Console, and conversion event tracking so decisions rest on verified data.",
    points: ["+ GA4 & Search Console", "+ Form & click events", "+ Bot noise filtering"],
  },
  {
    slug: "google-my-business-setup-optimisation",
    number: "18",
    category: "SEO & CARE",
    title: "Google Business Profile Optimisation",
    copy: "Strengthen local Google Maps visibility, service categories, and direct call or direction actions.",
    points: ["+ Local Maps ranking", "+ Category & NAP hygiene", "+ Review & CTA setup"],
  },
];

function ServiceCardTile({ card }: { card: ServiceCard }) {
  return (
    <div className="card-3d-wrap">
      <a
        href={`/services/${card.slug}/`}
        className="card-3d studio-glass flex h-full flex-col justify-between gap-5 rounded-2xl p-6"
      >
        <div>
          <span className="font-mono text-[10px] text-[#B89B62]">
            {card.number} / {card.category}
          </span>
          <h4 className="mt-2 font-display text-lg font-bold text-[#F4F6F9]">{card.title}</h4>
          <p className="mt-2 text-sm leading-relaxed text-[#A9B4C6]">{card.copy}</p>
          <ul className="mt-4 space-y-1.5 font-mono text-[11px] text-[#DEC48E]">
            {card.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
        <span className="font-mono text-xs text-[#DEC48E]">Explore service -&gt;</span>
      </a>
    </div>
  );
}

export default function ServicesDirectory() {
  return (
    <section id="services-directory" className="wg-reveal py-20 lg:py-24">
      <div className="gold-divider mx-auto mb-16 max-w-7xl" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Directory header row: eyebrow + H2 left, filter tablist right */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B89B62]">
              Complete Service Architecture
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#F4F6F9] sm:text-4xl">
              Practical AI Setup, Conversion Websites, and SEO Services Under One Roof
            </h2>
          </div>

          {/* 4-button filter bar: visual dimming while all 18 links stay crawlable */}
          <div
            className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-[#B89B62]/25 bg-[#0A0F18] p-1.5"
            role="tablist"
            aria-label="Filter Services by Pillar"
          >
            <button
              type="button"
              data-filter="all"
              className="pillar-filter-btn rounded-xl border border-[#DEC48E]/45 bg-[#132E4D] px-3.5 py-2 text-xs font-semibold text-[#DEC48E] transition"
            >
              All 18 Services
            </button>
            <button
              type="button"
              data-filter="ai"
              className="pillar-filter-btn rounded-xl border border-transparent px-3.5 py-2 text-xs font-semibold text-[#A9B4C6] transition hover:text-[#F4F6F9]"
            >
              01. AI Setup &amp; Automation (6)
            </button>
            <button
              type="button"
              data-filter="web"
              className="pillar-filter-btn rounded-xl border border-transparent px-3.5 py-2 text-xs font-semibold text-[#A9B4C6] transition hover:text-[#F4F6F9]"
            >
              02. Websites &amp; Redesign (6)
            </button>
            <button
              type="button"
              data-filter="seo"
              className="pillar-filter-btn rounded-xl border border-transparent px-3.5 py-2 text-xs font-semibold text-[#A9B4C6] transition hover:text-[#F4F6F9]"
            >
              03. SEO, Speed &amp; Care (6)
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col space-y-16">
          {/* PILLAR 01: AI Setup & Business Automation */}
          <div id="pillar-ai" data-pillar-group="ai" className="pillar-group space-y-6 transition-opacity duration-300">
            <div className="flex flex-col justify-between gap-2 border-b border-[#B89B62]/20 pb-3 sm:flex-row sm:items-center">
              <div>
                <span className="font-mono text-xs text-[#DEC48E]">PILLAR 01 / FLAGSHIP</span>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#F4F6F9]">
                  AI Setup and Business Automation
                </h3>
              </div>
              <span className="font-mono text-xs text-[#A9B4C6]">6 Specialized Services</span>
            </div>

            {/* Full-width flagship card with orbiting border beam */}
            <article className="studio-glass border-beam rounded-3xl p-6 sm:p-8 lg:p-10">
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="space-y-4 lg:col-span-8">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#DEC48E]/45 bg-[#B89B62]/20 px-3 py-1 font-mono text-[10.5px] text-[#DEC48E]">
                    FLAGSHIP SERVICE FOR FIRST-TIME AI ADOPTERS
                  </div>
                  <h4 className="font-display text-2xl font-bold text-[#F4F6F9] sm:text-3xl">
                    AI Setup for Businesses
                  </h4>
                  <p className="text-sm leading-relaxed text-[#A9B4C6] sm:text-base">
                    Designed for owners learning how to start using AI in a small business without
                    enterprise bloat. We install WhatsApp and website enquiry triage, 24/7 AI
                    booking assistant setup, automated lead follow-up sequences, and internal SOP
                    knowledge assistants, all protected by human in the loop AI automation
                    guardrails before sensitive replies go out.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1 font-mono text-[11px]">
                    <span className="rounded-lg border border-[#B89B62]/30 bg-[#05070A] px-3 py-1 text-[#DEC48E]">
                      WhatsApp &amp; Web Triage
                    </span>
                    <span className="rounded-lg border border-[#B89B62]/30 bg-[#05070A] px-3 py-1 text-[#DEC48E]">
                      24/7 AI Booking Setup
                    </span>
                    <span className="rounded-lg border border-[#B89B62]/30 bg-[#05070A] px-3 py-1 text-[#DEC48E]">
                      Human Approval Guardrails
                    </span>
                  </div>
                </div>
                <div className="flex flex-col justify-center gap-3 lg:col-span-4">
                  <Link
                    href="/services/ai-setup-for-businesses/"
                    className="btn-gold inline-flex items-center justify-center rounded-xl px-6 py-4 text-center text-sm font-semibold"
                  >
                    Explore service -&gt;
                  </Link>
                  <span className="text-center font-mono text-[10.5px] text-[#A9B4C6]">
                    100% owned inside your private accounts
                  </span>
                </div>
              </div>
            </article>

            {/* 5 supporting AI & automation cards */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {supportingAiCards.map((card) => (
                <ServiceCardTile key={card.slug} card={card} />
              ))}
            </div>

            {/* Clarity banner: done-for-you services vs upcoming platform */}
            <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#B89B62]/25 bg-[#0A0F18]/90 px-5 py-4 sm:flex-row sm:items-center">
              <p className="text-xs text-[#A9B4C6] sm:text-sm">
                <strong className="text-[#F4F6F9]">Note on Services vs. Software:</strong> The
                services above are custom, done-for-you AI and workflow implementations built
                inside your own accounts. Looking for our upcoming self-serve software waitlist
                instead?
              </p>
              <a
                href="/automation/"
                className="shrink-0 font-mono text-xs text-[#DEC48E] hover:underline"
              >
                Web Growth Automation Platform -&gt;
              </a>
            </div>
          </div>

          {/* PILLAR 02: Websites, Redesign & Conversion */}
          <div id="pillar-web" data-pillar-group="web" className="pillar-group space-y-6 transition-opacity duration-300">
            <div className="flex flex-col justify-between gap-2 border-b border-[#B89B62]/20 pb-3 sm:flex-row sm:items-center">
              <div>
                <span className="font-mono text-xs text-[#DEC48E]">PILLAR 02 / CONVERSION</span>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#F4F6F9]">
                  Websites, Redesign and Conversion
                </h3>
              </div>
              <span className="font-mono text-xs text-[#A9B4C6]">6 Website Services</span>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {websiteCards.map((card) => (
                <ServiceCardTile key={card.slug} card={card} />
              ))}
            </div>
          </div>

          {/* PILLAR 03: SEO, Speed, Tracking & Ongoing Care */}
          <div id="pillar-seo" data-pillar-group="seo" className="pillar-group space-y-6 transition-opacity duration-300">
            <div className="flex flex-col justify-between gap-2 border-b border-[#B89B62]/20 pb-3 sm:flex-row sm:items-center">
              <div>
                <span className="font-mono text-xs text-[#DEC48E]">PILLAR 03 / GROWTH INFRASTRUCTURE</span>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#F4F6F9]">
                  SEO, Speed, Tracking and Ongoing Care
                </h3>
              </div>
              <span className="font-mono text-xs text-[#A9B4C6]">6 Growth Services</span>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              <ServiceCardTile card={seoCards[0]} />

              {/* Website Maintenance: high-demand badge + secondary guide link */}
              <div className="card-3d-wrap">
                <div className="card-3d studio-glass border-beam flex h-full flex-col justify-between gap-5 rounded-2xl p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] text-[#B89B62]">14 / SEO &amp; CARE</span>
                      <span className="rounded-full border border-[#DEC48E]/40 bg-[#B89B62]/20 px-2 py-0.5 font-mono text-[9.5px] text-[#DEC48E]">
                        High-Demand Recurring Care
                      </span>
                    </div>
                    <h4 className="mt-2 font-display text-lg font-bold text-[#F4F6F9]">
                      Website Maintenance and Support
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#A9B4C6]">
                      Small business website maintenance services covering monthly updates, uptime
                      checks, backups, and speed hygiene.
                    </p>
                    <ul className="mt-4 space-y-1.5 font-mono text-[11px] text-[#DEC48E]">
                      <li>+ Monthly security updates</li>
                      <li>+ Uptime &amp; backup checks</li>
                      <li>+ Ongoing technical care</li>
                    </ul>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] pt-3">
                    <Link
                      href="/services/website-maintenance/"
                      className="font-mono text-xs text-[#DEC48E] hover:underline"
                    >
                      Explore service -&gt;
                    </Link>
                    <Link
                      href="/blog/small-business-website-maintenance-plan/"
                      className="font-mono text-[10.5px] text-[#A9B4C6] hover:text-[#F4F6F9]"
                    >
                      Read Maintenance Guide
                    </Link>
                  </div>
                </div>
              </div>

              {seoCards.slice(1).map((card) => (
                <ServiceCardTile key={card.slug} card={card} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}