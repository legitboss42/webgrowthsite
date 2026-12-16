"use client";

import { useEffect } from "react";

/* Section 6 island: services 3 pillar tab switcher. Ported from mockup 01's
   "SERVICES 3-PILLAR TAB SWITCHER" block: all 12 service links stay in the
   DOM for crawlers; switching a pillar reorders and dims the non matching
   cards. The "ai" pillar filter is the server rendered default. */

const TAB_ON =
  "service-tab-btn rounded-xl border border-[#DEC48E]/45 bg-[#132E4D] px-3.5 py-2 text-xs font-semibold text-[#F1DFB6] transition sm:text-sm";
const TAB_OFF =
  "service-tab-btn rounded-xl border border-transparent px-3.5 py-2 text-xs font-semibold text-[#A9B4C6] transition hover:text-[#F4F6F9] sm:text-sm";

export default function IslandServiceTabs() {
  useEffect(() => {
    const section = document.getElementById("services");
    if (!section) return;

    const tabs = Array.from(section.querySelectorAll<HTMLElement>(".service-tab-btn"));
    const cards = Array.from(section.querySelectorAll<HTMLElement>("[data-cat]"));
    if (tabs.length === 0 || cards.length === 0) return;

    const filter = (cat: string) => {
      tabs.forEach((b) => {
        b.className = b.dataset.pillar === cat ? TAB_ON : TAB_OFF;
      });
      cards.forEach((card) => {
        const match = card.dataset.cat === cat;
        card.style.order = match ? "0" : "1";
        card.style.opacity = match ? "1" : "0.35";
        card.classList.toggle("border-[#DEC48E]/50", match);
      });
    };

    const onClick = (e: Event) => {
      const btn = (e.target as HTMLElement).closest<HTMLElement>(".service-tab-btn");
      if (!btn?.dataset.pillar) return;
      filter(btn.dataset.pillar);
    };

    section.addEventListener("click", onClick);
    return () => section.removeEventListener("click", onClick);
  }, []);

  return null;
}