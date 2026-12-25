# Unit 32 — skip-to-content link

**Date:** 2026-12-25  
**Commit:** 533a8ec5146183625f8008a2cf3d1301d75ceeb6  
**Branch:** main  
**Preservation branch:** untouched at 6c42fcf

## What changed

Added a skip link as the first focusable element in BaseLayout.astro. It is visually hidden until keyboard focus, then slides into view with a lime outline. The main landmark now has id="main-content" and tabindex="-1" so the skip target is focusable.

English: "Skip to content". Japanese: "本文へスキップ".

## Verification

- Committed to main.
- Continuity docs updated.
- Preservation branch was not modified.

## Next

Owner applies the LinkedIn kit after confirming Experience facts. Optional real-device QA.
