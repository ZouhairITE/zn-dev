---
name: Zouhair Nasser Portfolio
description: An engineer's darkroom portfolio — pitch-dark canvas, warm bone type, one safelight amber accent.
colors:
  signal: "#ffb224"
  bone: "#e9e4d8"
  slate: "#8a93a6"
  ink: "#080c14"
  panel: "#0e1522"
  line: "#1c2635"
typography:
  display:
    fontFamily: "'Bricolage Grotesque Variable', 'Inter Variable', system-ui, sans-serif"
    fontSize: "clamp(3rem, 11vw, 8.5rem)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "'Bricolage Grotesque Variable', 'Inter Variable', system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 5vw, 4.5rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  body:
    fontFamily: "'Inter Variable', system-ui, -apple-system, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
    letterSpacing: "normal"
  label:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: "0.025em"
rounded:
  none: "0"
  xs: "2px"
  sm: "4px"
spacing:
  gutter: "24px"
  section-y: "96px"
  section-y-md: "128px"
  container: "1152px"
components:
  button-primary:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "#ffb224e6"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.bone}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "12px 24px"
  button-ghost-hover:
    textColor: "{colors.signal}"
  chip:
    backgroundColor: "transparent"
    textColor: "{colors.slate}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "4px 10px"
---

# Design System: Zouhair Nasser Portfolio

## Overview

**Creative North Star: "The Engineer's Darkroom"**

A pitch-dark workspace lit by a single amber safelight. The page is not decorated; it is exposed, like film. Content develops out of darkness through masked-line reveals and blur rises, a faint film grain sits over everything, and the one warm light in the room — Safelight Amber — marks exactly what the visitor should touch next. Typography does the talking: a big grotesque display voice for identity and section titles, a small mono "engineering voice" for labels, tags, and metadata.

Density is generous and editorial. Sections are full-width bands separated by 1px hairlines, never cards. The system rejects the generic dark-mode SaaS register: no gradient color washes, no neon glows, no glassmorphism, no pill buttons.

**Key Characteristics:**
- Pitch-dark canvas with warm (not blue-white) text
- One amber accent, rationed like light in a darkroom
- Square, instrument-like controls with immediate tactile press feedback
- Code syntax as ornament: `<work>` tags, `//` comments, `.frameworks` group labels
- Motion as developing chemistry: masked rises, blur settling, a timeline line that draws itself

## Colors

The palette is a near-monochrome darkroom (ink, panel, bone, slate, graphite hairlines) pierced by a single warm amber signal.

### Primary
- **Safelight Amber** (`{colors.signal}`): the one light source. Reserved for interactive intent and key metadata: primary buttons, the typed caret, eyebrows, timeline period markers and progress line, the arrow that slides in on work-row hover, focus rings, and selection. Never used for decoration or large fills.

### Neutral
- **Blueprint Ink** (`{colors.ink}`): the page background; the dark of the room itself.
- **Darkroom Panel** (`{colors.panel}`): the only elevated surface tone; used sparingly behind media (work preview image backing).
- **Hairline Graphite** (`{colors.line}`): 1px borders and section dividers; the drafting grid of the page.
- **Warm Bone** (`{colors.bone}`): primary text. Warm off-white, never pure white — developed paper, not a screen glare.
- **Steel Slate** (`{colors.slate}`): secondary text — outcomes, summaries, roles. Readable at rest, lifts toward bone or amber on hover.

### Named Rules
**The One Voice Rule.** Safelight Amber appears on roughly 10% or less of any screen. Its rarity is the point: in a darkroom, the safelight guides; it does not illuminate.
**The No Glare Rule.** Never pure white (`#ffffff`) text and never pure black (`#000000`) backgrounds. Text is bone, ground is ink.
**The Carried Safelight Rule.** Light beyond the rationed amber UI exists only as atmosphere: a faint cursor-carried wash (the Spotlight, ~5.5%) and two static light leaks (hero top-right, contact floor, ≤9%). No new hues, no glows on components, never above text in a way that hurts reading.

## Typography

**Display Font:** Bricolage Grotesque Variable (with Inter Variable, system-ui fallback)
**Body Font:** Inter Variable (with system-ui fallback)
**Label/Mono Font:** system mono stack (ui-monospace, SFMono-Regular, Menlo, Consolas)

**Character:** Two voices in dialogue. Bricolage Grotesque is the human voice — big, tight, confident, uppercase when it declares identity. The mono stack is the engineering voice — small, wide-tracked, slightly detached, used for everything that reads like instrumentation: nav links styled as `<tags>`, eyebrows styled as `// comments`, stack groups as `.selectors`.

### Hierarchy
- **Display** (bold 700, `clamp(3rem, 11vw, 8.5rem)`, line-height 0.95, uppercase, tight tracking): the hero name only. One per site.
- **Headline** (bold 700, `text-4xl` to `text-7xl` by section, line-height 1.05, tight tracking): section titles and the contact heading.
- **Title** (bold 700, `text-xl`–`text-3xl`): project names and experience roles.
- **Body** (regular 400, `text-lg`/`text-xl`, relaxed 1.625): statements and summaries in Steel Slate; paragraphs capped around `max-w-xl`–`max-w-2xl`.
- **Label** (mono, `text-sm`, wide tracking; `text-xs` inside chips and previews): eyebrows, nav, buttons, periods, chips, stats labels.

### Named Rules
**The Rationed Eyebrow Rule.** The mono amber eyebrow (`// comment` style) appears only at the hero and contact — the entrance and the exit. Sections in between earn their titles without it.
**The Two Voices Rule.** Display and mono carry the design; Inter stays quiet and invisible between them. Never set labels in Inter or body copy in Bricolage.

## Layout

