# HANDOFF FOR THE NEXT AI — Website Polish

Written 2026-12-25, about 21:50 America/Recife (UTC-3), by CHOOM. Updated 2026-12-25 ~23:35 UTC-3. For any future Grok, ChatGPT, Claude, or other assistant. The repository is the source of truth, not an old chat.

## #1 PRIORITY — DONE (carousel + captures + diagrams + resume/swipe + reveals)

Carousel auto-rotation, bottom arrows/dots/PAUSE/keyboard, and real middle-left/middle-right side arrows are restored on EN and JA (`d3f94e7b`).

**Bug A and Bug B fixed in `0707fe9`:**
- Auto-rotation resumes after pointer clicks on arrows or dots. Hover pause only when `(hover: hover) and (pointer: fine)`. Focus pause only for `:focus-visible`.
- Touch swipe dispatches `carousel-go` so the click swallower cannot block it.
- Side arrows are 44×44.

**Scroll reveals (`06bdf19`):** A reduced-motion-safe IntersectionObserver in BaseLayout adds `reveal-ready` / `reveal-in` to case sections, project cards and similar blocks. Styles already existed in `apple-motion.css`.

Real product captures and fact-only diagrams remain as previously noted. Reseller AI now has a small bar visual that only restates the three counts already listed in its status panel (750+, 1,000+, 1,800+).

JA CrashScope has the icon. EN CrashScope has the evidence chip row.

`reseller.webp` and `reelshelf.webp` remain icons only. RevDev dashboard stays unpublished on the case study.

Next: another visual that restates existing page text, or a capture that is already public and not behind a publication gate. Do not invent metrics.

MinimalClock now has working-set bars for 57.86 / 60.03 / 60.21 MB. The scale is labelled 0–65 MB. RevDev’s English page has a three-step path (surface → Dev Relay → state outside the chat) and still has no screenshot. Bar captions are `#8b9498`. Do not redo this.

## Where you are

- Public repo: `marcelosofficial-ctrl/portfolio`
- Live site: https://marcelosofficial-ctrl.github.io/portfolio/
- Live branch: `main`
- Live head: `06bdf19` (reveals + Reseller AI bars + LinkedIn kit refresh).
- Existing continuity: `docs/design/CONTINUITY/START_HERE.md` and `CURRENT_STATE.md` on `main`.

## Guardrails

- NEVER delete, rewrite, or force-push `preservation/production-2026-12-24`. It is still `6c42fcf4e03fc57c50c2e5ad89bef642b9289c95`.
- NEVER force-push `main`.
- NEVER commit raw LinkedIn archive data or private personal details.
- Do not invent titles, dates, employers, languages, or credentials.
- Do not edit LinkedIn itself. The kit is for the owner to paste.

## LinkedIn kit

Paste-ready kit: `docs/design/LINKEDIN_PASTE_READY_2026-12-25.md`.
Optimization kit: `docs/design/LINKEDIN_OPTIMIZATION_KIT_2026-12-24.md` (refreshed against live site / GitHub).

Gaps still marked: exact dates for electrical / Alma, legal employer names, Coffee Manager title, language proficiency, First Aid / RSA status, BCIT details.

## Exact next steps

1. Fetch live `main`. If newer than `06bdf19`, re-read before changing anything.
2. Confirm preservation branch is still `6c42fcf4e03fc57c50c2e5ad89bef642b9289c95`.
3. Continue only if a real visual or accessibility gap remains.
4. Keep LinkedIn gaps marked until the owner or a sanitized export confirms them.
5. Commit a short checkpoint after each unit.
