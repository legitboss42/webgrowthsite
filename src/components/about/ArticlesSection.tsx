/* Comp section 07.2: the direct-answer and why-it-exists articles, verbatim
   from the approved about comp. */
export default function ArticlesSection() {
  return (
    <section className="wg-reveal py-16 lg:py-20">
      <div className="gold-divider mx-auto mb-14 max-w-7xl" />
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <article className="studio-glass space-y-3 rounded-3xl p-7 sm:p-8">
          <span className="font-mono text-[10.5px] uppercase tracking-widest text-[#DEC48E]">
            DIRECT ANSWER
          </span>
          <h2 className="font-display text-2xl font-bold text-[#F4F6F9] sm:text-3xl">
            What is Web Growth?
          </h2>
          <p className="text-sm leading-relaxed text-[#A9B4C6] sm:text-base">
            Web Growth is a website and business AI growth platform for companies
            that want a stronger digital presence. It brings together
            conversion-focused website builds, technical SEO, practical AI
            workflow setup, Academy guides, free planning tools, and honest
            project evidence around one objective: helping businesses become
            clearer, faster, more trustworthy, and more commercially effective.
          </p>
        </article>

        <article className="studio-glass space-y-3 rounded-3xl p-7 sm:p-8">
          <span className="font-mono text-[10.5px] uppercase tracking-widest text-[#DEC48E]">
            WHY IT EXISTS
          </span>
          <h2 className="font-display text-2xl font-bold text-[#F4F6F9] sm:text-3xl">
            Most websites fail before the visitor decides.
          </h2>
          <p className="text-sm leading-relaxed text-[#A9B4C6] sm:text-base">
            Weak positioning, slow mobile pages, unclear services, thin proof,
            disconnected SEO, and slow manual WhatsApp or email follow-ups make
            strong businesses look smaller than they are. Web Growth exists to
            fix those fundamentals with disciplined engineering rather than
            inflated agency promises.
          </p>
        </article>
      </div>
    </section>
  );
}