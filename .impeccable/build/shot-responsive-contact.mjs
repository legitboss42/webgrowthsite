import { chromium } from "playwright";

// Responsive phase captures for phase 06 (contact): desktop.png (1440 full
// page) and mobile.png (390 full page). Reduced-motion emulation settles
// every entrance state before the shot, per the phase rule that
// mid-animation elements read as missing to the gate.
const browser = await chromium.launch({ channel: "chrome" });

async function capture(width, out) {
  const context = await browser.newContext({
    viewport: { width, height: 900 },
    reducedMotion: "reduce",
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();
  await page.goto("http://127.0.0.1:3111/contact/", { waitUntil: "load" });
  await page.waitForTimeout(2000);
  await page.evaluate(() => document.querySelector("nextjs-portal")?.remove());
  // Force the settled reveal state in case the observer has not fired for
  // offscreen sections in a tall full-page capture.
  await page.evaluate(() =>
    document
      .querySelectorAll(".wg-reveal")
      .forEach((el) => el.classList.add("is-visible"))
  );
  await page.screenshot({ path: out, fullPage: true });
  const height = await page.evaluate(() => document.body.scrollHeight);
  console.log(out, "width:", width, "page height:", height);
  await context.close();
}

await capture(1440, ".impeccable/review/desktop.png");
await capture(390, ".impeccable/review/mobile.png");
await browser.close();