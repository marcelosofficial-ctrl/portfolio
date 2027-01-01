# Unit 68 — Force Japanese display tracking

**Date:** 2027-01-01
**Status:** Prepared after Unit 67 deployed but the Japanese home name still computed at -0.055em.
**Preservation:** not touched (`6c42fcf`).

## What changed
- Japanese home name tracking is forced to 0.
- Line-height is forced a little more open.

## Why
The normal cascade rule was present and loaded, but the computed tracking did not change. A later or more specific rule was still winning.

## Not changed
English tracking, content, preservation branch, LinkedIn account.
