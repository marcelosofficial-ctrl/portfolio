# Sleek draft: state and handoff

Branch: `design/motion-2026-12-28`. Live site: `main` (ef62e1f). Backup: `backup/live-2026-12-28`. Nothing is published.

## Done
- Motion layer (`motion-fx.css`, `motion-fx.js`): see MOTION_RESEARCH_2026-12-28.md.
- Sleek layer (`src/styles/sleek.css`, imported last): headline line with accent, readable labels, softer surfaces, 5-across proof row, 3-across core products, hero light, styled footer, styled EasyFlix hero and case-page nav, Japanese line breaks.
- Fixed bugs also present on live: missing `.visually-hidden` (garbled phone MENU button), EasyFlix page sideways scroll, unstyled footer.
- Fixed draft-only bug: typing/decode effects showed their text twice (same missing rule). The first preview video had this.

- Scroll animations had never run, live or draft: the CSS minifier folded `animation-timeline` into the shorthand, which Chrome drops. Write longhands (`animation-name` ... `animation-timeline`). Guard, must print nothing: `grep -E 'animation:[^;}]*(view|scroll)\(' dist/_astro/*.css`.
- Card captures drift on scroll, heading rule on case pages, footer wordmark rise, EasyFlix page morph, decorative loops now end, case hero no longer hidden on arrival.
- Fixed: clipped CrashScope status pill, header touching the edge, colliding art captions, RevDev art box over its number tiles (also on live).
- Research: `motion-research/scroll-and-transitions.md` and `motion-research/cursor-media-micro.md`. Not yet applied: S2 headline wipe, A2 trace scrub, A3 product tilt, P3 header-still wipe.

- Independent QA (10 findings, Chromium) fixed: see-through phone menu, evidence labels printed over values, one-word-per-line columns at 761-820px, large-text clipping, 320px carousel/clock, heading blink, strip gap on wide screens. 3-across cards now need 80em (1280px at default text). Left as is: at 320px the carousel keeps one height for all slides, so short slides have space at the bottom.
- Draft-only regression found and fixed: a zero-height lazy image is never requested (VektorDeck capture missing). Lazy images need an `aspect-ratio` fallback.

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

## Later the same day: LingoMingle
- Home: LingoMingle took VektorDeck's highlighted slot; VektorDeck moved beside RevDev with more facts. CrashScope status is two chips.
- New pages `/projects/lingomingle/` and `/ja/projects/lingomingle/`; styles in `src/styles/lingomingle.css`; screens in `public/lingomingle/` (web preview from LingoMingle b88f576).
- Facts on those pages (5,909 entries, 756 tests local run, 85 practices) need re-checking before publishing.
- On public release: set `releaseURL` in `src/pages/projects/lingomingle.astro` (JA: `href` in `[slug].astro`) and change the "in development" wording (home cards, both pages, about).
- Dictionary attribution (CC BY-SA 2.0 KR) must stay wherever words or those screens appear.
- Intentional wording replacements are listed in `scripts/verify-content.mjs`.
