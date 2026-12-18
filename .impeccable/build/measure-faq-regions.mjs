import { chromium } from "playwright";
import { fileURLToPath } from "node:url";
import path from "node:path";
import fs from "node:fs";

// Measure exact DOM boxes of the FAQ mockup (page 08) at 1440 width so the
// regions.json pixelBoxes come from the live layout, not pixel-hunting.
const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, "../..");
const mockup =
  "file://" +
  path.join(repo, "_redesign-mockups/07-09-webgrowth-about-faq-service-detail-redesign.html");

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(mockup, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.click('[data-switch-page="faq"]');
await page.waitForTimeout(300);
await page.evaluate(() =>
  document.getElementById("motionToggleBtn")?.closest(".fixed")?.remove()
);
await page.waitForTimeout(1800); // entrance motion settles

const data = await page.evaluate(() => {
  const faq = document.getElementById("page-faq");
  const out = [];
  const seen = new Set();
  function rec(el, label) {
    if (!el) return;
    const r = el.getBoundingClientRect();
    const key = label + "|" + Math.round(r.x) + "," + Math.round(r.y);
    if (seen.has(key)) return;
    seen.add(key);
    out.push({
      label,
      tag: el.tagName.toLowerCase(),
      cls: (el.className && el.className.baseVal !== undefined ? el.className.baseVal : el.className || "").toString().slice(0, 90),
      x: Math.round(r.x + window.scrollX),
      y: Math.round(r.y + window.scrollY),
      w: Math.round(r.width),
      h: Math.round(r.height),
      text: (el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 80),
    });
  }

  // Structural walk: sections, headings, cards, controls with their text
  const nodes = faq.querySelectorAll(
    "header, nav, section, h1, h2, h3, p, a, button, input, [class*='badge'], [class*='pill'], [class*='card'], [class*='item'], [class*='faq'], [class*='search'], [class*='note'], [class*='router'], [class*='footer'], div, span"
  );
  for (const el of nodes) {
    const cls = (el.className && el.className.baseVal !== undefined ? el.className.baseVal : el.className || "").toString();
    const id = el.id || "";
    const interesting =
      /hero|badge|kicker|search|pill|filter|topic|note|timeline|clarity|accordion|faq|item|question|answer|router|card|path|footer|legal|brand|column|expand|count|answer-count|grid/i.test(
        cls + " " + id
      ) ||
      /^(H1|H2|H3|BUTTON|INPUT|A)$/.test(el.tagName);
    if (!interesting) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 4 || r.height < 4) continue;
    // Only direct semantic landmarks; skip deeply nested duplicates
    rec(el, cls.split(" ").slice(0, 2).join(".") || id || el.tagName);
  }
  return { height: faq.scrollHeight, nodes: out };
});

fs.writeFileSync(
  path.join(here, "faq-dom-boxes.json"),
  JSON.stringify(data, null, 2)
);
console.log("height", data.height, "nodes", data.nodes.length);
await browser.close();