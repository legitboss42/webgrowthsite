import type { ServiceDetail } from "@/lib/service-detail-data";

/* Section 09.2 of the approved comp: the qualification split. Left card
   states who the service fits, right card states the honest scope
   boundaries and exclusions. Pure server markup, copy verbatim from the
   comp's serviceData fit and excl lists. */

export default function ServiceQualification({
  detail,
}: {
  detail: ServiceDetail;
}) {
  return (
    <section className="wg-reveal py-12 lg:py-16">
      <div className="gold-divider mx-auto mb-14 max-w-7xl" />
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        {/* Explicit mt-4 instead of space-y-4: Tailwind v4 space-y puts the
            gap on the preceding sibling, and the inline kicker span drops
            that margin, collapsing the first gap the comp shows. */}
        <div className="studio-glass rounded-3xl p-7">
          <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#DEC48E]">
            BUILT FOR YOU IF
          </span>
          <h2 className="mt-4 font-display text-2xl font-bold text-[#F4F6F9]">
            When This Service Is the Right Move
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-[#F4F6F9]">
            {detail.fit.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="shrink-0 text-[#DEC48E]">{"\u2713"}</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        {/* Explicit mt-4 instead of space-y-4: Tailwind v4 space-y puts the
            gap on the preceding sibling, and the inline kicker span drops
            that margin, collapsing the first gap the comp shows. */}
        <div className="studio-glass rounded-3xl p-7">
          <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#A9B4C6]">
            START ELSEWHERE IF
          </span>
          <h2 className="mt-4 font-display text-2xl font-bold text-[#F4F6F9]">
            Clear Scope Boundaries &amp; Exclusions
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-[#A9B4C6]">
            {detail.excl.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="shrink-0 text-[#A9B4C6]">x</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}