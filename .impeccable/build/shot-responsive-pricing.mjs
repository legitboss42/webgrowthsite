import { chromium } from "playwright";

// Responsive gate for the pricing page: desktop.png (1440 wide, full page)
// and mobile.png (390 wide, full page) into .impeccable/review/. Settle
// entrance motion before capturing so nothing reads mid-animation. Also
// probes 1280 and 1600 desktop widths for first-viewport integrity and
// 390 for horizontal overflow.
const URL = "http://127.0.0.1:3111/pricing/";

const browser = await chromium.launch({ channel: "chrome" });

async function settle(page) {
  await page.waitForTimeout(2500);
  await page.evaluate(() => document.querySelector("nextjs-portal")?.remove());
  await page.evaluate(() => {
    const style = document.createElement("style");
    style.textContent = ".wg-reveal { transition: none !important; }";
    document.head.appendChild(style);
    document.querySelectorAll(".wg-reveal").forEach((el) =>
      el.classList.add("is-visible"),
    );
  });
  await page.waitForTimeout(150);
}

// Desktop: 1440 wide, full page.
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(URL, { waitUntil: "load", timeout: 60000 });
  await settle(page);
  await page.screenshot({ path: ".impeccable/review/desktop.png", fullPage: true });
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  console.log("desktop doc height:", h);
  await page.close();
}

// Width probes: 1280 and 1600, first viewport only.
for (const width of [1280, 1600]) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  await page.goto(URL, { waitUntil: "load", timeout: 60000 });
  await settle(page);
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  const h1 = await page.$eval("h1", (el) => {
    const r = el.getBoundingClientRect();
    return { w: Math.round(r.width), h: Math.round(r.height) };
  });
  console.log(`probe ${width}: h-overflow=${overflow} h1=${JSON.stringify(h1)}`);
  await page.close();
}

// Mobile: 390 wide, full page, with overflow probe.
{
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(URL, { waitUntil: "load", timeout: 60000 });
  await settle(page);
  await page.screenshot({ path: ".impeccable/review/mobile.png", fullPage: true });
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  console.log("mobile doc height:", h, "h-overflow:", overflow);
  await page.close();
}

await browser.close();
