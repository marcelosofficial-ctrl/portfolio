# Career Brand — Cross-Platform Design & Messaging Specification
**Date:** 2026-12-24  
**Unit:** 4 — cross-platform specification  
**Status:** Unit 4 blueprint COMPLETE; Unit 6 GitHub profile proposal saved in draft PR #2; Unit 7 LinkedIn package prepared; Unit 8 website source refinement and automated CI passed; Unit 9 responsive Chromium QA passed (repository PDF replacement still pending); next: Unit 10 visual polish of existing site, Unit 11 QA, Unit 12 owner approval; all production/account surfaces unchanged  
**Working repository:** `marcelosofficial-ctrl/portfolio`  
**Working branch:** `design/career-brand-refresh-2026-12-24`  
**Source checks:** portfolio production main `6c42fcf4e03fc57c50c2e5ad89bef642b9289c95`; portfolio design branch at Unit 3 checkpoint `88146ea7b93858ea7a9f946ea2da8ff9d6be5792`; GitHub profile repo main `c9ecfddc6065f47c07f4eb0284861491f92bcbb9`.

## 1. Executive decision

Use **one professional identity, expressed differently on three platforms**:

- **Website:** the full portfolio and proof library. It should tell a recruiter what Marcelo builds, show the strongest work, and let them inspect the case studies and résumé.
- **GitHub:** the engineering evidence desk. It should make the source repositories, tests, release status and implementation details easy to scan.
- **LinkedIn:** the human professional introduction and recruiter discovery surface. It should explain the non-traditional path, target roles and strongest examples, then route a visitor to the portfolio and GitHub.

The surfaces should not become three copies of the same page. They should share the same identity, positioning, career direction and factual project statuses.

**Design decision: retain MARCELO/LAB. Refine the content system; do not replace the visual system.** Do not introduce a new logo, new theme, generic AI aesthetic, new framework, or decorative metric.

## 2. Canonical identity and message system

Use this as the shared source of truth:

| Element | Canonical wording / treatment |
|---|---|
| Public name | Marcelo Ellwanger |
| Personal brand | MARCELO/LAB |
| Primary positioning | **I turn real-world friction into software that earns trust.** |
| Primary career direction | **Software Engineering · QA / Automation · Technical Systems** |
| Supporting explanation | I build practical software around real problems, then validate it with tests, diagnostics and evidence from real use. |
| Geographic context | Canadian citizen · remote / global collaboration |
| Brand narrative | CURIOSITY → FRICTION → SYSTEM → EVIDENCE → SHIP |
| Public contact | LinkedIn and the portfolio contact page; no historical personal email or mailto link |

The role line is the primary direction, not a claim of a single formal job title. Technical support and operations may remain secondary options with their own résumé path, but should not dilute the software/QA/technical-systems headline.

### Approved words and claim boundaries

Use:
- built, developed, released, tested, validated, field-tested — only where the cited project proof supports that word;
- local-first, privacy-aware, evidence-driven, reliability-focused, and automation when each description matches the actual product;
- “public source release” when the repository is public but there is no packaged product installer.

Avoid:
- “enterprise-grade”, “production-ready”, “industry-leading”, “expert”, “senior”, “AI researcher”, or “professional QA engineer” unless separately verified by the owner and supported by evidence;
- implying the same maturity level for released, field-tested/private, and in-development projects;
- describing a GitHub CI pass as proof of broad real-world compatibility;
- exposing private production datasets or private development work as public source code;
- inventing employers, dates, titles, education, language proficiency, or certifications.

## 3. Canonical project hierarchy and proof

Default recruiter-facing order:

