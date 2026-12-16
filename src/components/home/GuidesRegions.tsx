import Link from "next/link";
import IslandGlobe from "./IslandGlobe";

/* Section 9 of the approved comp: Academy guides plus the Lagos <-> United
   Kingdom regional hub with the interactive dot-matrix globe. The globe
   canvas is server rendered empty; the drag to rotate WebGL island lands in
   the motion phase. Copy is verbatim from the comp, links converted to
   relative Next.js routes. */

const guides = [
  {
    href: "/blog/small-business-website-maintenance-plan/",
    tag: "Strategy",
    title:
      "Small Business Website Maintenance Plans: What to Expect Each Month",
    body: "Updates, backups, uptime checks, and how recurring care protects business websites.",
  },
  {
    href: "/blog/small-business-seo-monthly-cost/",
    tag: "SEO",
    title: "Small Business SEO Monthly Cost: Scope, Deliverables, and Red Flags",
    body: "Understand realistic monthly retainers, technical deliverables, and warning signs.",
  },
  {
    href: "/blog/how-we-automate-blog-to-social-content/",
    tag: "Automation",
    title:
      "How We Automate Blog to Social Content Across Facebook, Instagram & TikTok",
    body: "Turn one published article into multi-platform drafts while keeping human review.",
  },
];

const regionalLinks = [
  { href: "/website-design-lagos/", label: "Website Design Agency in Lagos" },
  {
    href: "/web-design-for-real-estate-lagos/",
    label: "Web Design for Real Estate Lagos",
  },
  {
    href: "/website-design-united-kingdom/",
    label: "Small Business Website Design UK",
  },
];

export default function GuidesRegions() {
  return (
    <section id="guides" className="wg-reveal py-20 lg:py-24">
      <IslandGlobe />
      <div className="gold-divider mx-auto mb-16 max-w-7xl" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B89B62]">
              Academy &amp; Regional Coverage
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#F4F6F9] sm:text-4xl">
              Website Growth Guides and Regional Service Hubs
            </h2>
          </div>
          <Link
            href="/blog/"
            className="font-mono text-xs text-[#DEC48E] hover:text-[#F1DFB6]"
          >
            All Academy guides -&gt;
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Left: Academy guides */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-7">
            {guides.map((guide) => (
              <Link
                key={guide.href}
                href={guide.href}
                data-seo-link={guide.href}
                className="studio-glass flex flex-col justify-between rounded-2xl p-6 transition hover:border-[#DEC48E]/50"
              >
                <div>
                  <span className="rounded bg-[#132E4D] px-2.5 py-1 font-mono text-[10px] text-[#F1DFB6]">
                    {guide.tag}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold text-[#F4F6F9]">
                    {guide.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#A9B4C6]">{guide.body}</p>
                </div>
                <span className="mt-4 font-mono text-xs text-[#DEC48E]">
                  Read guide -&gt;
                </span>
              </Link>
            ))}
          </div>

          {/* Right: interactive globe + regional service hubs */}
          <div className="studio-glass border-beam flex flex-col justify-between rounded-3xl p-5 sm:p-6 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#DEC48E]">
                  Lagos &lt;-&gt; United Kingdom Reach
                </span>
                <span className="font-mono text-[10px] text-[#A9B4C6]">
                  Drag Globe to Rotate
                </span>
              </div>

              <div className="relative my-3 flex h-64 w-full items-center justify-center sm:h-72">
                <canvas
                  id="globe-canvas"
                  className="h-full w-full cursor-grab touch-none active:cursor-grabbing"
                  aria-label="Interactive globe showing service reach between Lagos and the United Kingdom"
                />
              </div>
            </div>

            <div className="space-y-2.5 border-t border-white/[0.08] pt-3">
              {regionalLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  data-seo-link={link.href}
                  className="flex items-center justify-between rounded-xl border border-[#B89B62]/25 bg-[#05070A]/80 px-3.5 py-2.5 text-xs font-medium text-[#F4F6F9] transition hover:border-[#DEC48E]"
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-[#DEC48E]">-&gt;</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}