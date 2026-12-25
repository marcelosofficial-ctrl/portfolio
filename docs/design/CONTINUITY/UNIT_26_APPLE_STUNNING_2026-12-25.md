# Unit 26 — Apple-stunning optical and material pass

**Date:** 2026-12-25  
**Status:** Prepared on design branch. Not merged. Not deployed.  
**Branch:** design/career-brand-refresh-2026-12-24

## What changed
- New last-loaded stylesheet `src/styles/apple-stunning.css`.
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
Merge to main via PR and deploy when owner confirms the visual result is desirable. LinkedIn kit remains ready for owner application.
