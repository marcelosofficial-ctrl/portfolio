# Career Brand Design Audit & Preservation Brief

**Date:** 2026-12-24  
**Workstream:** recruiter-facing website, GitHub profile, and LinkedIn identity  
**Unit:** 1 — baseline, preservation, reference-skill review, and design brief  
**Status:** baseline protected; no production changes made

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

All three refs were verified at the same baseline SHA after branch creation. **No change was made to `main`, and neither branch has changed site source files yet.** All design work must remain isolated until reviewed. Do not merge, deploy, or alter production without the user's explicit approval. A branch snapshot preserves the entire tracked repository tree at that commit; it does not include uncommitted files outside GitHub.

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

The most recent public portfolio README and live site source are newer than the private archive's September 2026 checkpoint. Use the current public repositories, current release pages, verified CI runs, and current portfolio `main` as the factual baseline. The private archive remains valuable for design principles, workflow and privacy rules, but its older project metrics/status descriptions must not be copied without re-verification.

Example of a stale-data trap: the September archive references CrashScope's earlier 185-test / 0.2657% validation state. Current public portfolio content describes CrashScope 1.2.0 as released, 1.3 as in development, and 266/266 automated .NET tests, with the newer 0.2365% measurement in the software résumé. Re-verify the current project README/release and page-specific scope before changing any displayed number.

Project-status vocabulary must remain exact: released/shipped, field tested, beta-ready, and active development are not interchangeable. Never invent metrics, dates, validation, employers, credentials, or capabilities. Clearly scope hardware-specific results. Do not offer a public download/repository link for a project unless that exact public artifact/repository exists.

Never add the historical personal email or a `mailto:` route to generated public pages. Until a separate employer-facing public email is supplied, preserve LinkedIn and `/contact/` as public contact routes. Do not expose private research or personal support-campaign details as portfolio content.

## 6. Reference skills reviewed

All three repositories are public and currently active as of this audit:

- [Emil Kowalski — skills](https://github.com/emilkowalski/skills) — MIT. The `emil-design-eng` guidance is most useful for interaction craft: decide whether something should animate, define its purpose, use responsive easing, keep ordinary UI motion short, make hover/press/focus states feel deliberate, and remove motion that adds friction. The repository also provides focused review, accessibility, responsive, and motion skills.
- [Impeccable](https://github.com/pbakaus/impeccable) — Apache-2.0. Its existing-site workflow is especially relevant: initialize project context, document the real design system, critique and audit existing UI, then use targeted commands for typography (`typeset`), layout rhythm (`layout`), copy (`clarify`), restraint (`quieter` / `distill`), polish, responsive adaptation, and hardening. Prefer targeted critique/audit to a broad re-theme. It includes deterministic anti-slop checks and can scan source or a rendered local site.
- [Taste Skill](https://github.com/Leonxlnx/taste-skill) — MIT; README identifies version 2.6. It contributes brief-specific art direction, reference research, stronger layout and image choices, plain-language copy, responsive browser review, and a final interaction check. Its guidance explicitly says to respect the existing identity, stack, language, assets, and behavior. Its local tools require Node 22+ and Chrome/Edge/Chromium.

Use the skills as complementary lenses, not as three competing style systems:

1. Impeccable: critique the current surface and identify the highest-value issues.
2. Taste: test whether a proposed direction is distinctive, coherent, and not generic; compare a few suitable references without copying them.
3. Emil: tune the actual interaction/motion details and remove unnecessary animation.

Do not add a runtime UI framework or animation dependency just to follow the skills. The portfolio currently uses Astro, TypeScript, and CSS; its production workflow uses Node 22. A future skill installation should be scoped to the isolated working branch and reviewed before it adds scripts, hooks, fonts, or dependencies.

## 7. Prioritized design hypotheses (not yet approved implementation)

1. **One coherent hiring message.** Make the same role family and strengths legible within seconds on all three surfaces: software engineering, QA/automation, and technical systems. Keep the human origin story as support, not as a detour from the work.
2. **Proof before decoration.** Make current released products, real usage/validation, links, and case studies easy to scan. Distinguish current development from shipped work.
3. **A clear first action.** Ensure recruiters can move from headline to selected evidence and Software/QA résumé without hunting.
4. **Visual continuity.** Use the existing MARCELO/LAB palette and signal language across website, GitHub assets, and a new LinkedIn banner. Build a banner composition that remains readable when cropped on different screens.
5. **Less repetition.** Review whether the same claims, labels, status lines, and technology badges repeat too often between profile sections and the website. Keep useful detail but improve information scent.
6. **Responsive craft.** Review 360–430px mobile, tablet, 1440px desktop, and 4K layouts; check line wrapping, image crops, carousel focus, navigation, contrast, and motion interruption.
7. **Truth and privacy audit.** Reconcile dates, release tags, test counts, performance measurements, role targets, language statements, and contact routes before changing public copy.

These are hypotheses to test against the actual current pages and projects, not permission to rewrite all surfaces at once.

## 8. Planned bounded units (maximum 15 total)

- **Unit 1 — completed:** locate current repos and sources; inspect site/profile structure and reference skills; establish preserved production snapshot and isolated design branch; record this brief.
- **Unit 2:** build a verified project-proof inventory from current project repositories/releases/CI; map stale or inconsistent claims across website, GitHub, and résumé.
- **Unit 3:** critique current website desktop/mobile flows and identify only high-value issues; use real rendered screenshots when a browser environment is available.
- **Unit 4:** create a cross-platform visual and messaging specification, preserving the existing design identity.
- **Unit 5:** improve the GitHub profile README/banner in an isolated branch, keeping evidence and status accurate.
- **Unit 6:** prepare LinkedIn headline, About, Featured, Experience emphasis, and banner artwork; deliver copy for user review, with no claim of direct LinkedIn edits.
- **Unit 7:** implement only approved, high-value website refinements on the design branch.
- **Unit 8:** run build/content/artifact checks plus responsive/browser QA; review exact diff and recruiter journey.
- **Unit 9:** present before/after and ask for the user's approval before any production merge/deployment.

Stop earlier if the work is already strong; do not invent extra units to fill the maximum. One defined unit per assistant exchange. Save a resumable checkpoint after meaningful work.

## 9. Immediate next action

Unit 2 should verify the current public project source of truth for CrashScope, EasyFlix, VektorDeck, Retro Game Vision, RevDev, MinimalClock, ExactArtifact, GapTrace, and ConfigTrace. Then compare those facts with the website homepage, About, Software/QA résumé, and GitHub profile to create a factual consistency matrix. No visual changes should be made before this evidence audit is complete.
