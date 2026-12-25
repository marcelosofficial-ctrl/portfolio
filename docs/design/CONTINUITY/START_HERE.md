# START HERE — MARCELO/LAB career-brand project

The GitHub repository is the persistent source of truth. Do not depend on an old chat transcript.

## 1. Live refs first

Repository: https://github.com/marcelosofficial-ctrl/portfolio

- Production: `main`
- Frozen source snapshot: `preservation/production-2026-12-24`
- Only permitted website work branch: `design/career-brand-refresh-2026-12-24`

Expected production baseline: `6c42fcf4e03fc57c50c2e5ad89bef642b9289c95`. Re-fetch all refs before work. Never assume a SHA in a handoff is still current.

GitHub profile repository: https://github.com/marcelosofficial-ctrl/marcelosofficial-ctrl
- Production: `main`, expected `c9ecfddc6065f47c07f4eb0284861491f92bcbb9`.
- Proposal: `design/profile-career-brand-2026-12-24`, final Unit 6 SHA `888ce58a029c0b7758f47388181cb4fa4048d14e`.
- Draft PR #2 remains open and unmerged. Re-fetch its status; do not merge without explicit owner approval.

## 2. Read in order

1. `AGENTS.md`
2. `.github/copilot-instructions.md` when using Copilot
3. `docs/design/CONTINUITY/CURRENT_STATE.md`
4. `docs/design/CONTINUITY/DECISIONS.md`
5. `docs/design/CONTINUITY/UNIT_LOG.md`
6. `docs/design/CAREER_BRAND_DESIGN_BRIEF_2026-12-24.md`
7. `docs/design/CAREER_BRAND_CROSS_PLATFORM_SPEC_2026-12-24.md`
8. `docs/design/PROJECT_PROOF_INVENTORY_2026-12-24.md`
9. `docs/design/UNIT_3_WEBSITE_SOURCE_VISUAL_AUDIT_2026-12-24.md`
10. `docs/design/CONTINUITY/BACKUP_AND_RESTORE.md`
11. `docs/design/CONTINUITY/PROJECT_BACKUP_MANIFEST.md`
12. `docs/design/CONTINUITY/REFERENCE_SKILLS.md`
13. `docs/design/CONTINUITY/SKILL_USAGE_CHECKLIST.md`
14. Relevant local skill under `.agents/skills/`
15. `docs/design/LINKEDIN_OPTIMIZATION_KIT_2026-12-24.md`
16. `docs/design/UNIT_7_LINKEDIN_PREPARATION_2026-12-24.md`

## 3. Objective and project rules

Improve the existing MARCELO/LAB website and connected GitHub/LinkedIn presentation for hiring managers. Refine, do not replace. Preserve the Astro website, established identity, bilingual pages, real case studies and working behavior.

Exactly one bounded unit per assistant exchange; absolute limit 15. Save evidence and GitHub checkpoints after each unit. Use pinned Emil and Taste instructions as real design inputs. Never claim browser QA unless performed. Do not invent facts or credentials.

## 4. Current progress and next action

Units 1–9 responsive/browser QA are complete as scoped; latest tested head `74f9b4e90fa758777f4be1ca8c62748ddbbe8aed` passed CI run `51704065887`. The repository's downloadable résumé PDF remains stale; a verified replacement is available in the originating chat but the binary source file still needs to be replaced before Unit 10.

- Unit 6 GitHub profile proposal is in draft PR #2. It is not merged or published; keep it awaiting owner review.
- Unit 7 LinkedIn copy, skills, Featured order, Experience fact-check and cover asset are prepared for owner review in `docs/design/LINKEDIN_OPTIMIZATION_KIT_2026-12-24.md`. The report is `docs/design/UNIT_7_LINKEDIN_PREPARATION_2026-12-24.md`; editable SVG source is `docs/design/unit-7-linkedin-kit/cover/linkedin-cover-1584x396.svg`; an upload-ready 1584 × 396 PNG was produced in the originating chat. No LinkedIn account was accessed or edited.
- Exact Experience dates/titles/employers and some credential/language facts remain for owner confirmation.

