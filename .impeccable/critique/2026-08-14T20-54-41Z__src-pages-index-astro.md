---
target: this portfolio website
total_score: 28
max_score: 32
na_heuristics: 7,10
p0_count: 1
p1_count: 2
timestamp: 2026-08-14T20-54-41Z
slug: src-pages-index-astro
---
## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 3 | Hover/focus states clear, timeline draws progress; external work-row links give no new-tab affordance |
| 2 | Match System / Real World | 4 | Code-syntax labels fit the dev audience; conventional nav language |
| 3 | User Control and Freedom | 3 | Smooth scroll + new tabs work; no back-to-top; forced long scroll on mobile (section links hidden <sm) |
| 4 | Consistency and Standards | 3 | System is coherent, but the signature work preview silently vanishes on touch devices |
| 5 | Error Prevention | 4 | No forms; links and CTAs only |
| 6 | Recognition Rather Than Recall | 4 | Labeled sections, fixed nav, explicit social labels |
| 7 | Flexibility and Efficiency | n/a | One-shot portfolio visit; no accelerators needed |
| 8 | Aesthetic and Minimalist Design | 3 | Disciplined and sparse, except the 9-entry timeline is dense and repetitive |
| 9 | Error Recovery | 4 | No error-producing interactions |
| 10 | Help and Documentation | n/a | Portfolio has no help-system requirement |
| **Total** | | **28/32** | **Good (87.5%)** |

## Design Specificity Verdict

**LLM assessment:** Authored skin on a standard portfolio skeleton. The visual system is genuinely authored: darkroom palette with named semantics, engineering-voice labels (`<work>`, `// comments`, `.selectors`), cursor-trailing work preview, sonar-field background. But the IA — hero → marquee → work list → about → experience → stack → contact — is the generic senior-dev template; swap name and projects and 80% of the page still works. The authored layer is surface and motion, not structure or narrative.

**Deterministic scan:** CLI detector: 1 finding — `bounce-easing` at `src/styles/global.css:18` (the `--ease-out-back` custom property; intentional back ease, borderline false positive). Browser overlay: 13 findings, all assessed as false positives: `tight-leading` ×11 (display headings with intentional tight leading), `all-caps-body` ×11 (uppercase display/marquee text, not body), `gradient-text` ×1 and `bounce-easing` ×2 on `body` (computed-style cross-talk from Tailwind v4 emitted vars; no such classes in source).

**Agreement:** detector and review agree there are no gradient washes, no neon, no pill buttons — the DESIGN.md bans hold. The detector missed the real structural issues (JS-gated content visibility, IA sameness).

## Priority Issues

- **[P0] Content invisible until JavaScript reveals it.** `src/styles/global.css:95-101` sets `.reveal { opacity: 0 }` and only `.is-visible` (added by IntersectionObserver in `src/islands/Reveal.astro`) restores it. Fresh full-page render shows work, about, experience, stack, contact as empty dark bands. Breaks no-JS, print, crawlers, link-preview screenshots — and contradicts the product claim that the site demonstrates performance and accessibility. Fix: make content visible by default; gate the hidden initial state behind a JS-added class (e.g. `html.js .reveal { opacity: 0 }`).
- **[P1] Overlapping employment dates undermine credibility.** `src/data/portfolio.ts:93-121` lists Adrus (Jun 2026–Present), Eduly (Sep 2025–Jul 2026), CCDCP (Dec 2025–Jul 2026) concurrently; reads as three simultaneous full-time jobs. Fix: annotate concurrent roles (contract/part-time/freelance) or visually group parallel roles.
- **[P1] Featured project links to a raw IP:port URL.** `src/data/portfolio.ts:79` — Adrus links `http://72.62.17.76:7001/ar`. Looks unprofessional, may be firewall-blocked, weakens "proof over polish." Fix: deploy to a real domain or drop the live link until then.
- **[P2] Work preview proof missing on touch.** `src/islands/WorkPreview.astro:80` returns early on `pointer: coarse`; mobile recruiters never see project screenshots. Fix: inline thumbnails or tap-to-preview on coarse pointers.
- **[P2] Hero eyebrow diverges from the Rationed Eyebrow rule.** DESIGN.md promises mono amber `// comment` eyebrows at hero and contact; hero uses a typed caret line instead (`src/components/Hero.astro:12-18`). Fix: align format or amend DESIGN.md.

## Persona Red Flags

**Jordan (non-technical HR recruiter):** nav links render as literal `<work>` `<about>` tags — may read as broken HTML; overlapping dates are unreconcilable; no explicit "Hire/Email Zouhair" primary action; the IP:port link looks unsafe.

**Casey (distracted mobile, one-handed):** section nav hidden below `sm` — forced full scroll; no work-preview images on touch; contact email button truncates to local part until tapped; no persistent contact affordance in thumb zone.

**Rita the Recruiter (200 applicants, 30 seconds):** no metrics/outcomes in work summaries; title says "Web Developer" not "Senior Frontend Developer"; 9-job timeline delays the contact section; JS-gated reveal makes preview/thumbnail tools render the page empty.

## Minor Observations

- Three competing email CTAs (nav "Email me", hero "Get in touch", contact section).
- `Experience.astro:10` heading says "Six years, three chapters" but renders nine jobs.
- About stat "100% detail oriented" is unverifiable fluff next to two concrete stats.
- Work-row external links lack new-tab icon / `aria-label` note.
- `WorkPreview.astro:15` uses `rounded-sm` (2px); DESIGN.md specifies 4px media radius.
- `SonarField` amber dots are decorative background motion, in tension with the One Voice rule (amber never decorative).

## Questions to Consider

1. If accessibility is a stated product claim, why does all content below the hero require JS to become visible?
2. The IA is the generic portfolio template wearing an authored skin — what structural move (case-story work entries, curated timeline chapters, sticky contact rail) would make the skeleton as specific as the skin?
3. Does nine overlapping jobs read as versatile or unfocused for a senior hire?
