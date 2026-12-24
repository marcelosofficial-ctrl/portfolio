# Unit 3 — Website Source/Visual Audit
**Date:** 2026-12-24  
**Workstream:** Career brand — portfolio website, GitHub profile, LinkedIn  
**Status:** COMPLETE as a source-based visual/UX audit; rendered viewport review remains unverified  
**Working branch:** `design/career-brand-refresh-2026-12-24`  
**Production protection:** `main` and `preservation/production-2026-12-24` remain frozen at `6c42fcf4e03fc57c50c2e5ad89bef642b9289c95`.

## 1. Executive decision

**Keep the existing MARCELO/LAB design. Do not replace the site, rebuild its layout, or introduce a new visual theme.**

The existing portfolio already has a recognizable visual identity, a clear human positioning line, a strong first-screen work path, custom product artwork, real screenshots, separate project maturity labels, supporting résumé/About pages, an English/Japanese structure, and deliberate responsive and accessibility behavior.

The highest-value changes are specific:
1. Make low-contrast micro-labels easier to read without abandoning the graphite/lime palette.
2. Make the project-ranking order and exact target-role wording consistent across the website, résumé, and GitHub.
3. Treat the accumulated CSS layers carefully; do not add another global override just to force a quick visual change.
4. Validate the design in a real browser at multiple widths before proposing any production change.

The website source has not been modified by Unit 3.

## 2. Scope and what was actually verified

### Repository state at the start of Unit 3

- Production `main`: `6c42fcf4e03fc57c50c2e5ad89bef642b9289c95`
- Frozen preservation branch: same SHA as production
- Isolated design branch: `ade13848eb76ed79bac8e1e313b827dce8b0f083`

The branch refs were fetched live from GitHub before review. The design branch contained the existing Unit 1/2 documentation and no website-source edits.

### Source files reviewed

- `src/pages/index.astro`
- `src/pages/about.astro`
- `src/pages/resume/software.astro`
- `src/layouts/BaseLayout.astro`
- `src/styles/global.css`
- `src/styles/identity-home.css`
- `src/styles/homepage-polish.css`
- `src/styles/display-polish.css`
- `src/styles/mobile-experience.css`
- `src/styles/mobile-qa.css`
- `package.json`

The full repository tree and current file contents were read through the GitHub integration.

### Important verification limitation

This is **not** a claim that the live site was visually inspected at 360px, 390px, 430px, tablet, 1440px, or ultrawide resolution.

The browser page reader could not access the GitHub Pages URLs during this session. A local shallow clone was also attempted but the execution environment could not resolve `github.com` through DNS. Therefore, a local build, screenshot capture, and real browser interaction test could not be run. Findings below are labelled as source/code findings, not as observed rendering defects.

That limitation does not prevent a useful source audit, but it must be closed in the later browser QA unit before merging anything.

## 3. What should be preserved

### Strong brand foundation

The home hero has a clear title — “Software & systems developer” — and a memorable positioning sentence:

> I turn real-world friction into software that earns trust.

That is a strong, differentiated message. It connects the projects to real problems without claiming a narrow specialization that the evidence does not support. Keep it.

The graphite base, warm off-white content, restrained `#d6ff57` accent, fine rules, compact monospace evidence labels, custom product motifs, and real interface captures already form a coherent visual system. The design feels like an individual engineering lab rather than a generic agency or AI-generated landing page.

### Recruiter path already exists

The homepage directly routes to selected work, About, and the Software/QA résumé. The opening screen then moves into a featured-project carousel and a professional proof strip. The page has further project tiers, working principles, an About link, contact routes, GitHub, LinkedIn, and the résumé.

The About page provides background and achievement evidence. The Software/QA résumé includes a PDF download and print/save-as-PDF route. The site also has a common layout, navigation, language toggle, skip link, footer, social metadata, canonical URLs, language alternates, Open Graph/Twitter metadata, and Person/WebSite structured data.

These are valuable foundations. Avoid replacing them just to make the site appear newer.

### Accessibility and interaction protections worth retaining

The shared layout includes a skip-to-content link, semantic navigation, an explicit mobile navigation button with `aria-expanded` and `aria-controls`, Escape-to-close behavior, focus movement into the menu, focus restoration, and a keyboard focus loop.

