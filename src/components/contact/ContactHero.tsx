import TriageStudio from "@/components/contact/TriageStudio";
import { BUSINESS_PHONE_DISPLAY, CONTACT_EMAIL_HREF, buildWhatsAppUrl } from "@/lib/site";

/* First viewport of the approved contact comp (mockup 06). Static server
   markup for the hero column and direct-contact cards; the triage studio on
   the right is a client island whose first paint is the frozen comp state
   (AI Setup focus, Slow WhatsApp bottleneck, selection-derived recommendation
   line). Copy is verbatim from the comp; the debug prefix in the comp's
   kicker pill is not product UI, so the pill renders the label only. */
export default function ContactHero() {
  return (
    <section className="relative pb-20 pt-10 lg:pb-24 lg:pt-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Left column */}
          <div className="space-y-5 lg:col-span-5">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#B89B62]/35 bg-[#0A0F18] px-3.5 py-1.5">
              <span className="status-pulse h-2 w-2 rounded-full bg-[#DEC48E]" />
              <span className="font-mono text-[10.5px] font-medium tracking-wide text-[#DEC48E]">
                LOW-FRICTION REVIEW FUNNEL
              </span>
            </div>

            <h1 className="font-display text-3xl font-extrabold leading-none text-[#F4F6F9] sm:text-5xl xl:text-[3.05rem]">
              Request a Practical{" "}
              <span className="text-gold-silk">Website and AI Readiness Review</span>.
            </h1>

            <p className="text-base leading-relaxed text-[#A9B4C6] sm:text-[17px]">
              Skip vague discovery calls. Pick your focus and biggest bottleneck on the
              right to get a tailored starting recommendation, or launch a pre-filled
              WhatsApp message directly.
            </p>

            {/* Direct contact cards */}
            <div className="space-y-3 pt-2">
              <a
                href={buildWhatsAppUrl(
                  "Hello Web Growth, I would like to request a website and AI readiness review."
                )}
                target="_blank"
                rel="noopener"
                className="studio-glass flex items-center justify-between gap-4 rounded-2xl p-4 transition hover:border-[#DEC48E]/60"
              >
                <span className="block">
                  <span className="block font-mono text-[10px] text-[#DEC48E]">
                    DIRECT WHATSAPP
                  </span>
                  <span className="block font-display text-sm font-bold text-[#F4F6F9]">
                    {BUSINESS_PHONE_DISPLAY}
                  </span>
                </span>
                <span className="font-mono text-xs text-[#DEC48E]">Chat Now -&gt;</span>
              </a>

              <a
                href={CONTACT_EMAIL_HREF}
                className="studio-glass flex items-center justify-between gap-4 rounded-2xl p-4 transition hover:border-[#DEC48E]/60"
              >
                <span className="block">
                  <span className="block font-mono text-[10px] text-[#DEC48E]">
                    DIRECT EMAIL
                  </span>
                  <span className="block font-display text-sm font-bold text-[#F4F6F9]">
                    admin@webgrowth.info
                  </span>
                </span>
                <span className="font-mono text-xs text-[#DEC48E]">Email Us -&gt;</span>
              </a>
            </div>
          </div>

          {/* Right column: interactive triage & enquiry studio */}
          <div className="lg:col-span-7">
            <TriageStudio />
          </div>
        </div>
      </div>
    </section>
  );
}