import { chromium } from "playwright";
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto("http://127.0.0.1:3111/portfolio/", { waitUntil: "load" });
await page.waitForTimeout(1000);

// 1. card tilt: hover center of first card
const card = page.locator("#portfolio-grid article").first();
await card.scrollIntoViewIfNeeded();
await page.waitForTimeout(400);
const box = await card.boundingBox();
await page.mouse.move(box.x + box.width * 0.8, box.y + box.height * 0.3);
await page.waitForTimeout(350);
const tilt = await card.evaluate((el) => el.style.transform);

// 2. filter: click Concept Previews, count visible cards
await page.getByRole("button", { name: "Concept Previews" }).click();
await page.waitForTimeout(300);
const previewCount = await page.locator("#portfolio-grid article").count();
await page.getByRole("button", { name: "All Work (7)" }).click();
await page.waitForTimeout(200);
const allCount = await page.locator("#portfolio-grid article").count();

// 3. stage tabs: click NOUN Compass tab, read title
await page.locator("[role='tab']").nth(1).click();
await page.waitForTimeout(300);
const stageTitle = await page.locator("[role='tablist'] ~ * h2, .studio-glass h2").first().textContent();

// 4. reveal armed on scroll
await page.evaluate(() => window.scrollTo(0, 600));
await page.waitForTimeout(300);
const armed = await page.evaluate(() => document.documentElement.classList.contains("wg-reveal-armed"));

// 5. reduced motion: fresh context
const rm = await browser.newContext({ reducedMotion: "reduce" });
const rmPage = await rm.newPage();
await rmPage.goto("http://127.0.0.1:3111/portfolio/", { waitUntil: "load" });
await rmPage.waitForTimeout(600);
const rmSweep = await rmPage.evaluate(() => {
  const el = document.querySelector(".progress-sweep");
  return el ? getComputedStyle(el).animationName : "none";
});

console.log(JSON.stringify({ tilt, previewCount, allCount, stageTitle, armed, rmSweep }, null, 1));
await browser.close();