The home carousel is more carefully built than a decorative autoplay slider:
- Its automatic interval is 6.5 seconds.
- The rotation control has an updated accessible label and PAUSE/PLAY text.
- It stops while the pointer is over the carousel or keyboard focus is inside it.
- After keyboard focus enters, it remains stopped until the user chooses PLAY.
- It stops when the document is hidden.
- Reduced-motion preference disables automatic rotation and is observed if the preference changes.
- Inactive slides are marked `aria-hidden`, made non-interactive, and their links/buttons receive `tabindex=-1`.
- Previous/next arrows and left/right keyboard movement are supported.
- A live region announces manually selected slides.

The JavaScript also avoids adding scroll-reveal animation when reduced motion is requested. Keep these behaviors intact during future styling changes.

## 4. Findings and priorities

### P1 — Low-contrast micro-labels weaken readability

**Evidence from CSS:** the design intentionally uses very subdued metadata colors at very small sizes. Sampled declared foreground/background pairs produce these contrast ratios:

| Sample | Declared foreground | Approx. base surface | Ratio |
|---|---:|---:|---:|
| Identity author secondary label | `#515b5f` | `#0c0f11` | 2.76:1 |
| Homepage identity footer | `#626b6f` | `#0b0d0e` | 3.57:1 |
| Identity project log | `#697276` | `#0c0f11` | 3.91:1 |
| Supporting muted text sample | `#6f777b` | `#111416` | 4.05:1 |

