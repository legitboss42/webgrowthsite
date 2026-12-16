import HeroConsole from "@/components/home/HeroConsole";

/* First viewport of the approved comp (mockup 01). Static server markup for
   the positioning column; the console is a client island whose first paint is
   also server rendered. Copy is verbatim from the comp. Height is content
   driven (padding plus content), never min-h-screen: the comp hero is a fixed
   band, and viewport-relative units would collapse or stretch it against the
   gate capture viewport. */
export default function ObsidianHero() {
  return (
    <section className="relative pb-20 pt-12 lg:pb-28 lg:pt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#B89B62]/35 bg-[#0D1E33]/85 px-3.5 py-1.5">
              <span className="status-pulse h-2 w-2 rounded-full bg-[#DEC48E]" />
              <span className="font-mono text-[11px] font-medium tracking-wide text-[#DEC48E]">
                Websites, SEO &amp; Business AI Setup
              </span>
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-none text-[#F4F6F9] sm:text-5xl xl:text-[3.2rem]">
              Websites and <span className="text-gold-silk">AI Automation Systems</span> Built to Earn Business.
            </h1>

            <p className="text-base leading-relaxed text-[#A9B4C6] sm:text-[17px]">
              Web Growth designs fast, conversion focused websites and installs practical AI workflows for WhatsApp
              replies, lead qualification, bookings, and CRM sync. Built on real SEO foundations with honest proof,
              never hype.
            </p>

            <div className="flex flex-col gap-3.5 pt-1 sm:flex-row">
              <a
                href="/contact/"
                className="btn-gold inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold sm:text-base"
              >
                Book a Website &amp; AI Review
              </a>
              <a
                href="/portfolio/"
                className="btn-glass inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold sm:text-base"
              >
                Explore Case Studies
              </a>
            </div>

            <div className="grid grid-cols-1 gap-3 border-t border-[#B89B62]/20 pt-5 text-xs text-[#A9B4C6] sm:grid-cols-3">
              <div className="flex items-start gap-2">
                <span className="mt-0.5 text-[#DEC48E]" aria-hidden="true">
                  &#10003;
                </span>
                <span>Fast Next.js &amp; SEO Architecture</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="mt-0.5 text-[#DEC48E]" aria-hidden="true">
                  &#10003;
                </span>
                <span>Human Approval Guardrails</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="mt-0.5 text-[#DEC48E]" aria-hidden="true">
                  &#10003;
                </span>
                <span>100% Client Account Ownership</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <HeroConsole />
          </div>
        </div>
      </div>
    </section>
  );
}