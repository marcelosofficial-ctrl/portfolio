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

## URGENT RECOVERY (2026-12-27) — VERIFIED

- Truncated `src/styles/apple-stunning.css` on main restored verbatim from verified blob at `a2b2778dc248464f2881b1f9c1b8c59a68b021ba`.
- Restored blob SHA: `57287f70bf18e6be078b35d61b03b26e6ed44df6`, size 21961 bytes (exact match).
- Commit: `db853dcc298523d3ca3370acd64834a52859ab06`.
- Prevention: all new additive polish lives in dedicated `src/styles/phase2-polish.css` (imported after apple-stunning.css). Large CSS files are never rewritten from generated text blobs.

## BaseLayout.astro recovery (2026-12-27) — VERIFIED

- Restored on live main at commit `be39a429cf79ad09c1478768ef821a1acb4d8845`.
- Exact size: 29 972 bytes. Blob: `1534211ceabe4438663c6dbc73da67f920bc3b90`.
- Content: verbatim a2b2778 + single added line `import '../styles/phase2-polish.css';`.
- apple-stunning.css remains byte-identical (21 961 bytes, blob `57287f70`).

## Live 1440/390 EN+JA audit after BaseLayout restore (2026-12-27) — VERIFIED

Checked live Pages at emulated 1440×900 and 390×844:
- `/`, `/about/`, `/projects/crashscope/`, `/projects/reseller-ai/`, `/projects/revdev/`
- `/ja/`, `/ja/about/`, `/ja/projects/crashscope/`, `/ja/projects/reseller-ai/`

Results:
- Horizontal overflow: none on any page at either viewport.
- Mobile typography floor active: small/meta labels compute to 11.52 px on 390 px (Phase 2 floor).
- No layout regression observed after the BaseLayout restore.

## Phase 2b additive polish (phase2-polish.css)

- Stronger mobile typography floor, muted contrast, richer card padding, and consistent press-scale feedback.
- Commit: `3bad8a222923c6c8d145ba30db1f2a2bec2a7474`.
- Additional small additive: tighter optical tracking on large mobile headings (`letter-spacing: -0.028em`). Commit: `7e1138c509e165ed8d70c312fc51239924368073`.
- Live verification: heading tracking computes to ~-2.78 px at 390 px; floor remains 11.52 px; no overflow.

## verify-dist pixel/layout guard

- Present and wired. Full run: NOT RUN here (Node 20.20.2; Astro 7 requires ≥22.23.4).

## Remaining

- Optional Node 22 `npm run build:verify`.
- Further Phase 2 polish only through small additive edits in `phase2-polish.css` (never rewrite BaseLayout.astro or apple-stunning.css via create_or_update_file for files > ~25 KB).

Next action: optional Node 22 build:verify, or continue additive polish in phase2-polish.css only.
