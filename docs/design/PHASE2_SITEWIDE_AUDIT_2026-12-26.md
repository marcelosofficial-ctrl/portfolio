# Phase 2 site-wide visual audit — 2026-12-26

Started after owner directive. Single writer on `portfolio` `main`. Labels: VERIFIED / INFERRED / UNKNOWN / NOT RUN.

## EasyFlix screenshots and hero (VERIFIED in source + live)

- Live Pages read-back at 1440px and 390px: overflow fixed (owner QA). Natural 3838×2158, rendered constrained, no body overflow.
- Details.webp display constrained for sharpness.
- `npm run build:verify` (Node 22): NOT RUN (sandbox Node 20).

## Liquid Glass + CSS restore

- apple-stunning.css restored with print, case-scan, scroll-margin, 3+2 proof grid, EasyFlix glass, Phase 2 hero rules, and standalone `.revdev-visual` layout rule. Commit `6f00436`.

## Hero upgrades

- EN: RevDev, ConfigTrace, ExactArtifact, GapTrace, VektorDeck, MinimalClock heroes elevated with existing assets/diagrams.
- JA: hero parity added as a small additive insert for RevDev / ConfigTrace / ExactArtifact / GapTrace. Commit `3996ee5`.

## Remaining

- Elevate remaining dry EN heroes: reseller-ai (visual already in media), crashscope.
- Full 1440/390 EN+JA visual audit after these deploys.
- Optional verify-dist pixel guard.
- build:verify on Node 22.

Next action: elevate reseller-ai and crashscope heroes using existing assets.
