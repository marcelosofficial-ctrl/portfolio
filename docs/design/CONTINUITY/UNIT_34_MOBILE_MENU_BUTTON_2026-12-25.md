# Unit 34 — mobile menu button and language hit area

**Date:** 2026-12-25  
**Commit:** 9255960  
**Branch:** main  
**Preservation branch:** untouched at 6c42fcf

## What changed

The HTML uses `.menu-toggle` and toggles `.mobile-nav` with `body.nav-open`. Existing CSS styled a different class (`.mobile-nav-toggle`) and listened for a different state, so the real button had no styles.

In `src/styles/apple-stunning.css`:

- Desktop: menu button stays hidden.
- Mobile (max-width 820px): desktop nav hides, menu button becomes a 44px touch target with a hamburger that turns into an X when open, and the mobile-nav panel is a fixed glass sheet with 48px links.
- Language toggle hit area expands to 44px via a pseudo-element without changing the visual size. On mobile the toggle is hidden because the mobile nav already has a language link.

No content, identity, or desktop layout changes. Safe to remove by deleting the added block.

## Next

Owner applies the LinkedIn kit after confirming Experience facts. Optional real-device QA of the new mobile menu.
