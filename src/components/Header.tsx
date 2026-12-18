"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

type NavLink = {
  href: string;
  label: string;
  matchPrefix?: string;
};

/* Nav per the approved comp's shared header (mockup 04-06): seven links in
   comp order, no Dashboard (footer only). */
const primaryLinks: NavLink[] = [
  { href: "/services/", label: "Services", matchPrefix: "/services" },
  { href: "/services/ai-setup-for-businesses/", label: "AI Setup" },
  { href: "/portfolio/", label: "Case Studies", matchPrefix: "/portfolio" },
  { href: "/pricing/", label: "Pricing", matchPrefix: "/pricing" },
  { href: "/tools/", label: "Free Tools", matchPrefix: "/tools" },
  { href: "/blog/", label: "Academy", matchPrefix: "/blog" },
  { href: "/about/", label: "About", matchPrefix: "/about" },
];

function normalize(path: string) {
  const trimmed = path.replace(/\/+$/, "");
  return trimmed.length ? trimmed : "/";
}

/* The longest registered match owns the highlight, so /services/ai-setup-for-businesses
   lights AI Setup rather than Services. */
function activeLink(pathname: string) {
  const current = normalize(pathname);
  let best: { item: NavLink; length: number } | null = null;

  for (const item of primaryLinks) {
    const href = normalize(item.href);
    const prefix = item.matchPrefix ? normalize(item.matchPrefix) : href;
    const matches =
      current === href || (prefix !== "/" && current.startsWith(`${prefix}/`));
    if (!matches) continue;
    if (!best || prefix.length > best.length) {
      best = { item, length: prefix.length };
    }
  }

  return best ? best.item.href : null;
}

export default function Header() {
  const pathname = usePathname() || "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const activeHref = activeLink(pathname);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={[
        "fixed inset-x-0 top-0 z-50 border-b border-[#B89B62]/20 bg-[#05070A]/80 backdrop-blur-2xl transition-shadow duration-300",
        scrolled ? "shadow-[0_14px_38px_rgba(2,4,8,0.55)]" : "",
      ].join(" ")}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4 md:h-20">
          <Link
            href="/"
            className="flex shrink-0 items-center rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DEC48E]"
            aria-label="Web Growth home"
          >
            <Image
              src="/images/brand/web-growth-logo.webp"
              alt="Web Growth"
              width={220}
              height={48}
              sizes="(max-width: 768px) 150px, 186px"
              quality={75}
              className="h-8 w-auto md:h-9"
              priority
            />
          </Link>

          <nav
            className="hidden items-center gap-6 text-sm font-medium text-[#A9B4C6] lg:flex"
            aria-label="Primary navigation"
          >
            {primaryLinks.map((item) => {
              const active = activeHref === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={[
                    "group relative rounded-md px-1 py-2 transition-colors hover:text-[#F4F6F9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DEC48E]",
                    active ? "text-[#F4F6F9]" : "",
                  ].join(" ")}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={[
                      "absolute inset-x-1 -bottom-0.5 h-[2px] rounded-full bg-[#B89B62] transition-transform duration-200",
                      active
                        ? "scale-x-100 opacity-100"
                        : "scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100",
                    ].join(" ")}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/contact/"
              className="btn-gold hidden items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold sm:inline-flex"
            >
              Start a Review -&gt;
            </Link>

            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((current) => !current)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#B89B62]/30 bg-[#0D1E33]/80 text-[#F4F6F9] transition-colors hover:border-[#DEC48E]/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DEC48E] lg:hidden"
            >
              <span className="relative block h-4 w-5">
                <span
                  className={[
                    "absolute left-0 top-0 h-[2px] w-5 bg-current transition-transform duration-200",
                    menuOpen ? "translate-y-[7px] rotate-45" : "",
                  ].join(" ")}
                />
                <span
                  className={[
                    "absolute left-0 top-[7px] h-[2px] w-5 bg-current transition-opacity duration-200",
                    menuOpen ? "opacity-0" : "opacity-100",
                  ].join(" ")}
                />
                <span
                  className={[
                    "absolute left-0 top-[14px] h-[2px] w-5 bg-current transition-transform duration-200",
                    menuOpen ? "-translate-y-[7px] -rotate-45" : "",
                  ].join(" ")}
                />
              </span>
            </button>
          </div>
        </div>
      </div>

      <div
        id="mobile-navigation"
        aria-hidden={!menuOpen}
        className={[
          "overflow-hidden border-t border-[#B89B62]/20 bg-[#05070A]/95 backdrop-blur-2xl transition-all duration-200 lg:hidden",
          menuOpen ? "max-h-[32rem] opacity-100" : "max-h-0 opacity-0",
        ].join(" ")}
      >
        <nav aria-label="Mobile navigation" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-1.5 py-3 pb-6 text-sm">
          {primaryLinks.map((item) => {
            const active = activeHref === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                tabIndex={menuOpen ? 0 : -1}
                aria-current={active ? "page" : undefined}
                className={[
                  "block rounded-lg px-3 py-2.5 transition-colors hover:bg-[#132E4D]/50 hover:text-[#F4F6F9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DEC48E]",
                  active ? "text-[#F4F6F9]" : "text-[#A9B4C6]",
                ].join(" ")}
              >
                {item.label}
              </Link>
            );
          })}

          <div className="pt-3">
            <Link
              href="/contact/"
              tabIndex={menuOpen ? 0 : -1}
              className="btn-gold flex w-full items-center justify-center rounded-xl px-4 py-3 font-semibold"
            >
              Start a Review -&gt;
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}