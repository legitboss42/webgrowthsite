import { chromium } from "playwright";

/* Deterministic full-page capture of the service detail page for the
   hero gate. Reduced-motion emulation freezes the reveal/shimmer
   animations so successive captures are pixel-comparable. */
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({
  viewport: { width: 1440, height: 900 },
  reducedMotion: "reduce",
});
await page.goto("http://localhost:3111/services/website-maintenance/", {
  waitUntil: "networkidle",
});
await page.evaluate(() => document.fonts.ready);
// Scroll through the page so any IntersectionObserver-driven state settles.
await page.evaluate(async () => {
  const h = document.body.scrollHeight;
  for (let y = 0; y <= h; y += 600) {
    window.scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 40));
  }
  window.scrollTo(0, 0);
});
await page.waitForTimeout(600);
await page.screenshot({
  path: ".impeccable/review/service-full.png",
  fullPage: true,
});
const dims = await page.evaluate(() => ({
  h: document.body.scrollHeight,
}));
console.log("captured, page height:", dims.h);
await browser.close();