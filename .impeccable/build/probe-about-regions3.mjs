import { chromium } from "playwright";
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto("file:///home/victorious/work/webgrowthsite/_redesign-mockups/07-09-webgrowth-about-faq-service-detail-redesign.html", { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(800);
const out = await page.evaluate(() => {
  const R = (el) => { if (!el) return null; const r = el.getBoundingClientRect(); return { x: Math.round(r.x+scrollX), y: Math.round(r.y+scrollY), w: Math.round(r.width), h: Math.round(r.height) }; };
  const h3 = [...document.querySelectorAll("h3")].find(h => h.textContent.includes("No fake claims"));
  let p = h3; while (p && !p.className.includes("studio-glass")) p = p.parentElement;
  const trustPanel = R(p);
  const idCard = [...document.querySelectorAll("#founder-profile div")].find(d => d.className.includes("border") && d.textContent.includes("Primary Base"));
  const identityCard = R(idCard);
  const checks = [...document.querySelectorAll("div")].filter(d => d.children.length === 3 && d.textContent.includes("Founder-Led Execution") && d.textContent.includes("Full Client Ownership")).pop();
  return { trustPanel, identityCard, checks: R(checks), checksParentText: checks ? checks.textContent.trim().slice(0,80) : null };
});
console.log(JSON.stringify(out, null, 1));
await browser.close();
