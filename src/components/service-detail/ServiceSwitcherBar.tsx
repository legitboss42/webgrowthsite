import Link from "next/link";
import {
  SERVICE_DETAIL_KEYS,
  serviceDetails,
  type ServiceDetailKey,
} from "@/lib/service-detail-data";

/* The demo bar from mockup 09, kept in its approved layout: label column
   on the left, route buttons on the right. The debug kicker and inspector
   subcopy are replaced with stated honest copy because they named the
   mockup file, not the product. The buttons are real Next Links to the
   four service routes, with the current route rendered in the comp's
   active state. */

const kicker = "ONE TEMPLATE / FOUR SERVICE ROUTES";
const sub =
  "Jump between the four core Web Growth service routes. One conversion-engineered layout, adapted to each service scope.";

export default function ServiceSwitcherBar({
  activeKey,
}: {
  activeKey: ServiceDetailKey;
}) {
  return (
    <section className="pb-4 pt-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="studio-glass flex flex-col justify-between gap-4 rounded-2xl p-4 sm:p-5 lg:flex-row lg:items-center">
          {/* Capped at the comp's text column width so the route buttons keep
              the comp's share of the row: the honest subcopy is wider than the
              mockup's debug line, and uncapped the proportional flex shrink
              pushed the button cluster 22px right of the comp. xl keeps the
              lg-and-below shrink behaviour untouched. */}
          <div className="xl:max-w-[656px]">
            <span className="block font-mono text-[10px] uppercase tracking-wider text-[#DEC48E]">
              {kicker}
            </span>
            <span className="text-xs text-[#A9B4C6] sm:text-sm">{sub}</span>
          </div>
          {/* No shrink-0: the comp's 3+1 button wrap emerges from the same
              proportional flex shrink the mockup gets at 1440px. */}
          <div className="flex flex-wrap gap-2">
            {SERVICE_DETAIL_KEYS.map((key) => {
              const active = key === activeKey;
              return (
                <Link
                  key={key}
                  href={serviceDetails[key].slug}
                  aria-current={active ? "page" : undefined}
                  className={
                    active
                      ? "wg-focus rounded-xl border border-[#DEC48E]/50 bg-[#132E4D] px-3 py-2 text-xs font-semibold text-[#DEC48E]"
                      : "wg-focus rounded-xl border border-white/10 bg-[#05070A] px-3 py-2 text-xs font-medium text-[#A9B4C6] transition hover:text-[#F4F6F9]"
                  }
                >
                  {serviceDetails[key].switcherLabel}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}