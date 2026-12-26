# HANDOFF FOR THE NEXT AI — Website Polish

Written 2026-12-25, about 21:50 America/Recife (UTC-3), by CHOOM. Updated 2026-12-26 ~01:00 UTC-3. For any future Grok, ChatGPT, Claude, or other assistant. The repository is the source of truth, not an old chat.

## #1 PRIORITY — DONE (carousel + captures + bento EN/JA + pipeline EN/JA + optical rhythm)

Carousel, captures, diagrams, scroll reveals, fact-only bars and bento grids are on main as previously noted.

**CrashScope evidence pipeline:** EN (`0348b18`) and JA (`71b18b1`). Do not redo.

**Optical rhythm (`55bcb1c`):**
- Case-page long copy line-height 1.68 (1.72 on mobile).
- Tighter mobile section padding (56px).
- Reduced-motion-safe press scale on bento cards.
- Build:verify passed on Node 22.23.4.

**LinkedIn:** Owner reports the v2 overhaul is 100% live. Kit remains in the repo for reference. No further LinkedIn work from this side.

## Where you are

- Public repo: `marcelosofficial-ctrl/portfolio`
- Live site: https://marcelosofficial-ctrl.github.io/portfolio/
- Live branch: `main`
- Live head: `7f4bc5c` (homepage proof row is balanced). On a wide screen the five numbers sit as three, then two. Phones stay two columns. Do not redo.
- Preservation: `preservation/production-2026-12-24` at `6c42fcf4e03fc57c50c2e5ad89bef642b9289c95`.

## Guardrails

- NEVER touch or force-push the preservation branch.
- NEVER force-push `main`.
- NEVER commit raw LinkedIn archive or private personal details.
- Do not invent facts.

## Exact next steps

1. Fetch live `main`. If newer than `7f4bc5c`, re-read before changing anything.
2. Continue website polish only if a real visual or accessibility gap remains. Do not invent metrics or screenshots.

## Carousel arrow gutters (2026-12-26)

Live head: `b0a0ba4` — side arrows no longer overlap slide content.
- ≥821px: `.project-carousel-slide` gets 76px side padding (14 + 44 + ≥18 gap).
- ≤820px: floating side arrows hidden; bottom prev/next, dots, PAUSE, and swipe remain.
- EN = JA (shared CSS). Arrow look, focus, aria, keyboard, and auto-rotation unchanged.
- `npm run build:verify` NOT RUN in this environment (Node 20 only; Astro requires ≥22.23.4).

## RevDev visual anchor (2026-12-26)

Live head: `65b6f55` — EN and JA RevDev pages open with the real icon and a five-provider diagram. No `shots/revdev-dashboard.webp`. Facts unchanged.

## Retro Game Vision visual anchor (2026-12-26)

Live head: `e02f9d0` — EN and JA pages open with the existing reseller icon and an identify → price → decide diagram. No invented GUI screenshot. Facts unchanged.

## ConfigTrace / ExactArtifact / GapTrace diagrams (2026-12-26)

Live head: `1a02fac` — EN and JA pages open with small designed pipeline diagrams that restate existing facts. No invented screenshots or metrics.

## Résumé screen polish (2026-12-26)

Live head: `d03a9b8` — Software/QA résumé (EN+JA) has a screen-only icon strip under the proof line. Hidden in print. No new facts.

## Contact path cues (2026-12-26)

Live head: `55e6de4` — EN and JA Contact path cards show a small existing project icon. Facts and links unchanged.

## EasyFlix high-res + hero (2026-12-26)

Live head: `8b24b83` — home.webp and library.webp are now 3838×2158 WebP from verified Drive originals. Declared dimensions and JA captions match. Hero is a framed Home showcase + chip strip. Details unchanged (no high-res original). build:verify NOT RUN (Node 20 only).

## Phase 2 Liquid Glass + audit log (2026-12-26)

Live head: `e7b71a3` — EasyFlix showcase uses Liquid Glass (with fallbacks). Audit log started at docs/design/PHASE2_SITEWIDE_AUDIT_2026-12-26.md. Full site-wide screenshot pass and other hero judgments still open.
