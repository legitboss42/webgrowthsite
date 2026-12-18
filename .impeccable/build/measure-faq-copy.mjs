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
  res.h1 = faq.querySelector("h1").innerHTML;
  res.lead = faq.querySelector("h1").parentElement.querySelector("p")?.innerHTML;
  const note = [...faq.querySelectorAll("div")].find(d => /TIMELINE CLARITY/.test(d.textContent||"") && d.className.includes("rounded-2xl"));
  res.note = note ? note.innerHTML : null;
  res.noteText = note ? note.textContent.trim().replace(/\s+/g," ") : null;
  // router cards
  const router = [...faq.querySelectorAll("h2")].find(h => /Choose the Right/.test(h.textContent||"")).parentElement;
  res.routerKicker = router.querySelector("h2").previousElementSibling?.textContent?.trim() || null;
  res.routerH2 = router.querySelector("h2").textContent.trim();
  res.routerCards = [...router.querySelectorAll(".grid > div")].map(c => ({
    html: c.innerHTML.replace(/\s+/g, " ").trim().slice(0, 400)
  }));
  // FAQ items: category + question + answer for all 14
  res.items = [...faq.querySelectorAll(".faq-toggle-btn")].map(t => {
    const wrap = t.parentElement;
    const ans = wrap.querySelector("div:not(:first-child)") || wrap.children[1];
    const cat = t.querySelector("span")?.textContent?.trim();
    const q = [...t.childNodes].filter(n=>n.nodeType===1||n.nodeType===3).map(n=>n.textContent).join("").replace(cat||"","").trim();
    return { cat, q, ansHtml: ans ? ans.innerHTML.replace(/\s+/g," ").trim() : null, ansText: ans ? ans.textContent.trim().replace(/\s+/g," ") : null };
  });
  // search card texts
  res.searchHead = faq.querySelector("input")?.closest("div")?.parentElement?.querySelector("h3, .font-display, span")?.textContent || null;
  // expand all button + footer note of card
  const cardFoot = [...faq.querySelectorAll("div")].find(d => /Timeline policy synced/.test(d.textContent||"") && d.children.length<=3);
  res.cardFootHtml = cardFoot ? cardFoot.innerHTML.replace(/\s+/g," ").trim() : null;
  return res;
});
fs.writeFileSync(path.join(here, "faq-copy-extract.json"), JSON.stringify(out, null, 2));
console.log("h1:", out.h1);
console.log("note:", out.noteText);
console.log("items:", out.items.length);
await browser.close();
