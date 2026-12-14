# Design: Web Growth Client Acquisition (Inbound Machine)

Date: 2026-12-11
Status: approach approved by user ("can you run all three now one by one?")

## Intent & why

Web Growth (webgrowth.info) has zero paying clients and zero pipeline. Site is technically live but invisible: 0 organic clicks, sitemap 0/86 indexed, rankings positions 30–80, 213 GA4 users (mostly direct/none), ~5s engagement, 88% bounce. User wants paying clients from **all service and e-commerce businesses** (broad, no location limit), is willing to work unlimited hours once projects exist, has no revenue deadline, and rejects cold outreach entirely (inbound-only rule).

## Goals

- First paying client via inbound channels (GBP, free tools, SEO, site fixes).
- Fix the discovery layer so every channel stops leaking (indexing).
- Repeatable lead flow, not a one-off.

## Non-goals

- Cold outreach / prospect lists / cold email (explicitly rejected; Dec 7 pitches were the last).
- Location-limited local-only strategy (target is all service + e-commerce businesses).
- NOUN Compass work (separate pillar, 20%).

## Anti-goals

- Anything that misrepresents the business (fake hours, fake photos, fake reviews).
- Channels tried before that produced nothing — re-suggesting them without new evidence.

## Constraints

- Inbound-only lead generation (binding user rule).
- GBP account is live and logged in via browser; photos require real assets only the user has.
- Vercel deploy from git main; PR-based workflow.
- Analytics key at `~/Downloads/mr-web-ai-ecosystem-016ca9d71808.json` — never commit or print. Do not touch GA4 property 509131440.

## Approaches considered

- **A. Foundation-first**: fix indexing + GBP + contact conversion, then SEO content compounding. Slowest start, most durable. Prerequisite for everything.
- **B. Distribution-first**: launch the 6 free tools (directories, Product Hunt, communities). Fastest qualified traffic; leaks while indexing is broken.
- **C. Offer-first**: productized pricing ladder, public teardowns as proof, booking-flow contact page. Best close-rate; worthless with no traffic.

**Chosen (user):** run all three, one by one: A → B → C. A is the spine (indexing blocks discovery); B runs alongside A's fixes because tools are the only channel that can produce qualified traffic before SEO compounds; C lands in week 2 once traffic exists.

## Workstreams

### A. Foundation (week 1)
1. Diagnose 0/86 indexing: robots.txt, sitemap.xml structure/format, X-Robots-Tag headers, GSC coverage report, manual URL inspection of key pages.
2. Fix whatever the diagnosis finds; resubmit sitemap; request indexing on key pages.
3. GBP: add services list (from real offers), draft + schedule posts (real content), tell user exactly which photos to upload (no fakes).
4. Contact page conversion: reduce friction, clear next step, WhatsApp option.

### B. Tool distribution (week 1–2)
1. Prepare launch kit: Product Hunt copy, directory submission list (free-tool directories, Next.js showcases, Nigerian business communities), short posts.
2. Submit where accounts allow; hand user account-gated steps ready-to-paste.
3. Cross-link tools ↔ service pages ↔ articles internally.

### C. Offer & proof (week 2)
1. Productized pricing ladder on /pricing/ (audit → build → retainer) with real prices.
2. Public teardown series: unsolicited redesign demos of real site types, published as case studies (inbound-safe: published, never sent as pitches).
3. Task-4 article "How to Audit Your Business Website for Revenue Leaks" doubles as proof + SEO entry.

## What's left to the builder (me)

- All diagnosis, code fixes, content writing, GBP text/services/posts, launch copy, teardown production.
- Verification: build passes, pages indexed in GSC, CTA clicks measurable (GA4 events on tool-result CTAs).

## User-dependent items

- GBP photos (real images), any account signups (Product Hunt, directories), final pricing numbers for the ladder.

## Success measure

- Sitemap indexed > 50/86 within 2 weeks.
- First inbound lead contact within 4–8 weeks; first paid project after.