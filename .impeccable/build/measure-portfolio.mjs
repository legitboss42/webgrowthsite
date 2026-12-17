import { chromium } from "playwright";
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1440, height: 2881 } });
await page.goto("http://127.0.0.1:3111/portfolio/", { waitUntil: "load", timeout: 60000 });
await page.waitForTimeout(1200);
const data = await page.evaluate(() => {
  const r = (sel) => {
    const el = document.querySelector(sel);
    if (!el) return null;
    const b = el.getBoundingClientRect();
    return { top: Math.round(b.top + scrollY), bottom: Math.round(b.bottom + scrollY), h: Math.round(b.height) };
  };
  return {
    docH: Math.round(document.body.scrollHeight),
    header: r("header"),
    h1: r("h1"),
    stage: r("#portfolio-grid") && null,
    stagePanel: r(".studio-glass.border-beam"),
    accountability: r("[class*='mt-10'][class*='rounded-2xl']"),
    gridSection: r("#portfolio-grid"),
    gridH2: r("#portfolio-grid h2"),
    cards: r("#portfolio-grid .grid"),
    card1: r("#portfolio-grid article"),
    framework: r("#portfolio-grid ~ section"),
    fwH2: r("#portfolio-grid ~ section h2"),
    footer: r("footer"),
  };
});
console.log(JSON.stringify(data, null, 1));
await browser.close();
