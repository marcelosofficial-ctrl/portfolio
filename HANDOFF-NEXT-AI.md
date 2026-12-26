# HANDOFF FOR THE NEXT AI — Website Polish

Written 2026-12-25, about 21:50 America/Recife (UTC-3), by CHOOM. For any future Grok, ChatGPT, Claude, or other assistant. The repository is the source of truth, not an old chat.

## #1 PRIORITY — Text pages now have diagrams that only repeat their own facts.

CrashScope’s evidence section has three bars for the working-set numbers already in the table (91.71 MB, 95.36 MB, 4.96 MB). The scale is labelled 0–100 MB. The app icon sits by the title at 56px. It is not a second screenshot.

ConfigTrace, GapTrace, and ExactArtifact each have a four-step flow copied from the paragraphs already on that page. GapTrace uses plus signs between DNS, TCP, and HTTP because the page says those probes run together, not in a line.

`reseller.webp` and `reelshelf.webp` are 256px icons, not product screenshots. Do not use them as UI captures. ReelShelf is only a redirect to EasyFlix. RevDev’s dashboard stays unpublished on that case study.

Next: another visual that restates existing page text, or a capture that is already public and not behind a publication gate. Do not invent metrics.

## #1 PRIORITY — Owner brief 2026-12-25 21:59 UTC-3: carousel + visual richness

Read **`docs/design/OWNER_BRIEF_CAROUSEL_AND_VISUALS_2026-12-25.md`** before any other polish. Added by CHOOM on 2026-12-25 ~22:10 UTC-3, after Unit 51 (`6827fa7`, note `46eda1e`).

- Carousel auto-rotation is broken because the controller in `src/layouts/BaseLayout.astro` was lost: `fab1af8` deleted the 949-line layout and `1b657a2` restored a 469-line older copy without the controller (last good copy: `b4fafb9`). Bottom arrows, dots, PAUSE, keyboard and timer are unwired on EN and JA.
- The right-middle arrow is the decorative `.carousel-peek::after` chevron (`src/styles/apple-motion.css` ~602–604 / ~655–659, `pointer-events: none`), so clicks fall through to the slide `<a>` and open the project. Replace it with real semi-transparent middle-left and middle-right prev/next buttons.
- Then add real visuals to text-heavy project pages, starting with CrashScope (`src/pages/projects/crashscope.astro`, 0 images today), following `docs/design/APPLE_INSPIRED_WEBSITE_MASTER_BRIEF.md` and the vendored taste/emil skills.

## Where you are

- Public repo: `marcelosofficial-ctrl/portfolio`
- Live site: https://marcelosofficial-ctrl.github.io/portfolio/
- Live branch: `main`
- Live head when this note was last updated: see newest commit. Unit 51 code is `6827fa7` — a11y: focus rings on language toggle and resume toolbar.
- Existing continuity file: `docs/design/CONTINUITY/START_HERE.md` on `main`. It already names `main` at `6801f56` and Units 26–50. If live `main` moved after this note, the live head wins.
- Older design branch `design/career-brand-refresh-2026-12-24` tip `b8a0eb94edb30594aaff50733b17e927a0d49589` is historical. Current polish is landing on `main`. Do not restart work from the old design branch.

## Guardrails

- NEVER delete, rewrite, or force-push `preservation/production-2026-12-24`. It is still `6c42fcf4e03fc57c50c2e5ad89bef642b9289c95`.
- NEVER force-push `main`.
- NEVER commit raw LinkedIn archive data, private contact details, or other personal data to this public repo.
- Do not invent titles, dates, employers, languages, or credentials.
- Do not edit LinkedIn itself. The kit is for the owner to paste.
- Refine the existing site. Do not start over. Keep going until it is polished, sleek, and Apple-like, unless the owner stops the work.

## Recent fixes already on main

- Unit 48 `0a22cbb27dd36927da4304461e16b0a8a3b0616f` — case-study and proof card press. Note `d918d703c287385ac4f4ec9b94d765669f86b979`. LinkedIn kit also gained a recommended application order in `c6dfa41f1032a9ab348bec1e7e7aad565f32c3a1`.
- Unit 49 `7a376827ce8c64694a4844f57df571c08c7aa5f3` — readable primary buttons (including case-study download buttons) and a centered nav underline under each word. Note `3fc16108c16f1beb162d780f3071c6493039720f`. Detail: `docs/design/CONTINUITY/UNIT_49_BUTTON_NAV_UNDERLINE_2026-12-25.md`.
- Unit 50 `6801f56ea2d3a20e526c1608653921d87ae04aa6` — readable secondary buttons and a lime focus ring on buttons. Note `31546eb2526e3c418274f5dea4a428599717fa35`. Detail: `docs/design/CONTINUITY/UNIT_50_SECONDARY_BUTTONS_2026-12-25.md`.
- Earlier same evening: Units 46 and 47 (carousel pause focus, skip link, carousel arrow press).

## LinkedIn kit and remaining owner gaps

Paste-ready kit: `docs/design/LINKEDIN_PASTE_READY_2026-12-25.md` on `main`.

Still open, marked as gaps in section 11. Do not fill these by guessing:

- Exact month/year dates for electrical work and Alma
- Official legal names for the electrical employer and the 2023–2025 roles
- Whether Coffee Manager was the official title
- Language names and proficiency levels
- First Aid & CPR and RSA issuer / current status
- BCIT program name, dates, and completion status beyond electrical studies/training

LinkedIn archive status as of about 21:40 UTC-3 on 2026-12-25: the first installment email arrived at 21:07 UTC-3. It is a login-gated link, not an attachment, and expires about 21:07 UTC-3 on 28 Dec 2026. The larger archive was still pending. When a sanitized export is available, reconcile the kit against public-safe facts only. The planned facts file is `docs/design/LINKEDIN_VERIFIED_EXPORT_FACTS_2026-12-25.md`. Never paste the raw archive into this public repo. Full arrival plan lives in private `marcelosofficial-ctrl/DevRelay-Missions`, branch `main`, `choom-ops/LINKEDIN-ARRIVAL-PLAYBOOK.md`.

## Exact next steps

1. Fetch live `main`. If it is newer than `31546eb2`, read the newest commits and unit notes before changing anything.
2. Read `docs/design/CONTINUITY/START_HERE.md` and this file.
3. Confirm `preservation/production-2026-12-24` is still `6c42fcf4e03fc57c50c2e5ad89bef642b9289c95`.
4. After the #1 priority above: continue small verified polish units on `main` only if a real visual or accessibility gap remains. Owner visual check still open: primary and secondary buttons on CrashScope, EasyFlix, and the homepage, plus the Work/About/Résumé/Contact underlines.
5. Keep the LinkedIn kit current, but leave owner gaps marked until the owner or a sanitized export confirms them.
6. Commit a short checkpoint after each unit: what changed, SHA, what is next.
