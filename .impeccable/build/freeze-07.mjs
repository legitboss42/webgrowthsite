import { chromium } from "playwright";
import { fileURLToPath } from "node:url";
import path from "node:path";

// Freeze the approved mockup 07 (About & Founder, /about/ + /victorious/) as a
// full-page comp at 1440 width. Mockup 07 opens on the about page by default;
// page-faq and page-service start hidden, so no nav click is needed.
const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, "../..");
const mockup =
  "file://" +
  path.join(repo, "_redesign-mockups/07-09-webgrowth-about-faq-service-detail-redesign.html");

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(mockup, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
// Mockup debug chrome, not product UI (owner precedent: mock-badge removal):
// the floating bottom inspector bar (page switcher + SEO/motion toggles).
await page.evaluate(() =>
  document.getElementById("motionToggleBtn")?.closest(".fixed")?.remove()
);
await page.waitForTimeout(1800); // let WebGL orb frames + entrance motion settle

const out = path.join(repo, ".impeccable/reference/about-1440-full.png");
await page.screenshot({ path: out, fullPage: true });
const h = await page.evaluate(() => document.documentElement.scrollHeight);
console.log(`about: height ${h} -> ${out}`);

await browser.close();