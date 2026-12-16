/* Academy guides and regional service hubs from the approved Services
   comp: four practical academy article links on the left, five regional
   and niche hub links on the right. All targets are existing routes.
   Copy is verbatim from the comp. */

const academyGuides = [
  {
    href: "/blog/small-business-website-maintenance-plan/",
    title: "Website Maintenance Plans: What to Expect Each Month",
    copy: "Scope, updates, backups, and ongoing technical care for business sites.",
  },
  {
    href: "/blog/small-business-seo-monthly-cost/",
    title: "Small-Business SEO Monthly Cost: Scope and Red Flags",
    copy: "Realistic deliverables and what to verify before hiring an SEO partner.",
  },
  {
    href: "/blog/how-to-build-a-small-business-website-that-converts/",
    title: "How to Build a Small Business Website That Converts",
    copy: "Turning visitors into calls, bookings, and WhatsApp enquiries cleanly.",
  },
  {
    href: "/blog/small-business-website-redesign-checklist/",
    title: "Small Business Website Redesign Checklist",
    copy: "What to audit and fix before rebuilding your current website.",
  },
];

const regionalHubs = [
  { href: "/website-design-lagos/", label: "Website Design Lagos" },
  { href: "/web-design-for-real-estate-lagos/", label: "Web Design for Real Estate Lagos" },
  { href: "/website-design-united-kingdom/", label: "Website Design United Kingdom" },
  { href: "/ecommerce/", label: "Ecommerce Websites" },
  { href: "/local-business/", label: "Local Business Websites" },
];

export default function AcademyRegions() {
  return (
    <section id="academy-regions" className="wg-reveal py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B89B62]">
            Learn &amp; Regional Hubs
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-[#F4F6F9] sm:text-4xl">
            Guides to Read Before You Invest, Plus Regional Service Hubs
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left column: 4 academy links */}
          <div className="space-y-3.5 lg:col-span-7">
            <h3 className="font-mono text-xs uppercase tracking-wider text-[#DEC48E]">
              Practical Academy Guides
            </h3>
            {academyGuides.map((guide) => (
              <a
                key={guide.href}
                href={guide.href}
                className="studio-glass flex items-center justify-between gap-4 rounded-2xl p-5 transition hover:border-[#DEC48E]/50"
              >
                <div>
                  <span className="block font-display text-base font-bold text-[#F4F6F9]">
                    {guide.title}
                  </span>
                  <span className="text-xs text-[#A9B4C6]">{guide.copy}</span>
                </div>
                <span className="shrink-0 font-mono text-xs text-[#DEC48E]">-&gt;</span>
              </a>
            ))}
          </div>

          {/* Right column: 5 regional & niche hub links */}
          <div className="studio-glass flex flex-col justify-between space-y-4 rounded-3xl p-6 lg:col-span-5">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#DEC48E]">
                Regional &amp; Niche Service Hubs
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#A9B4C6]">
                Dedicated commercial landing pages tailored for Lagos, United Kingdom, eCommerce,
                and local service businesses.
              </p>
            </div>
            <div className="space-y-2.5">
              {regionalHubs.map((hub) => (
                <a
                  key={hub.href}
                  href={hub.href}
                  className="flex items-center justify-between rounded-xl border border-[#B89B62]/25 bg-[#05070A]/85 px-4 py-3 text-sm font-medium text-[#F4F6F9] transition hover:border-[#DEC48E]"
                >
                  <span>{hub.label}</span>
                  <span className="font-mono text-xs text-[#DEC48E]">-&gt;</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}