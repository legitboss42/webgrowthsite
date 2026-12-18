import { chromium } from "playwright";
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto("http://127.0.0.1:3111/pricing/", { waitUntil: "load", timeout: 60000 });
await page.waitForTimeout(2000);
const frame = await page.$(".cursor-ew-resize");
await frame.scrollIntoViewIfNeeded();
await page.waitForTimeout(500);
const box = await frame.boundingBox();
console.log("frame box:", JSON.stringify(box));

const readPct = async () => page.$eval(".cursor-ew-resize > div:nth-child(3)", (el) => el.style.left);
console.log("handle before:", await readPct());

await page.mouse.move(box.x + 100, box.y + box.height / 2);
await page.mouse.down();
await page.waitForTimeout(100);
console.log("handle after down:", await readPct());
await page.mouse.move(box.x + box.width * 0.88, box.y + box.height / 2, { steps: 6 });
await page.waitForTimeout(100);
console.log("handle after move:", await readPct());
await page.mouse.up();
await browser.close();
