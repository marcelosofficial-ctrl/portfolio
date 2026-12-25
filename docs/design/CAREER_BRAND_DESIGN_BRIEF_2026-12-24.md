# Career Brand Design Audit & Preservation Brief

**Date:** 2026-12-24  
**Workstream:** recruiter-facing website, GitHub profile, and LinkedIn identity  
**Units:** 1–7 — repository preservation, project proof inventory, website audit, cross-platform specification, skill/backup/continuity foundation, GitHub profile refresh proposal, LinkedIn preparation package  
**Status:** Units 1–8 complete as scoped; website source refinements are saved on the design branch; website production and GitHub profile main remain untouched; profile proposal remains in draft PR #2; LinkedIn materials are ready for owner review; Unit 9 responsive browser QA passed; the public PDF source replacement is pending; next are Unit 10 visual polish on the existing site, Unit 11 QA and Unit 12 owner review  
**Working repository:** `marcelosofficial-ctrl/portfolio`  
**Working branch:** `design/career-brand-refresh-2026-12-24`

## 1. Objective

Improve the consistency and hiring effectiveness of Marcelo Ellwanger's public professional presence across:

1. the existing MARCELO/LAB portfolio website;
2. the GitHub profile README and visual assets;
3. LinkedIn profile presentation and recruiter-facing copy.

The goal is to make the work easier for a hiring manager to understand and trust while retaining the site's established visual personality. The user considers the current website highly polished and explicitly does not want a wholesale redesign or any risk to the current live version.

**Guiding decision: refine, do not replace.** The current public site is the design baseline, not a disposable draft.

## 2. Production preservation and branch safety

Repository: `marcelosofficial-ctrl/portfolio` (public Astro/GitHub Pages site)

Verified production baseline on 2026-12-24:

- branch: `main`
- commit: `6c42fcf4e03fc57c50c2e5ad89bef642b9289c95`
- commit subject: `fix: keep page height stable when the mobile browser bar moves`
- Pages deployment workflow: deploys only on pushes to `main`
- CI workflow: pull requests targeting `main` and deliberate manual runs

Branches created from that exact commit:

- `preservation/production-2026-12-24` — frozen reference/snapshot; do not edit.
- `design/career-brand-refresh-2026-12-24` — isolated working branch for this project.

All three refs were verified at the same baseline SHA after branch creation. The design branch now contains only design documentation additions; the production snapshot and `main` remain at the original source baseline. **No website source, GitHub profile, LinkedIn, or production website content has been changed.** Do not merge, deploy, or alter production without the user's explicit approval.

The private `marcelosofficial-ctrl/portfolio-development` repository is a historical/continuity archive. Do not make it public, rewrite its history, or use its `main` branch for new checkpoints. Its instructions direct post-migration checkpoints to `continuity/public-era`.

## 3. Existing identity to preserve

The current brand is MARCELO/LAB: an individual engineering portfolio and editorial technology journal, not a company identity.

Narrative:

> CURIOSITY → FRICTION → SYSTEM → EVIDENCE → SHIP

Positioning:

> I turn real-world friction into software that earns trust.

Established design language:

- graphite/near-black surfaces;
- warm off-white text;
- restrained acid-lime signal accent `#d6ff57`;
- architectural/editorial composition, whitespace, fine rules, compact mono metadata, and measured scope/signal motifs;
- sans for primary UI, mono for evidence/readouts, restrained serif for human/editorial notes;
- purposeful transforms/opacity motion and support for `prefers-reduced-motion`;
- first-class mobile design, safe-area handling, keyboard/focus behavior, and practical touch targets.

Avoid generic AI-template styling: gratuitous gradients, cyberpunk/neon overload, particle fields, fake terminal intros, cursor-follow effects, heavy parallax, excessive glassmorphism, decorative dashboards, skills bars, badge walls, and animation without a usability or explanatory purpose.

The visual ratio should stay mostly technical/evidence-led with a visible human voice. Design should feel calm enough to trust and distinctive enough to remember.

## 4. What already works

### Website

The live site is an Astro 7 / TypeScript static portfolio hosted at:

