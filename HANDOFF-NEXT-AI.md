# HANDOFF FOR THE NEXT AI — Website Polish

Written 2026-12-25, about 21:50 America/Recife (UTC-3), by CHOOM. Updated 2026-12-25 ~23:00 UTC-3. For any future Grok, ChatGPT, Claude, or other assistant. The repository is the source of truth, not an old chat.

## #1 PRIORITY — DONE (carousel + captures + diagrams)

Carousel auto-rotation, bottom arrows/dots/PAUSE/keyboard, and real middle-left/middle-right side arrows are restored on EN and JA (`d3f94e7b`). Live verification in this session: auto-rotation advances slides, side arrows exist, JA toggle and sides present.

Real product captures are shown:
- CrashScope overview (`74a70986`)
- VektorDeck dashboard and MinimalClock desktop (`7511d220`)

Diagrams that only repeat existing page facts (`c3f06f1e`):
- CrashScope: three bars for working-set numbers already in the table (91.71 MB, 95.36 MB, 4.96 MB). Scale labelled 0–100 MB. App icon by title.
- ConfigTrace, GapTrace, ExactArtifact: four-step flows copied from their own text.

`reseller.webp` and `reelshelf.webp` are 256px icons, not product screenshots. Do not use them as UI captures. ReelShelf is only a redirect to EasyFlix. RevDev’s dashboard stays unpublished on that case study.

Next: another visual that restates existing page text, or a capture that is already public and not behind a publication gate. Japanese pages for EasyFlix, ConfigTrace, GapTrace, ExactArtifact, CrashScope, VektorDeck, RevDev, the retro pipeline, and MinimalClock now show a short path using words already on those pages. Do not invent metrics. Do not redo the above.

Desktop menu: inactive Work/About/Résumé/Contact words were `#737c80` (about 4.52:1). They are now `#8b9498` (about 6.23:1). The current page stays `#edf0ec` with a full-width underline. Buttons use `white-space: nowrap`. Measured at 390px: no sideways scroll and no wrapped button labels. Primary buttons stay the light fill. This was measured, not an owner sign-off.

## Where you are

- Public repo: `marcelosofficial-ctrl/portfolio`
- Live site: https://marcelosofficial-ctrl.github.io/portfolio/
- Live branch: `main`
- Live head: `c3f06f1e` (diagrams). Continuity files updated in later commits.
- Existing continuity: `docs/design/CONTINUITY/START_HERE.md` and `CURRENT_STATE.md` on `main`.
- Older design branch `design/career-brand-refresh-2026-12-24` tip `b8a0eb94edb30594aaff50733b17e927a0d49589` is historical. Current polish is landing on `main`. Do not restart work from the old design branch.

## Guardrails

- NEVER delete, rewrite, or force-push `preservation/production-2026-12-24`. It is still `6c42fcf4e03fc57c50c2e5ad89bef642b9289c95`.
- NEVER force-push `main`.
- NEVER commit raw LinkedIn archive data, private contact details, or other personal data to this public repo.
- Do not invent titles, dates, employers, languages, or credentials.
- Do not edit LinkedIn itself. The kit is for the owner to paste.
- Refine the existing site. Do not start over. Keep going until it is polished, sleek, and Apple-like, unless the owner stops the work.

## LinkedIn kit and remaining owner gaps

Paste-ready kit: `docs/design/LINKEDIN_PASTE_READY_2026-12-25.md` on `main`.

Still open, marked as gaps. Do not fill these by guessing:

- Exact month/year dates for electrical work and Alma
- Official legal names for the electrical employer and the 2023–2025 roles
- Whether Coffee Manager was the official title
- Language names and proficiency levels
- First Aid & CPR and RSA issuer / current status
- BCIT program name, dates, and completion status beyond electrical studies/training

LinkedIn archive: first installment email is login-gated, expires ~21:07 UTC-3 on 28 Dec 2026. Larger archive not yet arrived. When a sanitized export is available, extract public-safe facts only. Never commit the raw archive.

## Exact next steps

1. Fetch live `main`. If it is newer than the last diagram commit, read the newest commits and this file before changing anything.
2. Confirm `preservation/production-2026-12-24` is still `6c42fcf4e03fc57c50c2e5ad89bef642b9289c95`.
3. Continue small verified polish units on `main` only if a real visual or accessibility gap remains. Button and nav measurement on 2026-12-25 ~23:20 UTC-3: primary buttons keep the light fill, secondary buttons stay readable, inactive desktop nav is `#8b9498`, current-page underline spans the word, and buttons do not wrap at 390px. Owner visual look is still welcome. Do not redo that pass unless a new page fails.
4. Keep the LinkedIn kit current, but leave owner gaps marked until the owner or a sanitized export confirms them.
5. Commit a short checkpoint after each unit: what changed, SHA, what is next.
