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

Units 1–9 browser QA are complete as scoped; repository PDF replacement remains pending. Unit 9 head `74f9b4e90fa758777f4be1ca8c62748ddbbe8aed` passed GitHub Actions run 51704065887. Unit 6 profile proposal is open in draft PR #2 and remains unmerged. Unit 7 LinkedIn materials are prepared for owner review; no LinkedIn account was accessed or changed.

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

**Next action: upload the replacement PDF to the working branch.** Download `Marcelo_Ellwanger_Software_QA_Resume.pdf` from the originating chat (160,073 bytes; SHA-256 `2b83ca231203b80ed9e2ec552af6979e718bfa0e95c73fc1d4e5d558d6f029ed`). On GitHub, open `public/resume/` in branch `design/career-brand-refresh-2026-12-24`, choose Add file → Upload files, select the downloaded file, and commit it to the current branch. If the upload refuses the existing path, delete the old PDF on the design branch and upload the replacement in the next commit. Then the assistant can verify the blob/artifact and rerun CI. Unit 10 is blocked until this is done. Do not merge or deploy.

## Unit 8 result

The detailed recruiter-facing cards, About achievements and both English/Japanese Software/QA HTML résumé lists now use CrashScope → EasyFlix → VektorDeck → Retro Game Vision → RevDev. The homepage carousel remains in its earlier editorial sequence. The role line and selected metadata contrast were improved. The page/style implementation touched ten files, and `scripts/verify-dist.mjs` was updated to expect the canonical EN/JA résumé role line. The first CI attempt exposed those two stale expectations; the corrected run 51699244133 passed all build/content/artifact checks. The downloadable PDF remains unchanged and must be inspected in Unit 9.

## Unit 8 verification

- Draft PR #39: https://github.com/marcelosofficial-ctrl/portfolio/pull/39 — open, draft, mergeable, unmerged.
- Passing CI run: https://github.com/marcelosofficial-ctrl/portfolio/actions/runs/51699244133.
- Build and repository verifier passed; 281 passing assertions, 694 local references resolved, portfolio verification passed, artifact verification passed.
- Browser QA and PDF comparison are not complete.

## Unit 9 QA result

- Draft PR #39: https://github.com/marcelosofficial-ctrl/portfolio/pull/39 (open, draft, unmerged).
- Passing Unit 9 CI: https://github.com/marcelosofficial-ctrl/portfolio/actions/runs/51704065887.
- Responsive Chromium tests and key interaction checks passed; full results are in `docs/design/UNIT_9_RESPONSIVE_QA_REPORT_2026-12-24.md`.
- Public PDF is still stale; no merge/deploy until its source file is synchronized and rechecked.

## Unit 9 handoff file

Prepared file name matches the repository path: `Marcelo_Ellwanger_Software_QA_Resume.pdf`. Download from the originating chat; verified 2-page A4, 160,073 bytes, SHA-256 `2b83ca231203b80ed9e2ec552af6979e718bfa0e95c73fc1d4e5d558d6f029ed`.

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
