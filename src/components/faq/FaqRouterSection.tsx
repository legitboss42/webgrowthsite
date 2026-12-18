import Link from "next/link";

/* Section 08.3 of the approved FAQ comp: the three-path router for
   readers still deciding. Card two's mockup button was a page-switch
   stub; the shipped build links it to the services index because the
   per-service detail pages land in phase 09. Card three keeps the
   comp's prefilled WhatsApp deep link. */
export default function FaqRouterSection() {
  return (
    <section className="wg-reveal py-16 lg:py-24">
      <div className="gold-divider mx-auto mb-14 max-w-7xl" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B89B62]">
          WHAT HAPPENS NEXT
        </span>
        <h2 className="mt-3 font-display text-3xl font-bold text-[#F4F6F9] sm:text-4xl">
          Choose the Right Next Step
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          <article className="studio-glass flex flex-col justify-between gap-5 rounded-2xl p-6">
            <div className="space-y-2">
              <span className="font-mono text-[10.5px] text-[#DEC48E]">
                UNSURE WHAT IS BROKEN?
              </span>
              <h3 className="font-display text-xl font-bold text-[#F4F6F9]">
                Start With a Website &amp; AI Review
              </h3>
              <p className="text-sm text-[#A9B4C6]">
                Share your URL or manual bottleneck and get practical
                written observations before committing to a full build.
              </p>
            </div>
            <Link
              href="/contact/"
              className="btn-gold inline-flex items-center justify-center rounded-xl px-4 py-3 text-xs font-semibold"
            >
              Request a Review -&gt;
            </Link>
          </article>

          <article className="studio-glass flex flex-col justify-between gap-5 rounded-2xl p-6">
            <div className="space-y-2">
              <span className="font-mono text-[10.5px] text-[#DEC48E]">
                COMPARING SERVICES?
              </span>
              <h3 className="font-display text-xl font-bold text-[#F4F6F9]">
                Inspect a Service Scope
              </h3>
              <p className="text-sm text-[#A9B4C6]">
                Review deliverables, exclusions, and timelines across
                Website Maintenance, Redesign, Design, and Technical SEO.
              </p>
            </div>
            <Link
              href="/services/"
              className="btn-glass inline-flex items-center justify-center rounded-xl px-4 py-3 text-xs font-semibold"
            >
              Preview Service Template -&gt;
            </Link>
          </article>

          <article className="studio-glass flex flex-col justify-between gap-5 rounded-2xl p-6">
            <div className="space-y-2">
              <span className="font-mono text-[10.5px] text-[#DEC48E]">
                PREFER WHATSAPP?
              </span>
              <h3 className="font-display text-xl font-bold text-[#F4F6F9]">
                Message Us Directly
              </h3>
              <p className="text-sm text-[#A9B4C6]">
                Ask a quick scope or timeline question on WhatsApp (+234
                806 670 6336) with zero pushy sales scripts.
              </p>
            </div>
            <a
              href="https://wa.me/2348066706336?text=Hello%20Web%20Growth%2C%20I%20have%20a%20question%20from%20your%20FAQ%20page."
              target="_blank"
              rel="noopener"
              className="btn-glass inline-flex items-center justify-center rounded-xl px-4 py-3 text-xs font-semibold"
            >
              Chat on WhatsApp -&gt;
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}