https://marcelosofficial-ctrl.github.io/portfolio/

Current recruiter paths include:

- `/` — homepage and selected-work presentation;
- `/about/` — background, working style, and achievements;
- `/resume/software/` — Software / QA résumé page and PDF;
- `/resume/` and `/resume/support/` — broader career directions;
- `/contact/` — privacy-safe contact route;
- `/ja/` and supporting Japanese pages — bilingual entry points.

The homepage already has a clear role headline, a differentiated positioning sentence, direct actions to selected work/About/Software-QA résumé, and a multi-project featured carousel with real product captures. The site includes real case studies, dedicated supporting pages, SEO/metadata, static media, responsive layers, and explicit production verification.

Do not replace the homepage, carousel, palette, navigation, or CSS architecture merely to make the site look newer. Begin with critique/audit and evidence-led corrections. The current site has accumulated many deliberate design layers; inspect cascade ownership and existing component behavior before adding styles.

### GitHub profile

The public profile README repository is `marcelosofficial-ctrl/marcelosofficial-ctrl`; profile `main` was `c9ecfddc6065f47c07f4eb0284861491f92bcbb9` at the Unit 6 checkpoint and remains unchanged. The separate proposal branch is `design/profile-career-brand-2026-12-24`, final commit `888ce58a029c0b7758f47388181cb4fa4048d14e`, in draft PR #2.

The live README already includes:

- custom SVG profile banner and signal artwork;
- portfolio, résumé, and LinkedIn links;
- a concise identity and career-origin statement;
- linked, real product screenshots;
- current project statuses and selected engineering evidence;
- focused-tool summaries, engineering method, and toolchain.

Keep this authored identity and evidence. Future revisions should improve scanning order, hierarchy, consistency, and recruiter conversion rather than add decorative badges/counters or inflate the content.

### LinkedIn

The known profile URL used consistently by the site and GitHub is:

https://www.linkedin.com/in/marcelo-ellwanger-10657a435/

The live LinkedIn page itself has not yet been reliably inspected or modified. Treat headline, banner, About, Featured, Experience, and project links as a coordinated deliverable. Do not claim that profile edits have been made in LinkedIn. Prepare copy and a banner asset for the user to review/upload.

## 5. Evidence and accuracy rules

The most recent public project READMEs and portfolio source are the factual baseline. The private archive remains valuable for design principles, workflow and privacy rules, but older project metrics/status descriptions must not be copied without re-verification.

Project-status vocabulary must remain exact: released/shipped, field tested, public source release, and active development are not interchangeable. Never invent metrics, dates, validation, employers, credentials, or capabilities. Clearly scope hardware-specific results. Do not offer a public download/repository link for a project unless that exact public artifact/repository exists.

Never add the historical personal email or a `mailto:` route to generated public pages. Until a separate employer-facing public email is supplied, preserve LinkedIn and `/contact/` as public contact routes. Do not expose private research or personal support-campaign details as portfolio content.

## 6. Required upstream design skills

The owner explicitly requires actual use of these two repositories, not just references or name-dropping:

