import Link from "next/link";
import WgCrest from "@/components/home/WgCrest";
import {
  BUSINESS_PHONE_DISPLAY,
  CONTACT_EMAIL,
  CONTACT_EMAIL_HREF,
  buildWhatsAppUrl,
} from "@/lib/site";

/* Footer ported from the approved comp's shared footer (mockup 04-06):
   brand column with the WhatsApp deep link, then Services / Free Tools /
   Regions & Guides / Company in comp order, and the bottom legal bar with
   the Client Dashboard link tucked discreetly in (dashboard stays
   footer-only, never in the header). The three utility service links stay
   in the bottom bar because scripts/validate-seo.mjs requires them
   crawlable from Footer.tsx (owner-approved link policy). */

const serviceLinks = [
  { href: "/services/ai-setup-for-businesses/", label: "AI Setup", featured: true },
  { href: "/services/business-website-design/", label: "Business Websites" },
  { href: "/services/website-redesign/", label: "Website Redesign" },
  { href: "/services/search-engine-optimisation/", label: "SEO Services" },
  { href: "/services/website-maintenance/", label: "Website Maintenance" },
];

const toolLinks = [
  { href: "/tools/website-cost-calculator/", label: "Website Cost Calculator" },
  { href: "/tools/adsense-readiness-checker/", label: "AdSense Checker" },
  { href: "/tools/homepage-checklist/", label: "Homepage Checklist" },
  { href: "/tools/meta-description-generator/", label: "Meta Generator" },
  { href: "/tools/sitemap-validator/", label: "Sitemap Validator" },
  { href: "/tools/website-launch-checklist/", label: "Launch Checklist" },
];

const regionLinks = [
  { href: "/website-design-lagos/", label: "Website Design Lagos" },
  { href: "/website-design-united-kingdom/", label: "Website Design UK" },
  { href: "/blog/", label: "Academy Guides" },
  { href: "/blog/small-business-website-maintenance-plan/", label: "Maintenance Guide" },
];

/* Company column follows the mockup 07 comp (owner decision 2026-12-18):
   Founder (Victorious) links to /victorious/ and FAQ precedes Contact. */
const companyLinks = [
  { href: "/about/", label: "About" },
  { href: "/victorious/", label: "Founder (Victorious)" },
  { href: "/pricing/", label: "Pricing" },
  { href: "/portfolio/", label: "Case Studies" },
  { href: "/faq/", label: "FAQ" },
  { href: "/contact/", label: "Contact" },
];

const legalLinks = [
  { href: "/privacy/", label: "Privacy Policy" },
  { href: "/terms/", label: "Terms of Service" },
  { href: "/editorial-policy/", label: "Editorial Policy" },
  { href: "/disclaimer/", label: "Disclaimer" },
];

/* Required by scripts/validate-seo.mjs footerRequiredLinks: these service
   pages must stay crawlable from the footer source. */
const utilityLinks = [
  { href: "/services/landing-page-design/", label: "Landing Pages" },
  { href: "/services/ecommerce-website-design/", label: "eCommerce Websites" },
  { href: "/services/website-audit/", label: "Website Audit" },
];

function FooterColumn({ title, links }: { title: string; links: ReadonlyArray<{ href: string; label: string; featured?: boolean }> }) {
  return (
    <div>
      <h4 className="mb-3.5 font-mono text-[11px] uppercase tracking-widest text-[#DEC48E]">
        {title}
      </h4>
      <ul className="space-y-2 text-sm text-[#A9B4C6]">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className={
                link.featured
                  ? "text-[#F1DFB6] hover:underline"
                  : "transition hover:text-[#F4F6F9]"
              }
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-[#B89B62]/20 bg-[#05070A] pb-24 pt-14 lg:pb-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-white/[0.06] pb-12 md:grid-cols-2 lg:grid-cols-6">
          {/* Brand column */}
          <div className="space-y-4 lg:col-span-2">
            <div className="flex items-center gap-3">
              <svg className="h-9 w-9 shrink-0" aria-hidden="true">
                <use href="#wg-crest" />
              </svg>
              <div>
                <span className="block font-display text-lg font-bold leading-none text-[#F4F6F9]">
                  Web Growth
                </span>
                <span className="font-mono text-[9.5px] uppercase tracking-[0.15em] text-[#B89B62]">
                  Websites, Growth &amp; AI Systems
                </span>
              </div>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-[#A9B4C6]">
              Fast business websites, technical SEO foundations, free
              planning tools, and practical AI setups owned by your business.
            </p>
            <div className="space-y-1 font-mono text-xs text-[#A9B4C6]">
              <div>
                Email:{" "}
                <a href={CONTACT_EMAIL_HREF} className="text-[#DEC48E] hover:underline">
                  {CONTACT_EMAIL}
                </a>
              </div>
              <div>
                Phone:{" "}
                <a href="tel:+2348066706336" className="hover:text-[#F4F6F9]">
                  {BUSINESS_PHONE_DISPLAY}
                </a>
              </div>
              <div>
                WhatsApp:{" "}
                <a
                  href={buildWhatsAppUrl(
                    "Hello Web Growth, I would like to ask about a website or AI project."
                  )}
                  target="_blank"
                  rel="noopener"
                  className="text-[#DEC48E] hover:underline"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>

          <FooterColumn title="Services" links={serviceLinks} />
          <FooterColumn title="Free Tools" links={toolLinks} />
          <FooterColumn title="Regions &amp; Guides" links={regionLinks} />
          <FooterColumn title="Company" links={companyLinks} />
        </div>

        {/* Bottom legal bar with discreet client dashboard link */}
        <div className="flex flex-col items-center justify-between gap-4 pt-6 text-xs text-[#A9B4C6] sm:flex-row">
          <div>(c) 2026 Web Growth. All rights reserved.</div>
          <div className="flex flex-wrap items-center gap-5">
            {utilityLinks.map((link) => (
              <Link key={link.href} href={link.href} className="transition hover:text-[#F4F6F9]">
                {link.label}
              </Link>
            ))}
            {legalLinks.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-[#F4F6F9]">
                {link.label}
              </Link>
            ))}
            <Link href="/dashboard/" className="text-[#B89B62] hover:text-[#DEC48E]">
              Client Dashboard
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}