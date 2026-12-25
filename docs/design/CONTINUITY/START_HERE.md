# START HERE — MARCELO/LAB career-brand project

This is the entry point for any ChatGPT chat or other AI continuing the career-brand project. GitHub is the source of truth; do not depend on an old chat transcript.

## 1. Fetch live state first

Portfolio repository: https://github.com/marcelosofficial-ctrl/portfolio

- Production: `main`
- Frozen source snapshot: `preservation/production-2026-12-24`
- Only permitted website work branch: `design/career-brand-refresh-2026-12-24`

Fetch all three refs before work. Expected production baseline: `6c42fcf4e03fc57c50c2e5ad89bef642b9289c95`. If live main differs, inspect it first.

GitHub profile repository: https://github.com/marcelosofficial-ctrl/marcelosofficial-ctrl

- Production `main`: `c9ecfddc6065f47c07f4eb0284861491f92bcbb9` at Unit 6; re-fetch before continuing.
- Unit 6 proposal: `design/profile-career-brand-2026-12-24`, expected head `888ce58a029c0b7758f47388181cb4fa4048d14e`.
- Draft review: [PR #2](https://github.com/marcelosofficial-ctrl/marcelosofficial-ctrl/pull/2). It is open and unmerged. Do not merge without explicit owner approval.

## 2. Read these files in order

1. `AGENTS.md`
2. `.github/copilot-instructions.md` (when using GitHub Copilot)
3. `docs/design/CONTINUITY/CURRENT_STATE.md`
4. `docs/design/CONTINUITY/DECISIONS.md`
5. `docs/design/CONTINUITY/UNIT_LOG.md`
6. `docs/design/CAREER_BRAND_DESIGN_BRIEF_2026-12-24.md`
7. `docs/design/CAREER_BRAND_CROSS_PLATFORM_SPEC_2026-12-24.md`
8. `docs/design/PROJECT_PROOF_INVENTORY_2026-12-24.md`
9. `docs/design/UNIT_3_WEBSITE_SOURCE_VISUAL_AUDIT_2026-12-24.md`
10. `docs/design/UNIT_6_GITHUB_PROFILE_REFRESH_2026-12-24.md`
11. `docs/design/CONTINUITY/BACKUP_AND_RESTORE.md`
12. `docs/design/CONTINUITY/PROJECT_BACKUP_MANIFEST.md`
13. `docs/design/CONTINUITY/REFERENCE_SKILLS.md`
14. `docs/design/CONTINUITY/SKILL_USAGE_CHECKLIST.md`
15. The relevant local skill in `.agents/skills/`.

## 3. Project objective

Improve the existing MARCELO/LAB personal engineering portfolio and connected GitHub/LinkedIn presentation so hiring managers can quickly understand the work and trust the evidence. This is refinement, not a rebuild. Preserve the existing polished website.

## 4. Current unit and next action

Units 1–6 are COMPLETE. Unit 6's profile proposal is in draft PR #2. The final Profile integrity workflow passed on commit `888ce58a029c0b7758f47388181cb4fa4048d14e`, run `51695308957`.

Next: **Unit 7 — LinkedIn headline/About/Featured/Skills/Experience recommendations and a cover asset for owner review.** Do not access or edit the live LinkedIn account. Use the cross-platform spec and evidence boundaries. Do not invent employment details, dates, language levels or credentials.

## 5. Work rules

- Exactly one bounded unit per exchange; maximum 15.
- Save a GitHub checkpoint at each unit boundary. Update CURRENT_STATE, UNIT_LOG, START_HERE, CHAT_RESUME_PROMPT and the design brief.
- Do not rebuild. Keep the Astro site, identity, assets, bilingual structure, case studies and working content.
- Do not modify portfolio `main` or preservation. Website work stays on the design branch until approval.
- Do not merge profile PR #2 or edit profile `main` without explicit owner approval.
- No production merge/deploy or LinkedIn account edit without explicit owner approval.
- Use the pinned Taste and Emil sources for relevant design work.
- Preserve verified status, tests and source links. Never invent claims.
- Keep public project repo free of personal email, private addresses and unrelated support/creator material.
- Do not claim browser QA, screenshots or builds that were not actually run.
- Claude's free-plan daily quota is small. Prefer built-in tools and GitHub integration; use Claude only when truly necessary. Do not claim separate agents were launched if they were not.

## 6. Unit completion standard

A unit needs a useful result, evidence, a GitHub commit, verification of changed paths and an explicit next step. If blocked, record the exact blocker; do not call an unrun check passed.

## 7. Durable project memory

- Brief: `docs/design/CAREER_BRAND_DESIGN_BRIEF_2026-12-24.md`
- Cross-platform spec: `docs/design/CAREER_BRAND_CROSS_PLATFORM_SPEC_2026-12-24.md`
- Verified claims: `docs/design/PROJECT_PROOF_INVENTORY_2026-12-24.md`
- Website audit: `docs/design/UNIT_3_WEBSITE_SOURCE_VISUAL_AUDIT_2026-12-24.md`
- Unit 6 profile report: `docs/design/UNIT_6_GITHUB_PROFILE_REFRESH_2026-12-24.md`
- Backup/restore and AI continuity: `docs/design/CONTINUITY/`
- Pinned upstream skills/licenses: `docs/design/reference-skills/upstream/`
