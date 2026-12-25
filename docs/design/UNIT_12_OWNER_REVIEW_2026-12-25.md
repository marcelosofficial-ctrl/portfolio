# Unit 12 — Owner review package

**Date:** 2026-12-25  
**Status:** Ready for the owner. Nothing has been merged or deployed.  
**Design branch:** `design/career-brand-refresh-2026-12-24`  
**Design head:** `17d0817b2a3fff30d791da898ad07f5c6be3b3ae`  
**Latest CI:** [run 51707538019](https://github.com/marcelosofficial-ctrl/portfolio/actions/runs/51707538019) — completed, success  
**Draft website PR:** https://github.com/marcelosofficial-ctrl/portfolio/pull/39  
**Live site and backup:** both still `6c42fcf4e03fc57c50c2e5ad89bef642b9289c95`

The pull request description on GitHub may still mention an old résumé-file problem. Ignore that paragraph. The file was replaced in commit `17d0817`, and the successful CI run above checked the new file.

## Plain-language answer

The new website is an upgrade of the current one, saved on a side branch. The live site has not changed. If you do nothing, visitors still see the current site. If you later dislike a published version, the backup branch is the exact current source.

## What you would be approving

Only the portfolio website draft. Not LinkedIn. Not the public GitHub profile.

Website draft, if you say yes later:

- Project order on the detailed cards, About achievements, and both Software/QA résumés: CrashScope, EasyFlix, VektorDeck, Retro Game Vision, RevDev.
- The homepage carousel keeps its existing slide order.
- The job line is the same sentence everywhere it matters: Software Engineering · QA / Automation · Technical Systems.
- Small labels are easier to read.
- The job line under the homepage title has a lime bar and lighter text.
- Proof numbers lead with CrashScope 266/266 and EasyFlix 219.
- Released work uses a solid lime chip. Work still in progress stays an outline. The words still say the status.
- The downloadable Software/QA PDF matches the on-page résumé. Two A4 pages. SHA-256 `5cf5b071c89dd73b46afb580eb6732b242fcc5ede3299fdc448de9e6780b711e`.
- The menu’s Résumé link opens the Software/QA page in English and Japanese. The balanced profile and the support profile are still available. On the balanced profile, projects now follow CrashScope, EasyFlix, VektorDeck, Retro Game Vision, RevDev, and a sentence points engineering readers to the Software/QA page.

Separate drafts, still waiting, not part of this yes:

- GitHub profile: draft PR https://github.com/marcelosofficial-ctrl/marcelosofficial-ctrl/pull/2 — profile `main` is still `c9ecfddc6065f47c07f4eb0284861491f92bcbb9`.
- LinkedIn: copy and cover are in `docs/design/LINKEDIN_OPTIMIZATION_KIT_2026-12-24.md`. The account was not edited. Experience dates and titles still need your confirmation before anyone pastes them.

## Checks that passed on the latest design commit

- GitHub Actions build and verifier: run `51707538019`.
- Local Chromium earlier in Unit 10: no sideways scroll at 320, 390, 768, 1024, 1440, 1920.
- This review added a 200%-equivalent zoom check on the English homepage and About page. Document width stayed equal to the viewport.
- Tab order on the homepage starts at Skip to content, then the brand and the main nav. Each showed a solid lime focus ring.
- Carousel Next, pause, and mobile-menu Escape were already checked in Unit 10.

Not tested: a real phone in your hand, a screen reader, or the browser's own zoom menu. Do not treat those as done.

## How to go back

- Before any merge: close draft PR #39. The live site stays exactly as it is.
- After a future merge you approved: revert that merge, or restore commit `6c42fcf4e03fc57c50c2e5ad89bef642b9289c95` from `preservation/production-2026-12-24`.
- The preservation branch is intact. GitHub does not stop an authorized person from deleting it, so it is a real backup, not a lock.

## Decision needed

Do not merge from this unit. The next chat should wait for one of these owner replies:

1. "Approve the website draft" — then merge PR #39 only.
2. "Approve the GitHub profile draft" — then merge profile PR #2 only.
3. "Change X first" — edit the design branch only.
4. No reply — leave every live surface untouched.
