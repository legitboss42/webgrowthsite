import { chromium } from "playwright";
import fs from "node:fs/promises";

// Locate remaining diff hotspots between the frozen reference and the build
// capture: per-20px-row diff counts plus the bounding box of each hotspot
// band, and saves a visual diff crop for inspection.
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

  const ROW = 20;
  const bands = [];
  for (let y = 0; y < h; y += ROW) {
    let diff = 0;
    let minX = w;
    let maxX = -1;
    for (let yy = y; yy < Math.min(y + ROW, h); yy++) {
      for (let x = 0; x < w; x++) {
        const i = (yy * w + x) * 4;
        if (
          Math.abs(da[i] - db[i]) > 24 ||
          Math.abs(da[i + 1] - db[i + 1]) > 24 ||
          Math.abs(da[i + 2] - db[i + 2]) > 24
        ) {
          diff++;
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
        }
      }
    }
    const total = ROW * w;
    if (diff / total > 0.005) {
      bands.push({ y, pct: +(diff / total).toFixed(4), minX, maxX });
    }
  }

  // Visual diff image: red where pixels differ, dark elsewhere. Save top 1200px.
  const out = document.createElement("canvas");
  out.width = w;
  out.height = Math.min(h, 1200);
  const octx = out.getContext("2d");
  octx.fillStyle = "#000";
  octx.fillRect(0, 0, out.width, out.height);
  for (let y = 0; y < out.height; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      if (
        Math.abs(da[i] - db[i]) > 24 ||
        Math.abs(da[i + 1] - db[i + 1]) > 24 ||
        Math.abs(da[i + 2] - db[i + 2]) > 24
      ) {
        octx.fillStyle = "#ff3b30";
        octx.fillRect(x, y, 1, 1);
      }
    }
  }
  return { bands, diffPng: out.toDataURL("image/png") };
}, [refB64, buildB64]);

console.log(JSON.stringify(result.bands, null, 1));
const b64 = result.diffPng.split(",")[1];
await fs.writeFile(
  "/home/victorious/work/webgrowthsite/.impeccable/review/diff-top.png",
  Buffer.from(b64, "base64")
);
console.log("saved .impeccable/review/diff-top.png");
await browser.close();