import { chromium } from "playwright";

// Compare the frozen reference against the current build capture in the two
// drift regions: hero H1 (x 100-650, y 150-520) and case-studies row 1
// (x 100-1340, y 5850-6250 in comp coords). Row ink profiles give line
// counts, pitches and positions without font assumptions.
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage();

const refs = await Promise.all([
  fetch("http://127.0.0.1:3199/1440x900-full.png").then((r) => r.arrayBuffer()),
  fetch("http://127.0.0.1:3111/impeccable-review-desktop.png").catch(() => null),
]);

// The build capture is not served over http; read it from disk via a file URL.
await page.goto("about:blank");

async function profile(urlB64, region, label) {
  return page.evaluate(
    async ([b64, reg, lab]) => {
      const img = new Image();
      img.src = "data:image/png;base64," + b64;
      await img.decode();
      const c = document.createElement("canvas");
      c.width = img.naturalWidth;
      c.height = img.naturalHeight;
      const ctx = c.getContext("2d");
      ctx.drawImage(img, 0, 0);
      const [x0, y0, x1, y1] = reg;
      const data = ctx.getImageData(x0, y0, x1 - x0, y1 - y0).data;
      const w = x1 - x0;
      const rows = [];
      for (let y = 0; y < y1 - y0; y++) {
        let ink = 0;
        for (let x = 0; x < w; x++) {
          const i = (y * w + x) * 4;
          if (data[i] + data[i + 1] + data[i + 2] > 330) ink++;
        }
        rows.push(ink);
      }
      // Group contiguous ink rows (gap <= 3) into bands.
      const bands = [];
      let start = -1;
      let gap = 0;
      for (let y = 0; y < rows.length; y++) {
        if (rows[y] > 4) {
          if (start < 0) start = y;
          gap = 0;
        } else if (start >= 0) {
          gap++;
          if (gap > 3) {
            bands.push([start + y0, y - gap + y0]);
            start = -1;
          }
        }
      }
      if (start >= 0) bands.push([start + y0, rows.length - 1 + y0]);
      return { label: lab, bands: bands.filter((b) => b[1] - b[0] > 3) };
    },
    [urlB64, region, label]
  );
}

const refB64 = Buffer.from(refs[0]).toString("base64");
const buildB64 = Buffer.from(
  await (await import("node:fs/promises")).readFile(
    "/home/victorious/work/webgrowthsite/.impeccable/review/desktop.png"
  )
).toString("base64");

const heroRegion = [100, 150, 650, 520];
const caseRegion = [100, 5800, 1340, 6400];

for (const [name, region] of [["HERO", heroRegion], ["CASE", caseRegion]]) {
  const r = await profile(refB64, region, name + " ref");
  const b = await profile(buildB64, region, name + " build");
  console.log("== " + name + " reference bands:");
  for (const [a, z] of r.bands) console.log(`   y${a}-${z} (h${z - a})`);
  console.log("== " + name + " build bands:");
  for (const [a, z] of b.bands) console.log(`   y${a}-${z} (h${z - a})`);
}
await browser.close();