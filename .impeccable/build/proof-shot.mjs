import { chromium } from "playwright";
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 940, height: 620 } });
await page.goto("file:///home/victorious/work/webgrowthsite/.impeccable/build/proof/card-proof.html", { waitUntil: "load" });
await page.waitForTimeout(600);
await page.screenshot({ path: ".impeccable/build/proof/card-proof.png", fullPage: true });
await browser.close();
console.log("shot ok");
