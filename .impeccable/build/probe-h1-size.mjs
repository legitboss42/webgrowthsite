import { chromium } from "playwright";
import fs from "node:fs/promises";

// Measure H1 line-1 ink width + density in the frozen reference vs the
// previous 60px build capture (stale on disk is fine: the ratio still holds
// because only size/weight changed, not the text). Width ratio x 60px gives
// the reference font size; ink count ratio cross-checks weight.
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage();
await page.goto("about:blank");

async function measure(b64, y0, y1, label) {
  return page.evaluate(
    async ([b64, y0, y1, lab]) => {
      const img = new Image();
      img.src = "data:image/png;base64," + b64;
      await img.decode();
      const c = document.createElement("canvas");
      c.width = img.naturalWidth;
      c.height = img.naturalHeight;
      const ctx = c.getContext("2d");
      ctx.drawImage(img, 0, 0);
      const data = ctx.getImageData(100, y0, 520, y1 - y0).data;
      const w = 520;
      let minX = 1e9;
      let maxX = -1;
      let ink = 0;
      for (let y = 0; y < y1 - y0; y++) {
        for (let x = 0; x < w; x++) {
          const i = (y * w + x) * 4;
          if (data[i] + data[i + 1] + data[i + 2] > 330) {
            ink++;
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
          }
        }
      }
      return { lab, width: maxX - minX, ink };
    },
    [b64, y0, y1, label]
  );
}

const refB64 = Buffer.from(
  await (await fetch("http://127.0.0.1:3199/1440x900-full.png")).arrayBuffer()
).toString("base64");
const buildB64 = Buffer.from(
  await fs.readFile("/home/victorious/work/webgrowthsite/.impeccable/review/desktop.png")
).toString("base64");

// H1 line 1: ref y207-246, build (60px capture) y210-255.
const r = await measure(refB64, 207, 247, "ref");
const b = await measure(buildB64, 210, 256, "build60");
console.log(JSON.stringify({ r, b }));
console.log("implied ref font size:", ((b.width ? r.width / b.width : 0) * 60).toFixed(1) + "px");
console.log("ink ratio:", (r.ink / b.ink).toFixed(3));
await browser.close();