| Priority | Project | Exact status | Best concise proof | Presentation rule |
|---:|---|---|---|---|
| 1 | **CrashScope** | Public Windows x64 1.2.0 release; 1.3 in development | 266/266 automated .NET tests and portable smoke check passed on public Windows CI run 50098239609 (17 Dec 2026) | Lead with Windows diagnostics, incident evidence, local-first operation and test proof. Never label 1.3 as released. |
| 2 | **EasyFlix** | Public Windows 1.4.0 release; MIT | 219/219 automated tests on public Windows CI run 50095442710 (17 Dec 2026); release validation recorded zero build warnings and verified installer/portable artifacts | Lead with product completion, safe local-media handling, testing and release discipline. Note that public release binaries are not code-signed when discussing downloads. |
| 3 | **VektorDeck** | Public source release 1.0.0; MIT; no packaged installer | Public Linux CI run 44705810995 (20 Nov 2026): 63 tests, Ruff and frontend build passed; one dependency warning was not a test failure | Strong local-AI/systems differentiator. State “source release”; do not suggest an installer exists. |
| 4 | **Retro Game Vision & Resale System** | Field-tested private production system; public repository is a safe core implementation and synthetic demo | Public repository CI run 50706761681 (21 Dec 2026): 11 tests passed. Separate private production history includes much larger volumes, but real photos/data/adapters/scoring policy are not public. | Explain evidence lineage and messy-input decision pipeline. Never imply private records are downloadable or part of the public demo. |
| 5 | **RevDev** | Active development; acceptance pending; no public release | Public portfolio case study only; no public source repository was verified | Keep an “in development” label prominent. Link only to the public case study, not an invented repository. |

Focused tools remain one compact group after these five:
- **ConfigTrace 1.0.1:** public release; 17 tests in the cited CI.
- **ExactArtifact 1.0.0:** public release; 22 tests in the cited CI.
- **GapTrace 1.0.0:** public release; cited package checks and `go vet` passed; README does not give an aggregate test count.
- **MinimalClock 1.0.0:** public release; cited check is structure validation of three files, not a numbered unit-test suite.

Keep the CrashScope metric scopes distinct. The 0.2327% integrated 1.0 gate and 0.2365% 1.1 ConfigTrace-off measurement are different test contexts. Do not combine them or imply one is the result of the other.

This hierarchy is for recruiter scanning, not a requirement to make every platform visually identical. A page may use a different layout if its priority and maturity labels remain clear.

## 4. Website specification — refine the current site

**Keep:** the existing home hero, headline, positioning sentence, graphite/off-white/lime palette, editorial spacing, product artwork, real product captures, shared navigation, project case studies, About page, résumé paths, Japanese pages, and established motion behavior.

### Content hierarchy

1. Keep the main title “Software & systems developer.”
2. Keep the existing positioning sentence exactly.
3. Use the canonical career direction in the home recruiter/contact area and Software/QA résumé heading: `Software Engineering · QA / Automation · Technical Systems`.
4. Preserve the direct selected-work and résumé actions; About and Contact remain supporting actions.
5. Make the primary project order consistent: CrashScope → EasyFlix → VektorDeck → Retro Game Vision → RevDev.
6. Present focused tools after the main projects, in one compact group.
7. Keep the About page's real-life background as a differentiator, but do not let it displace the engineering proof above the fold.

### Page-by-page work list for the later website implementation unit

- **Home:** retain the existing identity/hero composition. Make the main featured-project sequence follow the canonical hierarchy; remove the duplicate/competing ranking implied by the current home tiers. Put CrashScope, EasyFlix and VektorDeck in the strongest first group; put Retro Game Vision next; show RevDev explicitly as in development. The focused tools remain in their compact project tier rather than taking a high-priority carousel slot.
- **About:** order the featured achievements consistently with the five-project hierarchy. Keep trade/operations/customer-facing experience as important context, not as software employment claims.
- **Software/QA résumé:** reorder selected projects to the canonical hierarchy and standardize the title line. Do not invent employers, job titles, or dates.
- **Contact:** preserve LinkedIn and the contact page as public routes. Do not add a personal email address.
- **Japanese pages:** keep the same structure and factual state. Have Japanese technical phrasing reviewed independently; don't assume literal translation is the most natural business language.

### Visual treatment

The site stays graphite `#0b0d0e`, panel `#111416`, warm off-white `#f2efe9`, restrained lime `#d6ff57`, with the current editorial grid, fine rules, screenshots and mono evidence labels.

