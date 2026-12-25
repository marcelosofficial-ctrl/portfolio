# Unit 9 — Responsive browser QA and résumé review

**Date:** 2026-12-24 (GitHub Actions timestamps are 25 Dec UTC)  
**Status:** Responsive/browser QA PASSED; downloadable PDF replacement prepared and verified locally; repository PDF replacement is still pending  
**Repository:** `marcelosofficial-ctrl/portfolio`  
**Working branch:** `design/career-brand-refresh-2026-12-24`  
**Latest tested branch head:** `74f9b4e90fa758777f4be1ca8c62748ddbbe8aed`  
**Draft review:** PR #39 — https://github.com/marcelosofficial-ctrl/portfolio/pull/39  
**Passing latest CI:** run `51704065887` — https://github.com/marcelosofficial-ctrl/portfolio/actions/runs/51704065887

## 1. Safety and rollback verification

Live refs were re-fetched after the QA changes:

- Production `main`: `6c42fcf4e03fc57c50c2e5ad89bef642b9289c95`.
- Preservation `preservation/production-2026-12-24`: the same exact commit.
- Working branch: `74f9b4e90fa758777f4be1ca8c62748ddbbe8aed`.

Production and preservation remain identical at the same Git commit. The working branch was 33 commits ahead and zero behind production. PR #39 remained open, draft, mergeable and unmerged. No production merge or Pages deployment occurred.

Rollback before merge is immediate: close PR #39; the deployed website remains unchanged. After any future approved merge, restore the exact old source by reverting that merge or restoring the preserved commit. The preservation branch is still not technically protected (`protected=false`), so the branch is intact but should not be described as deletion-proof.

## 2. Automated build and static verification

Latest tested head `74f9b4e90fa758777f4be1ca8c62748ddbbe8aed` passed CI run `51704065887`.

- `npm run build:verify`: PASS.
- Portfolio verifier: PASS.
- Artifact verifier: PASS.
- 281 passing verifier assertions.
- 694 generated local href/src references resolved.
- Temporary visual-QA artifact `static-site-preview` uploaded with two-day retention; no deploy step runs for this workflow.

## 3. Real Chromium rendering — viewport coverage

The exact `dist/` output from the latest GitHub Actions preview artifact was rendered in headless Chromium. Local CSS and assets were embedded into the page before rendering because direct localhost/file navigation is blocked in this environment. This is a rendered browser test of the built output, not source-only inspection.

| Page | Viewport | Document/body width | Result |
|---|---:|---:|---|
| English homepage | 320 × 740 | 320 / 320 | PASS — no horizontal overflow |
| English homepage | 390 × 844 | 390 / 390 | PASS |
| English homepage | 768 × 900 | 768 / 768 | PASS |
| English homepage | 1024 × 900 | 1024 / 1024 | PASS |
| English homepage | 1440 × 1000 | 1440 / 1440 | PASS |
| English homepage | 1920 × 1100 | 1920 / 1920 | PASS |
| Japanese homepage | 390 × 844 | 390 / 390 | PASS |
| About | 390 × 844 | 390 / 390 | PASS |
| English Software/QA résumé | 390 × 844 | 390 / 390 | PASS |
| English Software/QA résumé | 1440 × 1000 | 1440 / 1440 | PASS |
| Japanese Software/QA résumé | 390 × 844 | 390 / 390 | PASS |

No broken image elements were reported in tested local-rendered pages. CI additionally validated 694 generated local references.

### Focused-tools carousel slide

- 1440px and 1920px: two columns × two rows; names, descriptions and release labels fit.
- 390px: two-column card layout; grid width 314px equals its scroll width.
- 320px: one-column layout; grid width 244px equals its scroll width. This corrected a previous internal 12px overflow.
- The other four carousel states were also reviewed at desktop widths. The long Retro Game Vision heading was reduced selectively; evidence tiles for CrashScope, EasyFlix and RevDev use a full-width bottom row on desktop.

## 4. Interaction and motion checks

| Interaction | Result |
|---|---|
| Carousel Next | PASS — CrashScope changes to EasyFlix after transition |
| Carousel pause control | PASS — control label changes to PLAY when paused |
| Mobile navigation open | PASS — `aria-expanded=true` |
| Mobile navigation Escape close | PASS — `aria-expanded=false` |
| Focus restoration after Escape | PASS — focus returns to `.mobile-nav-toggle` |
| Reduced-motion preference | PASS — sampled carousel transition and animation durations compute to `0s` |
| 200%-equivalent layout test | PASS — at 720px viewport with CSS zoom set to 2, document width remains 720px |

