# HANDOFF FOR THE NEXT AI — Website Polish

Written 2026-12-25, about 21:50 America/Recife (UTC-3), by CHOOM. Updated 2026-12-26 ~00:50 UTC-3. For any future Grok, ChatGPT, Claude, or other assistant. The repository is the source of truth, not an old chat.

## #1 PRIORITY — DONE (carousel + captures + bento EN/JA + pipeline EN/JA)

Carousel, captures, diagrams, scroll reveals and fact-only bars are on main as previously noted.

**Bento proof grids:** EN and JA for CrashScope, EasyFlix, VektorDeck, and the smaller tools. Do not redo.

**CrashScope evidence pipeline:**
- EN: four-step path (`0348b18`).
- JA: matching four-step path in natural Japanese (`71b18b1`). Event Log + WER → privacy-safe redaction → local SQLite evidence → support bundle. Only restates published architecture facts.

**Build:** `npm run build:verify` passed on Node 22.23.4. Pages deploy for `71b18b1` (run 274) completed successfully.

**LinkedIn 5-minute overhaul (`54e6604`):** kit and assets are ready. Owner pastes and uploads.

## Where you are

- Public repo: `marcelosofficial-ctrl/portfolio`
- Live site: https://marcelosofficial-ctrl.github.io/portfolio/
- Live branch: `main`
- Live head: `71b18b1` (JA CrashScope pipeline).
- Preservation: `preservation/production-2026-12-24` at `6c42fcf4e03fc57c50c2e5ad89bef642b9289c95`.

## Guardrails

- NEVER touch or force-push the preservation branch.
- NEVER force-push `main`.
- NEVER commit raw LinkedIn archive or private personal details.
- Do not invent facts. Do not edit LinkedIn itself.

## Exact next steps

1. Fetch live `main`. If newer than `71b18b1`, re-read before changing anything.
2. Owner pastes the LinkedIn kit and uploads the assets. Gaps remain owner-only.
3. Continue website polish only if a real visual or accessibility gap remains. Do not invent metrics or screenshots.
