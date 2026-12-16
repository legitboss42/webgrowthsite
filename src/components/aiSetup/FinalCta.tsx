import Link from "next/link";

/* Section 10 of the approved AI Setup comp: the closing 960px CTA panel.
   Static server markup. */
export default function FinalCta() {
  return (
    <section className="wg-reveal py-16 lg:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="studio-glass border-beam rounded-3xl p-8 text-center sm:p-12">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#DEC48E]">NEXT STEP</span>
          <h2 className="mt-3 font-display text-3xl font-bold text-[#F4F6F9] sm:text-4xl">
            Ready to Hand Off Your Most Repetitive Daily Bottleneck?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#A9B4C6]">
            Tell us which manual task slows your business down most. We will review your current
            website and workflow, map one realistic starting point, and give you a clear fixed scope
            before you commit.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <Link
              href="/contact?service=ai-setup"
              className="btn-gold inline-flex w-full items-center justify-center rounded-xl px-7 py-3.5 text-sm font-semibold sm:w-auto sm:text-base"
            >
              Book an AI Readiness Review -&gt;
            </Link>
            <a
              href="https://wa.me/2348066706336?text=Hello%20Web%20Growth%2C%20I%20would%20like%20to%20ask%20about%20AI%20setup%20for%20my%20business."
              target="_blank"
              rel="noopener"
              className="btn-glass inline-flex w-full items-center justify-center rounded-xl px-6 py-3.5 text-sm font-semibold sm:w-auto sm:text-base"
            >
              Chat on WhatsApp
            </a>
          </div>
          <p className="mt-5 font-mono text-xs text-[#A9B4C6]">
            Direct Email:{" "}
            <a href="mailto:admin@webgrowth.info" className="text-[#DEC48E] hover:underline">
              admin@webgrowth.info
            </a>{" "}
            | Phone:{" "}
            <a href="tel:+2348066706336" className="hover:text-[#F4F6F9]">
              +234 806 670 6336
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}