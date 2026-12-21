import DiagnosticStudio from "@/components/services/DiagnosticStudio";

/* First viewport of the approved Services comp (mockup 02). Static server
   markup for the positioning column; the diagnostic studio is a client
   island whose first paint is also server rendered (preset 0, the frozen
   comp state). Copy is verbatim from the comp; height is content driven
   (padding plus content), never viewport units. */
import Link from "next/link";

export default function ServicesHero() {
  return (
    <section className="relative pb-20 pt-12 lg:pb-24 lg:pt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#B89B62]/35 bg-[#0D1E33]/85 px-3.5 py-1.5">
              <span className="status-pulse h-2 w-2 rounded-full bg-[#DEC48E]" />
              <span className="font-mono text-[11px] font-medium tracking-wide text-[#DEC48E]">
                Web Design | SEO | Practical AI Setup
              </span>
            </div>

            <h1 className="font-display text-3xl font-extrabold leading-[1.08] text-[#F4F6F9] sm:text-5xl xl:text-[2.8rem]">
              Website, SEO, and{" "}
              <span className="text-gold-silk">AI Automation Services</span> Built Around Real
              Business Work.
            </h1>

            <p className="text-base leading-relaxed text-[#A9B4C6]">
              Whether you are adopting AI in your business for the first time or rebuilding an
              underperforming website, Web Growth installs practical systems for faster enquiries,
              cleaner bookings, and stronger Google visibility.
            </p>

            <div className="flex flex-col gap-3.5 pt-1 sm:flex-row">
              <a
                href="/contact/"
                className="btn-gold inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-center text-sm font-semibold"
              >
                Request a Website and AI Review
              </a>
              <Link
                href="/services/ai-setup-for-businesses/"
                className="btn-glass inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-center text-sm font-semibold"
              >
                Explore AI Setup Flagship
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3 border-t border-[#B89B62]/20 pt-5 text-xs text-[#A9B4C6]">
              {[
                "Start with 1 focused workflow",
                "100% client account ownership",
                "Human approval guardrails",
                "Honest qualitative proof",
              ].map((item) => (
                <div key={item} className="flex items-start gap-2">
                  <span className="mt-0.5 text-[#DEC48E]">&#10003;</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <DiagnosticStudio />
          </div>
        </div>
      </div>
    </section>
  );
}