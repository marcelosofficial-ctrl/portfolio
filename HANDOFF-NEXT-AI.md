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
- Live head: `f29ef76`, then case-page path labels. Flagships already say Problem · Architecture · Proof. The other English case studies now name their own path (for example RevDev says Not released, ExactArtifact says 22/22). Japanese case studies have the same kind of line. The label is `#8b9498` at weight 500. Do not redo.
- Preservation: `preservation/production-2026-12-24` at `6c42fcf4e03fc57c50c2e5ad89bef642b9289c95`.

## Guardrails

- NEVER touch or force-push the preservation branch.
- NEVER force-push `main`.
- NEVER commit raw LinkedIn archive or private personal details.
- Do not invent facts.

## Exact next steps

1. Fetch live `main`. If newer than `f29ef76`, re-read before changing anything.
2. Continue website polish only if a real visual or accessibility gap remains. Do not invent metrics or screenshots.
