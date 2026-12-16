import Link from "next/link";

/* Section 8 of the approved AI Setup comp: honest evidence cards with
   source labels and the crawlable related-services strip. Static server
   markup; internal links use next/link, the external NOUN Compass card
   stays a plain anchor. No fabricated metrics anywhere. */
const relatedLinks = [
  { href: "/services/", label: "All Services" },
  { href: "/services/business-automation/", label: "Business Automation" },
  { href: "/services/booking-platform-setup-integration/", label: "Booking Platform Integration" },
  { href: "/services/crm-system-setup-configuration/", label: "CRM System Setup" },
  { href: "/services/email-marketing-setup-strategy/", label: "Email Marketing Setup" },
  { href: "/services/website-maintenance/", label: "Website Maintenance" },
  { href: "/blog/small-business-website-maintenance-plan/", label: "Maintenance Plan Guide" },
  { href: "/website-design-lagos/", label: "Website Design Lagos" },
  { href: "/website-design-united-kingdom/", label: "Website Design UK" },
  { href: "/tools/", label: "Free Tools Hub" },
];

export default function EvidenceSection() {
  return (
    <section id="evidence" className="wg-reveal py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B89B62]">
            HONEST EVIDENCE & RELATED SERVICES
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-[#F4F6F9] sm:text-4xl">
            Real Builds and Connected Growth Services
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          <article className="studio-glass flex flex-col justify-between overflow-hidden rounded-2xl">
            <div>
              <div className="flex items-center justify-between border-b border-white/[0.06] bg-[#05070A] px-5 py-3 font-mono text-[10px]">
                <span className="text-[#A9B4C6]">webgrowth.info/blog</span>
                <span className="rounded-full border border-[#DEC48E]/40 bg-[#B89B62]/20 px-2 py-0.5 text-[#DEC48E]">
                  Live In-House Workflow
                </span>
              </div>
              <div className="space-y-2.5 p-6">
                <h3 className="font-display text-xl font-bold text-[#F4F6F9]">Blog-to-Social Content Engine</h3>
                <p className="text-sm leading-relaxed text-[#A9B4C6]">
                  Internal automation turning one published Academy guide into structured Facebook,
                  Instagram, and TikTok drafts with human review before publishing.
                </p>
              </div>
            </div>
            <div className="border-t border-white/[0.06] px-6 py-4 font-mono text-xs">
              <Link href="/blog/how-we-automate-blog-to-social-content/" className="text-[#DEC48E] hover:underline">
                Read workflow guide -&gt;
              </Link>
            </div>
          </article>

          <article className="studio-glass flex flex-col justify-between overflow-hidden rounded-2xl">
            <div>
              <div className="flex items-center justify-between border-b border-white/[0.06] bg-[#05070A] px-5 py-3 font-mono text-[10px]">
                <span className="text-[#A9B4C6]">jluxemedicalaesthetics.com</span>
                <span className="rounded-full border border-[#DEC48E]/40 bg-[#B89B62]/20 px-2 py-0.5 text-[#DEC48E]">
                  Live Client Rebuild
                </span>
              </div>
              <div className="space-y-2.5 p-6">
                <h3 className="font-display text-xl font-bold text-[#F4F6F9]">J Luxe Medical Aesthetics</h3>
                <p className="text-sm leading-relaxed text-[#A9B4C6]">
                  London clinic rebuilt for treatment clarity, calm trust presentation, and a
                  streamlined consultation booking journey across mobile and desktop.
                </p>
              </div>
            </div>
            <div className="border-t border-white/[0.06] px-6 py-4 font-mono text-xs">
              <Link href="/blog/jluxe-medical-aesthetics-case-study/" className="text-[#DEC48E] hover:underline">
                Read case study -&gt;
              </Link>
            </div>
          </article>

          <article className="studio-glass flex flex-col justify-between overflow-hidden rounded-2xl">
            <div>
              <div className="flex items-center justify-between border-b border-white/[0.06] bg-[#05070A] px-5 py-3 font-mono text-[10px]">
                <span className="text-[#A9B4C6]">nouncompass.me</span>
                <span className="rounded-full border border-[#DEC48E]/40 bg-[#B89B62]/20 px-2 py-0.5 text-[#DEC48E]">
                  In-House Web & AI Platform
                </span>
              </div>
              <div className="space-y-2.5 p-6">
                <h3 className="font-display text-xl font-bold text-[#F4F6F9]">NOUN Compass</h3>
                <p className="text-sm leading-relaxed text-[#A9B4C6]">
                  In-house student platform built and managed by Web Growth, indexing 2,582 course
                  codes with structured study guides and source-grounded AI practice tools.
                </p>
              </div>
            </div>
            <div className="border-t border-white/[0.06] px-6 py-4 font-mono text-xs">
              <a
                href="https://nouncompass.me"
                target="_blank"
                rel="noopener"
                className="text-[#DEC48E] hover:underline"
              >
                Visit nouncompass.me -&gt;
              </a>
            </div>
          </article>
        </div>

        {/* Crawlable related services & regional links strip */}
        <div className="studio-glass mt-8 rounded-2xl p-6">
          <span className="mb-4 block font-mono text-[10.5px] uppercase tracking-wider text-[#DEC48E]">
            Related Services, Guides & Regional Hubs
          </span>
          <div className="flex flex-wrap gap-2.5 text-xs">
            {relatedLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-xl border border-[#B89B62]/25 bg-[#05070A] px-3.5 py-2 text-[#F4F6F9] transition hover:border-[#DEC48E]"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}