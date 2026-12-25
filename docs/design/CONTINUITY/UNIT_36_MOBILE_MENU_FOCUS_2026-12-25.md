# Unit 36 — mobile menu outside-click close and focus move

**Date:** 2026-12-25  
**Commit:** 80866ce  
**Branch:** main  
**Preservation branch:** untouched at 6c42fcf

## What changed

In BaseLayout.astro script:

- Clicking outside the open mobile menu (including the dimmed backdrop) closes it.
- When the menu opens, focus moves to the first link.
- When the menu closes while focus is inside it, focus returns to the menu button.

Escape still closes the menu. Desktop is unchanged.

## Next

Owner applies the LinkedIn kit after confirming Experience facts. Optional real-device QA of the mobile menu.
