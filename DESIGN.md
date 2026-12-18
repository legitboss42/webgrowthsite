---
name: Web Growth | Obsidian
description: Premium dark agency system for webgrowth.info: obsidian ground, navy ledger structure, antique gold accents, glass surfaces.
colors:
  paper: "#05070A"
  paper-raised: "#0A0F18"
  paper-sunk: "#070B12"
  ink: "#F4F6F9"
  ink-soft: "#A9B4C6"
  ink-faint: "#7C8798"
  ledger: "#132E4D"
  ledger-deep: "#0B1D33"
  ledger-bright: "#275A93"
  ledger-tint: "#16273D"
  brass: "#B89B62"
  brass-tint: "#DEC48E"
  brass-cream: "#F1DFB6"
  rule: "#1A2432"
  rule-strong: "#2A3A52"
typography:
  display:
    fontFamily: "Plus Jakarta Sans, Inter, sans-serif"
    fontWeight: 800
    fontSize: "3.2rem"
    lineHeight: 1
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Plus Jakarta Sans, Inter, sans-serif"
    fontWeight: 700
    fontSize: "2.375rem"
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontWeight: 400
    fontSize: "1.0625rem"
    lineHeight: 1.625
  label:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontWeight: 500
    fontSize: "0.6875rem"
    letterSpacing: "0.14em"
rounded:
  xl: "0.75rem"
  full: "9999px"
spacing:
  container: "1216px content (max-w-7xl with px-4 sm:px-6 lg:px-8)"
  section: "5rem mobile / 6rem desktop (py-20 lg:py-24)"
  hero-grid: "2.5rem (gap-10)"
components:
  button-primary:
    backgroundColor: "linear-gradient(135deg, {colors.brass-tint} 0%, {colors.brass} 100%)"
    textColor: "{colors.paper}"
    rounded: "{rounded.xl}"
    padding: "0.875rem 1.5rem"
  button-primary-hover:
    backgroundColor: "same gradient, filter brightness(1.06), translateY(-1px)"
  button-secondary:
    backgroundColor: "rgba(13, 30, 51, 0.6)"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: "0.875rem 1.25rem"
  chip-status:
    backgroundColor: "#0D1E33 at 85% opacity"
    textColor: "{colors.brass-tint}"
    rounded: "{rounded.full}"
    padding: "0.375rem 0.875rem"
---

# Design System: Web Growth | Obsidian

## Overview

**Creative North Star: "The Obsidian Ledger"**

