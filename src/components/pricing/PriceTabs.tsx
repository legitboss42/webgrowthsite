"use client";

import { useEffect, useState } from "react";

/* Track filter pills for the pricing tiers section. The comp keeps every
   track crawlable in the DOM and only reorders and dims the groups, so
   the island manipulates the server-rendered [data-price-group] nodes
   directly; the SSR first paint is the frozen comp state (All Tracks). */

const tabs = [
  { id: "all", label: "All Tracks" },
  { id: "web", label: "Website Builds" },
  { id: "ai", label: "AI Setup & Automation" },
  { id: "care", label: "Audits & Monthly Care" },
];

const activeTab =
  "rounded-xl border border-[#DEC48E]/45 bg-[#132E4D] px-3.5 py-2 text-xs font-semibold text-[#DEC48E] transition";
const idleTab =
  "rounded-xl border border-transparent px-3.5 py-2 text-xs font-semibold text-[#A9B4C6] transition hover:text-[#F4F6F9]";

export default function PriceTabs() {
  const [active, setActive] = useState("all");

  useEffect(() => {
    const groups = document.querySelectorAll<HTMLElement>("[data-price-group]");
    groups.forEach((group) => {
      if (active === "all") {
        group.style.order = "0";
        group.style.opacity = "1";
      } else {
        const match = group.dataset.priceGroup === active;
        group.style.order = match ? "0" : "1";
        group.style.opacity = match ? "1" : "0.32";
      }
    });
  }, [active]);

  return (
    <div
      role="group"
      aria-label="Filter pricing tracks"
      className="inline-flex flex-wrap gap-1.5 self-start rounded-2xl border border-[#B89B62]/25 bg-[#0A0F18] p-1.5"
    >
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          aria-pressed={active === tab.id}
          className={active === tab.id ? activeTab : idleTab}
          onClick={() => setActive(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}