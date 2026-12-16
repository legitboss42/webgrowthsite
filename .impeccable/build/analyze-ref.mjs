import { chromium } from "playwright";

// Ground truth: analyze the frozen reference PNG (1440x9910) directly.
// 1. Locate gold-divider rows (section separators).
// 2. Locate text line bands in key heading regions to see if the reference
//    rendered headings in one line (fallback font) or wrapped (real font).
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage();
await page.goto("http://127.0.0.1:3199/");

const result = await page.evaluate(async () => {
  const img = new Image();
  img.src = "1440x900-full.png";
  await new Promise((res, rej) => {
    img.onload = res;
    img.onerror = rej;
  });
  const W = img.naturalWidth;
  const H = img.naturalHeight;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(img, 0, 0);
  const data = ctx.getImageData(0, 0, W, H).data;

  const px = (x, y) => {
    const i = (y * W + x) * 4;
    return [data[i], data[i + 1], data[i + 2]];
  };

  // Gold pixel: r>150 g>120 b<130 and r>b+40.
  const isGold = (x, y) => {
    const [r, g, b] = px(x, y);
    return r > 150 && g > 110 && b < 140 && r > b + 40;
  };

  // Row scan: count gold pixels across the full width (sampled every 4px).
  const goldRows = [];
  for (let y = 0; y < H; y++) {
    let gold = 0;
    for (let x = 0; x < W; x += 4) if (isGold(x, y)) gold++;
    if (gold > W / 4 * 0.5) goldRows.push(y); // >50% of sampled px gold
  }
  // Group contiguous rows into divider bands.
  const dividers = [];
  let start = null;
  let prev = null;
  for (const y of goldRows) {
    if (start === null) start = y;
    else if (y - prev > 3) {
      dividers.push([start, prev]);
      start = y;
    }
    prev = y;
  }
  if (start !== null) dividers.push([start, prev]);

  // Bright-text row scan for a y-range: text is near-white on dark bg.
  const textBands = (y0, y1, x0 = 60, x1 = 1380) => {
    const bands = [];
    let inBand = false;
    let s = 0;
    for (let y = y0; y < y1; y++) {
      let bright = 0;
      for (let x = x0; x < x1; x += 2) {
        const [r, g, b] = px(x, y);
        if (r > 180 && g > 180 && b > 180) bright++;
      }
      const on = bright > 8;
      if (on && !inBand) {
        inBand = true;
        s = y;
      } else if (!on && inBand) {
        inBand = false;
        bands.push([s, y - 1, y - s]);
      }
    }
    if (inBand) bands.push([s, y1 - 1, y1 - s]);
    return bands;
  };

  return { W, H, dividers };
});

console.log("reference PNG:", result.W, "x", result.H);
console.log("gold divider bands (section separators):");
for (const d of result.dividers) console.log(" ", d[0], "-", d[1]);

await browser.close();