- [Emil Kowalski — skills](https://github.com/emilkowalski/skills) — MIT. Pinned main commit: `82d613b20ae1ef6e8c1951232d8f8edabf784f95`. We reviewed and vendored the design-engineering, animation improvement/opportunity/review, mobile-native, worst-case UI and learn-taste instructions. Key rules: decide whether motion is useful based on frequency and purpose; use appropriate easing and duration; keep frequent keyboard actions immediate; prefer interruptible UI transitions; check reduced motion; and record only owner-confirmed taste rules.
- [Taste Skill](https://github.com/Leonxlnx/taste-skill) — MIT. Pinned main commit: `bada7b70eb0c0f0d59ebfeac5c3022d54646b0eb`; published 2.6.0 tag commit: `7de35f0ae302b709f3d3e402d637288bd0298632`. We reviewed the main design skill and Taste Copywriting. Key guidance: respect the existing brief, identity, stack, language, accessibility and behavior; critique the biggest issue first; make the offer/role/proof/next action clear quickly; use brief-led art direction and existing assets; recompose for phones; use plain copy; and run responsive browser checks and a real interaction when the environment permits.

The full relevant upstream instruction files and original MIT license files are copied verbatim under `docs/design/reference-skills/upstream/`. The index is `docs/design/CONTINUITY/REFERENCE_SKILLS.md`, and the project-specific adapters are in `.agents/skills/portfolio-design/SKILL.md` and `.agents/skills/portfolio-copy/SKILL.md`. Root instructions `AGENTS.md`, `CLAUDE.md`, `GEMINI.md` and `.github/copilot-instructions.md` direct supported agents to these files.

Taste's full kit includes an optional Claude Stop hook; it has not been enabled. Its CLI telemetry behavior is documented in the continuity notes. The selected approach is to keep pinned source instructions and project adapters in Git, then run the local browser checker on a trusted working copy. No production framework or animation dependency is needed.

An earlier audit also reviewed [Impeccable](https://github.com/pbakaus/impeccable) as an optional critique reference. It is not a required dependency or a replacement for the two owner-selected skill repositories.

No runtime UI framework, animation package, icon package or external font was added. The portfolio remains Astro, TypeScript and CSS; production CI uses Node 22.

## 7. Unit 2 completion — verified project proof and cross-surface inventory

**Unit 2 is complete.** Detailed report:

`docs/design/PROJECT_PROOF_INVENTORY_2026-12-24.md`

Source revisions were recorded for the portfolio, GitHub profile and eight public project repositories. Main findings:

- **CrashScope:** public Windows x64 1.2.0 release; 1.3 remains private/in development. 266/266 tests and portable smoke check passed in the cited 17 December public manual CI. NVIDIA and newer Intel GPU telemetry remain unvalidated on real hardware.
- **EasyFlix:** public Windows 1.4.0 release, MIT; 219/219 tests in public Windows CI, validated installer and portable artifacts.
- **VektorDeck:** 1.0.0 public source release, MIT; no packaged installer. Its cited public CI passed 63 tests, Ruff and frontend build.
- **Retro Game Vision:** field-tested production/private system; public repository is a portfolio-safe implementation with a synthetic demo. Production photo, marketplace and scoring data are not public.
- **RevDev:** active development and acceptance pending; no public release. No public source repository was discoverable, so only the public case study should be linked.
- **ConfigTrace:** public 1.0.1 release; 17 tests passed.
- **ExactArtifact:** public 1.0.0 release; 22 tests passed.
- **GapTrace:** public 1.0.0 release; package tests and `go vet` passed; current README does not give an aggregate test count.
- **MinimalClock:** public 1.0.0 release; cited public Windows check is a structure check, not a numbered unit-test suite.

The report also records important CrashScope metric scopes: the 0.2327% integrated 1.0 gate and 0.2365% 1.1 ConfigTrace-off measurement are separate contexts and must not be presented as the same test. It distinguishes Retro's private production counts from the public synthetic demo.

### Cross-surface conclusions

The existing visual identity is already coherent across portfolio and GitHub. The main improvement is information hierarchy, not a new visual theme.

1. The GitHub README repeats project proofs across “SEE IT RUNNING”, “SYSTEM STATUS” and “FEATURED BUILDS”. Consolidating duplicate CrashScope/EasyFlix counts and CI links should shorten the profile and increase the prominence of real proof.
2. A practical hiring hierarchy is CrashScope, EasyFlix, VektorDeck, Retro Game Vision, then RevDev; focused tools can be a compact section. Do not force every carousel to use identical editorial ordering.
3. The website/résumé use “Software Engineering · QA · Technical Systems”; GitHub says “software engineering, QA / automation or technical support roles.” Recommended primary line: **Software Engineering · QA / Automation · Technical Systems.** Keep Technical Support as a secondary career path with its own résumé.
4. Preserve maturity labels: released product, public source release, field-tested/private production, and active development.
5. LinkedIn should be refreshed as a coordinated surface, but was not accessed or edited in Unit 2.
6. Do not touch production website code until current visual/mobile audit shows a real issue.

## 8. Working message hierarchy

Primary positioning (existing site line retained):

> I turn real-world friction into software that earns trust.

Primary hiring direction:

> Software Engineering · QA / Automation · Technical Systems

Supporting explanation:

> I build practical software around real problems—then validate it with tests, diagnostics and evidence from real use.

Proof hierarchy:
1. Released Windows products: CrashScope 1.2.0 and EasyFlix 1.4.0.
2. Local AI systems: VektorDeck 1.0.0 public source release.
3. Field-tested evidence/data system: Retro Game Vision.
4. Active development: RevDev.
5. Focused shipped tools: ConfigTrace, ExactArtifact, GapTrace and MinimalClock.

This is a working hierarchy proposal, not an approved replacement for existing public copy.

## 9. Planned bounded units (maximum 15 total)

- **Unit 1 — completed:** locate current repos and sources; inspect site/profile structure and reference skills; establish preserved production snapshot and isolated design branch; record this brief.
- **Unit 2 — completed:** verify project facts from current repositories/CI and create the cross-surface proof inventory.
- **Unit 3 — completed:** review the live branch's homepage, About, Software/QA résumé, shared layout and responsive/style layers; record contrast, project-order, role-copy and CSS-cascade findings. Source-based only; no browser QA is claimed.
- **Unit 4 — completed:** create canonical message hierarchy, career direction, project order/status rules, website refinement rules, GitHub README consolidation plan, LinkedIn copy/Featured/Skills/banner direction, and acceptance checks.
- **Unit 5 — completed:** pin and vendor the required Emil and Taste upstream instructions with original MIT license files; create project-local skill adapters and AI continuity files; verify source backup and published Pages build; document mirror clone and restore.
- **Unit 6 — completed:** refresh the profile README and banner on `design/profile-career-brand-2026-12-24`; retain one primary evidence block per flagship and three genuine screenshots; preserve accurate statuses and source/CI links; remove the unexplained readout; update the integrity workflow; save draft PR #2. Report: `docs/design/UNIT_6_GITHUB_PROFILE_REFRESH_2026-12-24.md`. Final workflow `51695308957` passed on commit `888ce58a029c0b7758f47388181cb4fa4048d14e`. Profile `main` remains unchanged; do not merge without owner approval.
- **Unit 7 — completed:** prepare LinkedIn headline, About, Featured order, Skills shortlist, Experience fact-check, and 1584 × 396 cover for owner review. Package: `docs/design/LINKEDIN_OPTIMIZATION_KIT_2026-12-24.md`; report: `docs/design/UNIT_7_LINKEDIN_PREPARATION_2026-12-24.md`; editable SVG: `docs/design/unit-7-linkedin-kit/cover/linkedin-cover-1584x396.svg`. The public lookup did not return the specified LinkedIn profile; similar-name profiles were excluded. No LinkedIn account was accessed or edited.
- **Unit 8:** implement high-value, evidence-backed website refinements on the isolated design branch, using Taste and Emil workflows.
- **Unit 9:** run build/content/artifact checks plus responsive/browser QA; review exact diff and recruiter journey.
- **Unit 10:** present before/after and ask for owner approval before any production merge/deployment.
Stop earlier if the work is already strong; do not invent extra units to fill the maximum. One defined unit per assistant exchange. Save a resumable checkpoint after meaningful work.

## 10. Unit 3 completion — source-based website audit

**Unit 3 is complete.** The audit report is `docs/design/UNIT_3_WEBSITE_SOURCE_VISUAL_AUDIT_2026-12-24.md`. It confirms that the site should be refined rather than redesigned. Its highest-value findings are: subdued small metadata colors that miss the normal-text contrast target in sampled pairs; inconsistent project priority order across homepage/About/résumé; inconsistent exact role wording; and a CSS cascade with many deliberate late overrides that should be edited carefully. It also records the existing strengths in the identity, recruiter path, mobile navigation, carousel accessibility, reduced-motion support and metadata.

The browser page reader could not access the GitHub Pages URL, and local cloning failed because DNS could not resolve GitHub. The audit therefore makes no claim of rendered screenshot, breakpoint, build, or browser-interaction verification. No website source, assets, or dependencies were changed.

## 11. Unit 4 completion — cross-platform specification

**Unit 4 is complete.** Read `docs/design/CAREER_BRAND_CROSS_PLATFORM_SPEC_2026-12-24.md`. The specification establishes the shared positioning sentence and target-role line, the canonical project order (CrashScope → EasyFlix → VektorDeck → Retro Game Vision → RevDev), exact release/maturity distinctions, a targeted readable metadata color token, website changes to consider, GitHub README consolidation, and LinkedIn headline/About/Featured/Skills/banner guidance. It also protects against inventing employment history, metrics, release assets or language proficiency.

The live GitHub profile README and banner SVG were inspected during Unit 4. Unit 6 consolidated the profile on a separate review branch: duplicate project sections and EasyFlix imagery were removed; one authentic screenshot each was retained for CrashScope, EasyFlix and VektorDeck; truthful statuses, eight public CI links and the Retro private/public distinction were preserved. The unexplained `SIGNAL / 147` readout was removed. The proposal is in draft PR #2 and profile `main` remains unchanged. LinkedIn's official Help Center recommends 1584 × 396 pixels and JPG/PNG for a personal cover image, under 8 MB; the cover is behind the profile photo and can crop differently by display. Official source: https://www.linkedin.com/help/linkedin/answer/a568217.

No website source, public GitHub README, LinkedIn profile, user account, release, or production branch was changed in Unit 4.

## 12. Unit 5 completion — upstream skills, backup and AI continuity

**Unit 5 is complete.** The required Emil and Taste repositories are pinned to exact GitHub commits. Selected upstream instructions and both original MIT license files are copied verbatim under `docs/design/reference-skills/upstream/`. Project adapters are available in `.agents/skills/`; root entry points for general agents, Claude and Gemini are in `AGENTS.md`, `CLAUDE.md` and `GEMINI.md`. Durable handoff/state files are in `docs/design/CONTINUITY/`.

The source preservation branch and production `main` match at `6c42fcf4e03fc57c50c2e5ad89bef642b9289c95`. The source tree has 89 files and no LFS config, submodules or symlinks. Successful Pages run 51658442472 produced artifact SHA-256 `6d614efd3c9d1b16441c52cb1105caf50551f65f975521cd45aa15d5336d9949`; its downloaded ZIP passed integrity verification and extracted 75 published files. Backup detail is in `docs/design/CONTINUITY/BACKUP_AND_RESTORE.md` and `PROJECT_BACKUP_MANIFEST.md`.

No website source code, production branch, GitHub profile, LinkedIn account or runtime website dependency changed in Unit 5. Node 22 and Chromium exist in the container, but GitHub DNS prevented a local clone and headless Chromium screenshots timed out. Taste's local browser review remains unrun; browser QA is still required.

## 13. Unit 6 completion — GitHub profile README and banner

**Unit 6 is complete.** The full report is `docs/design/UNIT_6_GITHUB_PROFILE_REFRESH_2026-12-24.md`.

The proposal is isolated in profile repository `marcelosofficial-ctrl/marcelosofficial-ctrl`, branch `design/profile-career-brand-2026-12-24`, final commit `888ce58a029c0b7758f47388181cb4fa4048d14e`. Draft PR #2 is open and unmerged. Profile `main` remains at `c9ecfddc6065f47c07f4eb0284861491f92bcbb9`.

The final Profile integrity workflow run `51695308957` passed on the final commit. All eight linked public CI runs were re-fetched and returned completed/success. The README has one primary entry per flagship, one authentic screenshot each for CrashScope/EasyFlix/VektorDeck, compact focused tools, and explicit maturity/private-public boundaries. The unexplained banner readout was removed.

No rendered browser desktop/mobile preview was completed, and no public profile update occurred. Owner review is required before merge.

## 14. Next action

**Unit 7 — LinkedIn package for owner review.** Prepare a final headline, About, Featured order, Skills recommendations, Experience fact-check list, and a 1584 × 396 cover asset. Do not access or edit LinkedIn. Do not invent job titles/dates, employment status, language levels or credentials.


## 14. Unit 8 implementation record — 24 December 2026

Unit 8 implemented the highest-value Unit 3/4 refinements on `design/career-brand-refresh-2026-12-24` only. Commit: `290db991c3c96a0f59017fa2d29a76c9eafe2906` (parent `14bf3223f12dfa42c0df0122ac18f2305ab60689`). The 10 changed files are the English/Japanese homepage, About and Software/QA résumé source pages and their existing identity/mobile/About/résumé CSS files.

The detailed selected-work cards, About achievements and HTML résumés now follow CrashScope → EasyFlix → VektorDeck → Retro Game Vision → RevDev. The homepage carousel deliberately retains its existing editorial sequence and five controls. The canonical role wording was added below the English and Japanese home hero titles and aligned on both résumé pages; the English About target-role copy was aligned, while Japanese About already expressed the same categories naturally. Selected information-bearing metadata colors were raised in their existing CSS ownership layers.

The implementation is source-checked and GitHub-compare-checked, but not yet built or visually tested. No screenshot, responsive-browser, keyboard, focus, reduced-motion, touch, 200% zoom, or horizontal-overflow check has passed in Unit 8. The separate downloadable PDF `public/resume/Marcelo_Ellwanger_Software_QA_Resume.pdf` was not changed; Unit 9 must compare it with the HTML résumé. Production `main` and preservation remain unchanged. Full details: `docs/design/UNIT_8_WEBSITE_REFINEMENTS_2026-12-24.md`.


### Unit 8 verification follow-up

The first Unit 8 draft PR check (`51699111515`) revealed two stale expected résumé headings in `scripts/verify-dist.mjs` after the canonical role line was updated. The verifier was corrected for the approved English and Japanese role strings in commit `a33ec88204fcdd52f4012f5c86983a9055b4bede`. The follow-up CI run `51699244133` passed: 281 assertions, 694 local href/src references resolved, portfolio verification passed, and artifact verification passed. The draft review is PR #39 and remains unmerged. Responsive browser QA and PDF comparison remain Unit 9 work.


## 15. Unit 9 responsive QA — 24 December 2026

The Unit 9 report is `docs/design/UNIT_9_RESPONSIVE_QA_REPORT_2026-12-24.md`. On design-branch head `74f9b4e90fa758777f4be1ca8c62748ddbbe8aed`, GitHub Actions run `51704065887` passed build, portfolio verification, artifact verification, 281 assertions and 694 local href/src references. Chromium rendered the current build at 320, 390, 768, 1024, 1440 and 1920px; EN/JA résumé and About pages were checked at narrow widths. No document-level horizontal overflow or broken images were reported. The focused-tools carousel now uses 2×2 at 390/1440/1920 and one column at 320. Next/pause, mobile-nav Escape focus return, reduced-motion and 200%-equivalent CSS zoom checks passed. No physical-device or screen-reader audit was performed.

A replacement two-page A4 PDF was generated from the HTML résumé and verified. SHA-256: `2b83ca231203b80ed9e2ec552af6979e718bfa0e95c73fc1d4e5d558d6f029ed`. However, `public/resume/Marcelo_Ellwanger_Software_QA_Resume.pdf` is still the stale file and has not yet been replaced in the repo. Do not merge PR #39 or proceed to owner approval until that static download is synchronized and CI verifies it. Production/preservation remain unchanged.


## 16. Owner design direction and remaining units — 25 December 2026

The owner reaffirmed that the website must be improved in place, not rebuilt. Preserve the existing Astro site, MARCELO/LAB identity, real case studies, bilingual structure and working interactions. The desired result is a more beautiful, better-designed version of the same site—not a new template. After the static résumé PDF is synchronized, Unit 10 is a dedicated visual polish pass (stronger hierarchy, typography, spacing/rhythm, card/image composition, consistency and purposeful motion where justified). Unit 11 re-runs build and rendered-browser QA for those refinements. Unit 12 is the before/after review and explicit owner approval gate. Production remains untouched until approval.
