import assert from "node:assert/strict";
import { describe, it } from "node:test";

import robots from "./robots";

/**
 * The admin console must never be offered to crawlers. /dashboard/ and /internal/
 * were already disallowed; /admin/ was the gap that let scanners discover the
 * WhatsApp console by crawling. These assertions keep it closed.
 */
describe("robots", () => {
  const rules = robots().rules as Array<{ userAgent: string; allow?: string; disallow?: string[] }>;
  const wildcard = rules.find((rule) => rule.userAgent === "*");

  it("has a wildcard rule", () => {
    assert.ok(wildcard, "expected a userAgent:'*' rule");
  });

  it("disallows every internal console prefix", () => {
    const disallowed = wildcard?.disallow ?? [];
    for (const prefix of ["/admin/", "/dashboard/", "/internal/", "/api/", "/scheduler/admin/"]) {
      assert.ok(disallowed.includes(prefix), `expected robots to disallow ${prefix}`);
    }
  });

  it("still allows the public scheduler landing page", () => {
    const disallowed = wildcard?.disallow ?? [];
    // /scheduler/admin/ is blocked but the marketing landing page must stay crawlable.
    assert.ok(!disallowed.includes("/scheduler/"), "the public /scheduler/ landing page must stay indexable");
    assert.ok(!disallowed.includes("/admin"), "exact-match /admin should not be listed separately from /admin/");
  });

  it("keeps the sitemap reference", () => {
    assert.equal(robots().sitemap, "https://webgrowth.info/sitemap-index.xml");
  });
});
