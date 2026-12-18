import { chromium } from "playwright";
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto("http://127.0.0.1:3111/portfolio/", { waitUntil: "load" });
await page.waitForTimeout(800);
const info = await page.evaluate(() => {
  const cards = document.querySelectorAll("#portfolio-grid ~ section .studio-glass p");
  const p = cards[1];
  const cs = getComputedStyle(p);
  const card = p.closest(".studio-glass");
  const cardCs = getComputedStyle(card);
  const r = p.getBoundingClientRect();
  return {
    family: cs.fontFamily,
    size: cs.fontSize,
    lineHeight: cs.lineHeight,
    pWidth: Math.round(r.width),
    cardWidth: Math.round(card.getBoundingClientRect().width),
    cardPadding: cardCs.padding,
    bodyFamily: getComputedStyle(document.body).fontFamily,
    lines: Math.round(r.height / parseFloat(cs.lineHeight)),
  };
});
console.log(JSON.stringify(info, null, 1));
await browser.close();
