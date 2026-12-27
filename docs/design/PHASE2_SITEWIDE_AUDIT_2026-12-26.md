# Phase 2 site-wide visual audit — 2026-12-26 / updated 2026-12-27

Started after owner directive. Single writer on `portfolio` `main`. Labels: VERIFIED / INFERRED / UNKNOWN / NOT RUN.

## EasyFlix screenshots and hero (VERIFIED in source + live)

- Live Pages read-back at 1440px and 390px: overflow fixed (owner QA). Natural 3838×2158, rendered constrained, no body overflow.
- Details.webp display constrained for sharpness.
- `npm run build:verify` (Node 22): NOT RUN (sandbox Node 20).

## Liquid Glass + CSS restore

- apple-stunning.css restored with print, case-scan, scroll-margin, 3+2 proof grid, EasyFlix glass, Phase 2 hero rules, and standalone `.revdev-visual` layout rule. Commit `6f00436`.

## Hero upgrades

- EN: RevDev, ConfigTrace, ExactArtifact, GapTrace, VektorDeck, MinimalClock, Retro Game Vision, CrashScope heroes elevated with existing assets/diagrams.
- JA: hero parity added as a small additive insert for RevDev / ConfigTrace / ExactArtifact / GapTrace. Commit `3996ee5`.
- Later: reseller-ai and crashscope heroes elevated (commits `c55e5e2`, `73dcff9`). All dry EN heroes done.

## Full 1440/390 EN+JA visual audit of elevated heroes (2026-12-27) — VERIFIED live

Pages checked (live GitHub Pages, last-modified matching recent commits):
- EN: revdev, configtrace, exactartifact, gaptrace, vektordeck, rainmeter-clock (MinimalClock), reseller-ai, crashscope
- JA: revdev, configtrace, exactartifact, gaptrace, vektordeck, rainmeter-clock, reseller-ai, crashscope

Results at emulated 1440×900 and 390×844:
- Horizontal overflow: none detected on any page (scrollWidth === clientWidth within tolerance).
- Hero visuals present and rendering (existing icons, diagrams, overview image for CrashScope, field pipeline for Retro Game Vision).
- No body-level horizontal scroll issues observed.

Live deploy of the elevation commits: VERIFIED via last-modified timestamps and content read-back.

## Phase 2 mobile polish batch (2026-12-27) — VERIFIED in source

Concrete gaps found on live 390px:
- Homepage carousel small-project motif labels (`RAINMETER`, `MANIFEST / MATCH`) rendered at ~6.72px.
- About page meta at ~7.3px.
- Low contrast gray on some meta text.

Shipped in `src/styles/apple-stunning.css` (commit `a2b2778`):
- Mobile typography floor: meta labels raised to 0.72rem (~11.5px) with improved color `#a8b0b4` and letter-spacing.
- Spacing rhythm: extra air under identity hero, between project tiers, and in small-project grid on ≤820px.
- Applies to EN + JA (shared CSS).

## verify-dist pixel/layout guard

- Present: `scripts/verify-dist.mjs` (routes, assets, content, language pairs, privacy, link integrity) + `scripts/verify-artifacts.mjs`.
- Wired in package.json: `"verify": "node scripts/verify-dist.mjs && node scripts/verify-artifacts.mjs"` and `"build:verify": "npm run build && npm run verify"`.
- Full run: NOT RUN here (Node 20.20.2; Astro 7 requires ≥22.23.4 for build).

## Remaining

- Live Pages deploy of the typography floor: pending verification after Actions completes.
- Optional deeper contrast/interaction pass or Node 22 build:verify.

Next action: verify live deploy of `a2b2778` on homepage/about at 390px, then optional Node 22 build:verify.
