import { chromium } from "playwright";
import { fileURLToPath } from "node:url";
import path from "node:path";
import fs from "node:fs";
const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, "../..");
const mockup = "file://" + path.join(repo, "_redesign-mockups/07-09-webgrowth-about-faq-service-detail-redesign.html");
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(mockup, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.click('[data-switch-page="faq"]');
await page.waitForTimeout(300);
await page.evaluate(() => document.getElementById("motionToggleBtn")?.closest(".fixed")?.remove());
await page.waitForTimeout(1800);
const out = await page.evaluate(() => {
  const faq = document.getElementById("page-faq");
  const root = document.getElementById("faqAccordionRoot");
  return [...root.children].map((c, i) => {
    const r = c.getBoundingClientRect();
    const open = c.className.includes("DEC48E");
    const cat = c.querySelector("span")?.textContent?.trim();
    const q = c.querySelectorAll("span")[1]?.textContent?.trim();
    return { i, x: Math.round(r.x+scrollX), y: Math.round(r.y+scrollY), w: Math.round(r.width), h: Math.round(r.height), open, cat, q };
  });
});
console.log(JSON.stringify(out));
await browser.close();
