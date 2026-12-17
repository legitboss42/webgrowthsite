import { chromium } from "playwright";
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto("http://127.0.0.1:3111/pricing/", { waitUntil: "load", timeout: 60000 });
await page.waitForTimeout(2000);

// 1. Studio: switch tier, readout must update and orb pulse API must be alive
const readBefore = await page.textContent("#scope-studio .font-display.text-2xl, #scope-studio [class*='text-3xl']");
await page.click("#scope-studio button:has-text('Platform')");
await page.waitForTimeout(300);
const readAfter = await page.textContent("#scope-studio .font-display.text-2xl, #scope-studio [class*='text-3xl']");
console.log("studio readout:", JSON.stringify(readBefore.trim()), "->", JSON.stringify(readAfter.trim()));

// 2. FAQ: second item opens, first closes
const faqButtons = await page.$$("section:last-of-type button[aria-expanded]");
await faqButtons[1].click();
await page.waitForTimeout(200);
const states = await page.$$eval("button[aria-expanded]", (els) => els.map((e) => e.getAttribute("aria-expanded")).join(","));
console.log("faq aria-expanded:", states);

// 3. Tabs: dim non-matching groups
await page.click("text=AI Setup & Automation >> nth=0").catch(() => {});
const tabs = await page.$$("[role='group'] button");
await tabs[2].click();
await page.waitForTimeout(300);
const dims = await page.$$eval("[data-price-group]", (els) => els.map((e) => `${e.dataset.priceGroup}:${e.style.opacity || "1"}`).join(","));
console.log("group opacity after AI tab:", dims);

// 4. Slider: drag to 88
const frame = await page.$(".cursor-ew-resize");
const box = await frame.boundingBox();
await page.mouse.move(box.x + box.width * 0.5, box.y + box.height / 2);
await page.mouse.down();
await page.mouse.move(box.x + box.width * 0.88, box.y + box.height / 2, { steps: 8 });
await page.mouse.up();
await page.waitForTimeout(200);
const clip = await page.$eval("#pricing-tiers ~ section .absolute.inset-0:nth-child(2)", (el) => el.style.clipPath).catch(() => "n/a");
console.log("clip after drag:", clip);

// 5. Reveals: scroll through and confirm is-visible applied
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await page.waitForTimeout(1200);
const hidden = await page.$$eval(".wg-reveal", (els) => els.filter((e) => !e.classList.contains("is-visible")).length);
console.log("reveals still hidden after full scroll:", hidden);
await browser.close();
