# HANDOFF FOR THE NEXT AI — Website Polish

Written 2026-12-25, about 21:50 America/Recife (UTC-3), by CHOOM. Updated 2026-12-26 ~00:05 UTC-3. For any future Grok, ChatGPT, Claude, or other assistant. The repository is the source of truth, not an old chat.

## #1 PRIORITY — DONE (carousel + captures + bento EN/JA + pipeline)

Carousel, captures, diagrams, scroll reveals and fact-only bars are on main as previously noted.

**Bento proof grids:**
- EN: CrashScope, EasyFlix, VektorDeck (`9e07558`).
- JA: CrashScope, EasyFlix, VektorDeck (`0348b18`). Natural Japanese. Same published numbers only.
- Smaller tools (ConfigTrace, GapTrace, ExactArtifact, MinimalClock) already have the four-card row (`699c609`). Do not redo.

**CrashScope evidence pipeline (`0348b18`):**
- Four-step path on the EN architecture section: Event Log + WER → Privacy-safe redaction → Local SQLite evidence → Support bundle. Only restates published architecture facts.

**Build:** `npm run build:verify` passed on Node 22.23.4. Pages deploy for `0348b18` was queued at push time; prior deploys on main succeed.

**LinkedIn 5-minute overhaul (`54e6604`):** kit and assets are ready. Owner pastes and uploads.

## Where you are

- Public repo: `marcelosofficial-ctrl/portfolio`
- Live site: https://marcelosofficial-ctrl.github.io/portfolio/
- Live branch: `main`
- Live head: `7e3b340`, then the Contact proof row. English and Japanese Contact repeat the panel: CrashScope 1.2.0 released / 1.3 in development, EasyFlix 1.4.0 released, RevDev active. Do not add test counts here. They are not on this page. Do not redo the row.
- Preservation: `preservation/production-2026-12-24` at `6c42fcf4e03fc57c50c2e5ad89bef642b9289c95`.

## Guardrails

- NEVER touch or force-push the preservation branch.
- NEVER force-push `main`.
- NEVER commit raw LinkedIn archive or private personal details.
- Do not invent facts. Do not edit LinkedIn itself.

## Exact next steps

1. Fetch live `main`. If newer than `6767ea4`, re-read before changing anything.
2. Owner pastes the LinkedIn kit and uploads the assets. Gaps remain owner-only.
3. Continue website polish only if a real visual or accessibility gap remains. Do not invent metrics or screenshots. Japanese pages for the four smaller tools, the retro pipeline, and RevDev now have the same four-card proof row. English RevDev and the retro case study have it too. RevDev still says it is not released. The retro cards repeat the field counts already in the status panel and say the public demo is runnable. Do not redo those cards.
