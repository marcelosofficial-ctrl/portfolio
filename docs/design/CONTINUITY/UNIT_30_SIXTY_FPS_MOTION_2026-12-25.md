# Unit 30 — 60fps motion and language-switch repair

**Date:** 2026-12-25  
**Status:** COMPLETE on design branch. Local `npm run build:verify` passed.  
**Branch:** design/career-brand-refresh-2026-12-24  
**Preservation branch:** not touched.

## What changed
- Entrance motion no longer blurs. `apple-rise` and `apple-scale-in` stay on opacity, translate, and scale so the first paint can hold 60fps.
- Hero image drift is smaller (2% instead of 4.5%).
- A 2px scroll-progress line uses `scale` on `animation-timeline: scroll(root)`. Browsers without that feature, and reduced-motion users, do not get the bar.
- Language toggle hrefs use `withBase()` again and keep `data-language-choice`, so English/Japanese switches resolve to `/portfolio/...` and the verifier passes.
- No content, identity, or preservation-branch changes.

## Verification
- `npm run build:verify` passed (portfolio + artifact checks).
- Desktop homepage screenshot after motion settles shows the existing hero, carousel, proof row, and header. The empty first frame was the entrance animation, not a missing layout.

## Still owner-only
- LinkedIn account was not edited. Apply `docs/design/LINKEDIN_OPTIMIZATION_KIT_2026-12-24.md` and the cover PNG after confirming Experience facts.
- GitHub profile `main` already uses the same graphite / off-white / acid-lime system. No profile rewrite in this unit.
