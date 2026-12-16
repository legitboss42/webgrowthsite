import { chromium } from "playwright";

// Smoke test: island interactions + console errors on the motion phase build.
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on("console", (msg) => {
  if (msg.type() === "error") errors.push(msg.text());
});
page.on("pageerror", (err) => errors.push(String(err)));

await page.goto("http://127.0.0.1:3111/", { waitUntil: "networkidle" });
await page.waitForTimeout(1500);

const results = {};

// 1. Scenario selector: click card 3, panel should update.
await page.click('[data-scenario="2"]');
await page.waitForTimeout(300);
results.scenario = await page.textContent("#starterPlanBox h3");

// 2. Compare slider: snap to 88.
await page.click('[data-snap="88"]');
await page.waitForTimeout(200);
results.compareLeft = await page.$eval("#compareLeftPane", (el) => el.style.clipPath);

// 3. Beam isolation: click input 01 node.
await page.click('[data-node="l1"]');
await page.waitForTimeout(200);
results.beamStatus = await page.textContent("#beamStatusLabel");
const dimmed = await page.$$eval("[data-beam]", (els) =>
  els.filter((el) => el.style.opacity === "0.12").length
);
results.beamDimmed = dimmed;

// 4. Stage switch: click stage 04.
await page.click('[data-stage="3"]');
await page.waitForTimeout(200);
results.stageDetail = (await page.textContent("#stageDetailPanel")).slice(0, 60);
results.stageBar = await page.$eval("#stageProgressBar", (el) => el.style.width);

// 5. Service tabs: switch to web pillar.
await page.click('[data-pillar="web"]');
await page.waitForTimeout(200);
const webCards = await page.$$eval("[data-cat]", (els) =>
  els.filter((el) => el.style.opacity === "1").length
);
results.webCardsVisible = webCards;

// 6. FAQ exclusive accordion: open item 3, item 1 should close.
const details = await page.$$("#faqAccordion details");
await details[2].click("summary");
await page.waitForTimeout(300);
results.faqOpenStates = await page.$$eval(
  "#faqAccordion details",
  (els) => els.map((el) => el.open)
);

// 7. Globe canvas has pixels.
results.globePainted = await page.$eval("#globe-canvas", (canvas) => {
  const ctx = canvas.getContext("2d");
  const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
  let nonEmpty = 0;
  for (let i = 3; i < data.length; i += 400) if (data[i] > 0) nonEmpty++;
  return nonEmpty > 100;
});

// 8. Reveals: scroll to bottom, all sections visible.
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await page.waitForTimeout(1200);
results.revealsHidden = await page.$$eval(
  ".wg-reveal:not(.is-visible)",
  (els) => els.length
);

console.log(JSON.stringify(results, null, 2));
console.log("console errors:", errors.length ? errors : "none");
await browser.close();