# Current state — career-brand project

**Checkpoint date:** 2026-12-25  
**Current status:** The owner approved publishing the prepared work. Website pull request #39 is merged. `main` is `c14cde0a3250b7760044f5a2d3ecceac25e0d0b4`. GitHub Pages deploy run `51710065034` was started by that merge; confirm it finished before calling the live site updated. GitHub profile pull request #2 is merged. Profile `main` is `0dcc4c8a91c141cc79503d7e95937dd424c6b0dc`. The pre-change website snapshot remains `preservation/production-2026-12-24` at `6c42fcf4e03fc57c50c2e5ad89bef642b9289c95`. LinkedIn was not edited. Do not invent employment dates or titles.

## Repositories and branches

| Purpose | Repository | Branch | Expected ref |
|---|---|---|---|
| Live website | marcelosofficial-ctrl/portfolio | main | c14cde0a3250b7760044f5a2d3ecceac25e0d0b4 — merged PR #39. Confirm deploy run 51710065034 |
| Frozen source snapshot | marcelosofficial-ctrl/portfolio | preservation/production-2026-12-24 | 6c42fcf4e03fc57c50c2e5ad89bef642b9289c95 — the site from before this refresh |
| Website work | marcelosofficial-ctrl/portfolio | design/career-brand-refresh-2026-12-24 | merged into main at c14cde0; re-fetch before more edits |
| GitHub profile production | marcelosofficial-ctrl/marcelosofficial-ctrl | main | 0dcc4c8a91c141cc79503d7e95937dd424c6b0dc — merged PR #2 |
| GitHub profile proposal | marcelosofficial-ctrl/marcelosofficial-ctrl | design/profile-career-brand-2026-12-24 | 888ce58a029c0b7758f47388181cb4fa4048d14e — included in the merge |
| GitHub profile review | marcelosofficial-ctrl/marcelosofficial-ctrl | PR #2 | MERGED |

Unit 6 report: `docs/design/UNIT_6_GITHUB_PROFILE_REFRESH_2026-12-24.md`. Final profile integrity workflow `51695308957` passed.

Unit 7 kit: `docs/design/LINKEDIN_OPTIMIZATION_KIT_2026-12-24.md`. Unit report: `docs/design/UNIT_7_LINKEDIN_PREPARATION_2026-12-24.md`. Cover SVG: `docs/design/unit-7-linkedin-kit/cover/linkedin-cover-1584x396.svg`. Upload PNG, saved in the repo: `docs/design/unit-7-linkedin-kit/cover/linkedin-cover-1584x396.png`.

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
- Historical note, superseded: an earlier local PDF (160,073 bytes, SHA-256 `2b83ca231203b80ed9e2ec552af6979e718bfa0e95c73fc1d4e5d558d6f029ed`) never reached GitHub because the chat upload timed out.
- Resolved in Unit 10: `public/resume/Marcelo_Ellwanger_Software_QA_Resume.pdf` on the design branch is the 2-page file, 73,360 bytes, SHA-256 `5cf5b071c89dd73b46afb580eb6732b242fcc5ede3299fdc448de9e6780b711e`. CI run `51707538019` passed on that commit. Do not ask the owner to upload another PDF.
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
