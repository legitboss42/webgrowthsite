/* Closing conversion band from the approved Services comp: practical
   review CTA, transparent pricing secondary CTA, and direct WhatsApp and
   email contact. Copy is verbatim from the comp. */

import {
  BUSINESS_PHONE_DISPLAY,
  CONTACT_EMAIL,
  CONTACT_EMAIL_HREF,
  buildWhatsAppUrl,
} from "@/lib/site";

export default function ServicesFinalCta() {
  const whatsappHref = buildWhatsAppUrl(
    "Hello Web Growth, I would like to ask about your website and AI services."
  );

  return (
    <section className="wg-reveal py-16 lg:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="studio-glass border-beam-cta rounded-3xl p-8 text-center sm:p-12">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#DEC48E]">
            Next Step
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-[#F4F6F9] sm:text-4xl">
            Not Sure Which Service Fits First? Start With a Practical Review.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#A9B4C6]">
            Tell us what is slowing down enquiries, bookings, or Google visibility. We will
            recommend the single highest-impact service or starter AI workflow to tackle first.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <a
              href="/contact/"
              className="btn-gold inline-flex w-full items-center justify-center rounded-xl px-7 py-3.5 text-sm font-semibold sm:w-auto sm:text-base"
            >
              Request a Website and AI Review
            </a>
            <a
              href="/pricing/"
              className="btn-glass inline-flex w-full items-center justify-center rounded-xl px-6 py-3.5 text-sm font-semibold sm:w-auto sm:text-base"
            >
              View Transparent Pricing
            </a>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-5 font-mono text-xs text-[#A9B4C6]">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener"
              className="text-[#DEC48E] hover:underline"
            >
              WhatsApp: {BUSINESS_PHONE_DISPLAY}
            </a>
            <span>|</span>
            <a href={CONTACT_EMAIL_HREF} className="text-[#DEC48E] hover:underline">
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}