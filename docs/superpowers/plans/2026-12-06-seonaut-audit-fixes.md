# SEOnaut Audit Fixes Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Fix the real issues SEOnaut found on webgrowth.info and nouncompass.me at the root cause, on one branch + PR per repo.

**Architecture:** Small, targeted edits: derive the checklist flag from file existence, normalise internal markdown links, shorten SEO titles, de-duplicate `id="main-content"` on NOUN Compass, add image sizes. No headers/CSP work, no deploy.

**Tech Stack:** Next.js (Web Growth 15, NOUN Compass 16), TypeScript, Markdown blog (`content/blog/*.md`, frontmatter `title`/`seoTitle`), node:test via tsx.

**Spec:** `docs/superpowers/specs/2026-12-06-seonaut-audit-fixes-design.md`

## Global Constraints
- Web Growth repo: `/home/victorious/work/webgrowthsite`, branch `fix/seonaut-audit-fixes`. NOUN Compass repo: `/home/victorious/work/Noun-Compass`, new branch of the same name.
- `trailingSlash: true` is set in Web Growth; internal links must end in `/`.
- SEO titles <= 60 characters, accurate and on-intent; never change meaning or invent claims.
- No production deploy, no CSP/HSTS changes, leave NOUN `?q=` URLs alone.
- Findings already satisfied and therefore NOT in scope: private routes already `noindex`; `/contact/?package=` already canonicalises to `/contact/`.

## Review Focus
- A post whose slug has no `.txt` file must render no checklist card (and no 404 link).
- Link sweep must not touch external URLs, anchors (`#...`), query strings, or image paths.
- Title trimming must keep unique, keyword-leading titles (no two posts end up identical).
- Removing a duplicate `id="main-content"` must keep exactly one target for the skip link on every page.
- Images with `width`/`height` must not distort layout (use the real intrinsic size).

---

### Task 1: Checklist link only when the file exists (Web Growth)
**Files:** Modify `src/lib/posts.ts:213` (and `Post` type at `:38` unchanged); Test `src/lib/posts.checklist.test.ts`.
**Interfaces:** Produces `checklistFileExists(slug: string): boolean` in `src/lib/posts.ts`; `post.checklistAvailable` becomes `frontmatter flag && checklistFileExists(slug)`.
- [ ] Step 1: Test `checklistAvailable is false when public/resources/checklists/<slug>.txt is missing` and `true when it exists` (use the 5 real files for the true case).
- [ ] Step 2: Run `npx tsx --test src/lib/posts.checklist.test.ts`; expect FAIL.
- [ ] Step 3: Implement `checklistFileExists` with `fs.existsSync(path.join(process.cwd(), "public/resources/checklists", `${slug}.txt`))` and apply it at `posts.ts:213`.
- [ ] Step 4: Run the test; expect PASS. Commit `fix(blog): show checklist card only when the file exists`.

### Task 2: Trailing slashes on internal markdown links (Web Growth)
**Files:** Modify `content/blog/*.md` (about 165 links); Create `scripts/fix-internal-link-slashes.mjs`; Test `scripts/fix-internal-link-slashes.test.mjs`.
**Interfaces:** Produces `addTrailingSlash(markdown: string): string` exported from the script.
- [ ] Step 1: Test: `](/blog/x)` -> `](/blog/x/)`; unchanged: `](/blog/x/)`, `](https://a.com/x)`, `](/blog/x#a)` -> `](/blog/x/#a)`, `](/images/a.png)`, `](/blog/x?y=1)` -> `](/blog/x/?y=1)`.
- [ ] Step 2: Run; expect FAIL. Step 3: Implement and run it over `content/blog/*.md`.
- [ ] Step 4: `git diff --stat` shows only link edits; run `npm run seo:validate`. Commit `fix(blog): add trailing slashes to internal links`.

### Task 3: Shorten over-long SEO titles (Web Growth)
**Files:** Modify `seoTitle` frontmatter in the posts SEOnaut listed (23 pages, plus `/services/website-audit/` metadata in its page file).
- [ ] Step 1: List titles > 60 chars with a one-off script; Step 2: rewrite each to <= 60 characters, keeping the primary keyword first; Step 3: re-run the script, expect none > 60 and no duplicates. Commit `fix(seo): shorten over-long titles`.

### Task 4: Verify Web Growth
- [ ] Run `npm run lint`, `npm run build`; open one fixed post locally and confirm no `/resources/checklists/` link for a post without a file. Open PR (no deploy).

### Task 5: NOUN Compass duplicate `main-content` and image sizes
**Files:** Modify `app/layout.tsx` or the page(s) rendering a second `id="main-content"`; image components in `components/` lacking `width`/`height`; Test `tests/platform/main-content-id.test.ts`.
- [ ] Step 1: Reproduce: homepage has two `id="main-content"`; find both sources. Step 2: test that rendered layout + page output contains exactly one. Step 3: remove the duplicate, keep the skip-link target valid. Step 4: add intrinsic `width`/`height` to the 67-page image set. Commit per fix.

### Task 6: NOUN Compass titles and CTR rewrites
**Files:** Modify article frontmatter for `how-to-pay-noun-school-fees`, `how-to-open-your-noun-result-statement-from-the-support-portal`, `noun-study-centres-in-lagos`, `noun-portal-password-reset`, plus the other long titles.
- [ ] Draft new title/description pairs (<= 60 / <= 155 chars, accurate, no official-NOUN claims), show the owner the before/after table for approval, then apply. Commit `fix(seo): rewrite low-CTR titles`.

### Task 7: Verify NOUN Compass and re-crawl
- [ ] `npx tsc --noEmit`, `npm run lint`, `npm run test:platform`, `npm run build`; open PR (no deploy). After owner-approved deploy, re-crawl both sites in SEOnaut and compare counts.
