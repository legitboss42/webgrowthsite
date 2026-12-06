# SEOnaut audit fixes (Web Growth and NOUN Compass): design

Approved by the owner on 2026-12-06.

## Intent
SEOnaut crawls (2026-12-06) found real, fixable problems. Fix root causes so
search engines see clean pages and visitors stop hitting dead links on the best content.

## Goals
- Web Growth: remove the 404s, internal redirects, over-long titles, duplicate contact URLs, and
  indexable private routes.
- NOUN Compass: duplicate element IDs, images without size attributes, long titles, plus
  the CTR title rewrites already agreed.
- Re-crawl both sites afterwards to confirm counts dropped.

## Non-goals / anti-goals
- No CSP/HSTS header work, no changes to NOUN `?q=` search URLs (already noindex + canonical).
- No production deploy without owner approval. Work lands on a branch + PR per repo.

## Approaches
Chosen: fix each root cause once (template conditional, link sweep, robots/canonical metadata)
rather than patching individual URLs. Alternative (per-URL patches, redirect rules for the .txt
404s) rejected: it hides the cause and leaves broken links in place.

## Plan outline
1. Web Growth: blog template renders the checklist .txt link only when the file exists
   (src/app/blog/[slug]/page.tsx:466); sweep internal links to add trailing slashes
   (trailingSlash is already true); noindex on /scheduler, /dashboard, sign-in; canonical on
   /contact/ for ?package= and ?service=; verify /automation/ rendered title; trim titles to <=60.
2. NOUN Compass: find and fix duplicated IDs (e.g. main-content), add width/height to images,
   trim long titles, apply agreed CTR title/description rewrites.
3. Verify (lint, build, tests where deps allow), re-crawl in SEOnaut.

## Left to the builder
Exact title wording (must stay accurate and on-intent), and which links need the slash.
