import { chromium } from "playwright";
import { fileURLToPath } from "node:url";
import path from "node:path";
import fs from "node:fs";

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, "../..");
const mockup = "file://" + path.join(repo, "_redesign-mockups/07-09-webgrowth-about-faq-service-detail-redesign.html");
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(mockup, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.click('[data-switch-page="faq"]');
await page.waitForTimeout(300);
await page.evaluate(() => document.getElementById("motionToggleBtn")?.closest(".fixed")?.remove());
await page.waitForTimeout(1800);

const out = await page.evaluate(() => {
  const faq = document.getElementById("page-faq");
  const res = {};
  // router section full HTML
  const h2r = [...faq.querySelectorAll("h2")].find(h => /Choose the Right/.test(h.textContent||""));
  let router = h2r.parentElement;
  while (router && router.id !== "page-faq" && !(router.className||"").toString().includes("relative")) router = router.parentElement;
  res.routerHtml = router ? router.outerHTML.replace(/\s+/g, " ").slice(0, 2200) : null;
  // faq section band element (ancestor with bg or border)
  const h2 = faq.querySelector("h2");
  let band = h2;
  for (let i=0;i<5 && band;i++) {
    band = band.parentElement;
    const cs = getComputedStyle(band);
    if (cs.backgroundColor !== "rgba(0, 0, 0, 0)" || cs.borderTopWidth !== "0px" || (band.className||"").toString().match(/border|bg-/)) {
      res.band = { tag: band.tagName, cls: (band.className||"").toString().slice(0,160), bg: cs.backgroundColor, bt: cs.borderTopWidth + " " + cs.borderTopColor, id: band.id };
      break;
    }
  }
  // accordion item wrapper classes + open panel structure
  const tgl = faq.querySelector(".faq-toggle-btn");
  res.itemWrapCls = tgl.parentElement.className.toString();
  res.itemWrapHtml = tgl.parentElement.outerHTML.replace(/\s+/g," ").slice(0, 900);
  // faq list container classes
  res.listCls = tgl.parentElement.parentElement.className.toString();
  res.listParentCls = tgl.parentElement.parentElement.parentElement.className.toString();
  // filter JS: grab the script fragments that reference faqSearchInput / faq-cat / ExpandAll
  return res;
});
// grab relevant JS from page source
const src = fs.readFileSync(path.join(repo, "_redesign-mockups/07-09-webgrowth-about-faq-service-detail-redesign.html"), "utf8");
const jsIdx = src.indexOf("faqSearchInput");
out.faqJs = src.slice(Math.max(0, jsIdx - 2500), jsIdx + 2500);
fs.writeFileSync(path.join(here, "faq-router-extract.json"), JSON.stringify(out, null, 2));
console.log("band:", JSON.stringify(out.band));
console.log("routerHtml len:", (out.routerHtml||"").length);
await browser.close();
