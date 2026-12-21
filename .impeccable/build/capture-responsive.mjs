import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

/* Responsive gate captures: full-page desktop + mobile PNGs, plus a
   horizontal-overflow probe and first-viewport shots at the desktop
   widths the gate requires (1280 to 1600). Reduced-motion emulation
   freezes reveals so captures are deterministic. */
const URL = "http://localhost:3111/services/website-maintenance/";
mkdirSync(".impeccable/review/responsive", { recursive: true });

const browser = await chromium.launch({ channel: "chrome" });

async function settle(page) {
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(async () => {
    const h = document.body.scrollHeight;
    for (let y = 0; y <= h; y += 600) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 40));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(600);
}

const overflow = async (page) =>
  page.evaluate(() => ({
    scrollW: document.documentElement.scrollWidth,
    innerW: window.innerWidth,
  }));

// Desktop full page (gate input) + first-viewport shots at 1280/1440/1600.
for (const w of [1280, 1440, 1600]) {
  const page = await browser.newPage({
    viewport: { width: w, height: 900 },
    reducedMotion: "reduce",
  });
  await page.goto(URL, { waitUntil: "networkidle" });
  await settle(page);
  const ov = await overflow(page);
  console.log(`desktop ${w}: scrollWidth=${ov.scrollW} innerWidth=${ov.innerW}`);
  if (w === 1440) {
    await page.screenshot({
      path: ".impeccable/review/desktop.png",
      fullPage: true,
    });
  }
  await page.screenshot({
    path: `.impeccable/review/responsive/fv-${w}.png`,
    clip: { x: 0, y: 0, width: w, height: 1000 },
  });
  await page.close();
}

// Mobile full page + overflow probe.
const mob = await browser.newPage({
  viewport: { width: 390, height: 844 },
  reducedMotion: "reduce",
  isMobile: true,
  hasTouch: true,
});
await mob.goto(URL, { waitUntil: "networkidle" });
await settle(mob);
const mov = await overflow(mob);
console.log(`mobile 390: scrollWidth=${mov.scrollW} innerWidth=${mov.innerW}`);
await mob.screenshot({ path: ".impeccable/review/mobile.png", fullPage: true });
await mob.close();

await browser.close();
console.log("responsive captures done");