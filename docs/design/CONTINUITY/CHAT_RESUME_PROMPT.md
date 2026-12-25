# Copy/paste prompt for any new AI chat

We are continuing the MARCELO/LAB career-brand project. GitHub is the persistent source of truth; do not depend on an old chat transcript.

Repository: https://github.com/marcelosofficial-ctrl/portfolio  
Read first: `docs/design/CONTINUITY/START_HERE.md`

## Fetch live state first

Fetch these before working:
- Portfolio `main` and `preservation/production-2026-12-24` (expected production baseline `6c42fcf4e03fc57c50c2e5ad89bef642b9289c95`).
- Portfolio working branch `design/career-brand-refresh-2026-12-24` (fetch its actual live HEAD).
- GitHub profile `main` (expected `c9ecfddc6065f47c07f4eb0284861491f92bcbb9`) and proposal branch `design/profile-career-brand-2026-12-24` (Unit 6 SHA `888ce58a029c0b7758f47388181cb4fa4048d14e`).

## Current state

Units 1–10 are complete on the design branch. The résumé PDF is synced (SHA-256 `5cf5b071c89dd73b46afb580eb6732b242fcc5ede3299fdc448de9e6780b711e`). Unit 10 report: `docs/design/UNIT_10_VISUAL_POLISH_2026-12-25.md`. Draft website PR #39 and draft profile PR #2 stay unmerged. LinkedIn was not edited. Production main is still `6c42fcf4e03fc57c50c2e5ad89bef642b9289c95`.

Read:
- `docs/design/CONTINUITY/CURRENT_STATE.md`
- `docs/design/CONTINUITY/DECISIONS.md`
- `docs/design/CONTINUITY/UNIT_LOG.md`
- `docs/design/CAREER_BRAND_DESIGN_BRIEF_2026-12-24.md`
- `docs/design/CAREER_BRAND_CROSS_PLATFORM_SPEC_2026-12-24.md`
- `docs/design/PROJECT_PROOF_INVENTORY_2026-12-24.md`
- `docs/design/UNIT_3_WEBSITE_SOURCE_VISUAL_AUDIT_2026-12-24.md`
- `docs/design/LINKEDIN_OPTIMIZATION_KIT_2026-12-24.md`
- `docs/design/UNIT_7_LINKEDIN_PREPARATION_2026-12-24.md`
- `docs/design/CONTINUITY/SKILL_USAGE_CHECKLIST.md`

## Next unit

**Next action: wait for the owner.** Do not merge PR #39 or deploy. Do not upload another PDF. Do not edit LinkedIn. The menu and every case study now point hiring readers to the Software/QA résumé. The LinkedIn cover PNG is in the repository. If the owner wants another change, edit only `design/career-brand-refresh-2026-12-24`. If they explicitly approve the website, merge PR #39 only. Profile PR #2 and LinkedIn stay separate decisions.

## Unit 8 result

The detailed recruiter-facing cards, About achievements and both English/Japanese Software/QA HTML résumé lists now use CrashScope → EasyFlix → VektorDeck → Retro Game Vision → RevDev. The homepage carousel remains in its earlier editorial sequence. The role line and selected metadata contrast were improved. The page/style implementation touched ten files, and `scripts/verify-dist.mjs` was updated to expect the canonical EN/JA résumé role line. The first CI attempt exposed those two stale expectations; the corrected run 51699244133 passed all build/content/artifact checks. The downloadable PDF was replaced later, in Unit 10.

## Unit 8 verification

- Draft PR #39: https://github.com/marcelosofficial-ctrl/portfolio/pull/39 — open, draft, mergeable, unmerged.
- Passing CI run: https://github.com/marcelosofficial-ctrl/portfolio/actions/runs/51699244133.
- Build and repository verifier passed; 281 passing assertions, 694 local references resolved, portfolio verification passed, artifact verification passed.
- Browser QA and PDF comparison are not complete.

## Unit 9 QA result

- Draft PR #39: https://github.com/marcelosofficial-ctrl/portfolio/pull/39 (open, draft, unmerged).
- Passing Unit 9 CI: https://github.com/marcelosofficial-ctrl/portfolio/actions/runs/51704065887.
- Responsive Chromium tests and key interaction checks passed; full results are in `docs/design/UNIT_9_RESPONSIVE_QA_REPORT_2026-12-24.md`.
- Public PDF was replaced on the design branch in Unit 10 and checked by CI run 51707538019. Do not upload another copy.

## Unit 9 handoff file

Superseded. The design branch already contains the résumé PDF. Current file: 2 A4 pages, 73,360 bytes, SHA-256 `5cf5b071c89dd73b46afb580eb6732b242fcc5ede3299fdc448de9e6780b711e`. Review instructions: `docs/design/UNIT_12_OWNER_REVIEW_2026-12-25.md`.

## Safety

- Do not edit portfolio `main` or preservation.
- Do not merge/deploy the website or merge profile PR #2 without explicit owner approval.
- Do not access/edit LinkedIn. Unit 7 materials are a draft for the owner.
- Do not invent employment dates, employer names, titles, education, certificates, language levels or software employment.
- Keep location country-level only; no town/prefecture/neighborhood or personal email.
- Prefer built-in tools. Claude's free-plan daily quota is small; reserve it for truly necessary work.
- Exactly one bounded unit per exchange; maximum 15 total. Checkpoint GitHub and update continuity at unit boundaries.
- Explain in plain language and report unrun checks honestly.


## Owner's design preference

The owner explicitly prefers upgrading and beautifying the existing website rather than starting from scratch. Preserve the Astro architecture, MARCELO/LAB identity, content, case studies, bilingual structure and working interactions. After the repository PDF is synchronized, Unit 10 should be a genuine visual refinement pass (typography, hierarchy, spacing/rhythm, card and image composition, page consistency, purposeful motion), not a copy-only pass. Unit 11 tests the result. Unit 12 obtains explicit owner approval before production changes.
