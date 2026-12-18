import { chromium } from "playwright";

const url = process.argv[2] || "http://127.0.0.1:3111/faq/";
const out = process.argv[3] || ".impeccable/review/faq-full.png";
const width = Number(process.argv[4] || 1440);

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: 1 });
await page.goto(url, { waitUntil: "networkidle" });
await page.waitForTimeout(1200);
// Disable reveal animations so the capture shows the frozen state
await page.addStyleTag({ content: "html.wg-reveal-armed .wg-reveal:not(.is-visible){opacity:1 !important; transform:none !important;}" });
await page.waitForTimeout(300);
await page.screenshot({ path: out, fullPage: true });
const h = await page.evaluate(() => document.documentElement.scrollHeight);
console.log(`captured ${out} at ${width}px wide, page height ${h}px`);
await browser.close();
