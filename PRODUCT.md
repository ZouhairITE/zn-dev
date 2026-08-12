# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: recruiters and hiring managers evaluating Zouhair Nasser for a senior web/frontend developer role. Their decision on the site: shortlist and make contact. Secondary: select freelance clients.

## Product Purpose

Personal portfolio for Zouhair Nasser, a web developer based in Damascus, Syria. It exists to turn an evaluation visit into a hiring contact. Success means a recruiter or founder reaches out (email, LinkedIn, WhatsApp) about a role or project; credibility checks from LinkedIn/GitHub/CV referrals must also confirm depth.

## Positioning

Depth of shipped products: 5+ years across 10+ real product teams, with production systems in e-learning (Adrus, Eduly), government digital transformation (Damascus Countryside Chamber of Commerce), and commerce (Cooplus). The portfolio's proof is shipped, running, publicly reachable work, not visual polish alone. Supporting voice claim: cares about "the details most people scroll past" (performance, accessibility).

## Operating Context

Visitors typically arrive from LinkedIn, GitHub, or a CV link and scan quickly: hero, work list, experience timeline, then contact. Contact channels are email, LinkedIn, GitHub, and WhatsApp. Content is maintained centrally in `src/data/portfolio.ts`; no CMS.

## Capabilities and Constraints

- Static Astro + Tailwind CSS v4 site; deployed as a static site (Cloudflare Workers target: `https://me.zouhair-nasser-ite.workers.dev`).
- Sections: Hero, Work (3 featured projects), About, Experience timeline, Stack, Contact.
- Interactive islands: Scramble, Marquee, Reveal, Magnetic, CharDodge, SonarField, TimelineLine, WorkPreview.
- Content style rule for `src/data/portfolio.ts`: no em-dashes, max one middle dot per line.
- Copy states availability: open to senior roles and select freelance work.

## Brand Commitments

- Name: Zouhair Nasser; title: Web Developer; location: Damascus, Syria.
- Contact: zouhair.nasser.ite@gmail.com, github.com/ZouhairITE, linkedin.com/in/zouhair-nasser, wa.me/963958286803.
- Canonical URL: `https://me.zouhair-nasser-ite.workers.dev`.
- Fonts committed in code: Bricolage Grotesque, Inter (variable), JetBrains Mono via Fontsource.

## Evidence on Hand

- Three featured projects with live URLs and screenshots: CCDCP (`/ccdcp.png`, ccdcp.net), Adrus (`/adrus.png`), Seelbach+Schäfer (`/seelbach-schaefer.png`, seelbach-architekten.de).
- Full work history (9 roles, 2021-present) in `src/data/portfolio.ts` and `src/data/info.md`, plus education (Damascus University, IT Engineering, 2018-2025) and languages (Arabic native, English B1).
- No testimonials, case studies, metrics, or press exist. Future work must not fabricate them.

## Product Principles

- Proof over polish: every claim ties to a shipped, reachable product.
- A recruiter can reach contact from any scroll position without hunting.
- Content stays editable in one data file; structure never requires code changes to update copy.
- Performance and accessibility are product claims, so the site itself must demonstrate them.
