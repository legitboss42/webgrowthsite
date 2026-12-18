import { chromium } from "playwright";
import { fileURLToPath } from "node:url";
import path from "node:path";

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
  const res = [];
  const box = (el, label) => {
    if (!el) { res.push({ label, missing: true }); return; }
    const r = el.getBoundingClientRect();
    res.push({ label, x: Math.round(r.x + scrollX), y: Math.round(r.y + scrollY), w: Math.round(r.width), h: Math.round(r.height), text: (el.textContent||"").trim().replace(/\s+/g," ").slice(0,60) });
  };
  // hero grid columns
  const grid = faq.querySelector(".grid.grid-cols-1.lg\\:grid-cols-12");
  const cols = grid ? grid.children : [];
  box(cols[0], "hero-left-col");
  box(cols[1], "hero-right-col");
  // lead paragraph = first p in left col
  box(cols[0]?.querySelector("p"), "hero-lead-p");
  // check chips: elements containing '01 Realistic'
  const chips = [...faq.querySelectorAll("*")].filter(e => e.children.length === 0 && /01 Realistic|02 100%|03 Zero/.test(e.textContent||""));
  chips.forEach((c,i) => box(c, "chip-"+i));
  // search card container: ancestor of the input
  const input = faq.querySelector("input");
  let card = input;
  while (card && card.parentElement && !(card.className||"").toString().includes("rounded-2xl") && !(card.className||"").toString().includes("rounded-xl") ) card = card.parentElement;
  box(card, "search-card");
  box(card?.previousElementSibling || null, "search-card-prev-sibling");
  // FAQ section container (h2 ancestor)
  const h2 = faq.querySelector("h2");
  let sec = h2;
  for (let i=0;i<4 && sec;i++) { sec = sec.parentElement; box(sec, "faq-anc-"+i); }
  // accordion first item full (open) - the wrapper div of first toggle
  const tgl = faq.querySelector(".faq-toggle-btn");
  box(tgl?.parentElement, "faq-item-0-wrapper");
  box(tgl?.parentElement?.parentElement, "faq-item-0-parent");
  // router section container
  const h2r = [...faq.querySelectorAll("h2")].find(h => /Choose the Right/.test(h.textContent||""));
  box(h2r?.parentElement, "router-section");
  // footer: first element after page-faq in body? find footer tag
  const foot = document.querySelector("footer");
  box(foot, "footer-tag");
  if (foot) {
    const hair = getComputedStyle(foot);
    res.push({ label: "footer-style", borderTop: hair.borderTopWidth + " " + hair.borderTopColor, mt: hair.marginTop });
  }
  // page-faq bottom padding
  res.push({ label: "page-faq-style", pb: getComputedStyle(faq).paddingBottom, mb: getComputedStyle(faq).marginBottom });
  // body/doc height
  res.push({ label: "doc", scrollH: document.documentElement.scrollHeight, bodyH: document.body.scrollHeight });
  return res;
});
console.log(JSON.stringify(out, null, 1));
await browser.close();
