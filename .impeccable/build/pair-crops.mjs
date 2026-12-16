import { chromium } from "playwright";
import fs from "node:fs/promises";

// Paired crops (reference left, build right) of the worst diff bands.
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage();
await page.goto("about:blank");

const refB64 = Buffer.from(
  await (await fetch("http://127.0.0.1:3199/1440x900-full.png")).arrayBuffer()
).toString("base64");
const buildB64 = Buffer.from(
  await fs.readFile("/home/victorious/work/webgrowthsite/.impeccable/review/desktop.png")
).toString("base64");

const regions = [
  ["header", 0, 0, 1440, 81],
  ["heroh1", 100, 150, 560, 380],
  ["herobtn", 100, 520, 560, 120],
  ["console", 630, 140, 700, 560],
  ["cta-right", 1000, 820, 440, 90],
  ["growth", 120, 4240, 780, 100],
  ["fin-cta", 220, 9180, 1000, 180],
];

for (const [name, x, y, w, h] of regions) {
  const png = await page.evaluate(
    async ([aB64, bB64, x, y, w, h]) => {
      const load = (b64) =>
        new Promise((res) => {
          const i = new Image();
          i.onload = () => res(i);
          i.src = "data:image/png;base64," + b64;
        });
      const [ia, ib] = await Promise.all([load(aB64), load(bB64)]);
      const c = document.createElement("canvas");
      c.width = w * 2 + 8;
      c.height = h;
      const ctx = c.getContext("2d");
      ctx.fillStyle = "#222";
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.drawImage(ia, x, y, w, h, 0, 0, w, h);
      ctx.drawImage(ib, x, y, w, h, w + 8, 0, w, h);
      return c.toDataURL("image/png");
    },
    [refB64, buildB64, x, y, w, h]
  );
  await fs.writeFile(
    `/home/victorious/work/webgrowthsite/.impeccable/review/pair-${name}.png`,
    Buffer.from(png.split(",")[1], "base64")
  );
  console.log("saved pair-" + name);
}
await browser.close();