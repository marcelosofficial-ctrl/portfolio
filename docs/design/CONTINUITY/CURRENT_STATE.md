# Current state — career-brand project

**Checkpoint date:** 2026-12-24  
**Current status:** Units 1–8 are complete as scoped. Unit 9 responsive/browser QA passed on the current design branch head `74f9b4e90fa758777f4be1ca8c62748ddbbe8aed`; GitHub Actions run `51704065887` passed. Draft website PR #39 remains open, draft, mergeable and unmerged. The replacement two-page résumé PDF is generated and verified locally, but the repository file `public/resume/Marcelo_Ellwanger_Software_QA_Resume.pdf` is still the old version. Repository owner must upload `Marcelo_Ellwanger_Software_QA_Resume.pdf` to `public/resume/` on the design branch (Add file → Upload files), then the assistant can verify and rerun CI. Unit 10/approval is blocked until the source PDF matches. Production `main` and preservation remain at `6c42fcf4e03fc57c50c2e5ad89bef642b9289c95`. Unit 6 GitHub profile PR #2 remains unmerged; Unit 7 LinkedIn materials remain for owner review; LinkedIn itself is untouched. Next: finish the PDF source-file replacement. Then Unit 10 is a dedicated visual polish pass on the existing MARCELO/LAB site (no rebuild); Unit 11 re-tests the refined site; Unit 12 is the before/after review and explicit owner-approval gate.

## Repositories and branches

| Purpose | Repository | Branch | Expected ref |
|---|---|---|---|
| Live website | marcelosofficial-ctrl/portfolio | main | 6c42fcf4e03fc57c50c2e5ad89bef642b9289c95 |
| Frozen source snapshot | marcelosofficial-ctrl/portfolio | preservation/production-2026-12-24 | same as main |
| Website work | marcelosofficial-ctrl/portfolio | design/career-brand-refresh-2026-12-24 | fetch live HEAD before work |
| GitHub profile production | marcelosofficial-ctrl/marcelosofficial-ctrl | main | c9ecfddc6065f47c07f4eb0284861491f92bcbb9 — unchanged at Unit 7 |
| GitHub profile proposal | marcelosofficial-ctrl/marcelosofficial-ctrl | design/profile-career-brand-2026-12-24 | 888ce58a029c0b7758f47388181cb4fa4048d14e |
| GitHub profile review | marcelosofficial-ctrl/marcelosofficial-ctrl | PR #2 | open, draft, unmerged; owner review required |

Unit 6 report: `docs/design/UNIT_6_GITHUB_PROFILE_REFRESH_2026-12-24.md`. Final profile integrity workflow `51695308957` passed.

Unit 7 kit: `docs/design/LINKEDIN_OPTIMIZATION_KIT_2026-12-24.md`. Unit report: `docs/design/UNIT_7_LINKEDIN_PREPARATION_2026-12-24.md`. Cover SVG source: `docs/design/unit-7-linkedin-kit/cover/linkedin-cover-1584x396.svg`. Upload PNG: 1584 × 396 px, generated as a downloadable artifact in the originating chat.

## Completed units

- Unit 1: repo inspection, production snapshot and design branch. COMPLETE.
- Unit 2: public project proof inventory. COMPLETE.
- Unit 3: source-based website audit. COMPLETE; rendered screenshots and viewport QA were not completed.
- Unit 4: cross-platform visual and messaging specification. COMPLETE.
- Unit 5: upstream skill adoption, backup verification and durable AI continuity. COMPLETE.
- Unit 6: GitHub profile README/banner proposal; integrity workflow passed; draft PR #2 saved. COMPLETE; not merged.
- Unit 7: LinkedIn headline/About/Featured/Skills package, Experience fact-check list and 1584 × 396 cover asset prepared for review. COMPLETE; no account access or update.

## Next

**Unit 8 — focused website refinements** on the current live HEAD of `design/career-brand-refresh-2026-12-24`. Re-fetch the branch, read the Unit 3 audit, proof inventory, cross-platform spec, Taste+Emil checklist and current website source. Identify the smallest high-value fixes, preserve existing Astro design and working interactions, and save a separate review-ready checkpoint. No rebuild, production merge, Pages deployment or profile PR merge without owner approval.

## Unit 8 — website refinements (source changes and CI complete; visual QA pending)

