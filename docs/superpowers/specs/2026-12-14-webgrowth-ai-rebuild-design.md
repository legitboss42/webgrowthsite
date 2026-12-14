# Web Growth AI Rebuild — Design Doc

Date: 2026-12-14
Status: Builder check complete; owner answers incorporated; pending owner approval

## Intent and why

Rebuild the webgrowth.info marketing site in place (Approach 1, chosen by owner) to reposition Web Growth as a **global AI set-up agency**: chatbots, AI agents, WhatsApp Business API, and local AI set-up, with website design, SEO, and business automation as supporting services.

The owner wants the site **very animated**, AI services **properly represented by motion**, imagery generated with **Google Flow**, and the site **ranking as soon as possible**. Current Search Console reality (Nov 15 – Dec 12): 1 click, 2,512 impressions, avg position 62.8; homepage 286 impressions at position 32; one blog post at 1,548 impressions. Existing SEO equity is small but real and must not regress.

## Goals

1. Global positioning: the site speaks to businesses anywhere, AI set-up first.
2. New AI service offering represented with dedicated, motion-driven pages.
3. Animation-forward design within a strict performance budget.
4. Fast ranking: preserve every existing URL and content block; add new pages with full on-page/structured-data treatment and internal links from existing high-impression pages.
5. AI-generated imagery via Google Flow, integrated into a repeatable image pipeline.

## Non-goals

- New domain, brand rename, or new codebase (explicitly rejected in approach selection).
- Redesigning `/admin`, `/dashboard`, `/connect`, or the Supabase-backed product layer — untouched.
- Rewriting blog article bodies (metadata/title refreshes allowed where useful).
- Paid acquisition.

## Anti-goals (failure conditions)

