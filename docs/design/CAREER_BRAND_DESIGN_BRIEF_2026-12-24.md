# Career Brand Design Audit & Preservation Brief

**Date:** 2026-12-24  
**Workstream:** recruiter-facing website, GitHub profile, and LinkedIn identity  
**Units:** 1–4 — repository preservation, project proof inventory, website audit, cross-platform specification  
**Status:** Units 1–4 complete; website and public GitHub profile remain untouched; next is GitHub profile refresh on its own branch  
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

The public profile README repository is `marcelosofficial-ctrl/marcelosofficial-ctrl`; verified `main` was `c9ecfddc6065f47c07f4eb0284861491f92bcbb9` at the time of this audit.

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

## 6. Reference skills reviewed

All three repositories are public and currently active as of this audit:

- [Emil Kowalski — skills](https://github.com/emilkowalski/skills) — MIT. The `emil-design-eng` guidance is most useful for interaction craft: decide whether something should animate, define its purpose, use responsive easing, keep ordinary UI motion short, make hover/press/focus states feel deliberate, and remove motion that adds friction.
- [Impeccable](https://github.com/pbakaus/impeccable) — Apache-2.0. Its existing-site workflow is especially relevant: document the real design system, critique and audit existing UI, then use targeted commands for typography, layout, copy, restraint, polish, responsive adaptation and hardening. Prefer targeted critique/audit to a broad re-theme.
- [Taste Skill](https://github.com/Leonxlnx/taste-skill) — MIT; README identifies version 2.6. It contributes brief-specific art direction, reference research, stronger layout and image choices, plain-language copy, responsive browser review, and a final interaction check. It explicitly says to respect the existing identity, stack, language, assets, and behavior.

Use the skills as complementary lenses, not as three competing style systems:

1. Impeccable: critique the current surface and identify the highest-value issues.
2. Taste: test whether a proposed direction is distinctive, coherent, and not generic; compare suitable references without copying them.
3. Emil: tune the actual interaction/motion details and remove unnecessary animation.

Do not add a runtime UI framework or animation dependency just to follow the skills. The portfolio currently uses Astro, TypeScript, and CSS; its production workflow uses Node 22. A future skill installation should be scoped to the isolated working branch and reviewed before it adds scripts, hooks, fonts, or dependencies.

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
- **Unit 3 — completed:** review the live branch's homepage, About, Software/QA résumé, shared layout and main responsive/style layers; record contrast, project-order, role-copy and CSS-cascade findings. This was source-based only because the site reader and clone environment could not render the site; no browser QA is claimed. Report: `docs/design/UNIT_3_WEBSITE_SOURCE_VISUAL_AUDIT_2026-12-24.md`.
- **Unit 4 — completed:** create canonical message hierarchy, career direction, project order/status rules, website refinement rules, GitHub README consolidation plan, LinkedIn copy/Featured/Skills/banner direction, and cross-platform acceptance checks. Report: `docs/design/CAREER_BRAND_CROSS_PLATFORM_SPEC_2026-12-24.md`.
- **Unit 5 — next:** improve the GitHub profile README/banner in a separate branch in `marcelosofficial-ctrl/marcelosofficial-ctrl`; keep evidence/status accurate; do not write to its `main` branch.
- **Unit 6:** prepare final LinkedIn headline/About/Featured/Experience suggestions and create the cover-image asset for owner review; do not claim direct LinkedIn edits.
- **Unit 7:** implement only high-value, evidence-backed website refinements on the design branch.
- **Unit 8:** run build/content/artifact checks plus responsive/browser QA; review exact diff and recruiter journey.
- **Unit 9:** present before/after and ask for the user's approval before any production merge/deployment.

Stop earlier if the work is already strong; do not invent extra units to fill the maximum. One defined unit per assistant exchange. Save a resumable checkpoint after meaningful work.

## 10. Unit 3 completion — source-based website audit

**Unit 3 is complete.** The audit report is `docs/design/UNIT_3_WEBSITE_SOURCE_VISUAL_AUDIT_2026-12-24.md`. It confirms that the site should be refined rather than redesigned. Its highest-value findings are: subdued small metadata colors that miss the normal-text contrast target in sampled pairs; inconsistent project priority order across homepage/About/résumé; inconsistent exact role wording; and a CSS cascade with many deliberate late overrides that should be edited carefully. It also records the existing strengths in the identity, recruiter path, mobile navigation, carousel accessibility, reduced-motion support and metadata.

The browser page reader could not access the GitHub Pages URL, and local cloning failed because DNS could not resolve GitHub. The audit therefore makes no claim of rendered screenshot, breakpoint, build, or browser-interaction verification. No website source, assets, or dependencies were changed.

## 11. Unit 4 completion — cross-platform specification

**Unit 4 is complete.** Read `docs/design/CAREER_BRAND_CROSS_PLATFORM_SPEC_2026-12-24.md`. The specification establishes the shared positioning sentence and target-role line, the canonical project order (CrashScope → EasyFlix → VektorDeck → Retro Game Vision → RevDev), exact release/maturity distinctions, a targeted readable metadata color token, website changes to consider, GitHub README consolidation, and LinkedIn headline/About/Featured/Skills/banner guidance. It also protects against inventing employment history, metrics, release assets or language proficiency.

The live GitHub profile README and existing banner SVG were inspected. The README repeats key proof in three sections and shows EasyFlix twice; Unit 5 should consolidate the content rather than add more. The banner includes an unexplained `SIGNAL / 147` display, which should be removed or explicitly justified as decorative, not treated as measured telemetry. LinkedIn's official Help Center recommends 1584 × 396 pixels and JPG/PNG for a personal cover image, under 8 MB; the cover is behind the profile photo and can crop differently by display. Official source: https://www.linkedin.com/help/linkedin/answer/a568217.

No website source, public GitHub README, LinkedIn profile, user account, release, or production branch was changed in Unit 4.

## 12. Next action

**Unit 5 — GitHub profile README/banner refresh.** Fetch the profile repo live `main`, create a separate named branch from that exact HEAD, consolidate duplicate README sections into one project hierarchy, remove the ambiguous `SIGNAL / 147` readout, preserve truthful test/status links, and validate README links/assets. Do not update profile `main` directly. Keep the portfolio design branch and profile-repository branch separate. Before writing, re-read the Unit 4 spec and verify every linked project and CI result against the current public repositories.