These are ordinary small text labels in the current style sheet, not large display text. W3C WCAG 2.2 Success Criterion 1.4.3 sets a 4.5:1 minimum for normal text and 3:1 for large text; the selected small labels do not reach the normal-text threshold. See the official [W3C understanding page for Contrast (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum).

**Scope caution:** ratios above were calculated from the declared CSS colors and representative base/panel surfaces. This is a targeted token sample, not a whole-page automated WCAG conformance audit; gradients, overlays, hover states, and any other text colors still need a complete rendered review.

**Recommendation:** preserve the dark palette and lime accent, but introduce a slightly brighter secondary-metadata color for information-bearing microcopy. Keep truly decorative grid labels and atmospheric text subdued only when they are not necessary to understand status, location, navigation, or evidence. Verify every revised pair against its actual background in browser QA. Do not simply brighten every color indiscriminately.

### P1 — Project hierarchy differs between the homepage, About page, and résumé

The current homepage carousel runs:
1. CrashScope
2. EasyFlix
3. RevDev
4. Retro Game Vision & Resale System
5. Focused tools

The home “core products” block gives CrashScope, EasyFlix, and RevDev the strongest first-tier treatment. VektorDeck appears later in the flagship tier.

The Software/QA résumé orders project evidence as:
1. CrashScope
2. RevDev
3. VektorDeck
4. Retro Game Vision
5. EasyFlix

The About achievements block uses yet another order: CrashScope, VektorDeck, Retro Game Vision, EasyFlix, then trade experience and communication.

This does not make the underlying claims false, but a hiring manager moving between surfaces gets a different answer about which projects are the strongest evidence.

**Recommendation:** use the verified Unit 2 hiring hierarchy as the default across all recruiter-facing surfaces:
1. CrashScope
2. EasyFlix
3. VektorDeck
4. Retro Game Vision
5. RevDev

Why: the first two are released Windows products with public releases and quantified automated test evidence; VektorDeck has a public source release; Retro Game Vision has meaningful field-tested evidence but important production data is private; RevDev is still in active development and has no public release. Preserve the appropriate maturity labels, and do not describe all five as equivalent releases.

This is a hierarchy recommendation, not a claim that the projects should all have identical visual treatments. The site may still use a different editorial layout if the status and priority remain clear.

### P1 — Primary role wording is not identical

The homepage uses “Software engineering, QA / automation and technical systems roles.” The About page describes the same direction in sentence form. The Software/QA résumé heading currently says:

> Software Engineering · QA · Technical Systems

Unit 2 proposed the exact primary line:

> Software Engineering · QA / Automation · Technical Systems

**Recommendation:** standardize the exact primary role line in the homepage recruiter/contact area, résumé heading, GitHub profile, and LinkedIn headline/About. Technical support can remain a secondary career route with its separate résumé; do not blend it into the primary headline.

### P2 — The CSS cascade has accumulated many deliberate layers

The shared layout imports 14 CSS files, including separate base, polish, project, about, résumé, display, identity, art-direction, final-polish, homepage-polish, mobile-experience, mobile-QA, and motion layers.

Several late layers intentionally override earlier ones. For example, the homepage refinement includes scoped `!important` rules for grid layout and hover behavior; the mobile experience and mobile QA layers also include many responsive overrides.

That layering can be workable, but it increases the chance that a new change has no effect at one breakpoint or unexpectedly changes a different page. The comments themselves document cases where a later rule is needed to defeat an older layer.

**Recommendation:** do not perform a broad CSS consolidation during the first design pass. For each future change:
1. identify the component and its current owning rule;
2. identify which later file overrides it;
3. prefer a narrowly scoped edit in the existing owner layer;
4. add a new override only when the cascade genuinely requires one;
5. run visual checks on the homepage and affected supporting pages at all required breakpoints.

A later dedicated cleanup may be worthwhile, but it is not a prerequisite for the brand refresh.

### P2 — Autoplay deserves a deliberate product decision, not a rewrite

The carousel's current implementation has strong pause, focus, keyboard, reduced-motion, and hidden-document behavior. Automatic movement still begins by default when reduced motion is not requested.

That behavior may be acceptable, but the first slide carries important proof and the audience may be reading it. In Unit 4/8, evaluate whether the carousel should remain automatic on desktop and/or start paused on touch-sized screens. Do not remove the current accessibility protections or change autoplay until a real browser review confirms the effect.

### P3 — The page is detailed; keep the first impression focused

The site has substantial project and background depth. This is useful for serious technical readers, but the refresh should not add more badges, counters, skill bars, decorative widgets, or repeated project metrics. Keep the opening recruiter path compact and place detailed evidence behind clear project links.

The existing first-screen sequence already has the most important ingredients: identity, concise positioning, a clear selected-work action, résumé/About links, and a featured project. The next pass should improve clarity and consistency, not increase visual density.

## 5. Unit 4 implementation specification to carry forward

1. **Preserve the brand:** graphite, off-white, restrained lime, editorial spacing, product screenshots, and the MARCELO/LAB identity.
2. **Improve readability surgically:** choose one brighter secondary-label token, check normal text at 4.5:1 or better, and retain subdued treatment only for decorative text.
3. **Unify the career message:** `Software Engineering · QA / Automation · Technical Systems`.
4. **Unify project priority:** CrashScope → EasyFlix → VektorDeck → Retro Game Vision → RevDev, with maturity labels kept explicit.
5. **Keep maturity distinctions:** released, public source release, field tested/private-production evidence, and active development must not be collapsed into one status.
6. **Do not expand the tech stack:** no new front-end framework, runtime animation package, icon package, analytics, or external font dependency is justified by this audit.
7. **Protect interaction quality:** maintain skip link, focus visibility, mobile-nav keyboard support, carousel announcements, reduced-motion support, and touch-friendly actions.
8. **Do not touch `main`:** all future visual changes remain on the isolated design branch until user approval after before/after review.
9. **Require real browser QA:** homepage, About, Software/QA résumé, contact, and at least one detailed project page at 360/390/430px, tablet, 1440px, and wide desktop. Check keyboard-only flow, reduced motion, text contrast, link destinations, and horizontal overflow.

## 6. Unit 3 completion and handoff

- Source-based website audit: complete.
- Project/rôle consistency findings: recorded.
- Sample text-contrast calculation: complete; not an exhaustive accessibility audit.
- Browser screenshots: not available in this execution environment; explicitly not claimed.
- Local build and Playwright/manual interaction test: not run because repository clone/network access failed.
- Website source files, assets, and dependencies: unchanged.
- Production `main` and frozen preservation branch: unchanged.
- Next permitted unit: **Unit 4 — cross-platform visual and messaging specification**.
- Unit 4 should incorporate these findings and the existing Unit 2 proof inventory; it should not repeat the project research.

**Resume from the live design branch, fetch all three refs again, read this report and the Unit 2 proof inventory, then complete Unit 4 only.**
