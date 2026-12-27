# Phase 2 site-wide visual audit — 2026-12-26

Started after owner directive. Single writer on `portfolio` `main`. Labels: VERIFIED / INFERRED / UNKNOWN / NOT RUN.

## EasyFlix screenshots and hero (VERIFIED in source + live)

- Live Pages read-back and retina checks completed earlier. Details.webp display constrained for sharpness.
- `npm run build:verify` (Node 22): NOT RUN (sandbox Node 20).

## Liquid Glass

- EasyFlix showcase uses backdrop-filter with fallbacks. Header and mobile nav already have glass from prior units.

## Hero upgrades

- RevDev EN: existing icon + pipeline diagram moved into case-hero (commit `f570ae9`).
- apple-stunning.css restored with hero-visual rules (commit `146ce18`).
- ConfigTrace EN: existing SNAPSHOT → DIFF → JOURNAL pipeline moved into case-hero (commit `b966e60`).
- ExactArtifact EN: existing HASH → MANIFEST → MATCH pipeline moved into case-hero (commit `570934e`).
- GapTrace EN: existing PROBE → RECORD → CLASSIFY pipeline moved into case-hero (commit `91652af`).
- No new facts or screenshots invented in any of these upgrades.

## Remaining

- Live visual confirmation of elevated heroes after Pages deploy: NOT RUN.
- Parallel JA treatment in [slug].astro for elevated heroes.
- Full 1440/390 EN+JA screenshot audit.
- Additional hero upgrades for remaining dry status-panel projects (reseller-ai, crashscope, vektordeck, rainmeter-clock).
- Optional verify-dist pixel guard.
- build:verify on Node 22.

Next action: elevate remaining dry heroes or begin structured visual/UX audit notes for highest-visibility pages.