Unit 8 report: `docs/design/UNIT_8_WEBSITE_REFINEMENTS_2026-12-24.md`. Page/style source commit: `290db991c3c96a0f59017fa2d29a76c9eafe2906`; verifier correction/final implementation head: `a33ec88204fcdd52f4012f5c86983a9055b4bede`. The initial page/style change touched 10 files and the follow-up aligned two stale verifier expectations in `scripts/verify-dist.mjs`. The detailed recruiter-facing project cards, About achievements and English/Japanese Software/QA HTML résumés now use CrashScope → EasyFlix → VektorDeck → Retro Game Vision → RevDev. The homepage carousel retains its existing editorial sequence and controls. Selected metadata labels have stronger contrast; the canonical role line is visible on both homepages and both Software/QA résumé pages. No production files changed.

Next: upload the prepared file `Marcelo_Ellwanger_Software_QA_Resume.pdf` (download from this chat; 160,073 bytes; SHA-256 `2b83ca231203b80ed9e2ec552af6979e718bfa0e95c73fc1d4e5d558d6f029ed`) to `public/resume/` on branch `design/career-brand-refresh-2026-12-24` using **Add file → Upload files** and commit to the current branch. If GitHub rejects the existing path, remove the old PDF on this working branch and upload the replacement in the next commit. Then I will verify the GitHub blob and CI artifact/hash. Unit 9 Chromium QA passed; report: `docs/design/UNIT_9_RESPONSIVE_QA_REPORT_2026-12-24.md`; run `51704065887`. Keep PR #39 draft/unmerged. After the PDF sync, Unit 10 is a dedicated visual polish pass on the existing website—not a rebuild. Unit 11 re-tests those changes. Unit 12 is before/after review and explicit owner approval.

## 5. Safety

- Do not modify portfolio `main` or the preservation branch.
- Do not merge/deploy the website or merge profile PR #2 without explicit owner approval.
- Do not access/edit LinkedIn; Unit 7 materials are for the owner to apply.
- Do not invent employment dates, titles, employer names, credentials, language proficiency or software employment.
- Keep location at country level only; no town/prefecture/neighborhood or personal email.
- Prefer built-in tools; Claude's free-plan quota is small, so use it only when truly necessary.
- Keep public portfolio content free of private support-campaign or creator-partnership details.

## 6. Completion standard

A unit requires a useful deliverable, evidence, a GitHub commit, changed-path verification and an exact next step. If blocked, record the blocker honestly. Stop after one defined unit.

## 7. Durable memory

- Design brief: `docs/design/CAREER_BRAND_DESIGN_BRIEF_2026-12-24.md`
- Cross-platform specification: `docs/design/CAREER_BRAND_CROSS_PLATFORM_SPEC_2026-12-24.md`
- Verified project claims: `docs/design/PROJECT_PROOF_INVENTORY_2026-12-24.md`
- Website audit: `docs/design/UNIT_3_WEBSITE_SOURCE_VISUAL_AUDIT_2026-12-24.md`
- Unit 6 report: `docs/design/UNIT_6_GITHUB_PROFILE_REFRESH_2026-12-24.md`
- Unit 7 LinkedIn kit/report: `docs/design/LINKEDIN_OPTIMIZATION_KIT_2026-12-24.md`, `docs/design/UNIT_7_LINKEDIN_PREPARATION_2026-12-24.md`
- Unit 8 website refinements: `docs/design/UNIT_8_WEBSITE_REFINEMENTS_2026-12-24.md`
- Unit 9 responsive QA: `docs/design/UNIT_9_RESPONSIVE_QA_REPORT_2026-12-24.md`
- AI continuity: `docs/design/CONTINUITY/`
- Pinned upstream skills and licenses: `docs/design/reference-skills/upstream/`


### Owner design direction (reaffirmed)

The user prefers upgrading and beautifying the existing website, not starting from scratch. Unit 10 must make a meaningful design-quality improvement while preserving the current Astro site, MARCELO/LAB identity, content, bilingual pages, case studies and working behavior. Focus on typography, hierarchy, spacing/rhythm, image/card composition and purposeful motion. No template replacement or generic AI aesthetic.
