import { chromium } from "playwright";
import { fileURLToPath } from "node:url";
import path from "node:path";

// Freeze the approved mockup 09 (service detail, maintenance variant,
// the mockup default) as a full-page comp at 1440 width. Mockup 07-09
// opens on the about page by default, so click the "09 Service Detail"
// page-switch button before capturing. The route switcher bar is debug
// chrome that demonstrates the dynamic template; it stays in the comp
// only if the owner keeps it, so capture it first and note its box.
const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, "../..");
const mockup =
  "file://" +
  path.join(
    repo,
    "_redesign-mockups/07-09-webgrowth-about-faq-service-detail-redesign.html"
  );

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(mockup, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);

await page.click('.page-switch-btn[data-switch-page="service"]');
await page.waitForTimeout(300);

// Mockup debug chrome, not product UI (owner precedent: mock-badge
// removal): the floating bottom inspector bar (page switcher + toggles).
await page.evaluate(() =>
  document.getElementById("motionToggleBtn")?.closest(".fixed")?.remove()
);
await page.waitForTimeout(1800); // let entrance motion settle

const out = path.join(repo, ".impeccable/reference/service-1440-full.png");
await page.screenshot({ path: out, fullPage: true });
const h = await page.evaluate(
  () => document.getElementById("page-service").scrollHeight
);
console.log(`service: height ${h} -> ${out}`);

await browser.close();