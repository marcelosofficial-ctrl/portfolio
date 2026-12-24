# Career Brand — Cross-Platform Design & Messaging Specification
**Date:** 2026-12-24  
**Unit:** 4 — cross-platform specification  
**Status:** COMPLETE — blueprint saved; no public presentation edited  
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
| Geographic context | Based in Japan · remote / global collaboration |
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

### Change in Unit 5

The current README splits project information into “SEE IT RUNNING”, “SYSTEM STATUS”, and “FEATURED BUILDS”, and repeats CrashScope/EasyFlix project details and test counts. The “SEE IT RUNNING” image grid also shows EasyFlix twice while omitting Retro Game Vision from that image group.

Replace the repeated structure with one **SELECTED WORK** section. Each project should appear once in the primary proof area and have:
- one short purpose sentence;
- one exact status label;
- one strongest proof point (only one occurrence of the metric);
- clear links to the public case study and public source/release where one exists.

Use visual proof for CrashScope, EasyFlix and VektorDeck. Use Retro Game Vision's public-safe visual/case-study representation only if it is clearly not presented as a private production capture. RevDev should be a text-led, in-development case-study link; no fake source link. Keep the focused tools compact after the five primary projects.

Suggested README order:
1. existing banner;
2. centered website / résumé / LinkedIn links;
3. name + canonical career direction;
4. two short human paragraphs;
5. one selected-work section in the canonical order;
6. one compact focused-tools section;
7. short engineering method + toolchain;
8. one final contact invitation.

Do not add duplicate “status” and “featured builds” presentations. Remove the second EasyFlix image or replace the slot with a different project only when an authentic public-safe capture is available. Keep image alt text descriptive. Do not add profile-view counters, fake contribution totals, invented badges, or repeated CI badges.

### Existing banner cleanup

The SVG currently includes the readout **“SIGNAL / 147”**, which has no defined source or meaning in the reviewed README/portfolio evidence. It looks like telemetry and can be mistaken for a measured result. In Unit 5, remove it or replace it with a plainly decorative label that cannot be confused with data; preferred option is removal. Retain the actual project and career wording.

## 6. LinkedIn specification — human, searchable, evidence-backed

**Profile URL:** https://www.linkedin.com/in/marcelo-ellwanger-10657a435/  
The authenticated profile has not been inspected or edited. The copy below is a proposal, not a claim that LinkedIn has been updated.

### Headline draft

> Software Engineering | QA Automation | Technical Systems | C#/.NET · Python

This aligns with the common role direction while adding the two best-supported technical keywords. Keep it readable; don't stuff it with every framework.

### About draft

> I turn real-world friction into software that earns trust.
>
> I build practical software around real problems: Windows diagnostics, QA and automation, local AI tools, computer vision, and evidence-driven data systems. My approach is shaped by hands-on electrical troubleshooting, operations, and international customer-facing work. I value reproducible validation, clear failure modes, maintainability, and software that behaves reliably outside a demo.
>
> Recent work includes CrashScope (Windows crash diagnostics; public 1.2.0 release, 1.3 in development; 266/266 automated .NET tests), EasyFlix (local-first Windows media library; public 1.4.0 release; 219 automated tests), and VektorDeck (local-first AI workstation manager; public source release 1.0.0). I also build field-tested data and decision systems and smaller reliability-focused tools.
>
> I'm interested in software engineering, QA / automation, and technical systems roles where practical debugging, reproducible validation, and clear evidence matter. Based in Japan and open to remote / global collaboration.
>
> Portfolio: https://marcelosofficial-ctrl.github.io/portfolio/  
> GitHub: https://github.com/marcelosofficial-ctrl

The copy deliberately does not give language proficiency levels, claim a formal software-employer history, invent years in software, or describe RevDev as a released product.

### Featured section order

