import { chromium } from "playwright";

// Probe: are the headings actually rendering Plus Jakarta Sans in comp vs
// build, and what are the computed sizes/line-heights on the wrapping h2s?
const browser = await chromium.launch({ channel: "chrome" });

async function probe(url, label) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  await page.goto(url, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(500);
  const data = await page.evaluate(() => {
    const pick = (el) => {
      if (!el) return null;
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      return {
        text: el.textContent.trim().slice(0, 48),
        ff: cs.fontFamily.slice(0, 60),
        fs: cs.fontSize,
        lh: cs.lineHeight,
        fw: cs.fontWeight,
        ls: cs.letterSpacing,
        w: Math.round(r.width),
        h: Math.round(r.height),
      };
    };
    const out = {
      jakartaLoaded: document.fonts.check('700 36px "Plus Jakarta Sans"'),
      interLoaded: document.fonts.check('400 16px "Inter"'),
      heroH1: pick(document.querySelector("h1")),
      compareH2: pick(document.querySelector("#compare h2") || document.querySelector("section:nth-of-type(2) h2")),
      faqH2: pick(document.querySelector("#faq h2")),
      serviceH3: pick(document.querySelector("#services h3")),
      fontLinks: Array.from(document.querySelectorAll('link[rel="stylesheet"]')).map((l) => l.href).slice(0, 6),
    };
    return out;
  });
  console.log(`\n== ${label}`);
  console.log(JSON.stringify(data, null, 1));
  await page.close();
}

await probe("file:///home/victorious/work/webgrowthsite/_redesign-mockups/01-webgrowth-homepage-redesign.html", "COMP");
await probe("http://127.0.0.1:3111/", "BUILD");
await browser.close();