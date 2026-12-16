# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Small and growing business owners, primarily in Nigeria (Lagos) and the United Kingdom, who need their website and daily operations (WhatsApp leads, bookings, follow-ups) to do real commercial work. They arrive from Google organic or direct traffic, are comparison-shopping for a website, SEO, or AI automation provider, and decide whether to send an enquiry.

## Product Purpose

Web Growth (webgrowth.info) is the marketing site and lead engine for a founder-led studio selling business website design, website redesign, technical SEO, speed optimization, business automation, practical AI setup, audits, and monthly maintenance. Success means a qualified visitor sends a review request or WhatsApp message, not vanity engagement.

## Positioning

Founder-led execution with honest proof only: live first-hand builds and platforms (J Luxe client rebuild, NOUN Compass, Blog-to-Social automation engine), human-approval guardrails on every AI workflow, full client ownership of domains, code, and accounts, and an explicit refusal of ranking guarantees, fake metrics, and lock-in. Anti-hype is the differentiator: the site states exclusions and boundaries where competitors promise magic.

## Operating Context

- Lead intake: `/contact/` written review form (Brevo email to admin, GA4 `generate_lead`), WhatsApp click-to-chat prefill, phone. Reply promise: within 24 hours, written observations first, scope and fixed pricing confirmed before work begins.
- Service pages end in a review/quote CTA; the tools calculator produces an illustrative estimate and hands off to contact with the chosen tier as a query param.
- Private surfaces: `/dashboard/`, `/sign-in/`, `/scheduler/` (TikTok scheduler), `/admin/*` are owner-only, noindex, excluded from sitemaps.
- Academy guides, free tools, and geo service hubs (Lagos, UK) feed organic acquisition.
- Analytics: GA4 property 521199748, Search Console sc-domain:webgrowth.info.

## Capabilities and Constraints

Confirmed:
- No official prices are listed anywhere on public pages. Visitors contact for price. The tools calculator shows estimates only, explicitly labeled illustrative, never approved pricing.
- Honest proof only: no fabricated metrics, guarantees, revenue claims, or testimonials. Portfolio items carry type labels (Client Build, In-House Platform, Live Automation System, Concept Preview).
- Zero em dashes and zero en dashes in all UI copy, headings, metadata, JSON-LD, markdown, and code comments. Ranges use "to".
- SSR-first: all H1-H3, cards, FAQs, pricing structure, and internal links must be in server-rendered HTML.
- Timeline truth: tier ranges 1-2 weeks (starter AI), 2-3 (Foundation), 3-5 (Growth), 5-8 (Platform). The former "48-hour launch" claim is retired.
- Stack: Next.js 15 App Router, React 18, Tailwind CSS 4, Vercel. GSAP and CSS for motion; framer-motion removed from public chrome.
- Build gates: `npm run build` (whatsapp tests, prepare-build, sitemap validation, next build), `eslint .`, `scripts/validate-seo.mjs`.

Open decisions: none material for the current build; `/victorious/` is a trimmed founder variant of About (owner confirmed).

## Brand Commitments

- Name: Web Growth. Founder: Victorious (Lagos, Nigeria; serves Nigeria, UK, international).
- Voice: direct, no fluff, no generic templates, no unverified claims. Practical over impressive.
- Owner-approved design contract: 14 mockups in `_redesign-mockups/` (gitignored). Obsidian/Navy/Gold palette, Plus Jakarta Sans display, Inter body, JetBrains Mono data. No robot visuals or AI cliches.
- Dashboard link lives only in the footer, never the header.
- Private routes get noindex/nofollow and sitemap exclusion.

## Evidence on Hand

- J Luxe Medical Aesthetics: real client rebuild, external live site (jluxemedicalaesthetics.com), qualitative case study only.
- NOUN Compass (nouncompass.me): live in-house platform, 2,582 indexed course codes (verified). "59 published student guides" figure must be re-verified before ship.
- Blog-to-Social automation engine: live internal system, human-approved distribution workflow.
- Six live free tools on `/tools/`; Academy guides on `/blog/`.
- Absences that must not be fabricated: client revenue results, ranking guarantees, testimonial quotes, AdSense income claims.

## Product Principles

1. The page proves the studio does the work: live builds, working tools, published methodology.
2. Estimates and demos are labeled as such; claims stay uninventable.
3. Every public page ends in one low-friction next step: written review request or WhatsApp.
4. Crawl-first: search engines and AI answer engines receive full content in SSR HTML.
5. Anti-hype is voice and structure: exclusions stated, boundaries explicit, no guaranteed outcomes.