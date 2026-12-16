import { chromium } from "playwright";

// Compare internal box heights of the comp mockup against the build for the
// sections that drifted, to find where the extra pixels live.
const SECTIONS = ["compare", "services", "case-studies", "faq"];

const browser = await chromium.launch({ channel: "chrome" });

async function measure(url, label) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  await page.goto(url, { waitUntil: "networkidle" });
  await page.waitForTimeout(800);
  const data = await page.evaluate((ids) => {
    const out = {};
    for (const id of ids) {
      const sec = document.getElementById(id);
      if (!sec) continue;
      const secR = sec.getBoundingClientRect();
      const cs = getComputedStyle(sec);
      const kids = Array.from(sec.children).map((c) => {
        const r = c.getBoundingClientRect();
        const ccs = getComputedStyle(c);
        return {
          tag: c.tagName.toLowerCase(),
          cls: (c.className || "").toString().slice(0, 40),
          h: Math.round(r.height),
          mt: ccs.marginTop,
          mb: ccs.marginBottom,
        };
      });
      out[id] = {
        h: Math.round(secR.height),
        padT: cs.paddingTop,
        padB: cs.paddingBottom,
        kids,
      };
    }
    return out;
  }, SECTIONS);
  await page.close();
  return { label, data };
}

const comp = await measure("file:///home/victorious/work/webgrowthsite/_redesign-mockups/01-webgrowth-homepage-redesign.html", "comp");
const build = await measure("http://127.0.0.1:3111/", "build");

for (const id of SECTIONS) {
  const c = comp.data[id];
  const b = build.data[id];
  if (!c || !b) { console.log(id, "missing in", c ? "build" : "comp"); continue; }
  console.log(`\n== ${id}: comp ${c.h} build ${b.h} (delta ${b.h - c.h})`);
  console.log(`   pad comp ${c.padT}/${c.padB} build ${b.padT}/${b.padB}`);
  const n = Math.max(c.kids.length, b.kids.length);
  for (let i = 0; i < n; i++) {
    const ck = c.kids[i];
    const bk = b.kids[i];
    const ch = ck ? ck.h : "-";
    const bh = bk ? bk.h : "-";
    const dh = ck && bk ? bk.h - ck.h : "";
    console.log(`   kid${i}: comp ${ch} build ${bh} ${dh !== "" ? "delta " + dh : ""} | ${bk ? bk.cls : ck ? ck.cls : ""}`);
  }
}

await browser.close();