- Any animation that measurably hurts Core Web Vitals (LCP/CLS/INP).
- Losing or 404-ing any existing indexed URL.
- Shipping Framer Motion (banned by owner's stack rules).
- Generic "AI slop" visuals: stock-template look, purple gradients, or imagery that does not match the service being sold.

## Constraints

- **Stack:** Next.js App Router + Tailwind CSS on Vercel; Supabase where data is needed. Existing repo: `webgrowthsite/`.
- **Motion budget:** GSAP (+ ScrollTrigger) and lightweight CSS only. No Framer Motion. `prefers-reduced-motion` must produce a complete, non-broken static experience.
- **SEO continuity:** GSC lags ~2 days; validate with `scripts/validate-sitemap.mjs`, `scripts/validate-seo.mjs`, `scripts/submit-indexnow.mjs`. Existing `content/keyword-map.md` and `graphify-out/` graph must be consulted/updated.
- **Existing design tokens:** `globals.css` defines the "Growth Ledger" palette (paper/ink/ledger green/brass) and fonts (Fraunces display, Inter, IBM Plex Mono). Treat as brand DNA to evolve, not discard, unless the owner rejects it.
- **WhatsApp capability already exists server-side** (WhatsApp Cloud API env + `/whatsapp` feature + docs). The WhatsApp Business API service page can truthfully use the repo's own integration as proof of capability.
- **Image generation:** no AI image API access currently exists in the repo (existing scripts are procedural PowerShell/System.Drawing + Playwright screenshots). Google Flow requires owner-provided access — see Open items.

## Approaches considered

1. **Rebuild in place (chosen).** New design system + motion layer inside the existing repo; marketing pages rebuilt; product layer and all URLs preserved. Fastest to launch, zero SEO migration risk, one repo/pipeline. Trade-off: working around legacy marketing components (`ServicesClient`, `SolutionPageTemplateClient`, `ServiceDetailTemplateClient`, `ApprovedHomepage`, etc.).
2. Fresh codebase + swap at launch. Rejected: migration + redirect risk to the only real SEO equity, two codebases during transition.
3. Separate AI-agency site on a new domain. Rejected: owner said rebuild webgrowth; splits brand and SEO equity.

## What the rebuild touches (scope map)

- `src/app/page.tsx` + `src/components/home/*` — full homepage rebuild (AI-first).
- New routes: AI set-up hub + service pages (slugs proposed below).
- `src/app/services/*` — re-skin to new design system, keep URLs and content.
- Other marketing routes re-skinned: about, contact, pricing, portfolio, faq, local-business, ecommerce, website-build, website-design-lagos, website-design-united-kingdom, web-design-for-real-estate-lagos, hosting-offer, launch, tools (tool pages keep function), blog shell.
- `globals.css` — evolve tokens (add dark "AI" surface treatment, motion-safe keyframes), keep Ledger palette as the light-mode base.
- `src/components/StructuredData.tsx`, `lib/seo.ts`, sitemaps — extended for new pages.
- `scripts/` — new image-generation/optimization pipeline.
- Untouched: `src/app/admin`, `dashboard`, `connect`, `api` (except new public content), `scheduler`, Supabase schema, WhatsApp platform code.

## Information architecture (new)

Primary nav (proposed):

1. **AI Set-Up** (flagship hub) → `/ai-setup`
   - AI chatbots → `/services/ai-chatbot-setup`
   - AI agents → `/services/ai-agent-setup`
   - WhatsApp Business API → `/services/whatsapp-business-api-setup`
   - Local AI set-up → `/services/local-ai-setup`
2. **Services** (existing tree, re-skinned; existing pages keep URLs)
3. **Tools** (existing free tools — keep as lead magnets)
4. **Blog** (existing content)
5. **About / Contact**

Local/Lagos pages stay live and indexed (they carry impressions) but move out of primary nav; they get footer + contextual internal links. Homepage hero, nav, and CTAs lead with global AI set-up.

Each AI service page follows the existing `ServiceDetailTemplateClient` pattern where sensible (keeps schema/metadata conventions), but the hub `/ai-setup` gets the bespoke motion treatment.

## Motion direction (owner: "very animated")

- **Hero:** choreographed entrance — GSAP timeline, staggered headline reveal, ambient background motion (existing `HomeMotion.tsx`/`CodeRain.tsx` patterns are the baseline to evolve), one signature loop that expresses "AI working for the business".
- **Per-service motion signature:** each AI service page gets one distinct, reusable motion motif tied to what the service does (e.g., chatbot = message-thread assembly; agents = task chain hand-off; WhatsApp = conversation flow; local AI = on-device pulse). Motifs implemented as GSAP/CSS primitives in a shared library so pages stay consistent and cheap.
- **Scroll choreography:** section-level ScrollTrigger reveals with stagger; one hero-adjacent pinned moment max per page to protect INP.
- **Rules:** composite-only properties (transform/opacity), `will-change` used sparingly, all timelines gated behind a single `useReducedMotion` check, no layout-shifting animation, LCP element never animated in.
- Skills to use during build: `animate`, `choreograph`, `animation-performance`, `review-animations` (audit pass at the end).

## Design direction (builder's call, owner has no reference)

- Evolve Growth Ledger: keep paper/ink/ledger-green/brass for light surfaces; add a deep dark surface family (existing `--color-ink-ground` #0e1a14 base) for AI sections — dark = "machine", light = "business".
- Fraunces for display, Inter for UI — keep. Consider a tighter display scale for the global/premium feel.
- Skills to use: `impeccable` (design system + DESIGN.md capture), `ui-ux-pro-max` (palette/font verification), `emil-design-eng` (interaction polish), `mobile-native` (the audience is global but WhatsApp-heavy markets are mobile-first).
- Imagery: Google Flow–generated, on-brand (ledger palette, no stock-photo look), WebP, responsive, descriptive alt text. Fallback if Flow access is blocked: procedural/generative visuals consistent with the brand.

## Rank-fast plan (SEO)

1. **Zero URL churn:** every existing route keeps its path; re-skins are component-level.
2. **New pages with full treatment:** unique titles/descriptions from `content/keyword-map.md` (extend it with AI-service keywords during build), H1/H2 structure, FAQ sections, `Service`/`FAQPage`/`BreadcrumbList` schema, added to `sitemap-pages.xml`.
3. **Internal links:** high-impression existing pages (website-maintenance-plan post, homepage, /about) get contextual links into `/ai-setup` and AI service pages.
4. **Post-deploy:** run `validate-seo`, `validate-sitemap`, submit IndexNow, re-pull GSC after ~2 weeks; watch CTR on homepage (impressions exist, clicks don't — title/meta rewrite is the lever).
5. Skills to use: `seo-technical-auditor` (pre-launch audit), `webgrowth-organic-growth` + `seo-student-content` (keyword/copy strategy), `humanizer` (all public copy must not read AI-generated).

## Image pipeline (Google AI Studio / Flow)

Two paths, in order:

1. **API path (primary):** key in `.env.local` as `GEMINI_API_KEY` (gitignored). Pipeline script: prompt list per service/page → generate via Gemini image models → optimize (WebP, responsive sizes, compression budget) → place in `public/images/` with alt text and schema-friendly naming. Models: `gemini-3-pro-image` (hero), `gemini-3.1-flash-image`/`-lite` (bulk). Currently 429 quota-blocked (see Owner decisions #2); flips on once quota clears.
2. **Browser path (fallback, owner-directed):** when API quota blocks, generate images through Google Flow / AI Studio in a live browser using the owner's signed-in Chrome profile (chrome-profile browser tools), then download and process into the same pipeline (optimize → WebP → `public/images/` → alt text). Prompts still recorded per image for reproducibility.

Either path ships brand-consistent procedural placeholders until real images exist, so motion/layout are never blocked. Generated images follow the SEO standards section below.

## Phasing (ship sooner, rank sooner)

1. **P1 Design system + motion engine:** tokens, GSAP setup, reduced-motion gating, motion primitives library, DESIGN.md.
2. **P2 Homepage:** AI-first rebuild with choreographed hero. (Biggest CTR/impression lever.)
3. **P3 AI hub + 4 service pages:** routes, copy, schema, sitemap, internal links.
4. **P4 Re-skin remaining marketing templates** (services index, about, contact, pricing, portfolio, local pages, blog shell).
5. **P5 SEO/perf/audit pass + launch:** validate scripts, Lighthouse/CWV check, `review-animations` audit, `seo-technical-auditor` audit, GSC re-check cadence.

Phases 1–3 are the ranking-critical core and can ship before P4 completes.

## Owner decisions (resolved 2026-12-14)

1. **Content scope:** SEO-standard content for every service page. The service list may expand beyond the four named services to other AI services in high business demand — the final list is decided by keyword research (builder owns research, owner approves the list at P3 copy review). Every page ships with properly generated images that meet SEO standards (see pipeline below).
2. **Image generation access:** Google AI Studio API key provided by owner, stored in `.env.local` (gitignored, never committed). Verified: authenticates (HTTP 200, 70 models, 6 image-capable Gemini image models). **Blocked:** image generation currently returns 429 quota-exceeded on all tested image models — owner must check plan/billing at aistudio.google.com. Pipeline targets `gemini-3-pro-image` (hero/key images) and `gemini-3.1-flash-image`/`-lite` (bulk). Brand-consistent procedural placeholders ship until quota is fixed.
3. **Pricing:** no pricing displayed on AI service pages. Quote-driven CTA ("contact us for a quote") on every AI page. Pricing page itself is not restructured for AI services in this rebuild.
4. **Tagline:** owner approved a new global AI-first tagline replacing the existing positioning line. SEO standard (keyword-bearing where natural, no stuffing). Builder drafts 3 options during P2 copywriting; owner picks.

## SEO standards for generated images (applies to all AI imagery)

- WebP format, responsive sizes (srcset), lazy-loaded below the fold, LCP hero images preloaded and never lazy.
- Descriptive kebab-case filenames encoding the subject (e.g. `ai-chatbot-setup-hero.webp`), unique alt text per image describing the actual visual.
- Compressed to budget (hero < 150KB, secondary < 80KB target); no image over 200KB.
- Generated to match the Growth Ledger palette and service being represented — no stock-photo look, no text baked into images (text belongs in HTML for SEO).
- `ImageObject` schema on hero images; images referenced from `sitemap`-visible pages only.
- Skills to use: `seo-technical-auditor` (image audit checklist), `humanizer` (alt text must read naturally).

## Left to the builder

- Component architecture for the new marketing layer (evolve vs replace per template).
- Exact GSAP timelines, stagger values, and per-service motifs.
- Palette refinements within the Ledger DNA.
- All public copy (subject to `humanizer` pass and owner review).