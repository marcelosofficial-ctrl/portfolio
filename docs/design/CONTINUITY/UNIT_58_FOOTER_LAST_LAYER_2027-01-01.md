# Unit 58 — Footer air on the real last layer

**Date:** 2027-01-01
**Status:** Prepared after Unit 57 verified partially. Tier spacing and link color applied. Footer padding stayed 0 because sleek.css is imported after apple-stunning and resets `.site-footer` padding.
**Preservation:** not touched (`6c42fcf`).

## What changed
- New `src/styles/apple-final.css`, imported last in BaseLayout.
- Footer air, edge, and link color live there so later sheets cannot reset them.

## Why
apple-stunning is not the last import. phase2, motion-fx, sleek, lingomingle, slide-motion, and page-motion come after it.

## Not changed
Content, bilingual routes, preservation branch, LinkedIn account.
