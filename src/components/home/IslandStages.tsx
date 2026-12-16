"use client";

import { useEffect } from "react";

/* Section 5 island: six stage growth system timeline. Ported from mockup
   01's "SIX STAGE GROWTH SYSTEM TIMELINE" block: clicking a stage updates
   the progress bar, the timeline highlight, and the detail panel. Stage 01
   is the server rendered default. */

const stages = [
  {
    num: "01",
    name: "Plan",
    detail:
      "Audit your offer, search intent, conversion leaks, and repetitive manual tasks before writing code.",
  },
  {
    num: "02",
    name: "Build",
    detail:
      "Design and develop a fast, mobile first Next.js website structured around buyer trust and clear actions.",
  },
  {
    num: "03",
    name: "Optimise",
    detail:
      "Lock in technical SEO, clean XML sitemaps, metadata, Core Web Vitals, and verified GA4 tracking.",
  },
  {
    num: "04",
    name: "Attract",
    detail:
      "Publish commercial service hubs, practical Academy guides, and free tools that earn relevant search traffic.",
  },
  {
    num: "05",
    name: "Convert",
    detail:
      "Connect WhatsApp AI replies, 24/7 booking sync, and CRM lead follow up so enquiries never go cold.",
  },
  {
    num: "06",
    name: "Monetize",
    detail:
      "Compound long term returns through recurring maintenance, SEO growth, and scalable automation workflows.",
  },
];

const BTN_ON = "stage-btn studio-glass rounded-xl p-4 text-left border-[#DEC48E]/70 bg-[#132E4D]/50";
const BTN_OFF = "stage-btn studio-glass rounded-xl p-4 text-left border-white/[0.08]";

export default function IslandStages() {
  useEffect(() => {
    const timeline = document.getElementById("stageTimeline");
    const panel = document.getElementById("stageDetailPanel");
    const bar = document.getElementById("stageProgressBar");
    if (!timeline || !panel) return;

    const render = (activeIdx: number) => {
      const cur = stages[activeIdx];
      if (!cur) return;
      if (bar)
        bar.style.width = `${(((activeIdx + 1) / stages.length) * 100).toFixed(2)}%`;

      timeline.innerHTML = stages
        .map(
          (st, i) =>
            `<button data-stage="${i}" type="button" class="${i === activeIdx ? BTN_ON : BTN_OFF}">` +
            `<span class="font-mono text-xs ${i === activeIdx ? "text-[#DEC48E]" : "text-[#A9B4C6]"}">${st.num}</span>` +
            `<div class="mt-1.5 font-display text-base font-bold text-[#F4F6F9]">${st.name}</div>` +
            `</button>`
        )
        .join("");

      panel.innerHTML =
        '<div class="fade-slide-in flex flex-col justify-between gap-4 sm:flex-row sm:items-center">' +
        "<div>" +
        `<span class="font-mono text-xs text-[#DEC48E]">Stage ${cur.num} / ${cur.name}</span>` +
        `<p class="mt-1.5 text-sm text-[#F4F6F9] sm:text-base">${cur.detail}</p>` +
        "</div>" +
        '<a href="/about/" class="shrink-0 font-mono text-xs text-[#DEC48E] hover:underline">See how we work -&gt;</a>' +
        "</div>";
    };

    const onClick = (e: Event) => {
      const btn = (e.target as HTMLElement).closest<HTMLElement>("[data-stage]");
      if (!btn) return;
      render(Number(btn.dataset.stage));
    };

    timeline.addEventListener("click", onClick);
    return () => timeline.removeEventListener("click", onClick);
  }, []);

  return null;
}