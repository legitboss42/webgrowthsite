import { chromium } from "playwright";

// Ground truth pass 2: row-average background transitions (section bounds)
// and bright text line bands across the whole reference PNG.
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

  // Row average color (sampled every 8px), classify background.
  const rows = [];
  for (let y = 0; y < H; y++) {
    let r = 0, g = 0, b = 0, n = 0;
    for (let x = 0; x < W; x += 8) {
      const [pr, pg, pb] = px(x, y);
      r += pr; g += pg; b += pb; n++;
    }
    rows.push([r / n, g / n, b / n]);
  }

  // Find transitions: rows where average brightness jumps.
  const bright = (c) => c[0] + c[1] + c[2];
  const transitions = [];
  for (let y = 1; y < H; y++) {
    if (Math.abs(bright(rows[y]) - bright(rows[y - 1])) > 12) transitions.push(y);
  }
  // Group transition rows within 6px.
  const groups = [];
  let s = transitions[0], p = transitions[0];
  for (let i = 1; i < transitions.length; i++) {
    if (transitions[i] - p > 6) { groups.push([s, p]); s = transitions[i]; }
    p = transitions[i];
  }
  if (s !== undefined) groups.push([s, p]);

  // Text bands: rows with many near-white pixels (headings + body text).
  const textRows = [];
  for (let y = 0; y < H; y++) {
    let brightCount = 0;
    for (let x = 40; x < 1400; x += 2) {
      const [r, g, b] = px(x, y);
      if (r > 175 && g > 175 && b > 175) brightCount++;
    }
    textRows.push(brightCount);
  }
  const bands = [];
  let inBand = false, bs = 0, peak = 0;
  for (let y = 0; y < H; y++) {
    const on = textRows[y] > 6;
    if (on) {
      if (!inBand) { inBand = true; bs = y; peak = 0; }
      peak = Math.max(peak, textRows[y]);
    } else if (inBand) {
      inBand = false;
      bands.push({ y0: bs, y1: y - 1, h: y - bs, peak });
    }
  }
  if (inBand) bands.push({ y0: bs, y1: H - 1, h: H - bs, peak });

  // Background color at a few probe rows to identify section fills.
  const probes = {};
  for (const y of [100, 400, 900, 1700, 2500, 3900, 4500, 5600, 6600, 7300, 8300, 9000, 9600]) {
    if (y < H) probes[y] = rows[y].map((v) => Math.round(v));
  }

  return { W, H, groups, bands, probes };
});

console.log("size:", result.W, "x", result.H);
console.log("\nbg transitions (grouped):");
console.log(result.groups.map((g) => g.join("-")).join(", "));
console.log("\nprobes [y: avgRGB]:");
for (const [y, c] of Object.entries(result.probes)) console.log(`  ${y}: ${c.join(",")}`);
console.log("\ntext bands (tall ones only, h>=18, likely headings/large text):");
for (const b of result.bands.filter((b) => b.h >= 18)) {
  console.log(`  y${b.y0}-${b.y1} h=${b.h} peak=${b.peak}`);
}
await browser.close();