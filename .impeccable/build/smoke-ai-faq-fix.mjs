import { chromium } from "playwright";

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto("http://127.0.0.1:3111/services/ai-setup-for-businesses/", { waitUntil: "load", timeout: 60000 });
await page.locator("#faq").scrollIntoViewIfNeeded();

const answers = page.locator("#faq [id^=\"ai-faq-answer\"], #faq div.border-t");
const count = await answers.count();
const visible = [];
for (let i = 0; i < count; i += 1) {
  visible.push(await answers.nth(i).isVisible());
}
console.log("answers:", count, "visible:", JSON.stringify(visible));

// open item 2, ensure single-open
const buttons = page.locator("#faq button");
await buttons.nth(2).click();
await page.waitForTimeout(300);
const visibleAfter = [];
for (let i = 0; i < count; i += 1) {
  visibleAfter.push(await answers.nth(i).isVisible());
}
console.log("after open 2:", JSON.stringify(visibleAfter));
await browser.close();