Single centered column at `max-w-6xl` (1152px) with `px-6` (24px) gutters. Sections are full-width bands stacked with 1px Hairline Graphite top borders and generous vertical rhythm (`py-24`, `py-32` on desktop — 96/128px). No cards, no boxed sections: content sits directly on the ink canvas and hairlines do the separating.

Notable structures: the About section splits into a `1.4fr / 1fr` grid (prose left, stat rail right); the Experience timeline indents `pl-8`/`pl-12` with a drawn vertical line at the left edge; the Stack section is a 2-to-4-column grid. On mobile everything collapses to one column and display sizes shrink via their clamps.

## Elevation & Depth

Flat by default: this system uses no shadows anywhere. Depth is conveyed by tonal layering (ink under panel), 1px hairlines, the fixed film-grain overlay (4.5% opacity), and a gradient fade only where the hero meets the page bottom. Floating elements (nav, work preview) separate with backdrop blur and hairline borders, not lift.

### Named Rules
**The Flat-By-Default Rule.** Surfaces are flat at rest and in every state. If an element needs to feel closer, blur what's behind it — do not drop a shadow.

## Shapes

Sharp corners are the form language: buttons, chips, inputs, and nav pills are all radius 0 — cut metal, not molded plastic. Three sanctioned exceptions: focus rings get a 2px softening, media surfaces (work preview image) get 4px, and timeline dots are full circles. Hairline 1px borders in Hairline Graphite define every boundary; they warm toward amber on hover.

### Named Rules
**The Sharp Corner Rule.** Default radius is 0. Curves appear only where the material demands them: 2px for focus, 4px for media, circles for dots.

## Components

Controls are tactile instruments: square, mono-labeled, immediate. They respond like machine buttons — a fast 150ms press compression (scale 0.97) — and some are magnetically attracted to the cursor.

### Buttons
- **Shape:** square (radius 0)
- **Primary:** Safelight Amber fill, Blueprint Ink mono label (`text-sm`, bold), `px-6 py-3` (`px-8 py-4` for the contact email CTA)
- **Hover / Focus:** hover dims the fill to 90% opacity; focus-visible draws a 2px amber outline offset 3px; active compresses to 97%
- **Ghost:** transparent fill, 1px Hairline Graphite border, Warm Bone label; hover warms the border and label to amber

### Chips
- **Style:** transparent, 1px graphite border, Steel Slate mono `text-xs`, `px-2.5 py-1`, square
- **State:** on work-row hover the whole group warms — border to amber at 40%, text to amber

### Navigation
- Fixed top bar: ink at 80% opacity with backdrop blur over a 60% graphite hairline. Logo `zn.dev` in mono with an amber dot. Links are mono `<tag>`-style labels in slate; hover lifts to bone and draws a 1px amber underline left-to-right (scramble effect on the characters). The link for the section currently in view keeps its underline drawn (active state). A 1px amber scroll-progress hairline rides the bar's bottom edge. Utility actions (Download CV, Email me) are small ghost buttons. Section links hide below `sm`.

### Work Rows (signature)
- Full-width list rows separated by hairlines, no cards. On hover the row develops: a Darkroom Panel wash sweeps in left-to-right, the project name in display Title size warms to amber, and a mono `->` arrow slides in from the left. On pointer devices, a preview panel trails the cursor (panel-backed image, 4px radius, mono caption), unclipping from inset with an expo ease while the image develops from underexposed (dark, desaturated) to full exposure.

### Timeline (signature)
- A 1px graphite vertical line with an amber progress line drawn by scroll; 2.5px square-cropped dots mark each entry. Dots rest as graphite under JS and ignite to amber (small back-ease pop) as the drawn line passes them, retreating again on scroll-up. Period in amber mono label, role in display Title, company in quiet body text after a `·`.

### Marquee (signature)
- Full-width band with hairline top and bottom borders; uppercase display text at `text-2xl`/`text-3xl` separated by amber `✦` glyphs, scrolling continuously and pausing on hover or touch. Scroll velocity leans on its pace (fast scroll speeds it, scrolling up walks it backwards) with a slight bounded skew.

### Eyebrow
- Mono amber `text-sm`, wide tracking, written as a code comment (`// contact me`). Rationed per the Rationed Eyebrow Rule.

## Do's and Don'ts

### Do:
- **Do** keep Safelight Amber to interactive intent and key metadata — buttons, eyebrows, focus, caret, timeline markers, scroll progress (The One Voice Rule).
- **Do** write labels in the mono engineering voice: `<work>`, `// contact me`, `.frameworks`.
- **Do** separate sections with 1px Hairline Graphite borders and vertical rhythm, never card boxes.
- **Do** keep buttons square with a fast press compression (150ms, scale 0.97).
- **Do** reveal content with the masked-line or develop choreography (blur + a breath of over-exposure settling) using the expo ease (`cubic-bezier(0.22, 1, 0.36, 1)`), and honor `prefers-reduced-motion` fully.
- **Do** keep content visible by default: the unexposed pre-reveal state exists only under `html.js`, so no-JS, print, and crawlers always see the full page (The Develop Reveal Rule).
- **Do** decode section titles once on first entry (scramble) — the engineering voice greeting each section — and let the hero name's variable weight wave near the cursor (700→800).

### Don't:
- **Don't** use gradient color washes, neon glows, or glassmorphism cards — depth comes from tonal layering and grain.
- **Don't** round buttons or chips into pills (The Sharp Corner Rule).
- **Don't** introduce pure white text or pure black backgrounds (The No Glare Rule).
- **Don't** add drop shadows to any surface or state (The Flat-By-Default Rule).
- **Don't** spread the amber eyebrow beyond hero and contact (The Rationed Eyebrow Rule).
