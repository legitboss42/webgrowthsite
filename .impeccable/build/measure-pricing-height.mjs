import { chromium } from "playwright";
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1440, height: 4232 } });
await page.goto("http://127.0.0.1:3111/pricing/", { waitUntil: "load", timeout: 60000 });
await page.waitForTimeout(1500);
const report = await page.evaluate(() => {
  const out = {};
  out.scrollHeight = document.documentElement.scrollHeight;
  const pick = (sel, name) => {
    const el = document.querySelector(sel);
    if (!el) { out[name] = "MISSING"; return; }
    const r = el.getBoundingClientRect();
    const top = r.top + window.scrollY;
    out[name] = `y=${Math.round(top)} h=${Math.round(r.height)} bottom=${Math.round(top + r.height)}`;
  };
  pick("header", "header");
  pick("#pricing-tiers", "tiers");
  pick("#pricing-tiers h2", "tiers h2");
  pick("#pricing-tiers [data-price-group='web']", "web group");
  pick("#pricing-tiers [data-price-group='ai']", "ai group");
  pick("#pricing-tiers [data-price-group='care']", "care group");
  pick("#scope-studio", "studio");
  const secs = [...document.querySelectorAll("section")];
  secs.forEach((s, i) => {
    const r = s.getBoundingClientRect();
    out[`section${i}`] = `y=${Math.round(r.top + window.scrollY)} h=${Math.round(r.height)} id=${s.id || "-"} h2=${(s.querySelector("h2")?.textContent || "").slice(0, 30)}`;
  });
  const foot = document.querySelector("footer");
  if (foot) {
    const r = foot.getBoundingClientRect();
    out.footer = `y=${Math.round(r.top + window.scrollY)} h=${Math.round(r.height)} bottom=${Math.round(r.top + window.scrollY + r.height)}`;
  }
  return out;
});
console.log(JSON.stringify(report, null, 1));
await browser.close();
