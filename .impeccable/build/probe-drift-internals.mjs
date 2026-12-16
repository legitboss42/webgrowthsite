import { chromium } from "playwright";

// Dump internal element boxes for the two sections still drifting:
// hero (section-1, +47) and case-studies (+22), comp fallback vs build.
const browser = await chromium.launch({ channel: "chrome" });

async function probe(url, selectors) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  await page.goto(url, { waitUntil: "networkidle" });
  await page.waitForTimeout(600);
  const data = await page.evaluate((sels) => {
    const out = {};
    for (const [name, sel] of Object.entries(sels)) {
      const els = [...document.querySelectorAll(sel)];
      out[name] = els.slice(0, 14).map((el) => {
        const r = el.getBoundingClientRect();
        const lines = Math.round(r.height / parseFloat(getComputedStyle(el).lineHeight || 1));
        return {
          text: (el.textContent || "").trim().slice(0, 40),
          y: Math.round(r.top + scrollY),
          h: Math.round(r.height),
          w: Math.round(r.width),
          fs: getComputedStyle(el).fontSize,
          lh: getComputedStyle(el).lineHeight,
          ls: getComputedStyle(el).letterSpacing,
          lines,
        };
      });
    }
    return out;
  }, selectors);
  await page.close();
  return data;
}

const sels = {
  heroH1: "section h1",
  heroSub: "section p",
  heroConsole: "section [class*='rounded']",
  caseH2: "#case-studies h2",
  caseH3: "#case-studies h3",
  caseCards: "#case-studies article, #case-studies [class*='card']",
};

const comp = await probe("file:///home/victorious/work/webgrowthsite/_redesign-mockups/01-webgrowth-homepage-redesign.html", sels);
const build = await probe("http://127.0.0.1:3111/", sels);

for (const key of Object.keys(sels)) {
  console.log("=== " + key);
  const c = comp[key] || [];
  const b = build[key] || [];
  const n = Math.max(c.length, b.length);
  for (let i = 0; i < n; i++) {
    const cc = c[i];
    const bb = b[i];
    const fmt = (x) => (x ? `y${x.y} h${x.h} w${x.w} ${x.fs}/${x.lh} ls${x.ls} lines${x.lines} "${x.text}"` : "-");
    console.log(`  [${i}] comp  ${fmt(cc)}`);
    console.log(`      build ${fmt(bb)}`);
  }
}
await browser.close();