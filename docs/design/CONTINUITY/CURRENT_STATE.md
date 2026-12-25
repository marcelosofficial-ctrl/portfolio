# Current state — career-brand project

**Checkpoint date:** 2026-12-24  
**Current status:** Units 1–6 are COMPLETE. Unit 6's profile proposal is on a separate review branch and in draft PR #2. It is not merged or published. Next: Unit 7 LinkedIn package for owner review.

## Repositories and branches

| Purpose | Repository | Branch | Expected ref |
|---|---|---|---|
| Live website | marcelosofficial-ctrl/portfolio | main | 6c42fcf4e03fc57c50c2e5ad89bef642b9289c95 |
| Frozen source snapshot | marcelosofficial-ctrl/portfolio | preservation/production-2026-12-24 | same as main |
| Website work | marcelosofficial-ctrl/portfolio | design/career-brand-refresh-2026-12-24 | fetch live HEAD; Unit 6 adds documentation only |
| GitHub profile production | marcelosofficial-ctrl/marcelosofficial-ctrl | main | c9ecfddc6065f47c07f4eb0284861491f92bcbb9 — unchanged |
| GitHub profile proposal | marcelosofficial-ctrl/marcelosofficial-ctrl | design/profile-career-brand-2026-12-24 | 888ce58a029c0b7758f47388181cb4fa4048d14e |
| GitHub profile review | marcelosofficial-ctrl/marcelosofficial-ctrl | PR #2 | open, draft, mergeable, unmerged |

Detailed evidence: `docs/design/UNIT_6_GITHUB_PROFILE_REFRESH_2026-12-24.md`. Final profile integrity run `51695308957` passed on the final profile commit.

Re-fetch live refs before new work. Do not merge PR #2 or change either production `main` branch without explicit owner approval.

## Completed units

- Unit 1: repo inspection, production snapshot and design branch. COMPLETE.
- Unit 2: public project proof inventory. COMPLETE.
- Unit 3: source-based website audit. COMPLETE; rendered screenshots and viewport QA were not completed.
- Unit 4: cross-platform visual and messaging specification. COMPLETE.
- Unit 5: upstream skill adoption, backup verification and durable AI continuity. COMPLETE.
- Unit 6: GitHub profile README/banner refresh on isolated branch; final integrity workflow passed; draft PR #2 ready for owner review. COMPLETE.

## Next

**Unit 7 — LinkedIn copy and cover asset for owner review.** Prepare headline, About, Featured order, Skills suggestions and an Experience fact-check list. Create the cover asset at 1584 × 396 px using the agreed MARCELO/LAB style. Do not access or edit LinkedIn; do not invent employment details. Keep profile PR #2 draft/unmerged until the owner reviews it.

## Production deployment evidence

- Successful Pages workflow run: 51658442472
- Run commit: 6c42fcf4e03fc57c50c2e5ad89bef642b9289c95
- Artifact: github-pages, 2,589,959 bytes
- Artifact digest: sha256:6d614efd3c9d1b16441c52cb1105caf50551f65f975521cd45aa15d5336d9949
- Downloaded as portfolio-production-dist-2026-12-24.zip; exact SHA-256 match to GitHub artifact digest, ZIP integrity check passed, nested tar extracted successfully, 75 deployed files.
- GitHub Actions artifact is short-retention. The downloaded ZIP from the originating chat is a separate offline copy.

## Environment limitations

- Node.js 22.16.0, npm 10.9.2, Git 2.47.3 and /usr/bin/chromium are present in the working container.
- The container could not resolve github.com for git clone/remote fetch. GitHub connector reads/writes did work.
- Direct headless Chromium screenshot attempts timed out. No browser screenshot or visual interaction test is claimed.
- Taste local browser review remains required in a compatible trusted checkout before visual QA is marked complete.
- Claude's free-plan daily allowance is small; prefer built-in tools and GitHub integration. Use Claude only when truly necessary. Do not claim separate agents were launched when they were not.
