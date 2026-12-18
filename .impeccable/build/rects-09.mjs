import { chromium } from "playwright";
import { fileURLToPath } from "node:url";
import path from "node:path";

// Dump exact pixel rects of every region in mockup 09's service view at
// 1440 width, matching the frozen comp (inspector bar stripped, as in
// freeze-09). Output feeds regions.json pixelBoxes.
const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, "../..");
const mockup =
  "file://" +
  path.join(
    repo,
    "_redesign-mockups/07-09-webgrowth-about-faq-service-detail-redesign.html"
  );

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(mockup, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.click('.page-switch-btn[data-switch-page="service"]');
await page.waitForTimeout(300);
await page.evaluate(() => {
  document.getElementById("motionToggleBtn")?.closest(".fixed")?.remove();
});
await page.waitForTimeout(1200);

const rects = await page.evaluate(() => {
  const out = {};
  const grab = (key, el) => {
    if (!el) return;
    const r = el.getBoundingClientRect();
    out[key] = {
      x: Math.round(r.x + window.scrollX),
      y: Math.round(r.y + window.scrollY),
      w: Math.round(r.width),
      h: Math.round(r.height),
    };
  };
  const q = (sel) => document.querySelector(sel);
  const qa = (sel) => [...document.querySelectorAll(sel)];

  grab("header", q("header") || q("#page-service header"));
  grab("switcherCard", q("#page-service .studio-glass"));
  grab("switcherKicker", q("#page-service .font-mono"));
  grab("switcherSub", q("#page-service .font-mono")?.nextElementSibling);
  qa("#page-service .svc-switch-btn").forEach((b, i) =>
    grab("switchBtn" + i, b)
  );
  const page = q("#page-service");
  // breadcrumb
  grab(
    "breadcrumb",
    qa("#page-service a").find((a) => a.textContent.trim() === "Home")?.parentElement
  );
  grab("badgePill", q("#svcBadge") || qa("#page-service .rounded-full").find((e) => e.textContent.includes("RECURRING CARE")));
  grab("h1", q("#svcH1") || q("#page-service h1"));
  grab("lead", q("#svcLead") || q("#page-service h1")?.parentElement?.querySelector("p"));
  qa("#page-service button, #page-service a").forEach((b, i) => {
    const t = b.textContent.trim();
    if (/Get This Tech Setup|Start Testing Now|Book a|WhatsApp/i.test(t))
      grab("cta" + i, b);
  });
  grab("snapshotCard", q("#svcSnapshot") || qa("#page-service aside").find((e) => e.textContent.includes("Service Scope Snapshot")));
  grab("snapshotTitle", qa("#page-service *").find((e) => e.children.length === 0 && e.textContent.trim() === "Service Scope Snapshot"));
  // right-move section
  const sections = qa("#page-service section");
  sections.forEach((s, i) => {
    const h = s.querySelector("h2");
    grab(
      "sec" + i,
      s
    );
    out["secText" + i] = (h ? h.textContent.trim() : s.textContent.trim().slice(0, 60)).replace(/\s+/g, " ");
  });
  qa("#page-service h2").forEach((h, i) => grab("h2_" + i, h));
  // deliverables grid cards (6), ecosystem cards (3), right-move cards (2)
  const grids = qa("#page-service .grid");
  grids.forEach((g, gi) => {
    [...g.children].forEach((c, ci) => grab(`grid${gi}card${ci}`, c));
  });
  // faq items
  qa("#svcFaqList > div").forEach((d, i) => grab("faqItem" + i, d));
  grab("faqList", q("#svcFaqList"));
  // hero chips row + cta row
  const heroCol = q("#page-service h1")?.closest("div")?.parentElement;
  if (heroCol) {
    [...heroCol.querySelectorAll(":scope > *")].forEach((c, i) =>
      grab("heroChild" + i, c)
    );
  }
  grab("faqHeading", qa("#page-service h2").find((h) => h.textContent.includes("Common Questions")));
  grab("delivHeading", qa("#page-service h2").find((h) => h.textContent.includes("What Is Included")));
  grab("rightMoveHeading", qa("#page-service h2").find((h) => h.textContent.includes("Right Move")));
  grab("ecoHeading", qa("#page-service h2").find((h) => h.textContent.includes("Related Free Tool")));
  grab("ctaHeading", qa("#page-service h2").find((h) => h.textContent.includes("Ready to stop")));
  grab("ecoDivider", q("#page-service .gold-divider"));
  qa("#page-service h3").forEach((h, i) => grab("h3_" + i, h));
  grab("footer", q("footer"));
  return out;
});
console.log(JSON.stringify(rects, null, 1));
await browser.close();