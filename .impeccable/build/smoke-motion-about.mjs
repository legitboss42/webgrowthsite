import { chromium } from "playwright";

// Motion smoke for phase 07 (about): lens tabs swap the stage, the orb
// canvas paints, tilt cards respond to pointer, reduced motion keeps the
// page static and error-free.
const browser = await chromium.launch({ channel: "chrome" });
const errors = [];

// Pass 1: normal motion
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
page.on("pageerror", (e) => errors.push(String(e)));
await page.goto("http://127.0.0.1:3111/about/", { waitUntil: "load" });
await page.waitForTimeout(1500);

// Lens tab swap: first paint must be discipline 01, clicking tab 2 swaps it
const title0 = await page.textContent("#about-lens-title, h2");
const firstStage = await page.evaluate(() => {
  const el = [...document.querySelectorAll("h2")].find((h) =>
    h.textContent?.includes("Clarity Before Decoration")
  );
  return el ? "discipline-01" : "missing";
});
await page.click("button:has-text('02 Technical SEO & Speed')");
await page.waitForTimeout(400);
const secondStage = await page.evaluate(() => {
  const el = [...document.querySelectorAll("h2")].find((h) =>
    h.textContent?.includes("Performance as Credibility")
  );
  return el ? "discipline-02" : "missing";
});
await page.click("button:has-text('03 Practical Business AI')");
await page.waitForTimeout(400);
const thirdStage = await page.evaluate(() => {
  const el = [...document.querySelectorAll("h2")].find((h) =>
    h.textContent?.includes("Workflows Built Around Real Operations")
  );
  return el ? "discipline-03" : "missing";
});

// Orb canvas painted?
const orbPainted = await page.evaluate(() => {
  const canvas = document.querySelector("canvas");
  if (!canvas) return "no-canvas";
  const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
  return gl ? "webgl" : "context-taken-or-2d";
});

// Tilt card reacts to pointer (scroll into view first: the standards cards
// sit ~2400px down a 900px-tall viewport)
const card = page.locator(".card-3d").first();
await card.scrollIntoViewIfNeeded();
await page.waitForTimeout(200);
const box = await card.boundingBox();
await page.mouse.move(box.x + box.width / 2 - 20, box.y + box.height / 2 - 20);
await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
await page.waitForTimeout(200);
const tilted = await card.evaluate((el) => el.style.transform);
await ctx.close();

// Pass 2: reduced motion must stay static and clean
const ctxReduce = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  reducedMotion: "reduce",
});
const pageReduce = await ctxReduce.newPage();
pageReduce.on("console", (m) => m.type() === "error" && errors.push("reduce: " + m.text()));
pageReduce.on("pageerror", (e) => errors.push("reduce: " + String(e)));
await pageReduce.goto("http://127.0.0.1:3111/about/", { waitUntil: "load" });
await pageReduce.waitForTimeout(1200);
const reduceState = await pageReduce.evaluate(() => {
  const reveals = [...document.querySelectorAll(".wg-reveal")];
  const visible = reveals.filter((el) => el.classList.contains("is-visible")).length;
  const card = document.querySelector(".card-3d");
  return { reveals: reveals.length, visible, cardTransform: card ? card.style.transform : "" };
});
await ctxReduce.close();

console.log(JSON.stringify({ firstStage, secondStage, thirdStage, orbPainted, tilted, reduceState, errors }, null, 2));
await browser.close();