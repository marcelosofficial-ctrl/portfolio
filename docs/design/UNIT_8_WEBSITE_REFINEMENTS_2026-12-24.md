# Unit 8 — Website refinements on the preserved Astro site

**Date:** 2026-12-24 (CI verification completed 25 Dec UTC / 24 Dec America/Recife)  
**Status:** Source refinements and automated CI complete; rendered browser QA remains Unit 9  
**Repository:** `marcelosofficial-ctrl/portfolio`  
**Working branch:** `design/career-brand-refresh-2026-12-24`  
**Page/style implementation commit:** `290db991c3c96a0f59017fa2d29a76c9eafe2906`  
**Verifier alignment commit:** `a33ec88204fcdd52f4012f5c86983a9055b4bede`  
**Draft review:** PR #39 — https://github.com/marcelosofficial-ctrl/portfolio/pull/39

## 1. Safety and backup gate

Before editing, live GitHub refs were fetched:

- Production `main`: `6c42fcf4e03fc57c50c2e5ad89bef642b9289c95`.
- Preservation `preservation/production-2026-12-24`: the exact same commit.
- Working design branch before Unit 8: `14bf3223f12dfa42c0df0122ac18f2305ab60689`.

The production commit tree was re-read from GitHub with `truncated=false`: 107 entries, consisting of 89 files and 18 directories. The tree includes Astro source, layouts, styles, public images/assets, PDFs, configuration, dependency lockfile and GitHub workflows. It is a complete tracked-source snapshot at the production commit and is the rollback point for website source changes.

The preservation branch is not technically protected (`protected=false`); it was left untouched and treated as read-only. Git does not store hosting/DNS settings, GitHub Pages configuration or secret values. No changes were made to production `main`, the preservation branch, GitHub profile production, profile PR #2, or LinkedIn.

## 2. Scope decision

The Unit 3 audit identified three practical improvements: align the detailed project hierarchy, make the primary role direction consistent, and improve contrast for information-bearing small labels.

The existing Astro site, identity, English/Japanese pages, navigation, carousel, project case studies, real screenshots and interactions were retained. No template replacement, new framework, animation package, new JavaScript interaction or deployment change was introduced.

## 3. Changes made

### Recruiter-facing project order

The detailed selected-project cards, About achievement groups and Software/QA HTML résumé project lists now follow:

1. CrashScope — public Windows 1.2.0 release; 1.3 in development.
2. EasyFlix — public Windows 1.4.0 release.
3. VektorDeck — public source release 1.0.0; no packaged installer.
4. Retro Game Vision — field-tested system; public repository remains a safe core with synthetic demo data.
5. RevDev — active development; acceptance pending; no public release.

The English and Japanese homepages now give VektorDeck the third primary-card position and move RevDev into the later secondary group. About achievements and both Software/QA HTML résumé pages use the same project order.

The homepage carousel keeps its existing editorial sequence and five controls; it was not restructured as part of this focused change. Carousel behavior must be retested in Unit 9.

### Role wording

The canonical English role line, `Software Engineering · QA / Automation · Technical Systems`, is visible below the homepage title and on the Software/QA résumé heading. The English About goal copy also names the primary target direction.

The Japanese homepage and Japanese résumé use `ソフトウェア開発 · QA / 自動化 · テクニカルシステム`. The Japanese About page already described the same target areas in natural sentence form and was not forced into awkward literal wording.

The original homepage title and positioning sentence remain intact.

### Small-label contrast

Selected information-bearing labels were raised within their existing CSS ownership files. The revised secondary label color is `#9aa3a0`; status metadata also uses `#a0aaa6`.

Calculated WCAG contrast for `#9aa3a0` on representative flat surfaces:

| Background | Contrast |
|---|---:|
| `#0b0d0e` | 7.53:1 |
| `#111416` | 7.15:1 |
| `#0c0f11` | 7.44:1 |
| `#161a1d` | 6.77:1 |

These figures apply only to the listed solid color pairs. Gradients, overlays, image captions, focus/hover states and all other text colors require rendered browser review before making a full accessibility claim.

## 4. Modified implementation files

The initial page/style implementation changed ten files:

- `src/pages/index.astro`
- `src/pages/ja/index.astro`
- `src/pages/about.astro`
- `src/pages/ja/about.astro`
- `src/pages/resume/software.astro`
- `src/pages/ja/resume/software.astro`
- `src/styles/identity-home.css`
- `src/styles/mobile-experience.css`
- `src/styles/about.css`
- `src/styles/resume.css`

The follow-up test correction changed one additional file:

- `scripts/verify-dist.mjs` — updated the English and Japanese résumé-title assertions to expect the approved canonical role wording.

No design asset, dependency, package manifest, JavaScript interaction, workflow or downloadable PDF was modified.

## 5. Verification completed

- Source assertions confirmed VektorDeck's new primary-card position on both language versions; RevDev's separate secondary card; the English/Japanese role line; accurate VektorDeck no-installer wording; About and résumé project order; and absence of the historical personal email.
- The final source re-fetch confirmed English and Japanese detailed-card order: CrashScope → EasyFlix → VektorDeck → Retro Game Vision → RevDev.
- About achievement order and both HTML résumé project orders were re-fetched and confirmed.
- The first CI attempt, run `51699111515`, failed because the existing verifier still expected the superseded English and Japanese résumé headings. The build and dependency installation completed; 694 generated local href/src references passed before those two stale assertions stopped verification.
- The verifier expectations were updated to the canonical role lines in commit `a33ec88204fcdd52f4012f5c86983a9055b4bede`.
- Corrected CI run `51699244133` **passed**. It recorded 281 passing assertions, 694 generated local href/src references resolved, `Portfolio verification passed.`, and `Artifact verification passed.`.
- Draft website PR #39 is open, mergeable and unmerged. It targets `main` for review/CI; it has not been merged or deployed.
- Production and preservation refs were re-fetched after the implementation and remained at the exact production baseline.

**Still not verified:** rendered browser screenshots, 320/390/768/1024/1440/1920 viewport behavior, 200% zoom, keyboard/focus, reduced motion, touch interactions, carousel interaction in a real browser, actual horizontal overflow, and content consistency of the downloadable résumé PDF. CI verifies the static build and repository checks, not visual browser QA.

## 6. PDF and release boundary

The HTML Software/QA résumé page was reordered and its role heading was aligned. The downloadable file `public/resume/Marcelo_Ellwanger_Software_QA_Resume.pdf` was not modified in Unit 8. Unit 9 must inspect the PDF and compare its project order/title/status claims with the HTML page. Do not claim the downloadable PDF is aligned until it is actually verified.

The branch remains a proposal only. No production merge, Pages deploy, GitHub profile merge or LinkedIn edit occurred.

## 7. Next: Unit 9

The automated build/content/artifact check has passed on CI run `51699244133`. Next, perform rendered browser QA at 320, 390, 768, 1024, 1440 and 1920 px where the browser environment permits; inspect 200% zoom, keyboard/focus, touch, reduced motion, carousel controls and horizontal overflow. Compare the HTML Software/QA résumé with the separate downloadable PDF. Record exactly what was and was not tested.

Do not merge or deploy. Unit 10 remains a separate before/after and explicit owner-approval gate.
