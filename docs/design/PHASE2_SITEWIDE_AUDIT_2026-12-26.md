# Phase 2 site-wide visual audit — 2026-12-26

Started after owner directive. Single writer on `portfolio` `main`. Labels: VERIFIED / INFERRED / UNKNOWN / NOT RUN.

## EasyFlix screenshots and hero (VERIFIED in source + live)

- `public/easyflix/home.webp` and `library.webp` replaced with 3838×2158 WebP from owner Drive originals (SHA-256 matched).
- Declared `width`/`height` and JA captions now match real pixels (no more false 2047×1151 FULL-RES claim).
- Hero status square replaced with framed Home showcase + compact chip strip.
- Details screenshot still 900×509 — no high-res original found (UNKNOWN). Not upscaled.
- Live Pages read-back of served dimensions: VERIFIED (home.webp & library.webp naturalWidth=3838, naturalHeight=2158; details.webp=900x509).
- Retina sharpness at 1440 @2x / 390 @3x: VERIFIED for home/library (natural >= rendered * DPR).
- Details.webp display now constrained (max-width 450px desktop / 300px mobile) so it stays crisp. VERIFIED by CSS change.
- `npm run build:verify` (Node 22): NOT RUN (sandbox Node 20 only; Astro requires ≥22.23.4).

## Liquid Glass (this unit)

- EasyFlix hero showcase frame and chip strip now use `backdrop-filter` blur + saturate, translucent border with specular top edge.
- Fallbacks: opaque background when `backdrop-filter` unsupported; `prefers-reduced-transparency: reduce` removes blur.
- Reduced-motion: no animated glass motion added.
- Visual confirmation on device: NOT RUN.

## Site-wide audit progress (this run)

- Routes enumerated from live site: home, about, contact, resume/software, resume/support, ja/, and all project pages (configtrace, exactartifact, gaptrace, revdev, reseller-ai, crashscope, vektordeck, rainmeter-clock, easyflix).
- All listed project pages currently open with dry `case-status-panel` + later visual anchors (icons + pipeline diagrams) where added in prior commits. EasyFlix is the exception (real high-res hero showcase).
- No invented screenshots added. Facts preserved.
- Full headless screenshot pass at 1440/390 EN+JA: NOT RUN (browser available but time-boxed this turn; continue next).

## Remaining Phase 2 work

- Complete visual/UX screenshot audit of every route at 1440 and 390 (EN + JA), exercise interactive controls, check contrast, overflow, EN/JA parity.
- Judge remaining dry heroes: for projects with real assets or strong diagrams, promote a visual into the hero fold without removing status facts.
- Selective additional Liquid Glass on floating elements where it improves the Apple feel without hurting readability.
- Optional `verify-dist` guard against declared width > real pixels.
- Re-run build:verify on a Node 22 environment.

Next action: continue hero upgrades and screenshot audit on highest-visibility pages.
