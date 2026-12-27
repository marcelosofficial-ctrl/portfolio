# Phase 2 site-wide visual audit — 2026-12-26

Started after owner directive. Single writer on `portfolio` `main`. Labels: VERIFIED / INFERRED / UNKNOWN / NOT RUN.

## EasyFlix screenshots and hero (VERIFIED in source + live)

- Live Pages read-back at 1440px and 390px: overflow fixed (owner QA). Natural 3838×2158, rendered constrained, no body overflow.
- Details.webp display constrained for sharpness.
- `npm run build:verify` (Node 22): NOT RUN (sandbox Node 20).

## Liquid Glass + CSS restore

- apple-stunning.css fully restored from `00bf630` base (print rules, `.case-scan`, anchor `scroll-margin-top`, homepage 3+2 `.identity-proof` grid) + EasyFlix Liquid Glass + Phase 2 hero-visual rules. Commit `e83ec2c`, SHA `b733ae6cccc29d87d77324cd640df548f485fffe`.

## Hero upgrades

- EN: RevDev, ConfigTrace, ExactArtifact, GapTrace heroes elevated with existing designed pipeline diagrams (no invented content).

## JA hero parity

- Attempted to add existing pipeline diagrams into the JA case-hero for RevDev / ConfigTrace / ExactArtifact / GapTrace.
- Content-size limit in the GitHub contents API path caused truncated writes. Current JA `[slug].astro` is incomplete and needs a full restore from pre-parity commit `9d2a4f0` before the hero insert can be safely applied.
- Status: BLOCKED on full file restore.

## Remaining

- Restore full `src/pages/ja/projects/[slug].astro` from `9d2a4f0`, then re-apply hero parity.
- Elevate remaining dry EN heroes: reseller-ai, crashscope, vektordeck, rainmeter-clock.
- Full 1440/390 EN+JA visual audit after CSS + JA deploy.
- Optional verify-dist pixel guard.
- build:verify on Node 22.

Next action: restore full JA template from pre-parity commit, then add hero visuals.
