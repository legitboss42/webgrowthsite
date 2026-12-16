import Link from "next/link";

/* Section 8 of the approved comp: free tools showcase. One wide Coming Soon
   card (AI Readiness Checker) plus the six published tools. Copy is verbatim
   from the comp. */

const tools = [
  {
    href: "/tools/adsense-readiness-checker/",
    category: "Monetization",
    title: "AdSense Readiness Checker",
    body: "Check trust, content depth, UX, and policy alignment before applying.",
  },
  {
    href: "/tools/website-cost-calculator/",
    category: "Planning",
    title: "Website Cost Calculator",
    body: "Estimate scope and budget by pages, integrations, and performance goals.",
  },
  {
    href: "/tools/homepage-checklist/",
    category: "Conversion",
    title: "Homepage Checklist",
    body: "Audit messaging clarity, trust signals, and call to action flow.",
  },
  {
    href: "/tools/meta-description-generator/",
    category: "SEO",
    title: "Meta Description Generator",
    body: "Draft cleaner search snippets for service pages and blog articles.",
  },
  {
    href: "/tools/sitemap-validator/",
    category: "Technical SEO",
    title: "Sitemap Validator",
    body: "Validate XML sitemap structure, URL cleanliness, and index setup.",
  },
  {
    href: "/tools/website-launch-checklist/",
    category: "Launch QA",
    title: "Website Launch Checklist",
    body: "Verify SEO, analytics, mobile UX, and conversion checks before launch.",
  },
];

export default function ToolShowcase() {
  return (
    <section id="tools" className="wg-reveal py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B89B62]">
              Free Practical Utilities
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#F4F6F9] sm:text-4xl">
              Free Website Planning, SEO, and AI Readiness Tools
            </h2>
          </div>
          <Link
            href="/tools/"
            className="font-mono text-xs text-[#DEC48E] hover:text-[#F1DFB6]"
          >
            Open Tools Hub -&gt;
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="studio-glass border-beam flex flex-col justify-between rounded-2xl p-6 sm:col-span-2">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase text-[#DEC48E]">
                  AI Diagnostic
                </span>
                <span className="rounded-full border border-[#DEC48E]/40 bg-[#B89B62]/20 px-2.5 py-0.5 font-mono text-[10px] text-[#F1DFB6]">
                  Coming Soon
                </span>
              </div>
              <h3 className="mt-3 font-display text-xl font-bold text-[#F4F6F9]">
                Business AI Readiness Checker
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A9B4C6]">
                Score your enquiry response speed, booking flow, and admin bottlenecks to
                identify your highest impact first AI workflow.
              </p>
            </div>
            <Link
              href="/contact/"
              className="mt-5 font-mono text-xs text-[#F1DFB6] hover:underline"
            >
              Request early access via Website &amp; AI Review -&gt;
            </Link>
          </div>

          {tools.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              data-seo-link={tool.href}
              className="studio-glass flex flex-col justify-between rounded-2xl p-5 transition hover:border-[#DEC48E]/50"
            >
              <div>
                <span className="font-mono text-[10px] text-[#B89B62]">{tool.category}</span>
                <h3 className="mt-2 font-display text-base font-bold text-[#F4F6F9]">
                  {tool.title}
                </h3>
                <p className="mt-1.5 text-xs text-[#A9B4C6]">{tool.body}</p>
              </div>
              <span className="mt-4 font-mono text-[11px] text-[#DEC48E]">Open tool -&gt;</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}