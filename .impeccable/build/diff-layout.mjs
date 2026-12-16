import { chromium } from "playwright";

// True comp layout: every section box, final CTA, footer, docH. Then the
// build's matching boxes. Deltas per element are the trim targets.
const browser = await chromium.launch({ channel: "chrome" });

async function layout(url) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  await page.goto(url, { waitUntil: "networkidle" });
  await page.waitForTimeout(800);
  const data = await page.evaluate(() => {
    const boxes = {};
    document.querySelectorAll("section, header, footer").forEach((el, i) => {
      const r = el.getBoundingClientRect();
      const key = el.id || `${el.tagName.toLowerCase()}-${i}`;
      boxes[key] = [Math.round(r.top + scrollY), Math.round(r.bottom + scrollY)];
    });
    return { boxes, docH: Math.round(document.body.scrollHeight) };
  });
  await page.close();
  return data;
}

const comp = await layout("file:///home/victorious/work/webgrowthsite/_redesign-mockups/01-webgrowth-homepage-redesign.html");
const build = await layout("http://127.0.0.1:3111/");

const keys = [...new Set([...Object.keys(comp.boxes), ...Object.keys(build.boxes)])];
for (const k of keys) {
  const c = comp.boxes[k];
  const b = build.boxes[k];
  if (c && b) {
    const dTop = b[0] - c[0];
    const dH = b[1] - b[0] - (c[1] - c[0]);
    console.log(k.padEnd(22), "comp", `${c[0]}-${c[1]}`.padEnd(11), "build", `${b[0]}-${b[1]}`.padEnd(11), "top", String(dTop).padStart(4), "h", (dH > 0 ? "+" + dH : dH));
  } else {
    console.log(k.padEnd(22), c ? "comp only" : "build only", JSON.stringify(c || b));
  }
}
console.log("docH comp", comp.docH, "build", build.docH, "delta", build.docH - comp.docH);
await browser.close();