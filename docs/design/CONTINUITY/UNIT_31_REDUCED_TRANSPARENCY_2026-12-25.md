# Unit 31 — reduced-transparency fallback

**Date:** 2026-12-25  
**Commit:** 2ffc3ed5c4da2ea4a28afc7ead9f75bca0a27619  
**Branch:** main  
**Preservation branch:** untouched at 6c42fcf

## What changed

Added a `@media (prefers-reduced-transparency: reduce)` block in `src/styles/apple-stunning.css`.

When the user requests reduced transparency, the header, mobile nav, and language toggle drop their backdrop-filter and use solid near-black backgrounds. Normal users see no change.

This matches the Apple brief requirement for glass fallbacks without altering the live visual for standard settings.

## Verification

- File updated and committed to main.
- Continuity docs (START_HERE, CURRENT_STATE, UNIT_LOG) updated in the same run.
- Preservation branch was not modified.

## Next

Owner applies the LinkedIn kit after confirming Experience facts. Optional real-device QA.
