# Phase 2 site-wide visual audit — 2026-12-26

Started after owner directive. Single writer on `portfolio` `main`. Labels: VERIFIED / INFERRED / UNKNOWN / NOT RUN.

## EasyFlix screenshots and hero (VERIFIED in source + live)

- Live Pages read-back and retina checks completed earlier. Details.webp display constrained for sharpness.
- `npm run build:verify` (Node 22): NOT RUN (sandbox Node 20).

## Liquid Glass

- EasyFlix showcase uses backdrop-filter with fallbacks. Header and mobile nav already have glass from prior units.

## Hero upgrades

- RevDev EN: existing icon + pipeline diagram moved into case-hero (commit `f570ae9`).
- apple-stunning.css fully restored including the new `.case-hero .hero-visual` layout rules (commit `146ce18`, size ~19.6k bytes, SHA `b12b1166fba7ad2c8f82f2d1e801799f612c27e2`). Prior truncation fixed.

## Remaining

- Live visual confirmation of RevDev hero after Pages deploy: NOT RUN this turn.
- Parallel JA treatment in [slug].astro.
- Full 1440/390 EN+JA screenshot audit.
- Additional hero upgrades for remaining dry status-panel projects.
- Optional verify-dist pixel guard.
- build:verify on Node 22.

Next action: verify live RevDev hero visual, then continue other hero elevations.
