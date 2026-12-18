import { chromium } from "playwright";
import { fileURLToPath } from "node:url";
import path from "node:path";

// Freeze the approved mockup 08 (FAQ, /faq/) as a full-page comp at 1440
// width. Mockup 07-09 opens on the about page by default, so click the
// "08 FAQ" page-switch button before capturing.
const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, "../..");
const mockup =
  "file://" +
  path.join(repo, "_redesign-mockups/07-09-webgrowth-about-faq-service-detail-redesign.html");

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(mockup, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);

// Switch to the FAQ page (page-switch-btn lives in the debug inspector bar,
// which is removed after the switch; the switch class toggle is on .page-switch-btn).
await page.click('[data-switch-page="faq"]');
await page.waitForTimeout(300);

// Mockup debug chrome, not product UI (owner precedent: mock-badge removal):
// the floating bottom inspector bar (page switcher + SEO/motion toggles).
await page.evaluate(() =>
  document.getElementById("motionToggleBtn")?.closest(".fixed")?.remove()
);
await page.waitForTimeout(1800); // let entrance motion settle

const out = path.join(repo, ".impeccable/reference/faq-1440-full.png");
await page.screenshot({ path: out, fullPage: true });
const h = await page.evaluate(() => document.getElementById("page-faq").scrollHeight);
console.log(`faq: height ${h} -> ${out}`);

await browser.close();
