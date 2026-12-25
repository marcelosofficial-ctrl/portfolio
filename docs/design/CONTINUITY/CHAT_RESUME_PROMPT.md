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

Units 1–8 are complete as scoped; Unit 8 automated build, content and artifact verification passed in GitHub Actions run 51699244133. Unit 6 profile proposal is open in draft PR #2 and remains unmerged. Unit 7 LinkedIn materials are prepared for owner review; no LinkedIn account was accessed or changed.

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

**Unit 9 — rendered responsive-browser QA and résumé PDF/content review**, on the latest live HEAD of `design/career-brand-refresh-2026-12-24`. Unit 8 page/style commit is `290db991c3c96a0f59017fa2d29a76c9eafe2906`; verifier correction/final implementation head is `a33ec88204fcdd52f4012f5c86983a9055b4bede`; report is `docs/design/UNIT_8_WEBSITE_REFINEMENTS_2026-12-24.md`. Build/content/artifact CI already passed on run 51699244133. Re-fetch live refs first. Check project routes/assets; compare the HTML Software/QA résumé against `public/resume/Marcelo_Ellwanger_Software_QA_Resume.pdf`; then complete Taste/Emil viewport, keyboard/focus, reduced-motion, touch, zoom and overflow review. Be exact about what did and did not run. Do not merge or deploy.

## Unit 8 result

The detailed recruiter-facing cards, About achievements and both English/Japanese Software/QA HTML résumé lists now use CrashScope → EasyFlix → VektorDeck → Retro Game Vision → RevDev. The homepage carousel remains in its earlier editorial sequence. The role line and selected metadata contrast were improved. The page/style implementation touched ten files, and `scripts/verify-dist.mjs` was updated to expect the canonical EN/JA résumé role line. The first CI attempt exposed those two stale expectations; the corrected run 51699244133 passed all build/content/artifact checks. The downloadable PDF remains unchanged and must be inspected in Unit 9.

## Unit 8 verification

- Draft PR #39: https://github.com/marcelosofficial-ctrl/portfolio/pull/39 — open, draft, mergeable, unmerged.
- Passing CI run: https://github.com/marcelosofficial-ctrl/portfolio/actions/runs/51699244133.
- Build and repository verifier passed; 281 passing assertions, 694 local references resolved, portfolio verification passed, artifact verification passed.
- Browser QA and PDF comparison are not complete.

## Safety

- Do not edit portfolio `main` or preservation.
- Do not merge/deploy the website or merge profile PR #2 without explicit owner approval.
- Do not access/edit LinkedIn. Unit 7 materials are a draft for the owner.
- Do not invent employment dates, employer names, titles, education, certificates, language levels or software employment.
- Keep location country-level only; no town/prefecture/neighborhood or personal email.
- Prefer built-in tools. Claude's free-plan daily quota is small; reserve it for truly necessary work.
- Exactly one bounded unit per exchange; maximum 15 total. Checkpoint GitHub and update continuity at unit boundaries.
- Explain in plain language and report unrun checks honestly.
