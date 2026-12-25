# Unit 38 — mobile menu entrance animation

**Date:** 2026-12-25  
**Commit:** b1cd2c5  
**Branch:** main  
**Preservation branch:** untouched at 6c42fcf

## What changed

In apple-stunning.css:

- The mobile menu panel fades and slides in slightly when it opens (220ms, opacity + translateY).
- prefers-reduced-motion skips the animation so the menu appears instantly.

Desktop is unchanged. The animation uses only compositor properties.

## Next

Owner applies the LinkedIn kit after confirming Experience facts. Optional real-device QA of the mobile menu.
