# Unit 8 — Website refinements on the preserved Astro site

**Date:** 2026-12-24  
**Status:** SOURCE CHANGES COMPLETE; automated build and rendered browser QA pending  
**Repository:** `marcelosofficial-ctrl/portfolio`  
**Working branch:** `design/career-brand-refresh-2026-12-24`  
**Commit:** `290db991c3c96a0f59017fa2d29a76c9eafe2906`  
**Parent:** `14bf3223f12dfa42c0df0122ac18f2305ab60689`

## 1. Safety and backup gate

Before editing, live GitHub refs were fetched:

- Production `main`: `6c42fcf4e03fc57c50c2e5ad89bef642b9289c95`.
- Preservation `preservation/production-2026-12-24`: the exact same commit.
- Working design branch before the edit: `14bf3223f12dfa42c0df0122ac18f2305ab60689`.

The production commit tree was re-read from GitHub with `truncated=false`: 107 entries, consisting of 89 files and 18 directories. The tree includes the Astro source, layouts, styles, public images/assets, PDFs, configuration, dependency lockfile and GitHub workflows. This is a complete tracked-source snapshot at the production commit and is the rollback point for source changes.

The preservation branch is not technically protected (`protected=false`); it was left untouched and treated as read-only. Git does not store hosting/DNS settings, GitHub Pages configuration or secret values. No changes were made to production `main`, the preservation branch, GitHub profile production, profile PR #2, or LinkedIn.

## 2. Scope decision

The Unit 3 source audit identified three practical improvements: align the detailed project hierarchy, make the primary role direction consistent, and improve contrast for information-bearing small labels.

The existing Astro site, identity, English/Japanese pages, navigation, carousel, project case studies, real screenshots and interactions were retained. No template replacement, new framework, animation package, new JavaScript interaction or deployment change was introduced.

## 3. Changes made

### Recruiter-facing project order

The detailed selected-project cards, About achievement groups and Software/QA résumé project lists now follow:

1. CrashScope — public Windows 1.2.0 release; 1.3 in development.
2. EasyFlix — public Windows 1.4.0 release.
3. VektorDeck — public source release 1.0.0; no packaged installer.
4. Retro Game Vision — field-tested system; public repository remains a safe core with synthetic demo data.
5. RevDev — active development; acceptance pending; no public release.

The English and Japanese homepages now give VektorDeck the third primary-card position and move RevDev into the later secondary group. The About achievements and both Software/QA résumé pages use the same project order.

The homepage carousel keeps its existing editorial sequence and its five controls; it was not restructured as part of this focused change. Carousel behavior must be retested in Unit 9.

### Role wording

The canonical English role line, `Software Engineering · QA / Automation · Technical Systems`, is now visible immediately below the home hero title and on the Software/QA résumé heading. The English About goal copy also names the primary target direction.

The Japanese homepage and Japanese résumé use `ソフトウェア開発 · QA / 自動化 · テクニカルシステム`. The Japanese About page already described the same three target areas in natural sentence form and was not forced into an awkward literal English line.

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

These figures apply to the listed solid color pairs only. Gradients, overlays, image captions, focus/hover states and all other text colors require rendered browser review before making a full accessibility claim.

## 4. Modified files

Exactly ten tracked source files changed:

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

No asset, dependency, package manifest, JavaScript interaction, workflow, PDF or production file was modified.

## 5. Verification completed

- Pre-commit source checks confirmed VektorDeck's new primary-card presence on both language versions; RevDev's separate secondary card; the English/Japanese role line; accurate VektorDeck no-installer wording; About and résumé project order; and absence of the historical personal email.
- The committed compare shows exactly 10 changed paths, one commit ahead and zero commits behind the prior design checkpoint.
- The final source re-fetch confirmed English and Japanese detailed-card order: CrashScope → EasyFlix → VektorDeck → Retro Game Vision → RevDev.
- The About achievement order and both HTML résumé project orders were re-fetched and confirmed.
- Production and preservation refs were re-fetched after the commit and remained at the exact production baseline.

**Not yet verified:** `npm run build:verify`, GitHub CI, complete internal link/asset validation, the downloadable PDF, screenshots, real browser rendering, 320/390/768/1024/1440/1920 viewport behavior, 200% zoom, keyboard/focus, reduced motion, touch interactions or horizontal overflow. Source inspection is not visual QA.

## 6. PDF and release boundary

The HTML Software/QA résumé page was reordered and its role heading was aligned. The downloadable file `public/resume/Marcelo_Ellwanger_Software_QA_Resume.pdf` was not modified in Unit 8. Unit 9 must inspect the PDF and compare its project order/title/status claims with the HTML page. Do not claim the downloadable PDF is aligned until it is actually verified.

The branch remains a proposal only. No production merge, Pages deploy, GitHub profile merge or LinkedIn edit occurred.

## 7. Next: Unit 9

Run the repository's existing `npm run build:verify` through the GitHub PR CI or a trusted checkout. Then perform evidence-led content/route/asset checks, inspect the résumé PDF, and run Taste/Emil responsive and interaction QA at 320, 390, 768, 1024, 1440 and 1920 px where the browser environment permits, including 200% zoom, keyboard/focus, touch, reduced motion, carousel controls, and no horizontal overflow.

Record the exact checks that ran and those that could not be completed. Do not merge or deploy. Unit 10 remains a separate before/after and explicit owner-approval gate.
