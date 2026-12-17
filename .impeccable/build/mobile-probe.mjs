import { chromium } from "playwright";
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
await page.goto("http://127.0.0.1:3111/pricing/", { waitUntil: "load", timeout: 60000 });
await page.waitForTimeout(2000);
const frame = await page.$(".cursor-ew-resize");
await frame.scrollIntoViewIfNeeded();
await page.waitForTimeout(400);
await frame.screenshot({ path: "/tmp/opencode/m-compare.png" });
const studio = await page.$("#scope-studio");
await studio.screenshot({ path: "/tmp/opencode/m-studio.png" });
// check card heights inside compare panes
const info = await page.evaluate(() => {
  const f = document.querySelector(".cursor-ew-resize");
  const fr = f.getBoundingClientRect();
  const cards = [...f.querySelectorAll(".rounded-xl.border")].map((c) => {
    const r = c.getBoundingClientRect();
    return `${Math.round(r.top - fr.top)}..${Math.round(r.bottom - fr.top)}`;
  });
  return { frameH: Math.round(fr.height), cards };
});
console.log(JSON.stringify(info));
await browser.close();
