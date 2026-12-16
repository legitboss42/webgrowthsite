import Link from "next/link";
import IslandPlan from "./IslandPlan";

/* Section 2 of the approved comp: "Where Should You Start With AI?".
   All copy is verbatim from the comp. The first scenario is the
   server-rendered default; the selector interaction lands in the motion phase. */

const scenarioCards = [
  {
    tag: "01 / Response Speed",
    title: "Slow WhatsApp and enquiry replies",
    body: "Prospects message after hours and move on before your team replies.",
  },
  {
    tag: "02 / Scheduling",
    title: "Manual booking back and forth",
    body: "Repeated chats to confirm consultation times cause avoidable drop offs.",
  },
  {
    tag: "03 / Pipeline",
    title: "Leads slipping through CRM and email",
    body: "Website enquiries sit unlogged in inboxes without structured follow up.",
  },
  {
    tag: "04 / Admin",
    title: "Content and SEO admin taking all week",
    body: "Turning guides into social posts and weekly reports drains hours.",
  },
];

export default function StartWithAi() {
  return (
    <section id="start-with-ai" className="wg-reveal py-20 lg:py-24">
      <IslandPlan />
      <div className="gold-divider mx-auto mb-16 max-w-7xl" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B89B62]">
            First Time Business AI Adopters
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-[#F4F6F9] sm:text-4xl">
            Where Should You Start With AI?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#A9B4C6]">
            Pick the single daily bottleneck slowing your team down right now to see a practical
            first workflow, expected scope, and human approval guardrails.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {scenarioCards.map((card, index) => {
            const active = index === 0;
            return (
              <button
                key={card.tag}
                data-scenario={index}
                type="button"
                className={`scenario-card studio-glass rounded-2xl p-5 text-left transition ${
                  active
                    ? "border-[#DEC48E]/60 hover:border-[#DEC48E]/70"
                    : "hover:border-[#DEC48E]/50"
                }`}
              >
                <span
                  className={`font-mono text-[10.5px] ${active ? "text-[#DEC48E]" : "text-[#A9B4C6]"}`}
                >
                  {card.tag}
                </span>
                <h3 className="mt-2 font-display text-base font-bold text-[#F4F6F9]">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A9B4C6]">{card.body}</p>
              </button>
            );
          })}
        </div>

        <div id="starterPlanBox" className="studio-glass border-beam mt-6 rounded-2xl p-6 sm:p-8">
          <div className="fade-slide-in grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              <div>
                <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#DEC48E]">
                  Recommended Starter AI Plan
                </span>
                <h3 className="mt-1 font-display text-xl font-bold text-[#F4F6F9] sm:text-2xl">
                  WhatsApp and Website AI Enquiry Assistant
                </h3>
              </div>
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div className="rounded-xl border border-white/[0.08] bg-[#05070A] p-4">
                  <span className="block font-mono text-[10px] uppercase text-[#B89B62]">
                    Expected Setup Scope
                  </span>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A9B4C6]">
                    1 to 2 weeks including knowledge grounding, WhatsApp Business setup, and live
                    testing.
                  </p>
                </div>
                <div className="rounded-xl border border-white/[0.08] bg-[#05070A] p-4">
                  <span className="block font-mono text-[10px] uppercase text-[#B89B62]">
                    Human Approval Guardrail
                  </span>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A9B4C6]">
                    Answers strictly from your approved pricing ranges and FAQs, escalating custom
                    quotes to you immediately.
                  </p>
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-center lg:col-span-4">
              <Link
                href="/services/ai-setup-for-businesses/"
                className="btn-gold inline-flex items-center justify-center rounded-xl px-5 py-3.5 text-center text-sm font-semibold"
              >
                Explore AI Setup for Businesses -&gt;
              </Link>
              <span className="mt-2 text-center font-mono text-[10px] text-[#A9B4C6]">
                Full ownership of all accounts and workflows.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}