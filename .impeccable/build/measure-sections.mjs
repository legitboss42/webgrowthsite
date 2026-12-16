import { chromium } from "playwright";

// Measure homepage section boxes at 1440 wide and compare against the
// mockup-measured comp boundaries.
const COMP = {
  hero: [81, 810],
  "start-with-ai": [824, 1688],
  compare: [1688, 2464],
  "ai-setup": [2464, 3853],
  "growth-system": [3853, 4434],
  services: [4434, 5529],
  "case-studies": [5529, 6501],
  tools: [6501, 7234],
  guides: [7234, 8171],
  faq: [8171, 8953],
};

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({
  viewport: { width: 1440, height: 900 },
  reducedMotion: "reduce",
});
await page.goto("http://127.0.0.1:3111/", { waitUntil: "networkidle" });
await page.waitForTimeout(1500);

const boxes = await page.evaluate((ids) => {
  const out = {};
  for (const id of ids) {
    const el = document.getElementById(id);
    if (!el) continue;
    const r = el.getBoundingClientRect();
    out[id] = [Math.round(r.top + window.scrollY), Math.round(r.bottom + window.scrollY)];
  }
  const header = document.querySelector("header");
  if (header) {
    const r = header.getBoundingClientRect();
    out.__header = [Math.round(r.top + window.scrollY), Math.round(r.bottom + window.scrollY)];
  }
  const footer = document.querySelector("footer");
  if (footer) {
    const r = footer.getBoundingClientRect();
    out.__footer = [Math.round(r.top + window.scrollY), Math.round(r.bottom + window.scrollY)];
  }
  const finalCta = document.querySelector("section:not([id])");
  out.__docH = document.body.scrollHeight;
  return out;
}, Object.keys(COMP));

let totalDrift = 0;
for (const [id, [top, bottom]] of Object.entries(COMP)) {
  const b = boxes[id];
  if (!b) {
    console.log(id, "MISSING");
    continue;
  }
  const hComp = bottom - top;
  const hBuild = b[1] - b[0];
  const dTop = b[0] - top;
  const dH = hBuild - hComp;
  totalDrift += Math.max(0, dH);
  console.log(
    id.padEnd(16),
    "comp", `${top}-${bottom}`.padEnd(11),
    "build", `${b[0]}-${b[1]}`.padEnd(11),
    "topDrift", String(dTop).padStart(5),
    "hDelta", String(dH > 0 ? "+" + dH : dH).padStart(5)
  );
}
console.log("header:", JSON.stringify(boxes.__header));
console.log("footer:", JSON.stringify(boxes.__footer));
console.log("docH:", boxes.__docH, "comp: 9910", "delta:", boxes.__docH - 9910);
await browser.close();