The Unit 3 source audit found that some information-bearing small labels are too subdued. A candidate readable secondary-text token is **`#929b9f`**. Calculated contrast:
- 6.87:1 against `#0b0d0e`;
- 6.53:1 against `#111416`;
- 6.18:1 against `#161a1d`.

That exceeds the 4.5:1 normal-text target on those flat sample surfaces. This is a proposed token, not an instruction to repaint all text. Apply it only to labels whose meaning matters: project status, location, navigation/support text, evidence labels and captions. Decorative grids and non-informational atmosphere may remain subdued. In browser QA, check actual gradients, overlays, images, hover/focus states and the full color combinations; this table alone is not a complete WCAG audit.

### Interaction and responsive rules

Preserve the current:
- skip link and visible keyboard focus;
- mobile navigation state, Escape handling, focus movement/restoration and scroll containment;
- carousel pause control, keyboard arrows, live announcements, focus/hover/visibility stopping and reduced-motion behavior;
- touch-target sizing, safe-area handling, no-hover behavior and responsive grid changes.

Do not add parallax, cursor-follow effects, unnecessary transitions, auto-playing video, or a new animation library. Do not do broad CSS consolidation during the first content refinement. Edit the existing style owner and verify which later CSS file overrides it.

## 5. GitHub profile specification — simplify, don't add more

**Current source reviewed:** `marcelosofficial-ctrl/marcelosofficial-ctrl` main at `c9ecfddc6065f47c07f4eb0284861491f92bcbb9`. README blob observed: `d25b9359644fbaa22af02e0eb7907bd12d9b3502`. Banner `assets/profile-banner.svg` blob: `1fd1bdd5af7ea7f3b285a2bb2cf94aba0a7ce6fb`; signal artwork `assets/profile-signal.svg` blob: `9d6fdbf6d6d10cdd3ecac3d528f3b54bdf42ce48`.

### Keep

- Existing graphite/lime banner language and MARCELO/LAB identity.
- The top links to portfolio, résumé and LinkedIn.
- A concise personal introduction and real project links.
- Existing screenshots only when they are genuine and add distinct value.
- The current modest technology badge row; do not expand the badge wall.
- The concise engineering-method section and toolchain.

### Change completed in Unit 6

The implementation report is `docs/design/UNIT_6_GITHUB_PROFILE_REFRESH_2026-12-24.md`. The proposal is on `design/profile-career-brand-2026-12-24` in draft PR #2; profile `main` was not changed.

The old README repeated project information across “SEE IT RUNNING”, “SYSTEM STATUS”, and “FEATURED BUILDS”, repeated test counts/links and showed EasyFlix twice. Unit 6 consolidated those blocks into one **Selected work** section in canonical order. Each flagship appears once with one primary evidence block and links appropriate to its status.

The README retains one authentic screenshot each for CrashScope, EasyFlix and VektorDeck; it does not invent a Retro Game Vision production capture; it keeps RevDev text-led and in development; and it keeps focused tools compact. The existing graphite/lime identity was retained. The unexplained `SIGNAL / 147` readout was removed.

The profile integrity workflow now checks status/proof language, links, eight CI run IDs, the three screenshot references, duplicate project headings and stale/ambiguous wording. Final run `51695308957` passed on commit `888ce58a029c0b7758f47388181cb4fa4048d14e`.

Do not add profile-view counters, fake contribution totals, invented badges or duplicate project/CI blocks.

### Existing banner cleanup

The prior SVG included **“SIGNAL / 147”**, which had no defined source or meaning and could be mistaken for measured telemetry. Unit 6 removed the readout entirely and retained the MARCELO/LAB identity, signal artwork and career wording.

## 6. LinkedIn specification — Unit 7 package prepared

**Profile URL:** https://www.linkedin.com/in/marcelo-ellwanger-10657a435/  
The public lookup did not return this profile and the authenticated account was not accessed. Similar-name results were excluded. Unit 7's ready-to-review content is in `docs/design/LINKEDIN_OPTIMIZATION_KIT_2026-12-24.md`; the implementation report is `docs/design/UNIT_7_LINKEDIN_PREPARATION_2026-12-24.md`.

