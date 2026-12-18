import { chromium } from "playwright";
import { fileURLToPath } from "node:url";
import path from "node:path";

// Probe mockup 07 (about page, default visible) for exact region boxes.
const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, "../..");
const mockup =
  "file://" +
  path.join(repo, "_redesign-mockups/07-09-webgrowth-about-faq-service-detail-redesign.html");

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(mockup, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.evaluate(() =>
  document.getElementById("motionToggleBtn")?.closest(".fixed")?.remove()
);
await page.waitForTimeout(1200);

const boxes = await page.evaluate(() => {
  const out = {};
  const R = (el) => {
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return {
      x: Math.round(r.x + window.scrollX),
      y: Math.round(r.y + window.scrollY),
      w: Math.round(r.width),
      h: Math.round(r.height),
    };
  };
  const sec = (id) => document.querySelector(id);
  const about = document.querySelector("#page-about");
  out.about = R(about);
  out.header = R(document.querySelector("#page-about header") || document.querySelector("header"));
  const sections = [...about.querySelectorAll("section")];
  out.sections = sections.map((s, i) => ({ i, id: s.id || "-", ...R(s), first: (s.querySelector("h1,h2,h3")?.textContent || "").trim().slice(0, 40) }));
  // hero left column blocks
  const heroLeft = about.querySelector("section .lg\\:col-span-5 > div");
  out.heroKicker = R(about.querySelector("section .inline-flex"));
  out.heroH1 = R(about.querySelector("h1"));
  out.heroLead = R(about.querySelector("h1 + p"));
  const ctaRow = about.querySelector("h1 ~ p + div");
  out.heroCta = R(ctaRow);
  // lens panel
  out.lensPanel = R(about.querySelector("section .lg\\:col-span-7 > div") || about.querySelector("[class*='border-beam']"));
  // articles
  const cards = [...about.querySelectorAll("article, [class*='studio-glass']")].map((el, i) => ({ i, cls: el.className.slice(0, 60), ...R(el) }));
  out.glass = cards;
  // founder card rows + story
  out.founderH1s = [...about.querySelectorAll("h1,h2,h3")].map((el) => ({ tag: el.tagName, text: el.textContent.trim().slice(0, 50), ...R(el) }));
  return out;
});
console.log(JSON.stringify(boxes, null, 1));
await browser.close();