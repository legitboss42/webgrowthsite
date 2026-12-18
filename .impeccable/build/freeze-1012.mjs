import { chromium } from "playwright";
import { fileURLToPath } from "node:url";
import path from "node:path";

// Freeze the approved mockups 10-12 (Geo/Niche template, Free Tools Hub,
// Academy Hub & Article) as full-page comps at 1440 width. The batch file
// opens on the geo view by default; click each page tab before capturing.
// Debug chrome (owner precedent: freeze-08 removed the floating inspector):
// the batch switcher bar and the floating inspector bar are not product UI.
const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, "../..");
const mockup =
  "file://" +
  path.join(
    repo,
    "_redesign-mockups/10-12-webgrowth-geo-tools-academy-redesign.html"
  );

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(mockup, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);

// Grab tab handles before removing the switcher bar; handles stay valid
// on detached nodes so the view can still be switched after stripping.
const tabHandles = {};
for (const view of ["tools", "academy"]) {
  const handle = await page.$(`.page-tab[data-view="${view}"]`);
  if (handle) tabHandles[view] = handle;
}

await page.evaluate(() => {
  document.querySelector(".batch-switcher-bar")?.remove();
  document.querySelector("aside.inspector-bar")?.remove();
});

for (const view of ["geo", "tools", "academy"]) {
  if (view !== "geo") {
    await tabHandles[view].evaluate((el) =>
      el.dispatchEvent(new MouseEvent("click", { bubbles: true }))
    );
    await page.waitForTimeout(300);
  }
  await page.evaluate(() =>
    document.querySelectorAll(".mockup-view").forEach((v) => {
      v.style.animation = "none";
    })
  );
  await page.waitForTimeout(1800); // let entrance motion settle
  const out = path.join(repo, `.impeccable/reference/${view}-1440-full.png`);
  await page.screenshot({ path: out, fullPage: true });
  const h = await page.evaluate(
    (id) => document.getElementById(id).scrollHeight,
    "view-" + view
  );
  console.log(`${view}: height ${h} -> ${out}`);
}

await browser.close();