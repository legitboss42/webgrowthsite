import { chromium } from "playwright";
const browser = await chromium.launch({ channel: "chrome" });
const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" })).newPage();
await page.goto("http://127.0.0.1:3111/contact/", { waitUntil: "load" });
await page.waitForTimeout(1200);
const data = await page.evaluate(() => {
  const lines = (el) => {
    if (!el) return null;
    const r = document.createRange();
    r.selectNodeContents(el);
    const rects = [...r.getClientRects()].filter((x) => x.height > 4);
    const tops = [...new Set(rects.map((x) => Math.round(x.top)))];
    return { lines: tops.length, h: Math.round(el.getBoundingClientRect().height), w: Math.round(el.getBoundingClientRect().width) };
  };
  const h1 = document.querySelector("h1");
  const lead = h1?.parentElement?.querySelector("p");
  const h2s = [...document.querySelectorAll("h2")].map((h) => ({ t: h.textContent.slice(0, 30), ...lines(h) }));
  return { h1: lines(h1), lead: lines(lead), h2s };
});
console.log(JSON.stringify(data, null, 1));
await browser.close();
