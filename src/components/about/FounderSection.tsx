import Link from "next/link";

/* Comp section 07.3: founder profile. The identity card links to the
   dedicated /victorious/ route (owner decision 2026-12-18: the route stays
   and the card links to it per the comp; the legacy page restyle is deferred
   to the minor-fixes queue). All copy verbatim from the approved comp. */

const detailRows = [
  { label: "Primary Base", value: "Lagos, Nigeria (WAT)", accent: false },
  { label: "Client Reach", value: "Nigeria, UK & Remote", accent: false },
  { label: "Core Stack", value: "Next.js / SEO / AI Ops", accent: true },
  { label: "Dedicated Route", value: "/victorious/", accent: true },
];

const expertise = [
  "Premium business website design & Next.js builds",
  "Website redesign & SEO migration planning",
  "Technical SEO, schema & content architecture",
  "Practical business AI setup (WhatsApp, booking, CRM)",
  "Core Web Vitals, accessibility & mobile UX",
  "GA4, Search Console & conversion tracking",
];

export default function FounderSection() {
  return (
    <section id="founder-profile" className="wg-reveal py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="studio-glass border-beam rounded-3xl p-7 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* Founder crest / identity card */}
            <div className="space-y-5 lg:col-span-4">
              <div className="space-y-4 rounded-2xl border border-[#B89B62]/30 bg-[#05070A] p-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#DEC48E]/45 bg-gradient-to-br from-[#132E4D] via-[#0A0F18] to-[#05070A]">
                    <span className="font-display text-2xl font-extrabold text-[#DEC48E]">
                      V
                    </span>
                  </div>
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-[#DEC48E]">
                      FOUNDER-LED PRACTICE
                    </span>
                    <h3 className="font-display text-xl font-bold text-[#F4F6F9]">
                      Victorious
                    </h3>
                    <span className="font-mono text-[11px] text-[#A9B4C6]">
                      Founder, Web Growth
                    </span>
                  </div>
                </div>
                <div className="space-y-2 border-t border-white/[0.08] pt-3 font-mono text-[11px] text-[#A9B4C6]">
                  {detailRows.map((row) => (
                    <div key={row.label} className="flex justify-between">
                      <span>{row.label}</span>
                      <span className={row.accent ? "text-[#DEC48E]" : "text-[#F4F6F9]"}>
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <Link
                href="/victorious/"
                className="btn-glass inline-flex w-full items-center justify-center rounded-xl px-5 py-3 text-xs font-semibold"
              >
                Open Full Founder Page (/victorious/) -&gt;
              </Link>
            </div>

            {/* Founder story & expertise */}
            <div className="space-y-5 lg:col-span-8">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B89B62]">
                FOUNDER STORY
              </span>
              <h2 className="font-display text-2xl font-bold text-[#F4F6F9] sm:text-4xl">
                A practical design and systems practice built to keep strategy
                connected to execution.
              </h2>
              <p className="text-sm leading-relaxed text-[#A9B4C6] sm:text-base">
                Web Growth started from a straightforward observation: most small
                and growing businesses do not need louder marketing noise; they
                need a cleaner website foundation and reliable follow-up
                workflows. Keeping the work founder-led means strategy, copy
                direction, visual craft, technical SEO, and AI implementation
                decisions stay aligned from kickoff to handover.
              </p>
              <p className="text-sm leading-relaxed text-[#A9B4C6] sm:text-base">
                Instead of hiding methodology behind vague pitch decks, Web
                Growth publishes its thinking openly across the Academy, ships
                free diagnostic tools for business owners, and maintains its own
                live platforms such as NOUN Compass and internal content
                automation workflows to test ideas in real search and conversion
                environments.
              </p>

              <div className="grid grid-cols-1 gap-3 pt-4 text-xs sm:grid-cols-2 sm:text-sm">
                {expertise.map((item) => (
                  <div
                    key={item}
                    className="rounded-xl border border-white/[0.08] bg-[#05070A]/80 px-4 py-3 text-[#F4F6F9]"
                  >
                    + {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}