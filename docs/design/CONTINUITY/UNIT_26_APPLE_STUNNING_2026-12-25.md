# Unit 26 — Apple-stunning optical and material pass

**Date:** 2026-12-25  
**Status:** Import added on design branch. Ready for preview review. Not merged. Not deployed.  
**Branch:** design/career-brand-refresh-2026-12-24

## What changed
- New last-loaded stylesheet `src/styles/apple-stunning.css`.
- Import added last in `src/layouts/BaseLayout.astro` so refinements override cleanly.
- Optical tracking on large type moved closer to Apple display cadence (-0.032em, weight 600). Japanese remains 0.
- Buttons gain soft material gradient and restrained hover.
- Cards and screenshots receive softer radius and shadow.
- Section padding increased slightly for more air.
- Header gains light backdrop blur.
- Focus rings and reduced-motion support preserved.

## Safety
- Preservation branch untouched.
- No content, structure, or bilingual changes.
- Easy to revert by removing the import.

## Next
Review the design-branch preview (or local build). Merge to main via PR and deploy only if the visual result is better and stable. LinkedIn kit remains ready for owner application.
