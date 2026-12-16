"use client";

import { useEffect } from "react";

/* Section 3 island: draggable compare slider. Ported from mockup 01's
   "DRAGGABLE COMPARE SLIDER" block: pointer drag on the container clips the
   left (Manual) pane and moves the gold laser handle; quick-snap buttons
   jump to preset splits. The 50/50 default is server rendered. */

const SNAP_ON =
  "snap-btn rounded-lg border border-[#DEC48E]/45 bg-[#132E4D] px-3.5 py-2 text-xs font-medium text-[#DEC48E] transition";
const SNAP_OFF =
  "snap-btn rounded-lg px-3.5 py-2 text-xs font-medium text-[#A9B4C6] transition hover:text-[#F4F6F9]";

export default function IslandCompare() {
  useEffect(() => {
    const container = document.getElementById("compareContainer");
    const leftPane = document.getElementById("compareLeftPane");
    const handle = document.getElementById("compareHandle");
    if (!container || !leftPane || !handle) return;

    const snapBtns = Array.from(document.querySelectorAll<HTMLElement>(".snap-btn"));

    const setPercent = (pct: number) => {
      const clamped = Math.max(4, Math.min(96, pct));
      leftPane.style.clipPath = `inset(0 ${(100 - clamped).toFixed(2)}% 0 0)`;
      handle.style.left = `${clamped.toFixed(2)}%`;
    };

    const fromClientX = (clientX: number) => {
      const rect = container.getBoundingClientRect();
      setPercent(((clientX - rect.left) / Math.max(1, rect.width)) * 100);
    };

    let dragging = false;
    const onDown = (e: PointerEvent) => {
      dragging = true;
      container.setPointerCapture(e.pointerId);
      fromClientX(e.clientX);
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      fromClientX(e.clientX);
    };
    const onUp = () => {
      dragging = false;
    };

    container.addEventListener("pointerdown", onDown);
    container.addEventListener("pointermove", onMove);
    container.addEventListener("pointerup", onUp);
    container.addEventListener("pointercancel", onUp);

    const onSnapClick = (e: Event) => {
      const btn = (e.target as HTMLElement).closest<HTMLElement>(".snap-btn");
      if (!btn) return;
      setPercent(Number(btn.dataset.snap));
      snapBtns.forEach((b) => {
        b.className = b === btn ? SNAP_ON : SNAP_OFF;
      });
    };
    container.parentElement?.addEventListener("click", onSnapClick);

    return () => {
      container.removeEventListener("pointerdown", onDown);
      container.removeEventListener("pointermove", onMove);
      container.removeEventListener("pointerup", onUp);
      container.removeEventListener("pointercancel", onUp);
      container.parentElement?.removeEventListener("click", onSnapClick);
    };
  }, []);

  return null;
}