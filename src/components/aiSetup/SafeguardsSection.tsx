/* Section 6 of the approved AI Setup comp: ownership, privacy, and
   guardrail cards. Static server markup with the comp's icon set. */
export default function SafeguardsSection() {
  return (
    <section id="safeguards" className="wg-reveal py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B89B62]">
            OWNERSHIP & PRIVACY SAFEGUARDS
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-[#F4F6F9] sm:text-4xl">
            Built for Business Trust: Full Ownership and Practical Safeguards
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          <div className="studio-glass space-y-3.5 rounded-2xl p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#DEC48E]/40 bg-[#132E4D] text-[#DEC48E]">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
              </svg>
            </div>
            <h3 className="font-display text-lg font-bold text-[#F4F6F9]">You Own Every Account and Workflow</h3>
            <p className="text-xs leading-relaxed text-[#A9B4C6] sm:text-sm">
              Built inside your email, WhatsApp, CRM, and API accounts. If you stop working with us,
              your systems keep running cleanly.
            </p>
          </div>

          <div className="studio-glass space-y-3.5 rounded-2xl p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#DEC48E]/40 bg-[#132E4D] text-[#DEC48E]">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="font-display text-lg font-bold text-[#F4F6F9]">Human Approval Where Judgment Matters</h3>
            <p className="text-xs leading-relaxed text-[#A9B4C6] sm:text-sm">
              AI handles routine triage and drafts. Custom quotes, sensitive replies, and exceptions
              pause for your sign-off.
            </p>
          </div>

          <div className="studio-glass space-y-3.5 rounded-2xl p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#DEC48E]/40 bg-[#132E4D] text-[#DEC48E]">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h3 className="font-display text-lg font-bold text-[#F4F6F9]">NDPA and UK GDPR Aware Design</h3>
            <p className="text-xs leading-relaxed text-[#A9B4C6] sm:text-sm">
              Clear AI disclosure to customers, minimal data collection, vendor documentation, and
              simple human escalation paths.
            </p>
          </div>

          <div className="studio-glass space-y-3.5 rounded-2xl p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#DEC48E]/40 bg-[#132E4D] text-[#DEC48E]">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
            </div>
            <h3 className="font-display text-lg font-bold text-[#F4F6F9]">Rule-First API Cost Control</h3>
            <p className="text-xs leading-relaxed text-[#A9B4C6] sm:text-sm">
              Deterministic rules handle greetings, duplicates, and fixed FAQs first so your monthly
              AI usage stays lean and predictable.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}