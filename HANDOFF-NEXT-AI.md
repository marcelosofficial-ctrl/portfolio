# HANDOFF FOR THE NEXT AI — Website Polish

Written 2026-12-25, about 21:50 America/Recife (UTC-3), by CHOOM. For any future Grok, ChatGPT, Claude, or other assistant. The repository is the source of truth, not an old chat.

## Where you are

- Public repo: `marcelosofficial-ctrl/portfolio`
- Live site: https://marcelosofficial-ctrl.github.io/portfolio/
- Live branch: `main`
- Live head when this note was written: `31546eb2526e3c418274f5dea4a428599717fa35` — docs: record Unit 50 and visual QA status (2026-12-26 00:49 UTC = 21:49 UTC-3).
- Code commit just before that note: `6801f56ea2d3a20e526c1608653921d87ae04aa6` — polish: readable secondary buttons and focus safety (Unit 50).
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
4. Continue small verified polish units on `main` only if a real visual or accessibility gap remains. Owner visual check still open: primary and secondary buttons on CrashScope, EasyFlix, and the homepage, plus the Work/About/Résumé/Contact underlines.
5. Keep the LinkedIn kit current, but leave owner gaps marked until the owner or a sanitized export confirms them.
6. Commit a short checkpoint after each unit: what changed, SHA, what is next.
