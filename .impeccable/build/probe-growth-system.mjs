import { chromium } from "playwright";

// growth-system internal boxes, comp fallback vs build, to locate the +2.
const browser = await chromium.launch({ channel: "chrome" });

async function probe(url) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  await page.goto(url, { waitUntil: "networkidle" });
  await page.waitForTimeout(600);
  const data = await page.evaluate(() => {
    const sec = document.querySelector("#growth-system");
    if (!sec) return null;
    const sr = sec.getBoundingClientRect();
    const out = { section: [Math.round(sr.top + scrollY), Math.round(sr.height)] };
    const kids = sec.querySelectorAll(":scope > div > *");
    [...kids].forEach((el, i) => {
      const r = el.getBoundingClientRect();
      out["child" + i] = [Math.round(r.top + scrollY), Math.round(r.height), el.className.slice(0, 40)];
    });
    // stage buttons and detail panel
    const btns = sec.querySelectorAll(".stage-btn");
    out.btn0 = btns[0] ? [Math.round(btns[0].getBoundingClientRect().height), btns[0].textContent.trim().slice(0, 30)] : null;
    const panel = sec.querySelector("#stageDetailPanel");
    if (panel) {
      const r = panel.getBoundingClientRect();
      out.panel = [Math.round(r.top + scrollY), Math.round(r.height)];
      const ps = panel.querySelectorAll("p");
      out.panelP = [...ps].map((p) => Math.round(p.getBoundingClientRect().height));
    }
    return out;
  });
  await page.close();
  return data;
}

const comp = await probe("file:///home/victorious/work/webgrowthsite/_redesign-mockups/01-webgrowth-homepage-redesign.html");
const build = await probe("http://127.0.0.1:3111/");
console.log("comp ", JSON.stringify(comp));
console.log("build", JSON.stringify(build));
await browser.close();