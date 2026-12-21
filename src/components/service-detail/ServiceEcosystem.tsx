import Link from "next/link";
import type { ServiceDetail, ServiceLinkCard } from "@/lib/service-detail-data";

/* Section 09.4 of the approved comp: the connected ecosystem hub that
   links each service to its free tool, Academy pillar guide, and project
   evidence. The middle card keeps the comp's border-beam treatment. All
   three cards are server markup so the internal link hub is fully
   crawlable without client JS. */

function EcoCard({
  label,
  card,
  cta,
  beam,
}: {
  label: string;
  card: ServiceLinkCard;
  cta: string;
  beam?: boolean;
}) {
  return (
    <article
      className={`studio-glass flex flex-col justify-between gap-4 rounded-2xl p-6 ${
        beam ? "border-beam" : ""
      }`}
    >
      <div>
        <span className="font-mono text-[10px] uppercase tracking-wider text-[#DEC48E]">
          {label}
        </span>
        <h3 className="mt-2 font-display text-lg font-bold text-[#F4F6F9]">
          {card.title}
        </h3>
        <p className="mt-2 text-sm text-[#A9B4C6]">{card.desc}</p>
      </div>
      <Link
        href={card.href}
        className="font-mono text-xs text-[#DEC48E] hover:underline"
      >
        {cta}
      </Link>
    </article>
  );
}

export default function ServiceEcosystem({
  detail,
}: {
  detail: ServiceDetail;
}) {
  return (
    <section className="wg-reveal py-14 lg:py-20">
      <div className="gold-divider mx-auto mb-14 max-w-7xl" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B89B62]">
            CONNECTED SEO &amp; CONVERSION PATH
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-[#F4F6F9] sm:text-4xl">
            Related Free Tool, Academy Guide, and Proof
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          <EcoCard
            label="FREE TOOL"
            card={detail.tool}
            cta="Open Free Tool -&gt;"
          />
          <EcoCard
            label="ACADEMY PILLAR GUIDE"
            card={detail.guide}
            cta="Read Academy Guide -&gt;"
            beam
          />
          <EcoCard
            label="PROJECT EVIDENCE"
            card={detail.proof}
            cta="Inspect Case Study -&gt;"
          />
        </div>
      </div>
    </section>
  );
}