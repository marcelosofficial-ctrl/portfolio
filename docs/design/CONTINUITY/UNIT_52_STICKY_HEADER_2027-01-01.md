# Unit 52 — Sticky desktop header

**Date:** 2027-01-01
**Status:** Prepared on main from live `e980f70`.
**Preservation:** not touched (`6c42fcf`).

## What changed
Desktop header (min-width 821px) is `position: sticky; top: 0; z-index: 100`.
The existing Liquid Glass treatment now stays visible while scrolling, matching Apple product-site chrome.
`scroll-padding-top` keeps in-page anchors from hiding under the bar.
Scroll-progress line sits above the bar (`z-index: 120`).
Mobile already uses a sticky shell under 820px; that path is unchanged.

## Why
Live site verification: header was `position: relative` and scrolled off-screen (`getBoundingClientRect().top` was -800 after a 800px scroll). Glass on a bar that disappears is unused.

## Not changed
Content, identity, bilingual routes, preservation branch, LinkedIn account.
