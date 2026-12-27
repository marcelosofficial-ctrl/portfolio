# Phase 2 site-wide visual audit — 2026-12-26

Started after owner directive. Single writer on `portfolio` `main`. Labels: VERIFIED / INFERRED / UNKNOWN / NOT RUN.

## EasyFlix screenshots and hero (VERIFIED in source + live)

- Live Pages read-back: natural 3838×2158, rendered width ~750 on current viewport, body overflow false. CSS restore with Liquid Glass rules is live.
- Details.webp display constrained for sharpness.
- `npm run build:verify` (Node 22): NOT RUN (sandbox Node 20).

## Liquid Glass + CSS restore

- apple-stunning.css restored with EasyFlix Liquid Glass tail + Phase 2 hero rules (commit `7bc7b19`, SHA `8999d17163a24afd1f852288eb57ebf9954cd99b`). Live overflow resolved.

## Hero upgrades

- EN: RevDev, ConfigTrace, ExactArtifact, GapTrace heroes elevated with existing designed pipeline diagrams (no invented content).

## Remaining

- JA hero parity for elevated projects in [slug].astro (move existing diagrams into hero).
- Elevate remaining dry EN heroes: reseller-ai, crashscope, vektordeck, rainmeter-clock.
- Full 1440/390 EN+JA visual audit.
- Optional verify-dist pixel guard.
- build:verify on Node 22.

Next action: JA hero parity for RevDev / ConfigTrace / ExactArtifact / GapTrace.