- Report: `docs/design/UNIT_8_WEBSITE_REFINEMENTS_2026-12-24.md`
- Design branch commit: `290db991c3c96a0f59017fa2d29a76c9eafe2906`
- Parent: `14bf3223f12dfa42c0df0122ac18f2305ab60689`
- Exactly 10 modified source paths: English/Japanese home, About and Software/QA résumé pages, plus their existing style files.
- Recruiter-facing detailed project order is CrashScope → EasyFlix → VektorDeck → Retro Game Vision → RevDev. The homepage carousel retains its existing editorial sequence and controls.
- Canonical role line is present on both homepages and both Software/QA résumé pages. English About target-role copy was aligned; Japanese About already expressed the same target categories in Japanese.
- Selected information-bearing metadata colors were raised to `#9aa3a0` (and status metadata to `#a0aaa6`) in existing CSS owners. This is a targeted source change, not a full contrast audit.
- Source-level checks and GitHub compare passed. The branch is one commit ahead of its previous checkpoint and zero commits behind.
- GitHub CI run `51699244133` passed `npm run build:verify`: 281 verifier assertions, 694 local href/src references, portfolio verification and artifact verification all passed.
- Not yet run: rendered viewport screenshots, 200% zoom, interaction/keyboard/focus checks, reduced-motion checks, touch/real carousel interaction, or real browser overflow review. Do not describe Unit 8 as visually/browser-tested.
- The static downloadable PDF at `public/resume/Marcelo_Ellwanger_Software_QA_Resume.pdf` was not changed. Unit 9 must compare it with the updated HTML résumé and decide whether an update is justified before the final review.
- A draft website PR/CI run is the next safe mechanism for build verification; do not merge or deploy.

## Unit 9 — responsive browser QA and résumé comparison

- Report: `docs/design/UNIT_9_RESPONSIVE_QA_REPORT_2026-12-24.md`
- Latest tested design branch head: `74f9b4e90fa758777f4be1ca8c62748ddbbe8aed`
- Passing GitHub Actions CI: run `51704065887` (281 assertions; 694 local references; build, portfolio verifier and artifact verifier passed).
- Chromium tested English homepage at 320/390/768/1024/1440/1920; Japanese homepage/About/English and Japanese Software/QA résumé at 390; English résumé at 1440. No document-level horizontal overflow or broken image elements were reported.
- Focused-tools carousel: 2×2 at 390, 1440 and 1920; single column at 320. Other four slides were checked at desktop. Next/pause, mobile nav + Escape focus restoration and reduced-motion checks passed. 200%-equivalent CSS zoom test passed (not native browser zoom).
- Replacement PDF generated and verified locally: `Marcelo_Ellwanger_Software_QA_Resume_Updated.pdf`, 2 A4 pages, 160,073 bytes; SHA-256 `2b83ca231203b80ed9e2ec552af6979e718bfa0e95c73fc1d4e5d558d6f029ed`.
- IMPORTANT: repository PDF at `public/resume/Marcelo_Ellwanger_Software_QA_Resume.pdf` remains stale and is not yet replaced. Keep PR #39 draft and unmerged; Unit 10/owner approval is blocked until the public PDF is replaced and CI verifies its artifact.
- Full QA results and limitations are recorded in the Unit 9 report. No physical-device or screen-reader test was completed.

## LinkedIn safety and accuracy

The supplied profile URL could not be retrieved in public lookup. Similar-name search results belonged to other people and were not used. The prepared About/Experience text is grounded in the portfolio About page and both résumés. Exact dates, official titles, employment status, some employer display names, credentials and language levels remain owner-confirmation items. Do not create a fictitious software-employer entry.

## Production deployment evidence

- Successful Pages workflow run: 51658442472
- Run commit: 6c42fcf4e03fc57c50c2e5ad89bef642b9289c95
- Artifact: github-pages, 2,589,959 bytes
- Artifact digest: sha256:6d614efd3c9d1b16441c52cb1105caf50551f65f975521cd45aa15d5336d9949
- Downloaded archive: portfolio-production-dist-2026-12-24.zip; exact SHA-256 match, ZIP integrity passed, 75 deployed files.

## Environment and workflow limitations

- Node.js 22.16.0, npm 10.9.2, Git 2.47.3 and Chromium are present in the working container.
- Git clone/remote DNS was unavailable in this container, but the GitHub connector can read/write.
- Direct headless Chromium screenshot attempts timed out; no site browser QA has passed.
- Taste local browser review and the real-device checks remain required before visual QA is complete.
- Claude's free-plan daily allowance is small; prefer built-in tools and GitHub integration. Do not claim a separate agent swarm was launched when it was not.


## Design direction reaffirmed by the owner

Do not start from scratch. The owner wants the current site made more beautiful and better designed while preserving its existing Astro architecture, MARCELO/LAB identity, bilingual structure, case studies and working interactions. After the PDF sync, Unit 10 should be a genuine visual refinement pass: refine hierarchy, typography, spacing/rhythm, image and card composition, page-to-page consistency and purposeful motion only where the existing source and visual QA show a meaningful improvement. No generic redesign/template replacement. Unit 11 is the QA pass; Unit 12 is owner review/approval. Keep main and preservation untouched.