Limitations: 200% used CSS zoom as a narrow-layout stress test, not the browser UI's native zoom control. Mobile was Chromium emulation, not a physical iPhone/Android device. A screen-reader audit, full keyboard-only tour and complete WCAG review were not performed.

## 5. PDF comparison and replacement artifact

The repository PDF was stale relative to the updated HTML résumé. It contained the old role line, old project order, outdated EasyFlix status/test count and obsolete ReelShelf wording.

A replacement PDF was generated from the current built English Software/QA résumé HTML after the print metadata-wrap fix and visually reviewed page by page.

**Verified replacement PDF:**

- Local download file: `/mnt/data/Marcelo_Ellwanger_Software_QA_Resume_Updated.pdf`
- Size: 160,073 bytes.
- SHA-256: `2b83ca231203b80ed9e2ec552af6979e718bfa0e95c73fc1d4e5d558d6f029ed`.
- Two A4 pages; not encrypted.
- Text extraction confirms the canonical role line and project order: CrashScope → EasyFlix → VektorDeck → Retro Game Vision → RevDev.
- EasyFlix evidence says 219 / 219 tests.
- No stale 48-test count, no ReelShelf, no Download PDF / Print toolbar, and no Skip to content text.
- Both pages visually checked; project metadata wraps within page bounds.

**Important unresolved integration item:** the new PDF exists as a verified downloadable file in this work session, but `public/resume/Marcelo_Ellwanger_Software_QA_Resume.pdf` in the GitHub design branch has not yet been replaced. Therefore the draft website's static PDF download still serves the old file. The binary file must be uploaded by the repository owner to branch `design/career-brand-refresh-2026-12-24` using GitHub's **Add file → Upload files** flow and committed to that current branch. The exact filename and target path are identical: `public/resume/Marcelo_Ellwanger_Software_QA_Resume.pdf`. If the UI rejects overwriting the existing path, delete the old file on this design branch first and upload the replacement in the next commit. After the upload, re-fetch the GitHub blob and run CI again. Do not merge PR #39 or approve production while this mismatch remains.

## 6. Unit 9 code changes

- Kept the hero/carousel inside the existing desktop content grid.
- Stacked the longest homepage CTA at very narrow widths.
- Scaled the canonical résumé role line on small screens.
- Gave desktop carousel evidence tiles a full-width bottom row.
- Reduced only the long Retro Game Vision carousel heading.
- Made focused-tool cards 2×2 at 390/1440/1920; one column at 320. Decorative micro-motifs are hidden only in the compact carousel index.
- Wrapped print résumé metadata beneath project names so it does not run off the right edge.
- Added a two-day `static-site-preview` artifact upload to the CI workflow for isolated review. It does not publish to Pages.

No new UI framework, runtime JavaScript interaction or animation dependency was added.

## 7. What remains before Unit 10

1. Repository owner uploads `Marcelo_Ellwanger_Software_QA_Resume.pdf` to `public/resume/` on the design branch using GitHub Add file → Upload files. Commit to `design/career-brand-refresh-2026-12-24`, not main.
2. Re-fetch the GitHub blob, verify the PDF SHA/size match the prepared file, then re-run GitHub CI and verify the updated PDF in the built artifact.
3. Keep PR #39 draft/unmerged until the PDF is synchronized.
4. Then Unit 10 is a dedicated visual polish pass on the existing MARCELO/LAB site—stronger hierarchy, typography, spacing/rhythm, card/image composition and purposeful motion, with no rebuild. Unit 11 re-runs build and browser QA. Unit 12 compares the preserved production site with the updated preview and obtains explicit owner approval before any merge or deployment.

Do not change production `main` or the preservation branch. No LinkedIn account or GitHub profile production change occurred.


## Owner direction for the next phase

The owner explicitly prefers upgrading and beautifying the current website rather than starting from scratch. Treat the existing site as the foundation. Preserve its identity, Astro structure, real projects, bilingual content and working interactions. Unit 10 is meant to be a real visual-design improvement pass, not merely another copy tweak. Unit 11 validates it; Unit 12 is the owner-controlled production decision.
