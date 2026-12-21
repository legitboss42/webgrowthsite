import type { ServiceDetail } from "@/lib/service-detail-data";

/* Section 09.3 of the approved comp: the exact deliverables grid. Six
   modular cards carry the comp's card-3d treatment; the pointer tilt is
   driven by the shared IslandTilt client island on the page, and the
   cards stay perfectly flat for reduced-motion and touch users. */

export default function ServiceDeliverables({
  detail,
}: {
  detail: ServiceDetail;
}) {
  return (
    <section className="wg-reveal py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B89B62]">
          EXACT DELIVERABLES
        </span>
        <h2 className="mt-3 font-display text-3xl font-bold text-[#F4F6F9] sm:text-4xl">
          What Is Included
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {detail.deliverables.map((item) => (
            <div key={item.num} className="card-3d-wrap">
              <article className="card-3d studio-glass h-full rounded-2xl p-6">
                <span className="font-mono text-xs text-[#DEC48E]">
                  {item.num} / DELIVERABLE
                </span>
                <h3 className="mt-2.5 font-display text-lg font-bold text-[#F4F6F9]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A9B4C6]">
                  {item.desc}
                </p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}