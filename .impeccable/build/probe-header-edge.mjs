import { chromium } from "playwright";

// Probe the frozen reference PNG header band: leftmost/rightmost light pixel
// tells us the reference container content edges (112 = max-w-7xl px-8,
// 80 = wg-shell-container without side padding).
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage();
await page.goto("http://127.0.0.1:3199/1440x900-full.png");
const result = await page.evaluate(async () => {
  const img = document.querySelector("img");
  await img.decode();
  const c = document.createElement("canvas");
  c.width = img.naturalWidth;
  c.height = img.naturalHeight;
  const ctx = c.getContext("2d");
  ctx.drawImage(img, 0, 0);
  const scan = (y0, y1) => {
    let minX = 1e9;
    let maxX = -1;
    for (let y = y0; y < y1; y += 2) {
      const row = ctx.getImageData(0, y, img.naturalWidth, 1).data;
      for (let x = 0; x < img.naturalWidth; x++) {
        const i = x * 4;
        const lum = row[i] + row[i + 1] + row[i + 2];
        if (lum > 300) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
        }
      }
    }
    return { minX, maxX };
  };
  return { header: scan(15, 85) };
});
console.log(JSON.stringify(result));
await browser.close();