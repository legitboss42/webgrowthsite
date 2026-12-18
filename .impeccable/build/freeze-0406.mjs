import { chromium } from "playwright";
import { fileURLToPath } from "node:url";
import path from "node:path";

// Freeze the approved 04-06 mockup (pricing / portfolio / contact) as three
// full-page comps at 1440 width, one per route page. The mockup is a 3-page
// SPA; pages are switched by clicking [data-nav-page] buttons.
const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, "../..");
const mockup = "file://" + path.join(repo, "_redesign-mockups/04-06-webgrowth-pricing-portfolio-contact-redesign.html");

const browser = await chromium.launch({ channel: "chrome" });

async function settle(page, ms) {
  await page.waitForTimeout(ms);
}

const results = [];
for (const key of ["pricing", "portfolio", "contact"]) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(mockup, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  // Mockup debug chrome, not product UI (owner precedent: mock-badge removal):
  // the floating bottom inspector bar (page switcher + SEO/motion toggles).
  await page.evaluate(() => document.getElementById("motionToggleBtn")?.closest(".fixed")?.remove());
  await settle(page, 1800); // let WebGL frames + entrance motion settle

  if (key !== "pricing") {
    // First [data-nav-page] match in DOM order is the desktop nav/CTA
    // button (mobile menu buttons come later and are hidden at 1440).
    await page.locator(`[data-nav-page="${key}"]`).first().click();
    await page.evaluate(() => window.scrollTo(0, 0));
    await settle(page, 1800);
  }

  const out = path.join(repo, `.impeccable/reference/${key}-1440-full.png`);
  await page.screenshot({ path: out, fullPage: true });
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  results.push(`${key}: height ${h} -> ${out}`);
  await page.close();
}

await browser.close();
console.log(results.join("\n"));