A premium dark agency world. The page ground is a single obsidian black (#05070A) that never lifts into a light mode; panels sit slightly raised (#0A0F18) or sunk (#070B12); structure is deep navy ledger tones (#132E4D family); and one antique gold accent (#B89B62 / #DEC48E / #F1DFB6) is spent sparingly on hairlines, ticks, silk-gradient text, and focus. The metaphor is a studio ledger: rows of facts, mono annotations, brass rule ticks, glass instrument panels, and a WebGL ambient silk field behind everything.

Density is editorial-premium: generous section rhythm (py-20 lg:py-24), a 12-column grid on the hero (5/7 split), max-width prose, and mono uppercase micro-labels for anything that is data, status, or timestamp. Depth comes from tonal layering plus one soft ambient shadow per surface; gold is the only chromatic accent, so its rarity reads as luxury.

The build is SSR-first: every heading, card, FAQ, and internal link is server-rendered HTML; eight null-rendering "use client" islands add interaction only. Motion is GSAP plus CSS (no framer-motion in public chrome) and every animation has a prefers-reduced-motion path.

**Key Characteristics:**
- Single dark ground, no light mode, no OS-mode inversion.
- One gold accent family spent on hairlines, ticks, silk-gradient type, and focus rings.
- Glass panels: rgba(10, 15, 24, 0.72) with a gold hairline and backdrop blur (18px).
- JetBrains Mono is the ledger voice for data, labels, and timestamps.
- Scroll reveals fade up 14px from a 4px blur on cubic-bezier(0.22, 1, 0.36, 1).
- SSR-first with null-rendering interaction islands; content never depends on JS.

**Direction seed:** the world is pinned by the owner across the approved 14-mockup redesign (`_redesign-mockups/`, owner-approved renders). Each build phase freezes its comp as the approved artifact: AI-Setup comp `.impeccable/reference/aisetup-1440-full.png` (1440x8326), approval record `.impeccable/build/approved-comp.json` (sha256 sidecar), homepage comp `.impeccable/reference/1440x900-full.png`, services comp `.impeccable/reference/services-1440-full.png`. Shipped tokens in this document supersede mockup hexes where they differ; per-mockup section padding is superseded by the `--ks-section-pad` cadence below. The mono uppercase micro-label voice (ledger annotations) is part of the owner-pinned world; see the build-phase notes for the craft-floor disposition recorded on each surface.

## Colors

The palette is a strict six-stop world: obsidian grounds, a navy ledger ramp, one antique gold silk family, and a two-step text ramp. Everything derives from the canonical tokens in `src/app/globals.css`.

### Primary
- **Antique Gold Silk** (#B89B62, tint #DEC48E, cream #F1DFB6): the only accent. Brass ticks, eyebrow rules, gold hairlines on glass, the hero silk-gradient headline span (a 100deg gradient from #DEC48E through #F1DFB6 to #B89B62 clipped to text), open-FAQ borders, selection wash, and focus rings. #F1DFB6 is the comp's brightest accent and appears mainly inside the silk gradient and gold-button gradient.

### Secondary
- **Ledger Navy** (#132E4D, deep #0B1D33, bright #275A93, tint #16273D): structural tone. Status chip backgrounds (#0D1E33 at 85%), glass button fill (rgba(13, 30, 51, 0.6)), panel gradients, and legacy utility surfaces. #275A93 is reserved for hover-brightened links and focus-adjacent accents.

### Neutral
- **Obsidian Ground** (#05070A): the page ground everywhere, fixed regardless of OS color scheme.
- **Panel Raised** (#0A0F18) and **Panel Sunk** (#070B12): tonal layering steps for cards and alternating bands.
- **Ink** (#F4F6F9): primary text on dark. **Ink Soft** (#A9B4C6): secondary body copy. **Ink Faint** (#7C8798): mono annotations and de-emphasized metadata.
- **Rule** (#1A2432) and **Rule Strong** (#2A3A52): 1px hairline borders and dividers.

### Named Rules
**The One Ground Rule.** The page background is #05070A on every surface at every breakpoint. There is no light mode and no OS-mode inversion; panels lift with tonal steps (#0A0F18, #132E4D tints), never by inverting the ground.

**The Gold Rarity Rule.** Gold is the only chromatic accent and appears on hairlines, ticks, silk-gradient text, glass borders, and focus rings. It is never used as a large fill block except the gold button gradient, where the button is itself the accent.

## Typography

**Display Font:** Plus Jakarta Sans (via next/font local variable `--font-plus-jakarta`, exposed as `--font-display` and `.font-display`)
**Body Font:** Inter (next/font local variable `--font-inter`, `--font-sans`, applied to body)
**Label/Mono Font:** JetBrains Mono (next/font local variable `--font-jetbrains-mono`, `--font-mono`)

**Character:** A geometric grotesque display face for authority, a neutral UI body face for readability, and a mono voice for anything that reads as data, status, or ledger annotation.

### Hierarchy
- **Display / H1** (extrabold 800, `text-4xl sm:text-5xl xl:text-[3.2rem]`, line-height 1): hero only. Base layer applies -0.025em tracking to every display heading; the hero span on the key phrase uses the gold silk gradient.
- **Headline / H2** (bold 700, ~2.375rem / 38px with cap height ~26px, line-height ~1.1): section headings, again at -0.025em tracking from the base layer.
- **Body** (regular 400, 17px on sm+, leading relaxed): ledes and card copy, colored #A9B4C6 when secondary.
- **Label / Data** (medium 500, ~11px, letter-spacing 0.14em, uppercase): mono ledger voice. Status chips, console rows, timestamps, section eyebrows, and micro-notes.

### Named Rules
**The Ledger Voice Rule.** Anything that is data, status, a timestamp, or a label speaks in JetBrains Mono uppercase with wide tracking; prose never does. Display faces never appear below H3 weight contexts on this surface.

**The Data-Label Kicker Rule.** Mono uppercase kickers and eyebrows above headings (hero pills, section labels, card eyebrows, route tags) are this world's data-label system, not decorative marketing garnish. Owner commitment recorded 2026-12-18 across the full 14-mockup batch: every approved comp carries them verbatim, and each must carry locational or status data (route, count, timeline policy, service slug), never an adjective. They ship only where the comp shows them.

## Layout

Single centered container: `mx-auto max-w-7xl px-4 sm:px-6 lg:px-8`, giving 1216px of content at desktop. The hero is a 12-column grid at lg (`lg:grid-cols-12`, 5/7 split, gap-10) and stacks to one column below lg. Section rhythm is `py-20 lg:py-24`; the fixed header clears content via `pt-16 md:pt-[81px]` on the main wrapper, and anchored sections carry `scroll-margin-top: 110px`.

Depth layering: the WebGL ambient canvas is fixed at z-index 0 with `pointer-events: none`; `main` and `footer` lift to z-index 1 above it. The document renders content-height (the shipped homepage measures ~9910px tall at the comp viewport); the hero band is content-driven padding, never a min-h-screen viewport trick. Breakpoints follow Tailwind defaults (sm 640, lg 1024).

## Elevation & Depth

Hybrid: tonal layering does most of the work (obsidian ground, raised panels, navy tints), and one soft ambient shadow per surface supplies the lift. Shadows are diffuse and near-black, never hard-offset:

### Shadow Vocabulary
- **ambient-low** (`0 10px 28px -10px rgba(184, 155, 98, 0.55)`): gold-tinted glow under the primary button; deepens to `0 14px 34px -10px rgba(184, 155, 98, 0.7)` on hover.
- **lift-heavy** (`0 34px 72px -26px rgba(0, 0, 0, 0.96)`): tilt cards on hover, paired with an inset gold hairline (`inset 0 1px 0 rgba(222, 196, 142, 0.28)`).
- **console ambient**: glass panels carry `backdrop-filter: blur(18px)` over the ambient canvas instead of shadows.

### Named Rules
**The Soft-Only Rule.** No hard offset shadows anywhere in this world. Depth is expressed by tonal steps, the ambient canvas, blur, and diffuse shadows; the gold glow is the only colored shadow and it belongs to primary actions and status pulses.

## Shapes

Restrained radii on a dark instrument-panel language. Buttons are gently rounded rectangles (`rounded-xl`, 0.75rem); status chips and pills are fully round (`rounded-full`); cards and glass panels use the same modest 0.75rem to 1rem family. Signature form devices: hairline gold borders (1px, rgba gold at 0.22 to 0.35 alpha), the masked gradient border beam (a 1px gradient ring revealed through `mask-composite: exclude`), gold dividers that fade at both ends, and circular instrument geometry (status pulse dots, WebGL orb). Corner accents favor small brass ticks over decorative glyphs.

## Components

### Buttons
- **Shape:** 0.75rem radius (rounded-xl), min comfortable tap height, padding 0.875rem 1.5rem primary / 1.25rem secondary.
- **Primary (`btn-gold`):** 135deg gradient from #DEC48E to #B89B62, obsidian text (#05070A), gold ambient shadow. Hover: 1px rise, brightness 1.06, deepened glow.
- **Secondary (`btn-glass`):** navy glass fill (rgba(13, 30, 51, 0.6)) with a 1px gold hairline (rgba(184, 155, 98, 0.35)) and ink text. Hover: hairline brightens to rgba(222, 196, 142, 0.7), fill lifts to rgba(19, 46, 77, 0.75), 1px rise.
- **Focus:** both variants show a 2px #DEC48E outline at 3px offset on `:focus-visible`.

### Chips / Status Pills
- **Style:** fully rounded pill, #0D1E33 at 85% opacity, 1px gold hairline at 35% alpha, mono 11px #DEC48E label, optional pulsing dot (`status-pulse`, 2s opacity/scale cycle).

### Cards / Containers
- **Corner Style:** 0.75rem to 1rem.
- **Background:** glass panels are rgba(10, 15, 24, 0.72) with backdrop blur 18px and a 1px gold hairline (rgba(184, 155, 98, 0.22)) (`studio-glass`); solid panels step to #0A0F18.
- **Shadow Strategy:** ambient canvas behind, soft shadows only on hover states (see Elevation).
- **Signature:** `card-3d` tilt cards with a cursor-tracked radial gold spotlight (`--mx/--my`), border warming to rgba(222, 196, 142, 0.48) on hover, and a translateZ depth layer; `border-beam` cards carry the animated gradient-ring device.

### Inputs / Fields
Contact forms (not on this surface yet) inherit the same language when built: navy glass fill, gold hairline, #DEC48E focus ring at 2px/3px offset. Do not invent a separate input style.

### Navigation
Fixed header, content clears it at 81px on desktop; nav labels in Inter with mono accents; the dashboard link lives only in the footer. The hero console and tool showcases are the signature interactive components: glass instrument panels, mono data rows, typing dots, wave bars, and CRM log rows, all server-rendered on first paint and hydrated only for interaction.

### Motion Grammar
Scroll reveals use `.wg-reveal` (opacity 0, 14px rise, 4px blur) toggled to `.is-visible` at 0.7s cubic-bezier(0.22, 1, 0.36, 1), the studio ease used across card tilts and fade-slide-ins. Keyframe accents: `wg-status-pulse` (2s), `wg-wave-bar` (0.9s), `wg-typing-dot` (1.2s), `wg-beam-flow` (3.2s), `wg-gold-shimmer` (11s linear background-position sweep on `.text-gold-silk`, the comp's silver-gold silk treatment: #F8FAFC into #DEC48E into #B89B62 at 220% size). Every one has a `prefers-reduced-motion: reduce` kill path, and the OS reduced-motion preference wins over any motion-ready class.

## Do's and Don'ts

### Do:
- **Do** keep every heading, card, FAQ, JSON-LD block, and internal link in server-rendered HTML; interaction islands render null until hydrated.
- **Do** write ranges with "to" and keep UI copy, metadata, JSON-LD, and comments free of em and en dashes.
- **Do** label proof honestly with the approved set: Client Build, In-House Platform, Live Workflow, Concept Preview; label demo numbers as demo UI.
- **Do** use the canonical tokens from `globals.css` (paper/ledger/brass/ink families) for every new surface in this world.
- **Do** honor `prefers-reduced-motion` on every animation, and let it override motion-ready classes.
- **Do** close every public surface with one low-friction action (review request or WhatsApp), quote CTA only.

### Don't:
- **Don't** list official prices on public pages; the tools calculator shows illustrative estimates only, explicitly labeled.
- **Don't** add framer-motion or any animation library beyond GSAP and CSS in public chrome.
- **Don't** put the dashboard link in the header; it is footer-only.
- **Don't** invert to a light mode, introduce a light ground, or use robot/AI-cliché visuals.
- **Don't** spend gold outside its roles (hairlines, ticks, silk type, glass borders, focus, primary button); don't add a second chromatic accent.
- **Don't** let the homepage hero use viewport-height units; it is a content-driven fixed band.
