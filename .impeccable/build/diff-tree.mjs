import { chromium } from "playwright";

// Recursive tree diff for the five drifting sections: walk comp and build in
// parallel, report element pairs whose heights differ by more than 2px.
const TARGETS = { hero: null, compare: "compare", services: "services", faq: "faq", footer: "footer" };

const browser = await chromium.launch({ channel: "chrome" });

async function tree(url) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  await page.goto(url, { waitUntil: "networkidle" });
  await page.waitForTimeout(800);
  const data = await page.evaluate((targets) => {
    const snap = (el) => {
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      return {
        tag: el.tagName.toLowerCase(),
        cls: (el.getAttribute("class") || "").slice(0, 60),
        h: Math.round(r.height),
        w: Math.round(r.width),
        pad: `${cs.paddingTop}/${cs.paddingBottom}`,
        gap: cs.rowGap,
        kids: Array.from(el.children).map(snap),
      };
    };
    const out = {};
    for (const [name, sel] of Object.entries(targets)) {
      const el = sel ? document.getElementById(sel) || document.querySelector(sel) : document.querySelector("section:not([id])") || document.querySelectorAll("section")[0];
      if (el) out[name] = snap(el);
    }
    // footer explicitly
    const f = document.querySelector("footer");
    if (f) out.footer = snap(f);
    return out;
  }, TARGETS);
  await page.close();
  return data;
}

const comp = await tree("file:///home/victorious/work/webgrowthsite/_redesign-mockups/01-webgrowth-homepage-redesign.html");
const build = await tree("http://127.0.0.1:3111/");

function walk(c, b, path) {
  if (!c && !b) return;
  if (!c || !b) {
    console.log(`${path}: ${c ? "comp only" : "build only"} h=${(c || b).h} ${((c || b).cls || "").slice(0, 50)}`);
    return;
  }
  const dh = b.h - c.h;
  const marker = Math.abs(dh) > 2 ? " <<<" : "";
  if (marker || path.split(".").length <= 3) {
    console.log(
      `${path} [${c.tag} h${c.h}->${b.h} w${c.w}->${b.w} pad ${c.pad} gap ${c.gap}]${marker}` +
        (c.cls !== b.cls ? `\n    clsC: ${c.cls}\n    clsB: ${b.cls}` : "")
    );
  }
  const n = Math.max(c.kids.length, b.kids.length);
  for (let i = 0; i < n; i++) walk(c.kids[i], b.kids[i], `${path}.${i}`);
}

for (const name of Object.keys(comp)) {
  console.log(`\n######## ${name}: comp ${comp[name].h} build ${build[name] ? build[name].h : "MISSING"}`);
  walk(comp[name], build[name], name);
}

await browser.close();