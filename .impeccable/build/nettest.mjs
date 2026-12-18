import { chromium } from "playwright";
const b = await chromium.launch({ channel: "chrome" });
const p = await b.newPage();
try {
  const r = await p.goto("https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@700&display=swap", { timeout: 15000 });
  console.log("status", r.status());
  const t = await p.evaluate(() => document.body.innerText.slice(0, 200));
  console.log(t);
} catch (e) { console.log("ERR", e.message); }
await b.close();
