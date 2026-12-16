import { chromium } from "playwright";

// Decisive: render the comp HTML with Google Fonts blocked and with fonts
// allowed; pixel-diff each against the frozen reference PNG to identify the
// font state the reference was captured in.
const COMP = "file:///home/victorious/work/webgrowthsite/_redesign-mockups/01-webgrowth-homepage-redesign.html";
const REF = "http://127.0.0.1:3199/1440x900-full.png";

const browser = await chromium.launch({ channel: "chrome" });

async function shot(blockFonts) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  if (blockFonts) {
    await context.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.abort());
  }
  const page = await context.newPage();
  await page.goto(COMP, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(600);
  const buf = await page.screenshot({ fullPage: true });
  const h = await page.evaluate(() => document.body.scrollHeight);
  await context.close();
  return { buf, h };
}

const refBuf = await (await fetch(REF)).arrayBuffer();

async function diffRatio(a, b) {
  // Compare via canvas in a blank page (data URLs avoid tainting).
  const page = await browser.newPage();
  const ratio = await page.evaluate(async ([aB64, bB64]) => {
    const load = (b64) =>
      new Promise((res) => {
        const i = new Image();
        i.onload = () => res(i);
        i.src = "data:image/png;base64," + b64;
      });
    const [ia, ib] = await Promise.all([load(aB64), load(bB64)]);
    const w = Math.max(ia.width, ib.width);
    const h = Math.max(ia.height, ib.height);
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const ctx = c.getContext("2d");
    ctx.drawImage(ia, 0, 0);
    const da = ctx.getImageData(0, 0, ia.width, ia.height).data;
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(ib, 0, 0);
    const db = ctx.getImageData(0, 0, ib.width, ib.height).data;
    let diff = 0;
    let total = 0;
    const n = Math.min(da.length, db.length);
    for (let i = 0; i < n; i += 4) {
      total++;
      if (Math.abs(da[i] - db[i]) > 24 || Math.abs(da[i + 1] - db[i + 1]) > 24 || Math.abs(da[i + 2] - db[i + 2]) > 24) diff++;
    }
    return { ratio: diff / total, w, h };
  }, [a.toString("base64"), b.toString("base64")]);
  await page.close();
  return ratio;
}

const toB64 = (buf) => Buffer.from(buf).toString("base64");
const refB64 = toB64(Buffer.from(refBuf));

const blocked = await shot(true);
console.log("comp w/ fonts blocked: height", blocked.h);
console.log("diff vs ref:", JSON.stringify(await diffRatio(blocked.buf, Buffer.from(refBuf))));

const loaded = await shot(false);
console.log("comp w/ fonts loaded: height", loaded.h);
console.log("diff vs ref:", JSON.stringify(await diffRatio(loaded.buf, Buffer.from(refBuf))));

await browser.close();