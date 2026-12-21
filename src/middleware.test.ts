import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { middleware } from "./middleware";
import type { NextRequest } from "next/server";

/**
 * The edge gate is a presence check, not an authorisation check. These tests pin
 * down the two behaviours that matter: anonymous visitors are bounced off console
 * paths, and everything else passes through untouched.
 */

function makeRequest(pathname: string, cookies: Record<string, string> = {}): NextRequest {
  const url = new URL(pathname, "https://webgrowth.info");
  const request = { nextUrl: url, url: url.toString(), cookies: { get: (name: string) => (cookies[name] ? { name, value: cookies[name] } : undefined) } } as unknown as NextRequest;
  return request;
}

function isRedirect(response: Response) {
  return response.status >= 300 && response.status < 400;
}

describe("middleware console gate", () => {
  it("redirects an anonymous visitor away from /admin", () => {
    const res = middleware(makeRequest("/admin/whatsapp/contacts"));
    assert.ok(isRedirect(res), "expected a redirect for an anonymous admin request");
    const location = res.headers.get("location") ?? "";
    assert.match(location, /^https:\/\/webgrowth\.info\/sign-in\//);
    assert.match(location, /next=/, "should preserve the intended destination");
  });

  it("redirects an anonymous visitor away from /dashboard", () => {
    const res = middleware(makeRequest("/dashboard/whatsapp"));
    assert.ok(isRedirect(res));
  });

  it("lets a request with a session cookie through to the real guard", () => {
    const res = middleware(makeRequest("/admin/whatsapp/contacts", { wg_webgrowth_session: "sealed" }));
    assert.equal(res.status, 200, "middleware must not block authenticated-looking requests");
  });

  it("accepts any of the three session cookies", () => {
    for (const name of ["wg_webgrowth_session", "wg_google_auth", "wg_workspace_auth"]) {
      const res = middleware(makeRequest("/admin/whatsapp/", { [name]: "sealed" }));
      assert.equal(res.status, 200, `${name} should count as a session cookie`);
    }
  });

  it("never touches public marketing routes", () => {
    for (const path of ["/", "/pricing", "/scheduler/", "/blog/some-post", "/tools/ad-sense-checker"]) {
      const res = middleware(makeRequest(path));
      assert.equal(res.status, 200, `${path} must pass through untouched`);
    }
  });

  it("does not treat /adminfoo as an admin path", () => {
    // Prefix matching must be segment-aware so a public route is never swallowed.
    const res = middleware(makeRequest("/administrators-guide"));
    assert.equal(res.status, 200);
  });

  it("scopes the matcher to console paths only", async () => {
    const mod = await import("./middleware");
    assert.deepEqual((mod.config as { matcher: string[] }).matcher, ["/admin/:path*", "/dashboard/:path*"]);
  });
});