1. Portfolio homepage — the starting point and complete case-study index.
2. CrashScope case study — strongest Windows diagnostics proof.
3. EasyFlix case study — strongest released-product / testing / packaging proof.
4. VektorDeck case study — local-AI differentiator.
5. Software / QA résumé PDF or résumé page — direct hiring document.
6. Retro Game Vision case study may replace or follow the résumé when the role emphasizes data, computer vision or provenance.

RevDev can be added as an in-development case study when useful for a role, but should never be shown as a public release.

### Experience and credentials guardrail

Do not create an employment entry such as “Senior Software Engineer”, “QA Engineer”, or “Founder” without the owner confirming the exact title, dates, and employment/independent status.

The current public source describes electrical trade experience, coffee operations at Alma, and selected customer-service/teaching work, but it does not provide enough complete employer/date/title information to author or reorder a fully verified LinkedIn employment history. Unit 6 should prepare a fact-check list rather than fabricate missing details.

Use the Projects / Featured areas for personal software projects. Do not present a personal project as a job at an employer.

### Skills shortlist

Keep a focused, truthful list that reflects code and proof:
- C# / .NET
- Python
- Software Testing
- Test Automation / QA Automation
- Debugging
- Windows Development
- SQLite / SQL
- Git and GitHub Actions
- React / TypeScript
- FastAPI
- Computer Vision
- Local AI Tooling

Pin/select the skills most relevant to the target job; do not claim an endorsement, assessment, certificate, or proficiency level that does not exist.

### LinkedIn cover banner

LinkedIn's official Help Center recommends a personal profile background image of **1584 × 396 px**, JPG or PNG, under 8 MB. The cover sits behind the profile photo; LinkedIn also notes that display can vary by browser window and screen resolution. Official reference: [Add or change the cover image on your profile](https://www.linkedin.com/help/linkedin/answer/a568217) and [Photo won't upload to your profile](https://www.linkedin.com/help/linkedin/answer/a549049).

Design direction:
- Keep MARCELO/LAB graphite, off-white and acid-lime signal language.
- Include the name/brand, primary career direction, and the positioning line at most.
- Keep the left/lower-left area visually quiet because the profile photo overlaps the cover.
- Keep essential text away from all edges and centered safely toward the middle/right.
- Avoid metrics, fake terminal readouts, extra stack badges, dense text, and an imitation company banner.
- Export PNG or JPG at the current official recommended dimensions; verify the actual upload preview on desktop and mobile before the owner saves it.

### Owner review boundary

Unit 6 can prepare copy and an image file for the owner to upload. Do not claim the live LinkedIn headline, About, Featured list, Experience, Skills or cover image was updated. The user must review and apply the changes in their own account.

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

## 8. Unit 4 completion and next actions

- Live portfolio branches and GitHub profile branch were re-fetched before the specification was written.
- Current GitHub profile README and the custom banner/signal artwork were read.
- LinkedIn current profile content remains unauthenticated/unverified; no LinkedIn changes were made.
- Canonical message, role target, project order and maturity rules are now specified.
- Website visual/interaction preservation rules and targeted contrast token are specified.
- GitHub README consolidation and banner cleanup are specified.
- LinkedIn headline/About/Featured/Skills/banner directions are drafted; Experience gaps are explicitly protected.
- No production website, GitHub public profile, LinkedIn profile, release, or user account was changed.
- Next permitted unit: **Unit 5 — update the GitHub profile README and banner on a separate profile-repository branch or PR**, after verifying the current GitHub profile repo state and creating an isolated branch. Do not edit profile `main` directly. Keep the website design branch and profile repo branch distinct.
- Unit 6 can then prepare LinkedIn assets/copy for owner review; website implementation remains on the isolated portfolio design branch for its own unit and browser QA.

**Resume rule:** fetch the live portfolio `main`, preservation branch and design branch; fetch live GitHub profile `main`; read this specification, the Unit 2 proof inventory and Unit 3 audit; then complete Unit 5 only.
