import Link from "next/link";

/* Section 7 of the approved comp: selected case studies. Honest proof only,
   every card labeled Client Build / In House Platform / Live Workflow /
   Concept Preview exactly as the comp does. Copy is verbatim. */

type CaseStudy = {
  domain: string;
  label: string;
  labelTone: "gold" | "navy";
  title: string;
  body: string;
  link: { href: string; external: boolean; text: string };
  extraLink?: { href: string; text: string };
};

const caseStudies: CaseStudy[] = [
  {
    domain: "jluxemedicalaesthetics.com",
    label: "Client Build",
    labelTone: "gold",
    title: "J Luxe Medical Aesthetics",
    body: "London medical aesthetics clinic rebuilt for treatment clarity, calm trust presentation, and a cleaner consultation booking path across devices.",
    link: {
      href: "/blog/jluxe-medical-aesthetics-case-study/",
      external: false,
      text: "Read case study ->",
    },
    extraLink: {
      href: "https://www.jluxemedicalaesthetics.com/",
      text: "Live site",
    },
  },
  {
    domain: "nouncompass.me",
    label: "In House Platform",
    labelTone: "gold",
    title: "NOUN Compass",
    body: "Independent student platform built and managed by Web Growth, indexing 2,582 course codes with structured guides and active organic search visibility.",
    link: {
      href: "https://nouncompass.me",
      external: true,
      text: "Visit nouncompass.me ->",
    },
  },
  {
    domain: "webgrowth.info/blog",
    label: "Live Workflow",
    labelTone: "gold",
    title: "Blog to Social Automation",
    body: "Internal workflow converting one published Academy guide into structured Facebook, Instagram, and TikTok drafts with human review before publishing.",
    link: {
      href: "/blog/how-we-automate-blog-to-social-content/",
      external: false,
      text: "Read workflow guide ->",
    },
  },
  {
    domain: "tlc-interiors-limited.vercel.app",
    label: "Concept Preview",
    labelTone: "navy",
    title: "TLC Interiors Limited",
    body: "Interior design showcase concept built for service clarity, finished spaces presentation, and a mobile ready contact flow.",
    link: {
      href: "https://tlc-interiors-limited.vercel.app/",
      external: true,
      text: "View preview ->",
    },
  },
  {
    domain: "treats-by-ann.vercel.app",
    label: "Concept Preview",
    labelTone: "navy",
    title: "Treats by Ann",
    body: "E-commerce storefront concept focused on product category clarity and a direct WhatsApp ordering path.",
    link: {
      href: "https://treats-by-ann.vercel.app/",
      external: true,
      text: "View preview ->",
    },
  },
  {
    domain: "i-fitness-preview.vercel.app",
    label: "Concept Preview",
    labelTone: "navy",
    title: "i-Fitness",
    body: "Conversion focused fitness landing concept highlighting branch first discovery, membership clarity, and mobile sign up flow.",
    link: {
      href: "https://i-fitness-preview.vercel.app/",
      external: true,
      text: "View preview ->",
    },
  },
];

export default function CaseStudies() {
  return (
    <section id="case-studies" className="wg-reveal py-20 lg:py-24">
      <div className="gold-divider mx-auto mb-16 max-w-7xl" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B89B62]">
              Honest Proof
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#F4F6F9] sm:text-4xl">
              Selected Website and Automation Case Studies
            </h2>
            <p className="mt-2 text-sm text-[#A9B4C6]">
              Qualitative outcomes only, with zero fabricated metrics. Every client build, in
              house platform, and concept preview is labeled transparently.
            </p>
          </div>
          <Link
            href="/portfolio/"
            className="font-mono text-xs text-[#DEC48E] hover:text-[#F1DFB6]"
          >
            View full portfolio -&gt;
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((item) => (
            <div key={item.title} className="card-3d-wrap" data-tilt-card>
              <article className="card-3d studio-glass flex h-full flex-col justify-between overflow-hidden rounded-2xl">
                <div>
                  <div className="flex items-center justify-between border-b border-white/[0.06] bg-[#05070A] px-4 py-2.5 font-mono text-[10px] text-[#A9B4C6]">
                    <span>{item.domain}</span>
                    <span
                      className={`rounded-full border px-2 py-0.5 ${
                        item.labelTone === "gold"
                          ? "border-[#DEC48E]/40 bg-[#B89B62]/20 text-[#F1DFB6]"
                          : "border-white/[0.1] bg-[#132E4D] text-[#A9B4C6]"
                      }`}
                    >
                      {item.label}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-xl font-bold text-[#F4F6F9]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A9B4C6]">{item.body}</p>
                  </div>
                </div>
                <div
                  className={`flex items-center border-t border-white/[0.06] px-6 py-4 font-mono text-xs ${
                    item.extraLink ? "justify-between" : ""
                  }`}
                >
                  {item.link.external ? (
                    <a
                      href={item.link.href}
                      target="_blank"
                      rel="noopener"
                      className="text-[#DEC48E] hover:text-[#F1DFB6]"
                    >
                      {item.link.text}
                    </a>
                  ) : (
                    <Link href={item.link.href} className="text-[#DEC48E] hover:text-[#F1DFB6]">
                      {item.link.text}
                    </Link>
                  )}
                  {item.extraLink ? (
                    <a
                      href={item.extraLink.href}
                      target="_blank"
                      rel="noopener"
                      className="text-[#A9B4C6] hover:text-[#F4F6F9]"
                    >
                      {item.extraLink.text}
                    </a>
                  ) : null}
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}