# Sleek draft: state and handoff

Branch: `design/motion-2026-12-28`. Live site: `main` (ef62e1f). Backup: `backup/live-2026-12-28`. Nothing is published.

## Done
- Motion layer (`motion-fx.css`, `motion-fx.js`): see MOTION_RESEARCH_2026-12-28.md.
- Sleek layer (`src/styles/sleek.css`, imported last): headline line with accent, readable labels, softer surfaces, 5-across proof row, 3-across core products, hero light, styled footer, styled EasyFlix hero and case-page nav, Japanese line breaks.
- Fixed bugs also present on live: missing `.visually-hidden` (garbled phone MENU button), EasyFlix page sideways scroll, unstyled footer.
- Fixed draft-only bug: typing/decode effects showed their text twice (same missing rule). The first preview video had this.

## Checks
- `npm run build:verify` passes. `node scripts/verify-content.mjs` compares the draft with every text string and link of the live build (34 pages). Re-run it after each change.
- Chromium only. NOT RUN: real phone, Safari, Firefox, measured 60 fps.

## Next
- Owner looks at the preview and says publish or change.
- 17 old stylesheets overlap (~11k lines). Consolidate only with before/after screenshot comparison.
- Legacy alias pages (forgedeck, media-library, reelshelf; noindex) scroll 10px sideways.
- Japanese headline has no accent colour: `verify-dist.mjs` matches that sentence literally.

## Publish (owner approval only)
Merge the branch into `main`; GitHub Pages deploys by itself. Undo: revert the merge, or reset from the backup branch with owner approval.
