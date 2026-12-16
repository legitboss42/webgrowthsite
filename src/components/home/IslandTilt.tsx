"use client";

import { useEffect } from "react";

/* Aceternity style 3D card effect (tilt plus gold spotlight), ported from
   mockup 01's "3D CARD EFFECT" block. Every .card-3d on the page tracks the
   pointer with a subtle rotateX/rotateY tilt and feeds the radial spotlight
   CSS variables. Reduced motion and touch devices keep the cards flat. */

export default function IslandTilt() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const cards = Array.from(document.querySelectorAll<HTMLElement>(".card-3d"));
    if (cards.length === 0) return;

    const onMove = (e: MouseEvent) => {
      const card = e.currentTarget as HTMLElement;
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);
      const rotY = (x / r.width - 0.5) * 9;
      const rotX = (0.5 - y / r.height) * 9;
      card.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
    };
    const onLeave = (e: Event) => {
      (e.currentTarget as HTMLElement).style.transform = "rotateX(0deg) rotateY(0deg)";
    };

    cards.forEach((card) => {
      card.addEventListener("mousemove", onMove);
      card.addEventListener("mouseleave", onLeave);
    });

    return () => {
      cards.forEach((card) => {
        card.removeEventListener("mousemove", onMove);
        card.removeEventListener("mouseleave", onLeave);
      });
    };
  }, []);

  return null;
}