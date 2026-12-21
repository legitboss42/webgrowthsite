import { chromium } from "playwright";
import { pathToFileURL } from "node:url";

const file = pathToFileURL("/home/victorious/work/webgrowthsite/_redesign-mockups/07-09-webgrowth-about-faq-service-detail-redesign.html").href;
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
await page.goto(file, { waitUntil: "load" });
await page.waitForTimeout(600);
await page.evaluate(() => {
  const b = document.querySelector('[data-switch-page="service"], [data-nav-page="service"]');
  if (b) b.dispatchEvent(new MouseEvent("click", { bubbles: true }));
});
await page.waitForTimeout(1000);
await page.addStyleTag({ content: "html.wg-reveal-armed .wg-reveal:not(.is-visible){opacity:1 !important; transform:none !important;}" });
await page.waitForTimeout(300);
await page.screenshot({ path: ".impeccable/review/mockup-service-full.png", fullPage: true });
const h = await page.evaluate(() => document.documentElement.scrollHeight);
console.log("mockup page height:", h);
await browser.close();