"use client";

import { useEffect } from "react";

/* Section 4 island: beam integration isolation. Ported from mockup 01's
   "ANIMATED BEAM INTERACTIVE ISOLATION" block: clicking an input or output
   node isolates its gold beam through the crest and updates the status
   line; clicking the center crest resets to all channels active. The
   all-channels default is server rendered. */

export default function IslandBeam() {
  useEffect(() => {
    const section = document.getElementById("ai-setup");
    if (!section) return;

    const nodes = Array.from(section.querySelectorAll<HTMLElement>(".beam-node"));
    const paths = Array.from(section.querySelectorAll<SVGElement>("[data-beam]"));
    const status = document.getElementById("beamStatusLabel");
    if (nodes.length === 0) return;

    const onClick = (e: Event) => {
      const node = (e.target as HTMLElement).closest<HTMLElement>(".beam-node");
      if (!node) return;
      const id = node.dataset.node;
      if (id === "all") {
        paths.forEach((p) => {
          p.style.opacity = "";
          p.setAttribute("stroke-width", "2.6");
        });
        if (status)
          status.textContent = "All 6 workflow channels active (Click any node to isolate)";
        return;
      }
      paths.forEach((p) => {
        const match = p.dataset.beam === id;
        p.style.opacity = match ? "1" : "0.12";
        p.setAttribute("stroke-width", match ? "3.8" : "1.5");
      });
      if (status) {
        const label = node.textContent?.trim().replace(/\s+/g, " ") ?? "";
        status.textContent = `Isolated path: ${label} (Click center crest to reset)`;
      }
    };

    section.addEventListener("click", onClick);
    return () => section.removeEventListener("click", onClick);
  }, []);

  return null;
}