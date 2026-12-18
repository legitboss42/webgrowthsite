import { chromium } from "playwright";

// Hero gate capture for phase 06 (contact): full page at comp dimensions
// 1440 wide, reduced motion so entrance states settle before the shot.
const browser = await chromium.launch({ channel: "chrome" });
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  reducedMotion: "reduce",
  deviceScaleFactor: 1,
});
const page = await context.newPage();
await page.goto("http://127.0.0.1:3111/contact/", { waitUntil: "load" });
await page.waitForTimeout(2000);
await page.evaluate(() => document.querySelector("nextjs-portal")?.remove());
await page.evaluate(() =>
  document
    .querySelectorAll(".wg-reveal")
    .forEach((el) => el.classList.add("is-visible"))
);
// Clip to the frozen comp dimensions so the gate compares apples to apples.
await page.screenshot({
  path: ".impeccable/review/hero-repro.png",
  fullPage: true,
  clip: { x: 0, y: 0, width: 1440, height: 2462 },
});
const height = await page.evaluate(() => document.body.scrollHeight);
console.log("hero-repro 1440x2462 clipped; page height:", height);
await context.close();
await browser.close();