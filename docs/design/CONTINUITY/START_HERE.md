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

The website refresh is live. `main` is `de2305015eb15fd07bff2267da9ba06a6f7cf219`. Deploy run `51714895100` succeeded. The GitHub profile refresh is merged. Profile `main` is `0dcc4c8a91c141cc79503d7e95937dd424c6b0dc`. The old website source is still on `preservation/production-2026-12-24` at `6c42fcf4e03fc57c50c2e5ad89bef642b9289c95`. LinkedIn was not edited. Do not touch the electrician repository from this project. Read `docs/design/CONTINUITY/CURRENT_STATE.md` and re-fetch before editing. Do not invent employment dates or titles. Do not start a new website.

- Unit 6 GitHub profile proposal is in draft PR #2. It is not merged or published; keep it awaiting owner review.
- Unit 7 LinkedIn copy, skills, Featured order, Experience fact-check and cover asset are prepared for owner review in `docs/design/LINKEDIN_OPTIMIZATION_KIT_2026-12-24.md`. The report is `docs/design/UNIT_7_LINKEDIN_PREPARATION_2026-12-24.md`; editable SVG source is `docs/design/unit-7-linkedin-kit/cover/linkedin-cover-1584x396.svg`; an upload-ready 1584 × 396 PNG was produced in the originating chat. No LinkedIn account was accessed or edited.
- Exact Experience dates/titles/employers and some credential/language facts remain for owner confirmation.

Unit 8 report: `docs/design/UNIT_8_WEBSITE_REFINEMENTS_2026-12-24.md`. Page/style source commit: `290db991c3c96a0f59017fa2d29a76c9eafe2906`; verifier correction/final implementation head: `a33ec88204fcdd52f4012f5c86983a9055b4bede`. The initial page/style change touched 10 files and the follow-up aligned two stale verifier expectations in `scripts/verify-dist.mjs`. The detailed recruiter-facing project cards, About achievements and English/Japanese Software/QA HTML résumés now use CrashScope → EasyFlix → VektorDeck → Retro Game Vision → RevDev. The homepage carousel retains its existing editorial sequence and controls. Selected metadata labels have stronger contrast; the canonical role line is visible on both homepages and both Software/QA résumé pages. No production files changed.

The PDF upload step is finished. `public/resume/Marcelo_Ellwanger_Software_QA_Resume.pdf` on this branch is the 2-page replacement (SHA-256 `5cf5b071c89dd73b46afb580eb6732b242fcc5ede3299fdc448de9e6780b711e`). Unit 10 polish is in `src/styles/career-polish.css` and the English/Japanese homepages. Report: `docs/design/UNIT_10_VISUAL_POLISH_2026-12-25.md`. Keep PR #39 draft. Unit 12 is the before/after review and explicit owner approval. Do not merge or deploy without that yes.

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
