# Unit 10 — Visual polish on the existing site, plus résumé PDF sync

**Date:** 2026-12-25  
**Status:** COMPLETE on the design branch. Not merged. Not deployed.  
**Branch:** `design/career-brand-refresh-2026-12-24`  
**Production and preservation:** still `6c42fcf4e03fc57c50c2e5ad89bef642b9289c95`

## What this unit did

The existing Astro site was upgraded in place. It was not rebuilt.

1. The downloadable Software / QA résumé PDF now matches the updated HTML résumé.
2. The hiring line is easier to see.
3. Proof numbers lead with the strongest evidence.
4. Project status chips can be told apart without relying on color alone.
5. Product screenshots keep more of the real interface visible.

## Résumé PDF

The chat upload of the earlier PDF timed out, so this unit printed a new one from the current English Software / QA résumé.

- Path: `public/resume/Marcelo_Ellwanger_Software_QA_Resume.pdf`
- Pages: 2 A4
- Size: 73,360 bytes
- SHA-256: `5cf5b071c89dd73b46afb580eb6732b242fcc5ede3299fdc448de9e6780b711e`
- Role line present: Software Engineering · QA / Automation · Technical Systems
- Project order: CrashScope → EasyFlix → VektorDeck → Retro Game Vision → RevDev
- EasyFlix evidence: 219 / 219 tests
- No ReelShelf, no stale 48-test claim, no localhost URL
- Printed links point at the live portfolio, LinkedIn and GitHub

`npm run verify` passed, including the PDF artifact check.

## Visual changes

New file, loaded last so it can be removed without untangling older CSS:

- `src/styles/career-polish.css`

Homepage edits, English and Japanese:

- Proof strip order is now CrashScope tests, EasyFlix tests, CrashScope 1.3 line, VektorDeck source, trade hours. Same facts. Stronger order.
- Status chips gained a maturity class: `is-released`, `is-mixed`, `is-progress`, `is-field`, `is-source`, `is-shipped`.
- Released chips are solid lime with dark text. In-progress chips stay an outline. Mixed CrashScope keeps the words and a lime inset bar. The words still say the status.

Polish notes from the owner’s Instagram list that were applied here:

- Button labels do not wrap, except the existing very-narrow 320px rule that already allows the longest label to wrap on purpose.
- Caption fades use an eased multi-stop gradient, not a hard two-stop fade.
- Monospace figures use a slashed zero.
- Small interface labels are medium weight, not hairline.
- Focus rings stay.
- No sideways scrolling was found at 320, 390, 768, 1024, 1440 or 1920.
- No new animation was added.

Already true before this unit, so they were left alone: meta tags and preview image, `svh` page height, the existing focus ring, reduced-motion support.

Deliberately not changed, because they are part of the identity the owner wants to keep: alignment grid in the lab panels, the dark palette, the carousel, the case studies, and the existing shadow system.

## Checks run in this unit

- `npm run build` and `npm run verify` passed. 694 local references resolved.
- Chromium: English home at 320 / 390 / 768 / 1024 / 1440 / 1920. Japanese home, About and Software résumé at 390 and 1440. No document overflow.
- Carousel Next moved CrashScope to EasyFlix. Pause control updated. Mobile nav opened and Escape restored focus to the menu button.
- Reduced motion: sampled carousel transition and animation durations computed to `0s`.
- Not done: a physical phone, a screen reader, or native browser 200% zoom. Do not describe those as tested.

## Safety

Draft PR #39 stays draft. Do not merge. Live `main` and `preservation/production-2026-12-24` were not updated. LinkedIn was not edited. GitHub profile PR #2 was not merged.

## Next

Unit 11 is the owner-facing before/after review only if a fresh full pass is still wanted. The checks above already cover the Unit 11 overflow, interaction and reduced-motion list for this polish. Unit 12 is still the approval gate. Nothing goes live until the owner says so.
