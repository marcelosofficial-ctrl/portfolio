# Phase 2 site-wide visual audit — 2026-12-26

Started after owner directive. Single writer on `portfolio` `main`. Labels: VERIFIED / INFERRED / UNKNOWN / NOT RUN.

## EasyFlix screenshots and hero (VERIFIED in source + live)

- Live Pages read-back and retina checks completed earlier. Details.webp display constrained for sharpness.
- `npm run build:verify` (Node 22): NOT RUN (sandbox Node 20).

## Liquid Glass + CSS restore

- EasyFlix showcase uses backdrop-filter with fallbacks. Header and mobile nav already have glass from prior units.
- **QA catch fixed:** apple-stunning.css fully restored from `00bf630` tail (EasyFlix Liquid Glass rules that were dropped) plus Phase 2 hero-visual rules. Commit `7bc7b19`, SHA `8999d17163a24afd1f852288eb57ebf9954cd99b`. Size now includes the missing `.easyflix-hero-showcase img { width: 100%; height: auto; }` and glass rules. Live overflow should resolve on next Pages deploy.

## Hero upgrades

- RevDev, ConfigTrace, ExactArtifact, GapTrace EN heroes elevated with existing designed pipeline diagrams (no invented content).

## Remaining

- Live confirmation of EasyFlix hero size/overflow after this CSS deploy: NOT RUN.
- JA hero parity for elevated projects in [slug].astro.
- Elevate remaining dry heroes: reseller-ai, crashscope, vektordeck, rainmeter-clock.
- Full 1440/390 EN+JA visual audit.
- Optional verify-dist pixel guard.
- build:verify on Node 22.

Next action: confirm live EasyFlix hero after deploy, then JA parity and remaining heroes.
