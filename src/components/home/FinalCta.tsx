import { BUSINESS_PHONE_DISPLAY, CONTACT_EMAIL, CONTACT_EMAIL_HREF, buildWhatsAppUrl } from "@/lib/site";

/* Section 11 of the approved comp: final conversion band with the Website &
   AI Review CTA, direct WhatsApp, and email. Copy is verbatim from the
   comp. */

export default function FinalCta() {
  const whatsappHref = buildWhatsAppUrl(
    "Hello Web Growth, I would like to ask about a website and AI setup."
  );

  return (
    <section className="wg-reveal py-16 lg:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="studio-glass border-beam rounded-3xl p-8 text-center sm:p-12">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#DEC48E]">
            Next Step
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-[#F4F6F9] sm:text-4xl">
            Start With a Website and AI Readiness Review
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#A9B4C6]">
            Share your current website, enquiry flow, and where leads or hours
            are leaking. We will send back a clear recommendation on what to
            build or automate first.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <a
              href="/contact/"
              className="btn-gold inline-flex w-full items-center justify-center rounded-xl px-7 py-3.5 text-sm font-semibold sm:w-auto sm:text-base"
            >
              Book a Website &amp; AI Review
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener"
              className="btn-glass inline-flex w-full items-center justify-center rounded-xl px-6 py-3.5 text-sm font-semibold sm:w-auto sm:text-base"
            >
              WhatsApp: {BUSINESS_PHONE_DISPLAY}
            </a>
          </div>
          <p className="mt-5 font-mono text-xs text-[#A9B4C6]">
            Or email directly:{" "}
            <a
              href={CONTACT_EMAIL_HREF}
              className="text-[#DEC48E] hover:underline"
            >
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}