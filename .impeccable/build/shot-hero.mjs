import { chromium } from "playwright";

// System Chrome keeps parity with the owner's browser; no bundled shell download.
const browser = await chromium.launch({ channel: "chrome" });
// The comp is 1440x9910; the gate wants the capture at the comp's own
// dimensions (viewport shot, not a scrolling full-page capture).
const page = await browser.newPage({ viewport: { width: 1440, height: 9910 } });
await page.goto("http://127.0.0.1:3111/", { waitUntil: "networkidle" });
// Let the orb/shader settle and the console stream reach a stable frame.
await page.waitForTimeout(2500);
// Strip the dev-only Next.js DevTools indicator so the repro matches production pixels.
await page.evaluate(() => document.querySelector("nextjs-portal")?.remove());
// Settle the editorial scroll-reveal state: the comp is a fully revealed
// static document, so force every section visible before the shot.
await page.evaluate(() =>
  document.querySelectorAll(".wg-reveal").forEach((el) => el.classList.add("is-visible"))
);
await page.screenshot({ path: ".impeccable/review/hero-repro.png" });

// Also capture the SSR HTML size for the record.
const html = await page.content();
console.log("html bytes:", html.length);
console.log("h1 count:", (html.match(/<h1/g) || []).length);
await browser.close();