### Headline

> Software Engineering | QA & Test Automation | Technical Systems | Python · C#/.NET

### About

The Unit 7 package contains the full two-paragraph About draft. It preserves the existing positioning line and describes the documented non-linear work background and released projects without implying a conventional software-employer history.

### Featured order

1. Portfolio homepage.
2. Software / QA résumé page.
3. CrashScope case study.
4. EasyFlix case study.
5. VektorDeck case study.
6. Retro Game Vision case study when relevant to computer-vision/data roles.

RevDev is not a lead Featured item; if used under Projects it must remain labelled active development, acceptance pending and not released.

### Skills

Suggested pinned top three: Software Development, Software Testing, Test Automation. Supporting skills are limited to documented technology and demonstrated work. Do not fabricate endorsements, assessments or proficiency levels.

### Experience fact-check

Current sources describe electrical trade experience (4,000+ hours, 3,500+ of them registered apprenticeship hours), coffee operations at Alma, selected hospitality/customer-service roles, and English teaching at Smile International School. Exact job titles, employers, dates, employment types and some education/credential details are incomplete. Unit 7 provides per-role confirmation checklists and cautious draft descriptions. Do not add a software-employer job, Founder or Consultant role without owner confirmation.

### Cover image

Unit 7 prepared an upload-ready PNG at **1584 × 396 px** and an editable SVG at `docs/design/unit-7-linkedin-kit/cover/linkedin-cover-1584x396.svg`. The artwork follows the established graphite/off-white/lime language and leaves the lower-left quiet for the overlapping profile portrait. LinkedIn's Help Center specifies the 1584 × 396 recommendation and PNG/JPEG support. The actual crop must still be checked in LinkedIn on desktop and mobile.

### Owner review boundary

No LinkedIn headline, About, Featured, Experience, Skills, profile photo or cover image was changed in the account. The owner must verify missing Experience facts before applying the package.

## 7. Cross-platform quality gates

Before publishing any coordinated changes, check:

### Message consistency
- The positioning sentence matches exactly.
- The primary role line matches exactly or uses a short LinkedIn-search variant with the full canonical line in About.
- Project order and status labels do not contradict.
- The same test metrics appear only once per surface and always have a source link.
- Japan / remote context is consistent.
- No private personal email or unrelated personal-support/creator-partnership detail is included.

### Evidence and links
- Every public repository link opens the correct repository.
- Every release link points to the correct tag.
- Project screenshots correspond to the project named.
- No private release, private dataset, fake RevDev repository, or unverified claim is linked.
- External links have useful labels and images have meaningful alt text.

### Presentation
- Website pages: 360, 390 and 430 px phone widths; tablet; 1440 px; wide desktop.
- Website keyboard-only navigation, focus visibility, reduced motion, contrast, carousel controls and horizontal overflow.
- Japanese page parity and text fit.
- GitHub README first-screen scan, long-page scan, image rendering and mobile wrapping.
- LinkedIn banner crop on desktop and mobile; avatar overlap; headline and About readability.

### Approval and deployment
- All website/GitHub repository changes remain in separate reviewable branches until the owner has seen them.
- No direct production branch updates or Pages deployment.
- LinkedIn copy/banner are deliverables for owner review, not automated edits.
- Show exact before/after and the change list before any production merge or upload instruction.

## 8. Unit 4 blueprint and Unit 6 profile checkpoint

