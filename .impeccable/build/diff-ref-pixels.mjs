import { chromium } from "playwright";
import fs from "node:fs/promises";

// Full-page pixel diff: build desktop.png vs the frozen reference.
// Overall ratio plus a per-third breakdown so we can see where any mismatch
// concentrates.
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage();
await page.goto("about:blank");

const refB64 = Buffer.from(
  await (await fetch("http://127.0.0.1:3199/1440x900-full.png")).arrayBuffer()
).toString("base64");
const buildB64 = Buffer.from(
  await fs.readFile("/home/victorious/work/webgrowthsite/.impeccable/review/desktop.png")
).toString("base64");

const result = await page.evaluate(async ([aB64, bB64]) => {
  const load = (b64) =>
    new Promise((res) => {
      const i = new Image();
      i.onload = () => res(i);
      i.src = "data:image/png;base64," + b64;
    });
  const [ia, ib] = await Promise.all([load(aB64), load(bB64)]);
  const w = Math.min(ia.width, ib.width);
  const h = Math.min(ia.height, ib.height);
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  ctx.drawImage(ia, 0, 0);
  const da = ctx.getImageData(0, 0, w, h).data;
  ctx.clearRect(0, 0, w, h);
  ctx.drawImage(ib, 0, 0);
  const db = ctx.getImageData(0, 0, w, h).data;
  let diff = 0;
  let total = 0;
  const thirds = [0, 0, 0];
  const thirdTotals = [0, 0, 0];
  for (let y = 0; y < h; y++) {
    const t = Math.min(2, Math.floor((y / h) * 3));
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      total++;
      thirdTotals[t]++;
      if (
        Math.abs(da[i] - db[i]) > 24 ||
        Math.abs(da[i + 1] - db[i + 1]) > 24 ||
        Math.abs(da[i + 2] - db[i + 2]) > 24
      ) {
        diff++;
        thirds[t]++;
      }
    }
  }
  return {
    refSize: [ia.width, ia.height],
    buildSize: [ib.width, ib.height],
    ratio: diff / total,
    thirds: thirds.map((d, i) => +(d / thirdTotals[i]).toFixed(4)),
  };
}, [refB64, buildB64]);

console.log(JSON.stringify(result, null, 2));
await browser.close();