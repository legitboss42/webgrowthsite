import { NextResponse, type NextRequest } from "next/server";

/**
 * Edge chokepoint for the internal consoles.
 *
 * This is defence in depth, not the authorisation boundary. Session cookies are
 * sealed with Node's `crypto` (see src/lib/secureCookie.ts), which cannot run on
 * the edge runtime, so this file cannot verify a session signature. What it does
 * instead is guarantee that a request reaching an admin path always carries at
 * least one session cookie — an anonymous scanner gets bounced here before any
 * page renders, and no future route can ship without a guard simply by forgetting
 * to call one.
 *
 * Real authorisation stays where it belongs: the per-route checks in
 * src/app/admin/whatsapp/auth.ts, src/app/admin/waitlist/auth.ts and
 * src/lib/dashboardSession.ts, which decrypt and verify the session properly.
 */

const SESSION_COOKIES = [
  "wg_webgrowth_session",
  "wg_google_auth",
  "wg_workspace_auth",
] as const;

/** Console prefixes that must never serve to an anonymous visitor. */
const CONSOLE_PREFIXES = ["/admin", "/dashboard"] as const;

function hasAnySessionCookie(request: NextRequest) {
  return SESSION_COOKIES.some((name) => Boolean(request.cookies.get(name)?.value));
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (!CONSOLE_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`))) {
    return NextResponse.next();
  }

  if (hasAnySessionCookie(request)) return NextResponse.next();

  // No session cookie at all: send the visitor to sign-in and remember where they
  // were headed. The destination page performs the authoritative check.
  const signIn = new URL("/sign-in/", request.url);
  signIn.searchParams.set("next", pathname);
  return NextResponse.redirect(signIn);
}

export const config = {
  matcher: ["/admin/:path*", "/dashboard/:path*"],
};
