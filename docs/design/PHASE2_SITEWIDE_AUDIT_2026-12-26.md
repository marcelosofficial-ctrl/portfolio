# Phase 2 site-wide visual audit — 2026-12-26

Started after owner directive. Single writer on `portfolio` `main`. Labels: VERIFIED / INFERRED / UNKNOWN / NOT RUN.

## EasyFlix screenshots and hero (VERIFIED in source + live)

- `public/easyflix/home.webp` and `library.webp` replaced with 3838×2158 WebP from owner Drive originals (SHA-256 matched).
- Declared `width`/`height` and JA captions now match real pixels (no more false 2047×1151 FULL-RES claim).
- Hero status square replaced with framed Home showcase + compact chip strip.
- Details screenshot still 900×509 — no high-res original found (UNKNOWN). Not upscaled.
- Live Pages read-back of served dimensions: VERIFIED (home.webp & library.webp naturalWidth=3838, naturalHeight=2158; details.webp=900x509).
- Retina sharpness at 1440 @2x / 390 @3x: VERIFIED for home/library (natural >= rendered * DPR). Details.webp is soft when rendered large; constrain display size so 900 >= rendered CSS width × DPR.
- `npm run build:verify` (Node 22): NOT RUN (sandbox Node 20 only; Astro requires ≥22.23.4).

## Liquid Glass (this unit)

- EasyFlix hero showcase frame and chip strip now use `backdrop-filter` blur + saturate, translucent border with specular top edge.
- Fallbacks: opaque background when `backdrop-filter` unsupported; `prefers-reduced-transparency: reduce` removes blur.
- Reduced-motion: no animated glass motion added.
- Visual confirmation on device: NOT RUN.

## Remaining Phase 2 work

- Full route enumeration from `dist/` and headless screenshots at 1440 + 390 (EN + JA): NOT RUN.
- Judge other project heroes that still use the dry status panel.
- Selective Liquid Glass on floating nav / mobile menu already present from earlier units; extend only where it helps.
- Optional `verify-dist` guard against declared width > real pixels.
- Constrain EasyFlix details.webp display size on large viewports so it stays crisp (current rendered ~1178px on 1440 @2x exceeds 900px natural).
