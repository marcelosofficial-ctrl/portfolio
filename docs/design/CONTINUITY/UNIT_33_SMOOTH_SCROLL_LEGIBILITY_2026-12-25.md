# Unit 33 — smooth scroll, display legibility, header settle

**Date:** 2026-12-25  
**Commit:** 6843aae  
**Branch:** main  
**Preservation branch:** untouched at 6c42fcf

## What changed

In `src/styles/apple-stunning.css`:

- `html { scroll-behavior: smooth; }` so in-page anchors (Work, etc.) settle instead of jumping.
- Reduced-motion keeps `scroll-behavior: auto` and turns off the language-toggle indicator transition.
- Large headings request `text-rendering: optimizeLegibility` for cleaner edges.
- Header background and shadow transition so the glass surface settles without a hard cut. Reduced-motion removes that transition.

No layout, content, or identity changes. Safe to remove by deleting the added block.

## Next

Owner applies the LinkedIn kit after confirming Experience facts. Optional real-device QA.
