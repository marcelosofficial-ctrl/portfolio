# Phase 2 site-wide visual audit — 2026-12-26

Started after owner directive. Single writer on `portfolio` `main`. Labels: VERIFIED / INFERRED / UNKNOWN / NOT RUN.

## EasyFlix screenshots and hero (VERIFIED in source + live)

- Live Pages read-back and retina checks completed earlier. Details.webp display constrained for sharpness.
- `npm run build:verify` (Node 22): NOT RUN (sandbox Node 20).

## Liquid Glass

- EasyFlix showcase uses backdrop-filter with fallbacks. Header and mobile nav already have glass from prior units.

## Hero upgrades this unit

- RevDev EN (`src/pages/projects/revdev.astro`): moved existing icon + five-provider pipeline diagram into the case-hero section so it appears above the fold with the status panel. No new facts or screenshots invented. Commit `f570ae9`.
- Supporting CSS rule added for .case-hero .hero-visual layout. However, the apple-stunning.css update commit `5e26edb` overwrote the file with a short version due to tool limits. **NEEDS IMMEDIATE RESTORE** of the full original + new rules from local /tmp copy.

## Remaining

- Restore full apple-stunning.css immediately (next action).
- Parallel JA treatment for RevDev and other projects in the [slug].astro template.
- Full 1440/390 EN+JA screenshot audit.
- Additional hero upgrades for configtrace, exactartifact, gaptrace, etc. using their existing diagrams.
- Optional verify-dist pixel guard.
- build:verify on Node 22.

Next action: restore apple-stunning.css, then continue hero elevations and audit.
