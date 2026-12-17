"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  portfolioCards,
  portfolioFilters,
  type PortfolioCategory,
  type PortfolioFilter,
} from "@/lib/portfolio-data";

/* Interactive category filter and the 3D-tilt project cards from the approved
   portfolio comp (mockup 05), rebuilt on the owner directive: every card shows
   its real project as a full-card background (desktop, tablet, and mobile
   composite) under a dark obsidian scrim, with the url bar, category badge,
   title, description, and links on top. No generated or mock imagery. The
   first paint renders all seven cards for the 'All Work' filter, so the
   server HTML carries every project; the island only hides cards after a
   filter click. */

type FilterId = PortfolioFilter["id"];

const activeFilter =
  "rounded-xl border border-[#DEC48E]/45 bg-[#132E4D] px-3 py-2 text-xs font-semibold text-[#DEC48E] transition";
const idleFilter =
  "rounded-xl border border-transparent px-3 py-2 text-xs font-semibold text-[#A9B4C6] transition hover:text-[#F4F6F9]";

const goldBadge =
  "rounded-full border border-[#DEC48E]/40 bg-[#B89B62]/20 px-2 py-0.5 font-mono text-[10px] text-[#DEC48E]";
const previewBadge =
  "rounded-full border border-white/10 bg-[#132E4D] px-2 py-0.5 font-mono text-[10px] text-[#A9B4C6]";

const urlBar =
  "inline-block max-w-full truncate rounded-lg border border-white/[0.12] bg-[#0A0F18]/80 px-2.5 py-1 font-mono text-[10px] text-[#A9B4C6]";

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function PortfolioGridSection() {
  const [filter, setFilter] = useState<FilterId>("all");
  const gridRef = useRef<HTMLDivElement>(null);

  const visible = portfolioCards.filter(
    (card) => filter === "all" || card.category === filter
  );

  const handleMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion()) return;
    const wrap = event.currentTarget;
    const rect = wrap.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    wrap.style.setProperty("--mx", `${px * 100}%`);
    wrap.style.setProperty("--my", `${py * 100}%`);
    const card = wrap.firstElementChild as HTMLElement | null;
    if (card) {
      card.style.transform = `rotateX(${(0.5 - py) * 7}deg) rotateY(${(px - 0.5) * 9}deg)`;
    }
  };

  const handleLeave = (event: React.MouseEvent<HTMLDivElement>) => {
    const wrap = event.currentTarget;
    wrap.style.removeProperty("--mx");
    wrap.style.removeProperty("--my");
    const card = wrap.firstElementChild as HTMLElement | null;
    if (card) card.style.transform = "";
  };

  return (
    <section id="portfolio-grid" className="wg-reveal py-16 lg:py-20">
      <div className="gold-divider mx-auto mb-14 max-w-7xl" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B89B62]">
              TRANSPARENTLY LABELED WORK
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#F4F6F9] sm:text-4xl">
              Client Builds, In-House Platforms, AI Systems, and Previews
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-[#B89B62]/25 bg-[#0A0E16] p-1.5"
          >
            {portfolioFilters.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={filter === item.id}
                className={filter === item.id ? activeFilter : idleFilter}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div ref={gridRef} className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((card) => {
            const isPreview = card.category === "preview";
            return (
              <div key={card.slug} className="card-3d-wrap" onMouseMove={handleMove} onMouseLeave={handleLeave}>
                <article
                  className={`card-3d studio-glass relative flex h-full min-h-[272px] flex-col justify-end overflow-hidden rounded-2xl ${
                    isPreview ? "" : "border-beam"
                  }`}
                >
                  <img
                    src={card.cover}
                    alt={card.coverAlt}
                    className="absolute inset-0 h-full w-full object-cover"
                    loading="lazy"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-b from-[#05070A]/62 via-[#05070A]/80 to-[#05070A]/96"
                  />
                  <div className="relative z-10 p-5 sm:p-6">
                    {/* Chrome row: url pill left, category badge right, as in the comp */}
                    <div className="flex items-center justify-between gap-2">
                      <span className={urlBar}>{card.urlBar}</span>
                      <span className={isPreview ? previewBadge : goldBadge}>{card.categoryLabel}</span>
                    </div>
                    <h3 className="mt-2.5 font-display text-xl font-bold text-[#F4F6F9]">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A9B4C6]">{card.description}</p>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 border-t border-white/[0.1] pt-3 font-mono text-xs">
                      {card.links.map((link) =>
                        link.external ? (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener"
                            className="text-[#DEC48E] transition hover:text-[#F1DFB6] hover:underline"
                          >
                            {link.label}
                          </a>
                        ) : (
                          <Link
                            key={link.href}
                            href={link.href}
                            className="text-[#DEC48E] transition hover:text-[#F1DFB6] hover:underline"
                          >
                            {link.label}
                          </Link>
                        )
                      )}
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}