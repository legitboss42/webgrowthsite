import { chromium } from "playwright";
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto("http://127.0.0.1:3111/services", { waitUntil: "networkidle" });
await page.waitForTimeout(1500);
const h = await page.evaluate(() => document.documentElement.scrollHeight);
console.log("docH", h);
const secs = await page.evaluate(() =>
  [...document.querySelectorAll("section")].map((s) => {
    const r = s.getBoundingClientRect();
    return `${s.id || s.className.slice(0, 24)} top=${Math.round(r.top + window.scrollY)} h=${Math.round(r.height)}`;
  })
);
console.log(secs.join("\n"));
await browser.close();
