import { chromium } from "playwright";

// Confirm: can headless Chrome load a Google Fonts css2 face and have the
// font file actually load (gstatic reachable)? This is what the engine's
// font-match availability probe depends on.
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage();
const requests = [];
page.on("request", (r) => requests.push(r.url()));
page.on("requestfailed", (r) =>
  console.log("FAILED:", r.url().slice(0, 90), "-", r.failure()?.errorText)
);
await page.setContent(
  `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@700&display=swap">
   <div id="probe" style="font-family:'Plus Jakarta Sans';font-weight:700">Hamburgevons</div>`,
  { waitUntil: "networkidle" }
).catch((e) => console.log("setContent err:", e.message));
const status = await page.evaluate(async () => {
  await document.fonts.ready;
  const loaded = [...document.fonts].map((f) => `${f.family} ${f.weight} ${f.status}`);
  const probe = document.getElementById("probe");
  return { loaded, probeWidth: probe.getBoundingClientRect().width };
});
console.log(JSON.stringify(status, null, 1));
console.log("gstatic requests seen:", requests.filter((u) => u.includes("gstatic")).length);
console.log("css requests seen:", requests.filter((u) => u.includes("googleapis")).length);
await browser.close();