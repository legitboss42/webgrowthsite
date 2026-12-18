import { chromium } from "playwright";

// Compares the frozen comp's source rendering (mockup 04-06 contact page)
// against the live build at :3111 for the hero H1/lead block metrics and the
// triage recommendation first-paint string. Read-only evidence script for
// finish-reviewer findings 1 and 4.
const browser = await chromium.launch({ channel: "chrome" });

async function measure(page, label) {
  const data = await page.evaluate(() => {
    const pick = (el) => {
      if (!el) return null;
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      const lh = parseFloat(cs.lineHeight);
      return {
        height: Math.round(r.height * 10) / 10,
        fontSize: cs.fontSize,
        lineHeight: cs.lineHeight,
        fontWeight: cs.fontWeight,
        fontFamily: cs.fontFamily.split(",")[0],
        lines: lh > 0 ? Math.round(r.height / lh) : null,
        text: el.textContent.replace(/\s+/g, " ").trim().slice(0, 90),
      };
    };
    const h1 = document.querySelector("#page-contact h1") || document.querySelector("h1");
    const lead = h1 ? h1.parentElement.querySelector("h1 + p") : null;
    const rec =
      document.getElementById("triageRecommendation") ||
      document.querySelector('[aria-live="polite"] p, p[aria-live]');
    const recEl =
      document.getElementById("triageRecommendation") ||
      Array.from(document.querySelectorAll("p")).find((p) =>
        p.textContent.includes("Start with a Starter")
      );
    return {
      h1: pick(h1),
      lead: pick(lead),
      recommendation: recEl ? recEl.textContent.replace(/\s+/g, " ").trim() : null,
      pjsLoaded: document.fonts.check('800 48px "Plus Jakarta Sans"'),
      fontStatus: document.fonts.status,
    };
  });
  console.log(`--- ${label} ---`);
  console.log(JSON.stringify(data, null, 2));
  return data;
}

// 1. Mockup (the frozen comp's source of truth)
const ctx1 = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  reducedMotion: "reduce",
});
const p1 = await ctx1.newPage();
await p1.goto(
  "file:///home/victorious/work/webgrowthsite/_redesign-mockups/04-06-webgrowth-pricing-portfolio-contact-redesign.html",
  { waitUntil: "load" }
);
await p1.click('[data-nav-page="contact"]');
await p1.waitForTimeout(900);
await p1.evaluate(() => document.fonts.ready);
const mockup = await measure(p1, "MOCKUP contact page (comp source)");
await ctx1.close();

// 2. Live build
const ctx2 = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  reducedMotion: "reduce",
});
const p2 = await ctx2.newPage();
await p2.goto("http://127.0.0.1:3111/contact/", { waitUntil: "load" });
await p2.waitForTimeout(1200);
await p2.evaluate(() => document.fonts.ready);
const build = await measure(p2, "LIVE build /contact/");
await ctx2.close();

console.log("--- delta ---");
if (mockup.h1 && build.h1) {
  console.log(
    `H1 block: mockup ${mockup.h1.height}px vs build ${build.h1.height}px | lead: ${mockup.lead?.height}px vs ${build.lead?.height}px`
  );
}
console.log(
  `recommendation match: ${mockup.recommendation === build.recommendation ? "IDENTICAL" : "DIFFERENT"}`
);

await browser.close();