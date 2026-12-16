"use client";

import { useEffect } from "react";

/* Comp-faithful editorial scroll reveal (mockup 01, "Editorial Scroll
   Reveal"). The mockup itself uses IntersectionObserver rather than a
   library, so the island matches it exactly: sections fade up with a
   blur-to-sharp transition once they enter the viewport.

   The hidden state is only armed after the first scroll interaction, so
   server HTML, crawlers and static full-page captures always render the
   document fully visible (matching the approved comp), while real users
   still get the scroll reveal. Reduced-motion users keep everything
   visible with no animation. */

const REVEAL_SELECTOR = ".wg-reveal";
const ARM_EVENTS = ["scroll", "wheel", "touchmove", "keydown"] as const;

export default function SectionReveals() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const elements = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR));
    if (elements.length === 0 || reduceMotion || !("IntersectionObserver" in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -48px 0px" }
    );

    const arm = () => {
      ARM_EVENTS.forEach((event) => window.removeEventListener(event, arm));
      document.documentElement.classList.add("wg-reveal-armed");
      const viewHeight = window.innerHeight;
      elements.forEach((element) => {
        const { top, bottom } = element.getBoundingClientRect();
        if (bottom <= 0 || top < viewHeight) {
          // Scrolled past already, or on screen at arm time: visible to the
          // user either way, so reveal at once instead of animating back.
          element.classList.add("is-visible");
          return;
        }
        // Fully below the fold: hidden until it scrolls into view.
        observer.observe(element);
      });
    };

    ARM_EVENTS.forEach((event) => window.addEventListener(event, arm, { passive: true, once: true }));
    return () => {
      ARM_EVENTS.forEach((event) => window.removeEventListener(event, arm));
      observer.disconnect();
      document.documentElement.classList.remove("wg-reveal-armed");
    };
  }, []);

  return null;
}