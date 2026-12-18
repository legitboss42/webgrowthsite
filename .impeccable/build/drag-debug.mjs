import { chromium } from "playwright";
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto("http://127.0.0.1:3111/pricing/", { waitUntil: "load", timeout: 60000 });
await page.waitForTimeout(2000);
const frame = await page.$(".cursor-ew-resize");
await frame.scrollIntoViewIfNeeded();
await page.waitForTimeout(500);
const box = await frame.boundingBox();

// snap pill path
await page.click("button:has-text('Web Growth System')");
await page.waitForTimeout(300);
const clip1 = await page.$eval(".cursor-ew-resize > div:nth-child(2)", (el) => el.style.clipPath);
console.log("after snap pill 88:", clip1);

// drag path with explicit pointer event logging
await page.evaluate(() => {
  window.__events = [];
  const f = document.querySelector(".cursor-ew-resize");
  ["pointerdown","pointermove","pointerup"].forEach(t => f.addEventListener(t, (e) => window.__events.push(`${t}@${Math.round(e.clientX)}`)));
});
await page.mouse.move(box.x + 100, box.y + box.height / 2);
await page.mouse.down();
await page.mouse.move(box.x + box.width * 0.88, box.y + box.height / 2, { steps: 6 });
await page.mouse.up();
await page.waitForTimeout(300);
const clip2 = await page.$eval(".cursor-ew-resize > div:nth-child(2)", (el) => el.style.clipPath);
const evts = await page.evaluate(() => window.__events.slice(0, 4).concat(["..."], window.__events.slice(-2)));
console.log("after drag:", clip2);
console.log("events:", evts.join(" "));
await browser.close();
