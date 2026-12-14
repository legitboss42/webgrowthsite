# Web Growth AI Rebuild — P1–P3 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild webgrowth.info's marketing layer in place around a global AI set-up agency positioning: new design system + motion engine, AI-first homepage, `/ai-setup/` hub, and AI service pages — all SEO-complete, animation-forward, and rank-ready.

**Architecture:** In-place rebuild of the Next.js App Router marketing layer. New shared motion engine (GSAP + ScrollTrigger, reduced-motion gated) and additive design tokens in `globals.css`; new pages follow the existing config-driven service pattern (`newServiceConfigs.ts` + per-service `page.tsx` + `StructuredData` schema + `TrackedLink` CTAs). Product layer (`admin`, `dashboard`, `connect`, `scheduler`, WhatsApp platform code) untouched; every existing URL preserved.

**Tech Stack:** Next.js 15 (App Router), React 18, Tailwind CSS 4, GSAP 3.14 (+ ScrollTrigger), TypeScript, sharp (image optimization), node/tsx test runner (`tsx --test`, `node --test`), Google AI Studio API (image generation; key in `.env.local` as `GEMINI_API_KEY`), Flow browser fallback (owner's signed-in Chrome profile).

**Spec:** `docs/superpowers/specs/2026-12-14-webgrowth-ai-rebuild-design.md`

**Scope:** Phases P1–P3 only. P4 (re-skin remaining templates) and P5 (launch audits) get separate plans after the owner review gate at end of P3.

## Global Constraints

- Motion: GSAP + lightweight CSS only. **No Framer Motion in any new code.** Task 6 migrates the only existing usage (`src/components/Header.tsx`) and removes the dependency.
- `prefers-reduced-motion: reduce` must produce a complete, non-broken static experience (no element stuck at opacity 0).
- LCP hero image: preloaded via `next/image priority`, never animated in from opacity 0 or transformed. Image budgets: hero < 150KB, secondary < 80KB, none > 200KB; WebP; kebab-case filenames; unique descriptive alt text; no text baked into images.
- Design tokens: **additive only** in `globals.css`. Never re-point or change existing Growth Ledger token values.
- All new routes registered in `src/lib/route-governance.json` as `INDEX` + `sitemap: true`; paths carry trailing slashes (e.g. `/ai-setup/`).
- No pricing on AI pages. Quote CTA on every AI page: `/contact?service=<serviceParam>` via `TrackedLink`.
- Product layer untouched: `src/app/admin`, `dashboard`, `connect`, `scheduler`, WhatsApp platform code, Supabase schema.
- Existing URLs and blog content preserved; re-skins are component-level.
- `.env.local` (holds `GEMINI_API_KEY`) never committed; `.gitignore` already covers `.env*`.
- Copy must not read AI-generated (humanizer pass in Task 12); claims evidence-safe (no invented results).
- Commits: one per task, repo style (`feat:`, `SEO:`, `content:`, `motion:`, `refactor:`). After code changes run `graphify update .` in the repo root.
- Verification commands run from `webgrowthsite/`: `npm run build`, `npm run lint`, `npm run seo:validate`, `node scripts/validate-sitemap.mjs`, `node --test <file>`, `npx tsx --test <file>`.

## Review Focus

1. Reduced-motion user sees a blank or half-visible homepage hero (elements left at opacity 0) → pinned by Task 1 tests + Task 8 verification step.
2. New routes missing from governance/sitemap → invisible to Google → pinned by Task 5 test + Task 12 `validate-sitemap` run.
3. Generated hero images over budget or shipped unoptimized → CWV regression on the page Google sees first → pinned by Task 4 budget tests + Task 12 Lighthouse check.
4. Additive token edits silently restyle existing pages (token collision) → pinned by Task 2 token-diff check + build.
5. AI service config fails the quality gate or rendered FAQs diverge from FAQPage schema → pinned by Task 10 consistency test.
6. Trailing-slash mismatch makes internal links 404 (repo has prior slash bugs) → pinned by Task 12 `seo:validate` + existing `fix-internal-link-slashes` conventions.

---

### Task 1: Motion engine foundation

**Files:**
- Create: `src/lib/motion/reducedMotion.ts`
- Create: `src/lib/motion/reveal.ts`
- Create: `src/components/motion/RevealSection.tsx`
- Create: `src/lib/motion/reducedMotion.test.ts`
- Create: `src/lib/motion/reveal.test.ts`
- Modify: `package.json` (add `"test:motion": "tsx --test src/lib/motion/*.test.ts"`)

**Interfaces:**
- Produces (used by Tasks 3, 7, 8, 9, 10):
  - `isReducedMotion(): boolean` — reads `window.matchMedia("(prefers-reduced-motion: reduce)").matches`; returns `false` when `window` is undefined (SSR-safe).
  - `shouldAnimate(prefersReduced: boolean): boolean` — pure; returns `!prefersReduced`.
  - `REVEAL_CLASS = "wg-reveal"`, `REVEAL_READY_CLASS = "wg-reveal-ready"` — CSS contract: `[data-reveal]` starts hidden (opacity 0, `translateY(24px)`); ready class restores visibility for reduced-motion and no-JS.
  - `buildRevealVars(index: number): { autoAlpha: 1; y: 0; duration: 0.52; ease: "power3.out"; delay: number }` — pure; `delay = index * 0.06`.
  - `RevealSection` component: props `{ as?: "section" | "div" | "article"; className?: string; children: ReactNode; stagger?: boolean }`. Client component; on mount registers a `gsap.context`, animates `[data-reveal]` children with `buildRevealVars`, kills context on unmount. When `isReducedMotion()` is true it adds `REVEAL_READY_CLASS` immediately and animates nothing.

- [ ] **Step 1: Write failing tests**

`src/lib/motion/reducedMotion.test.ts`:
```ts
import assert from "node:assert/strict";
import test from "node:test";
import { shouldAnimate } from "./reducedMotion";

test("shouldAnimate is false when reduced motion preferred", () => {
  assert.equal(shouldAnimate(true), false);
});
test("shouldAnimate is true otherwise", () => {
  assert.equal(shouldAnimate(false), true);
});
```

`src/lib/motion/reveal.test.ts`:
```ts
import assert from "node:assert/strict";
import test from "node:test";
import { buildRevealVars, REVEAL_CLASS, REVEAL_READY_CLASS } from "./reveal";

test("reveal vars animate to visible with staggered delay", () => {
  const vars = buildRevealVars(2);
  assert.equal(vars.autoAlpha, 1);
  assert.equal(vars.y, 0);
  assert.equal(vars.duration, 0.52);
  assert.equal(vars.delay, 0.12);
});
test("class contract constants are stable", () => {
  assert.equal(REVEAL_CLASS, "wg-reveal");
  assert.equal(REVEAL_READY_CLASS, "wg-reveal-ready");
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npx tsx --test src/lib/motion/*.test.ts`
Expected: FAIL — module not found.

- [ ] **Step 3: Implement the modules**

`reducedMotion.ts` and `reveal.ts` export exactly per Interfaces. `RevealSection.tsx`: `"use client"`; renders `createElement(as ?? "section", { className, ref }, children)`; inside `useEffect`: if `isReducedMotion()` add ready class to root and return; else `gsap.context(() => { ScrollTrigger.batch('[data-reveal]', { start: "top 85%", onEnter: batch => gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.52, ease: "power3.out", stagger: 0.06 }) }) }, root)`; cleanup kills context and removes ScrollTriggers. Children marked with `data-reveal` attribute.

- [ ] **Step 4: Add CSS contract to `globals.css` (additive)**

Append: `[data-reveal] { opacity: 0; transform: translateY(24px); }`, `.wg-reveal-ready [data-reveal] { opacity: 1; transform: none; }`, and `@media (prefers-reduced-motion: reduce) { [data-reveal] { opacity: 1; transform: none; } }`.

- [ ] **Step 5: Run tests, lint, build**

Run: `npm run test:motion && npm run lint && npm run build`
Expected: tests PASS, lint clean, build succeeds.

- [ ] **Step 6: Commit**

```bash
git add src/lib/motion src/components/motion src/app/globals.css package.json
git commit -m "feat: shared motion engine foundation with reduced-motion gating"
```

---

### Task 2: Design tokens (AI surfaces) + DESIGN.md

**Files:**
- Modify: `src/app/globals.css` (append-only section)
- Create: `DESIGN.md` (repo root; capture conventions per `impeccable` skill)

**Interfaces:**
- Produces (used by Tasks 7–10): tokens `--color-ai-ground` (base, derived from existing `--color-ink-ground` #0e1a14), `--color-ai-surface`, `--color-ai-surface-raised`, `--color-ai-ink`, `--color-ai-ink-soft`, `--color-ai-accent` (derived from `--color-ledger-bright` #1c7a54), `--color-ai-accent-tint`. Utility classes `.ai-surface` (dark section bg + text colors), `.ai-surface-raised` (card on dark). Keyframes `wg-pulse`, `wg-flow` (transform/opacity only).

- [ ] **Step 1: Record current token values**

Run: `grep -n "color-ink-ground\|color-ledger-bright\|color-paper:" src/app/globals.css`
Note exact values (#0e1a14, #1c7a54, #eff1ec) — Step 4 verifies they are unchanged.

- [ ] **Step 2: Append additive token block + utilities + keyframes to `globals.css`**

Append the six `--color-ai-*` tokens inside the existing `@theme` block; append `.ai-surface`, `.ai-surface-raised`, and the two keyframes outside it. Do not modify or re-point any existing token.

- [ ] **Step 3: Write `DESIGN.md`**

Under 150 lines: palette DNA (Growth Ledger paper/ink/ledger/brass + AI dark family with exact hex), type scale (Fraunces display, Inter UI, IBM Plex Mono accents), motion principles (composite-only properties, one pinned moment max per page, stagger 0.06s, ease power3.out, reduced-motion contract), image rules (budgets, alt text, no text in images), component conventions (RevealSection, ServiceMotif, TrackedLink CTAs).

- [ ] **Step 4: Verify no existing tokens changed**

Run: `grep -n "color-ink-ground\|color-ledger-bright\|color-paper:" src/app/globals.css`
Expected: identical values to Step 1. Then `npm run build` — succeeds.

- [ ] **Step 5: Commit**

```bash
git add src/app/globals.css DESIGN.md
git commit -m "feat: AI dark surface tokens and design system doc (additive only)"
```

---

### Task 3: Per-service motion motifs

**Files:**
- Create: `src/lib/motion/motifs.ts`
- Create: `src/lib/motion/motifs.test.ts`
- Create: `src/components/motion/ServiceMotif.tsx`

**Interfaces:**
- Produces (used by Tasks 7, 9, 10):
  - `MOTIF_NAMES = ["ambient-hero", "chat-thread", "agent-chain", "whatsapp-flow", "local-pulse"] as const`; type `MotifName`.
  - `MotifStep = { selector: string; from: Record<string, number | string>; to: Record<string, number | string>; duration: number; delay: number; ease: string; loop?: boolean }`
  - `buildMotif(name: MotifName): { name: MotifName; steps: MotifStep[]; staticState: Record<string, number | string>[] }` — pure; `staticState[i]` is the fully-visible end state of `steps[i]` (reduced-motion fallback).
  - `ServiceMotif` component: props `{ name: MotifName; className?: string }`. Client; renders the motif DOM (chat bubbles / chain nodes / message flow / device pulse — abstract, on-brand, no stock imagery); animates steps via `gsap.context` when `isReducedMotion()` is false, otherwise applies `staticState` immediately. Loops only when `loop: true`; paused when off-screen (ScrollTrigger `onToggle`).

- [ ] **Step 1: Write failing tests** (`src/lib/motion/motifs.test.ts`)

```ts
import assert from "node:assert/strict";
import test from "node:test";
import { MOTIF_NAMES, buildMotif } from "./motifs";

const ANIMATABLE = new Set(["autoAlpha", "opacity", "x", "y", "scale", "rotate", "xPercent", "yPercent", "blur"]);

test("every motif builds a non-empty timeline", () => {
  for (const name of MOTIF_NAMES) {
    const motif = buildMotif(name);
    assert.ok(motif.steps.length > 0, `${name} has steps`);
    assert.equal(motif.staticState.length, motif.steps.length);
  }
});
test("motif steps only animate composite-safe properties", () => {
  for (const name of MOTIF_NAMES) {
    for (const step of buildMotif(name).steps) {
      for (const key of Object.keys(step.from).concat(Object.keys(step.to))) {
        assert.ok(ANIMATABLE.has(key), `${name} animates disallowed prop ${key}`);
      }
      assert.ok(step.duration > 0 && step.duration <= 6);
    }
  }
});
test("staticState equals the to-state of each step", () => {
  for (const name of MOTIF_NAMES) {
    const motif = buildMotif(name);
    motif.steps.forEach((step, i) => {
      for (const [k, v] of Object.entries(step.to)) {
        assert.equal(motif.staticState[i][k], v);
      }
    });
  }
});
```

- [ ] **Step 2: Run to verify failure**

Run: `npm run test:motion` — Expected: FAIL (module not found).

- [ ] **Step 3: Implement `motifs.ts`**

Five builders. Step counts: ambient-hero 6–8 (staggered reveal + one slow loop), chat-thread 5 (bubbles assemble in sequence), agent-chain 5 (nodes hand off left→right), whatsapp-flow 5 (bubble → reply → action), local-pulse 4 (device node pulses outward, loop). Only ANIMATABLE props; durations 0.4–2.4s; `ease: "power3.out"` unless looping (`"sine.inOut"`).

- [ ] **Step 4: Implement `ServiceMotif.tsx`**

Per Interfaces. Each motif's DOM: 3–7 abstract elements with `data-motif-node` attributes and `data-motif-step` indices matching `steps[i]`. Reduced motion: apply `staticState` via inline styles, no gsap.

- [ ] **Step 5: Run tests, lint, build**

Run: `npm run test:motion && npm run lint && npm run build` — Expected: PASS, clean, succeeds.

- [ ] **Step 6: Commit**

```bash
git add src/lib/motion src/components/motion package.json
git commit -m "feat: per-service motion motifs with reduced-motion static states"
```

---

### Task 4: Image pipeline (prompt registry, Flow browser generation, optimizer, placeholders)

**Files:**
- Create: `content/ai-image-prompts.json`
- Create: `scripts/lib/ai-image-optimize.mjs`
- Create: `scripts/lib/ai-image-optimize.test.mjs`
- Create: `scripts/generate-ai-images.mjs`
- Modify: `package.json` (add `"test:images": "node --test scripts/lib/*.test.mjs"`)

**Interfaces:**
- Produces (used by Tasks 7, 9, 10):
  - `content/ai-image-prompts.json`: `{ "images": [ { "id": string, "page": string, "role": "hero" | "secondary", "filename": string (kebab-case, no extension), "alt": string, "prompt": string, "status": "pending" | "generated" } ] }`. Seed six heroes: `homepage-hero`, `ai-setup-hub-hero`, `ai-chatbot-setup-hero`, `ai-agent-setup-hero`, `whatsapp-business-api-hero`, `local-ai-setup-hero`.
  - `scripts/lib/ai-image-optimize.mjs`: `optimizeImage(input: Buffer, role: "hero" | "secondary"): Promise<{ webp: Buffer; width: number; height: number }>` — sharp: resize to max 1600px wide (hero) / 1000px (secondary), WebP quality ladder 75 → 60 → 50 → 42 until within budget (hero ≤ 150KB, secondary ≤ 80KB; hard-fail > 200KB naming the role budget); plus `budgetFor(role): number`.
  - `scripts/generate-ai-images.mjs` CLI: `node scripts/generate-ai-images.mjs --print-prompts [--id <id>]` (prints prompt + target filename + alt for browser generation; no API calls) and `--ingest <id> <file>` (optimize a downloaded image, write `public/images/ai/<filename>.webp`, mark registry `generated`, append generation record to `content/ai-image-prompts.log.json`). `--placeholders`: sharp-composed brand-consistent procedural images (ledger-palette gradient + abstract shapes per role) so pages never block. **No Gemini API calls anywhere — generation is done in the Flow browser** (owner's signed-in Chrome profile at `https://flow.google.com/`, Nano Banana / Imagen tools).

- [ ] **Step 1: Write failing tests** (`scripts/lib/ai-image-optimize.test.mjs`)

```js
import assert from "node:assert/strict";
import test from "node:test";
import sharp from "sharp";
import { optimizeImage, budgetFor } from "./ai-image-optimize.mjs";

test("budgets match the spec", () => {
  assert.equal(budgetFor("hero"), 150 * 1024);
  assert.equal(budgetFor("secondary"), 80 * 1024);
});
test("optimizer returns WebP within hero budget from an oversized input", async () => {
  const input = await sharp({ create: { width: 3000, height: 2000, channels: 3, background: "#124a38" } }).png().toBuffer();
  const out = await optimizeImage(input, "hero");
  assert.ok(out.width <= 1600);
  assert.ok(out.webp.length <= 150 * 1024);
});
```

- [ ] **Step 2: Run to verify failure**

Run: `npm run test:images` — Expected: FAIL (module not found).

- [ ] **Step 3: Implement `ai-image-optimize.mjs`** per Interfaces.

- [ ] **Step 4: Seed `content/ai-image-prompts.json`** with the six hero entries, all `"status": "pending"`. Prompts: Growth Ledger palette, abstract, no text in image, flat/vector feel, one per service's actual concept (chat threads, agent hand-off chains, WhatsApp conversation flow, on-device AI pulse, hub = constellation of services). Alt text describes the intended visual precisely.

- [ ] **Step 5: Implement `generate-ai-images.mjs`** per Interfaces (`--print-prompts`, `--ingest`, `--placeholders`). No network/API code.

- [ ] **Step 6: Run tests, generate placeholders, build**

Run: `npm run test:images && node scripts/generate-ai-images.mjs --placeholders && npm run build`
Expected: tests PASS; six `.webp` files in `public/images/ai/`, each ≤ 150KB; build succeeds.

- [ ] **Step 7: Flow browser generation run (interactive, with owner)**

Run `node scripts/generate-ai-images.mjs --print-prompts`. For each of the six heroes: open `https://flow.google.com/` via the browser tools, paste the prompt, generate, download the result, then `node scripts/generate-ai-images.mjs --ingest <id> <downloaded-file>`. Verify each committed image is within budget and alt text matches. This step may be spread across sessions — pages work with placeholders until ingested.

- [ ] **Step 8: Commit**

```bash
git add content/ai-image-prompts.json content/ai-image-prompts.log.json scripts/lib scripts/generate-ai-images.mjs public/images/ai package.json
git commit -m "feat: AI image pipeline — Flow browser workflow, optimizer budgets, placeholders"
```

---

### Task 5: Keyword research, copy brief, tagline, route governance

**Files:**
- Modify: `content/keyword-map.md` (add AI commercial cluster rows)
- Create: `content/ai-copy-brief.md`
- Modify: `src/lib/route-governance.json`
- Create: `src/lib/route-governance.test.ts`
- Modify: `package.json` (add `"test:governance": "tsx --test src/lib/route-governance.test.ts"`)

**Interfaces:**
- Produces (used by Tasks 7, 9, 10):
  - Final AI service list (≥ 4: `ai-chatbot-setup`, `ai-agent-setup`, `whatsapp-business-api-setup`, `local-ai-setup`; possibly more if research shows high-demand candidates — e.g. AI receptionist/voice agents. Every added service needs a demand signal recorded in the brief).
  - Tagline: 3 options drafted; **owner picks one before Task 7** (owner checkpoint — pause and ask).
  - Per-page keyword targets + title/meta drafts for `/ai-setup/` and each service page, in the brief.
  - Governance entries: `/ai-setup/` and `/services/<each-ai-slug>/` — all `{ "status": "INDEX", "sitemap": true, "reason": ... }`.
  - `route-governance.test.ts` asserts: every path unique; every INDEX route has `sitemap: true`; the new AI routes exist with exact trailing-slash paths.

- [ ] **Step 1: Research**

Use the GSC pulls at `/home/victorious/work/analytics/reports/2026-12-12/` (both sites) for query patterns; web research for AI-service demand keywords (chatbot, AI agent, WhatsApp Business API, local/private AI setup, candidates). Record demand signal (search intent, competition level) per candidate in the brief.

- [ ] **Step 2: Write `content/ai-copy-brief.md`**

Sections: service list with demand rationale; 3 tagline options (keyword-bearing where natural, global positioning, no hype claims); per-page title/description/H1-H2 outlines with keyword targets; evidence inventory (real capabilities: WhatsApp Cloud API integration in this repo, automation platform, existing service tree); quote-CTA copy pattern (no pricing).

- [ ] **Step 3: Owner checkpoint**

Present the 3 tagline options + final service list to the owner; incorporate the pick into the brief. Do not proceed to Task 7 without the tagline.

- [ ] **Step 4: Extend `content/keyword-map.md`**

Add rows to the commercial cluster table: one per AI route (primary intent → canonical route → supporting routes, e.g. `/blog/measure-ai-search-visibility-ga4-search-console/` as support). Follow the existing table format and editorial rules.

- [ ] **Step 5: Write failing governance test, then register routes**

Write `src/lib/route-governance.test.ts` per Interfaces. Run `npm run test:governance` — FAIL (routes not yet added). Add the routes to `route-governance.json` (INDEX + sitemap true, trailing slashes). Run again — PASS. Then `node scripts/validate-sitemap.mjs && npm run seo:validate` — both must pass.

- [ ] **Step 6: Commit**

```bash
git add content/keyword-map.md content/ai-copy-brief.md src/lib/route-governance.json src/lib/route-governance.test.ts package.json
git commit -m "SEO: register AI routes and keyword clusters for global repositioning"
```

---

### Task 6: Header/nav + footer, Framer Motion removal

**Files:**
- Modify: `src/components/Header.tsx` (only framer-motion user in the repo)
- Modify: `src/components/Footer.tsx`
- Modify: `package.json` + `package-lock.json` (remove `framer-motion`)

**Interfaces:**
- Produces (used by Tasks 7–10): nav order — **AI Set-Up** (→ `/ai-setup/`), Services, Tools, Blog, About/Contact; footer includes AI service links + `/ai-setup/`. Mobile menu animation implemented with CSS transitions/GSAP (no `motion`/`AnimatePresence`).

- [ ] **Step 1: Migrate Header animation off Framer Motion**

Replace `import { AnimatePresence, motion, useReducedMotion } from "framer-motion"` with CSS-transition-based open/close for the mobile menu (`motion.button`/`motion.div` at lines ~278–337 become plain elements + a `.wg-menu-open` class toggling max-height/opacity transitions, gated by `prefers-reduced-motion`). Keep all existing nav items and behavior.

- [ ] **Step 2: Add AI Set-Up nav entry + footer links**

Primary nav gains "AI Set-Up" → `/ai-setup/` as the first item after logo. Footer gains the AI service links and `/ai-setup/` under a services column.

- [ ] **Step 3: Remove the dependency**

Run: `npm uninstall framer-motion && grep -rn "framer-motion" src --include="*.tsx" --include="ts" | wc -l`
Expected: grep count 0 (no remaining imports).

- [ ] **Step 4: Verify**

Run: `npm run lint && npm run build`
Expected: clean, succeeds. Then `npm run dev`, open home + one service page, toggle mobile menu — expected: menu animates, no console errors.

- [ ] **Step 5: Commit**

```bash
git add src/components/Header.tsx src/components/Footer.tsx package.json package-lock.json
git commit -m "refactor: migrate header off framer-motion, add AI Set-Up to nav"
```

---

### Task 7: Homepage rebuild (structure, content, SEO)

**Files:**
- Create: `src/components/home/AiFirstHomepage.tsx`
- Modify: `src/app/page.tsx` (render new component; new metadata)
- Delete: `src/components/home/ApprovedHomepage.tsx`, `src/components/home/HomeMotion.tsx` (superseded; verify no other importers first — `CodeRain.tsx` is imported by `website-build/page.tsx` and `automation/AutomationMotion.tsx`, keep it)

**Interfaces:**
- Consumes: `RevealSection` + `buildRevealVars` (Task 1), `ServiceMotif` `ambient-hero` (Task 3), AI tokens + `.ai-surface` (Task 2), hero image `/images/ai/homepage-hero.webp` (Task 4), tagline + keyword targets from brief (Task 5), nav (Task 6).
- Produces: homepage sections in order — (1) AI-first hero (tagline H1, subhead, dual CTA: "Get an AI quote" → `/contact?service=ai-setup` primary + "Explore AI services" → `/ai-setup/` secondary, hero image `priority`, ambient-hero motif); (2) AI services grid (cards per service from brief, each with its motif, link to service page); (3) proof strip (WhatsApp Cloud API capability, automation platform, existing service tree — evidence-safe wording); (4) supporting services (web design, SEO, automation, maintenance); (5) free tools teaser; (6) blog highlights; (7) final quote CTA. Schema: `Organization` + `WebSite` + `Service` (hub) + `FAQPage` if FAQ section included. All CTAs via `TrackedLink`.

- [ ] **Step 1: Build page structure + content**

Implement sections per Interfaces using existing layout primitives (`services-container`, `services-section`, `services-kicker`, button classes) + new `.ai-surface` for hero and final CTA. Copy from the Task 5 brief; every claim evidence-safe. No pricing anywhere.

- [ ] **Step 2: Metadata + schema**

`src/app/page.tsx`: `buildPageMetadata` with new tagline-based title/description and keywords from the brief; `StructuredData` with Organization, WebSite, and Service schemas; canonical `/`.

- [ ] **Step 3: Swap the component**

`src/app/page.tsx` renders `AiFirstHomepage`. Delete `ApprovedHomepage.tsx` + `HomeMotion.tsx` after confirming no other importers (`grep -rn "ApprovedHomepage\|HomeMotion" src`).

- [ ] **Step 4: Verify**

Run: `npm run lint && npm run build && npm run seo:validate`
Expected: all pass. Dev-server check: homepage renders, hero image loads (priority/preload), no 404s in console, internal links carry trailing slashes.

- [ ] **Step 5: Commit**

```bash
git add src/components/home src/app/page.tsx
git commit -m "feat: AI-first homepage rebuild with global positioning"
```

---

### Task 8: Homepage hero choreography

**Files:**
- Modify: `src/components/home/AiFirstHomepage.tsx` (hero section only)
- Modify: `src/components/motion/ServiceMotif.tsx` if ambient-hero tuning requires it

**Interfaces:**
- Consumes: `ambient-hero` motif (Task 3), `RevealSection` (Task 1), homepage structure (Task 7).
- Produces: choreographed hero — staggered headline/CTA reveal on load (0.52s per item, 0.06s stagger, power3.out), ambient motif loop paused off-screen, exactly one pinned/scroll-linked moment in the hero, reduced-motion = static composed state.

- [ ] **Step 1: Wire the hero timeline**

GSAP load timeline for `[data-home-hero]` items using `buildRevealVars`; `ServiceMotif name="ambient-hero"` beside/behind the hero copy; ScrollTrigger pause when hero is off-screen. Hero image: NOT animated in (appears immediately, `priority`).

- [ ] **Step 2: Reduced-motion verification**

DevTools → emulate `prefers-reduced-motion: reduce` → reload: hero fully visible, no stuck opacity-0 elements, motif shows static state.

- [ ] **Step 3: Performance spot-check**

Run: `npm run build` then serve `out`/dev build and check hero LCP element is the image or H1 (not a motion-animated node). Use the repo's lighthouse (`scripts/seo-audit/lighthouse-audit.mjs`) against the local server if convenient; record the LCP/CLS/INP numbers in the commit message or a note.

- [ ] **Step 4: `review-animations` skill audit**

Run the review-animations audit on the hero motion; fix material findings (jank, missing interruptibility, reduced-motion gaps).

- [ ] **Step 5: Commit**

```bash
git add src/components/home src/components/motion
git commit -m "motion: choreographed AI-first hero with reduced-motion static state"
```

---

### Task 9: `/ai-setup/` hub page

**Files:**
- Create: `src/app/ai-setup/page.tsx`
- Modify: `src/lib/newServiceConfigs.ts` (hub entry only if the existing pattern supports hubs; otherwise plain page)

**Interfaces:**
- Consumes: brief copy + keywords (Task 5), service cards from Task 7 data, hub hero image `/images/ai/ai-setup-hub-hero.webp` (Task 4), `RevealSection` + motifs (Tasks 1, 3).
- Produces: hub page at `/ai-setup/` (trailing slash per governance): intro positioning, grid of all AI service pages (each card = link + 1-line value prop + motif), "how it works" process section, FAQ section (4–6 Q&As) with FAQPage schema, quote CTA. Schema: `CollectionPage` or `WebPage` + `Service` per listed service + `FAQPage`. `buildPageMetadata` title/description from brief.

- [ ] **Step 1: Build the page** per Interfaces; copy from brief; no pricing; `TrackedLink` CTAs; hero image non-priority (homepage is the priority LCP page).

- [ ] **Step 2: Verify**

Run: `npm run lint && npm run build && npm run seo:validate && node scripts/validate-sitemap.mjs`
Expected: all pass; `/ai-setup/` present in generated sitemap entries. Dev check: renders, links resolve (no 404s), schema validates in Rich Results Test against local URL or via `scripts/seo-audit/schema-checker.mjs`.

- [ ] **Step 3: Commit**

```bash
git add src/app/ai-setup
git commit -m "feat: AI set-up hub page with service constellation and FAQ"
```

---

### Task 10: AI service configs + service pages

**Files:**
- Modify: `src/lib/newServiceConfigs.ts` (add 4+ configs)
- Create: `src/app/services/ai-chatbot-setup/page.tsx`, `ai-agent-setup/page.tsx`, `whatsapp-business-api-setup/page.tsx`, `local-ai-setup/page.tsx` (+ one per added service from Task 5)
- Create: `src/lib/aiServiceConfigs.test.ts`

**Interfaces:**
- Consumes: `ALL_SERVICE_PAGES` pattern from `src/app/services/business-automation/page.tsx`; `warnOnServiceQuality(ServiceQualityInput)` gate from `src/lib/contentQuality.ts`; hero images per service (Task 4); brief copy + keywords (Task 5); motifs `chat-thread`, `agent-chain`, `whatsapp-flow`, `local-pulse` (Task 3); governance routes (Task 5).
- Produces: per service — config object with ALL required quality fields (`slug`, `title`, `searchIntent`, `targetAudience`, `notFor`, `deliverables`, `process`, `faqs`, `commonMistakes`, `examples`, `useCases`, `evidence`, `relatedGuideSlugs`); rendered page: hero (image + title + quote CTA), value props, process, deliverables, FAQ section rendering the SAME `faqs` data used in FAQPage schema; `relatedGuideSlugs` links to existing blog posts (no dead links — verify each slug exists in `content/blog/`).

- [ ] **Step 1: Write failing config test** (`src/lib/aiServiceConfigs.test.ts`)

Assertions: every AI config passes `warnOnServiceQuality` (collect warnings, fail on any); every `faqs` question in config appears in the rendered page's FAQ section (compare config data, not DOM — test asserts config→schema consistency helper or renders with a test harness); every `relatedGuideSlugs` entry exists in `content/blog/` filenames; quote CTA link is `/contact?service=<slug>` with `TrackedLink` props (test the config's cta field).

- [ ] **Step 2: Run to verify failure**

Run: `npm run test:governance` style — use `npx tsx --test src/lib/aiServiceConfigs.test.ts` — FAIL (configs absent).

- [ ] **Step 3: Add the service configs** to `newServiceConfigs.ts`, one per AI service, copy from brief, evidence-safe (e.g. WhatsApp Cloud API capability is real — this repo already integrates it; do not invent client results).

- [ ] **Step 4: Build the page components** following `business-automation/page.tsx` exactly (metadata, StructuredData with Service + FAQPage + BreadcrumbList, sections, TrackedLink CTAs). Wire the matching `ServiceMotif` into each hero.

- [ ] **Step 5: Verify**

Run: `npx tsx --test src/lib/aiServiceConfigs.test.ts && npm run lint && npm run build && npm run seo:validate`
Expected: PASS; build succeeds; dev check — each `/services/<slug>/` renders with trailing slash, FAQ schema matches visible FAQs, breadcrumbs work, no 404s.

- [ ] **Step 6: Commit**

```bash
git add src/lib/newServiceConfigs.ts src/lib/aiServiceConfigs.test.ts src/app/services
git commit -m "feat: AI service pages — chatbot, agent, WhatsApp API, local AI"
```

---

### Task 11: Internal links from high-impression pages (CTR levers)

**Files:**
- Modify: high-impression entry points identified in analytics — at minimum `content/blog/small-business-website-maintenance-plan/` (1,548 impressions), `src/app/about/page.tsx`, services index page.

**Interfaces:**
- Consumes: AI routes (Tasks 9, 10), `TrackedLink`.
- Produces: contextual internal links from existing high-impression content to `/ai-setup/` and relevant AI service pages, in natural editorial positions (e.g. maintenance-plan post: "automate what breaks between maintenance cycles" → WhatsApp Business API page). No link walls — 1–3 contextual links per page max.

- [ ] **Step 1: Insert contextual links** per above; verify every linked path exists (trailing slashes) via `node scripts/seo-audit/canonical-checker.mjs` or `npm run seo:validate`.

- [ ] **Step 2: Verify + commit**

Run: `npm run lint && npm run build && npm run seo:validate` — expected: pass.
```bash
git add content/blog src/app/about src/app/services
git commit -m "SEO: internal links from high-impression pages to AI services"
```

---

### Task 12: Launch QA — SEO, motion, performance, copy

**Files:**
- No source edits unless a check fails; fixes go in the same task.

**Interfaces:**
- Consumes: everything above. Produces: green launch checklist for P1–P3.

- [ ] **Step 1: Full gate suite**

Run: `npm run build && npm run lint && npm run seo:validate && node scripts/validate-sitemap.mjs && npm run test:motion && npm run test:images && npm run test:governance`
Expected: all green.

- [ ] **Step 2: Crawl check**

Run `scripts/seo-audit/crawler.mjs` (or the repo's equivalent) against a local production build: zero 404s, zero broken internal links, zero missing metadata on new routes, canonicals resolve with trailing slashes.

- [ ] **Step 3: Schema check**

Run `scripts/seo-audit/schema-checker.mjs` on homepage, `/ai-setup/`, and each AI service page: Organization/WebSite/Service/FAQPage/BreadcrumbList valid; FAQPage answers match visible text.

- [ ] **Step 4: Performance gate**

Run `scripts/seo-audit/lighthouse-audit.mjs` on homepage + one AI service page: hero image preloaded, LCP target < 2.5s local, CLS < 0.1, no layout-shifting motion; generated images within budget (re-run Task 4 budget check on actual committed files).

- [ ] **Step 5: Motion gate**

Run `review-animations` skill audit across homepage, hub, one service page, header menu. Fix material findings. Reduced-motion pass on all (nothing stuck invisible).

- [ ] **Step 6: Copy gate**

Run `humanizer` pass on all new copy (brief, hub, services, homepage): remove AI tells (forced triads, "not X but Y", em-dash spam, hype claims).

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "chore: P1-P3 launch QA fixes"
```

---

## Done criteria (P1–P3)

- All 12 tasks committed; every gate in Task 12 green; tagline owner-approved and live; `/ai-setup/` + AI service pages indexed-ready (governance INDEX + sitemap true); zero Framer Motion imports; zero console errors on new pages; reduced-motion complete on every animated surface; owner review scheduled (end-of-P3 gate per spec).