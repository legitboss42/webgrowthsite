import { chromium } from "playwright";

// System Chrome keeps parity with the owner's browser; no bundled shell download.
const browser = await chromium.launch({ channel: "chrome" });
// The Pricing comp is 1440x4232; the gate wants the capture at the comp's
// own dimensions (viewport shot, not a scrolling full-page capture).
const page = await browser.newPage({ viewport: { width: 1440, height: 4232 } });
await page.goto("http://127.0.0.1:3111/pricing/", { waitUntil: "load", timeout: 60000 });
// Let the orb/shader settle and the studio reach a stable frame.
await page.waitForTimeout(2500);
// Strip the dev-only Next.js DevTools indicator so the repro matches production pixels.
await page.evaluate(() => document.querySelector("nextjs-portal")?.remove());
// Settle the editorial scroll-reveal state: the comp is a fully revealed
// static document, so force every section visible before the shot.
await page.evaluate(() => {
  const style = document.createElement("style");
  style.textContent = ".wg-reveal { transition: none !important; }";
  document.head.appendChild(style);
  document.querySelectorAll(".wg-reveal").forEach((el) => el.classList.add("is-visible"));
});
await page.waitForTimeout(150);
await page.screenshot({ path: ".impeccable/review/hero-repro.png" });

const html = await page.content();
console.log("html bytes:", html.length);
console.log("h1 count:", (html.match(/<h1/g) || []).length);
await browser.close();