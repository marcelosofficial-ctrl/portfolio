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

- Truncated stub was written earlier due to content-size limits. **Restored byte-for-byte** from clean commit `9d2a4f0`. Size 40160, SHA `9f194160602e119c29df8e84a6c473802848dd63`. Commit `9bd721ed`. Build-breaking stub removed.
- JA hero parity (additive insert of existing diagrams into case-hero) still pending and must be done as a small edit on the full file.

## Remaining

- JA hero parity as a small additive edit on the restored full file.
- Elevate remaining dry EN heroes: reseller-ai, crashscope, vektordeck, rainmeter-clock.
- Restore missing `.revdev-visual` layout rule from `00bf630` if not already present.
- Full 1440/390 EN+JA visual audit.
- Optional verify-dist pixel guard.
- build:verify on Node 22.

Next action: confirm Pages deploy is green after this restore, then do JA hero parity as a small additive edit.
