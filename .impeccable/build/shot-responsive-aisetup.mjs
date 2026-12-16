import { chromium } from "playwright";

// Responsive gate: desktop.png (1440 wide, full page) and mobile.png
// (390 wide, full page) into .impeccable/review/. Settle entrance motion
// before capturing so nothing reads mid-animation.
const URL = "http://127.0.0.1:3111/services/ai-setup-for-businesses";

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
  await page.goto(URL, { waitUntil: "networkidle" });
  await settle(page);
  await page.screenshot({ path: ".impeccable/review/desktop.png", fullPage: true });
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  console.log("desktop doc height:", h);
  await page.close();
}

// Mobile: 390 wide, full page.
{
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(URL, { waitUntil: "networkidle" });
  await settle(page);
  await page.screenshot({ path: ".impeccable/review/mobile.png", fullPage: true });
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  console.log("mobile doc height:", h);
  await page.close();
}

await browser.close();
