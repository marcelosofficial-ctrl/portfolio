# Unit 53 — Sticky header material

**Date:** 2027-01-01
**Status:** Prepared after Unit 52 confirmed live at 1440px (`position: sticky`, stays at top after 900px scroll).
**Preservation:** not touched (`6c42fcf`).

## What changed
Desktop sticky header fill is denser (0.78) and sets both `backdrop-filter` and `-webkit-backdrop-filter` so content under the bar is blurred, not just dimmed.
A soft drop shadow gives the bar a little depth.
Opaque fallback if blur is unsupported.

## Why
Live check: header stuck correctly, but computed backdrop was none and the fill was 0.62. Content sliding under that bar is harder to read.

## Not changed
Content, identity, bilingual routes, mobile sheet, preservation branch, LinkedIn account.