- Unit 4's cross-platform message, role, evidence, website and LinkedIn specifications remain the governing blueprint.
- Unit 6 re-fetched profile `main` at `c9ecfddc6065f47c07f4eb0284861491f92bcbb9` and created `design/profile-career-brand-2026-12-24` from that exact commit.
- The proposal is at `888ce58a029c0b7758f47388181cb4fa4048d14e`; draft PR #2 is open and unmerged. Only `README.md`, `assets/profile-banner.svg` and `.github/workflows/profile-integrity.yml` changed.
- Final profile integrity run `51695308957` passed. All eight linked project CI runs were re-fetched and returned completed/success.
- Profile `main`, portfolio `main`, and portfolio preservation remain unchanged.
- No rendered GitHub desktop/mobile preview was completed; owner visual review is still required before merge.
- LinkedIn remains unauthenticated/unverified; no LinkedIn changes were made.
- Next permitted unit: **Unit 7 — prepare LinkedIn headline/About/Featured/Skills/Experience recommendations and a cover asset for owner review.** Do not access or edit the LinkedIn account. Website implementation/browser QA remain separate future units.

**Resume rule:** fetch all portfolio and GitHub profile refs. Read `START_HERE.md`, `CURRENT_STATE.md`, `UNIT_LOG.md`, `DECISIONS.md`, the Unit 6 report, this specification and the Unit 2 proof inventory. Inspect PR #2 but do not merge it. Complete Unit 7 only.


## 8. Unit 8 implementation update

The existing Astro site was refined in place, not rebuilt. The detailed project-card hierarchy, About achievement order and English/Japanese Software/QA HTML résumé order now follow CrashScope → EasyFlix → VektorDeck → Retro Game Vision → RevDev. The carousel intentionally keeps its previous editorial sequence and must be checked in browser QA. The primary role line and selected small-text metadata colors were aligned without changing the brand palette or adding a new interaction/dependency.

Source commit on the isolated design branch: `290db991c3c96a0f59017fa2d29a76c9eafe2906` (10 source/style files). Source assertions and GitHub diff checks passed. Build verification, rendered screenshots, responsive widths, keyboard/focus, touch, reduced motion and zoom remain outstanding. The linked/downloadable Software/QA résumé PDF was not changed and must be inspected in Unit 9. Production remains untouched; explicit owner approval is still required before merge/deploy.


### Unit 8 CI result

The initial draft PR check surfaced two outdated test expectations for the old résumé role heading. The verifier was aligned to the canonical English and Japanese role strings. Follow-up GitHub Actions run `51699244133` passed `npm run build:verify`, recorded 281 passing assertions, resolved 694 local references, and passed both portfolio and artifact verification. Draft PR #39 remains open, mergeable and unmerged. The downloadable résumé PDF was not changed or inspected; responsive screenshots, 200% zoom, keyboard/focus, reduced-motion, touch and actual browser overflow checks remain outstanding.


## 9. Unit 9 QA update

Rendered Chromium QA on the design-branch build passed at 320/390/768/1024/1440/1920px for the English homepage, plus narrow Japanese homepage/About/EN+JA Software/QA résumé routes. No document-level horizontal overflow or broken image elements were reported. The focused-tools slide now uses 2×2 cards at 390/1440/1920 and one column at 320. Next/pause, mobile-nav Escape focus return, reduced motion and a 200%-equivalent CSS zoom test passed. Latest CI run `51704065887` passed. Full details: `docs/design/UNIT_9_RESPONSIVE_QA_REPORT_2026-12-24.md`.

The new two-page résumé PDF has been generated and verified, but it is not yet the repository's public static PDF. Keep PR #39 draft/unmerged until `public/resume/Marcelo_Ellwanger_Software_QA_Resume.pdf` is replaced and CI passes. Unit 10 owner review remains blocked until then.


## 10. Next design phase — upgrade, do not rebuild

The owner reaffirmed the preference for making the current website more beautiful and better designed rather than starting from scratch. Unit 10 should materially refine the existing site while preserving Astro, MARCELO/LAB identity, its content, bilingual structure, real case studies and working features. Primary lenses: clearer typographic hierarchy, more intentional spacing/rhythm, improved card and image composition, page-to-page consistency, and purposeful motion only where it improves comprehension or feedback. Avoid template replacement and generic AI styling. Unit 11 performs build and rendered-browser QA of the refinements; Unit 12 presents before/after and obtains explicit owner approval before any merge/deployment. First unblock the PDF sync noted in Unit 9.
