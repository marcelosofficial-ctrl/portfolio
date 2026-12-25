# Upstream design skills — pinned references used by this project

The owner explicitly requires these repositories to be used. Relevant upstream instructions and MIT license files are vendored under docs/design/reference-skills/upstream/ so any AI reading this GitHub repository can inspect them without the original chat.

## Emil Kowalski — emilkowalski/skills
Repository: https://github.com/emilkowalski/skills  
License: MIT  
Pinned upstream main commit: 82d613b20ae1ef6e8c1951232d8f8edabf784f95

Selected verbatim source files and blob hashes:
- skills/emil-design-eng/SKILL.md — 72bc823051dfdb7905adfa94a257c23bd21bdd95
- skills/improve-animations/SKILL.md — 6df7877bf2f56c9533a8dfaa4a2d75a0f49004ff
- skills/find-animation-opportunities/SKILL.md — 5a78cca74385d4e89b93c1f224b4fa9576ec4d00
- skills/mobile-native/SKILL.md — 2a4216bbd83784e928ebb646ba88deeec3c7cbfa
- skills/break-ui/SKILL.md — 71b60826b42f34d7d07901649da04c8569d73f17
- skills/learn-taste/SKILL.md — cb56740877a0242aa7c8e5d42f6ff8160d3a47cd
- skills/review-animations/SKILL.md — 58d6c2da30397d12ea3220acc7183765492a4b58
- skills/review-animations/STANDARDS.md — 065db58d4331a93c8efe4ea4e9b5f62b599527dc
- upstream LICENSE — 57b46f1fd11dc62351ea548104a88aa3f659c11b

Selected use: design engineering, motion opportunities/removal/performance, strict animation review, mobile browser craft, worst-case UI testing and a method for recording only user-confirmed taste.

## Taste Skill — Leonxlnx/taste-skill
Repository: https://github.com/Leonxlnx/taste-skill  
License: MIT  
Pinned upstream main commit: bada7b70eb0c0f0d59ebfeac5c3022d54646b0eb  
Published release: v2.6.0, tag commit 7de35f0ae302b709f3d3e402d637288bd0298632 (2026-12-17). Main contains follow-up security/docs changes after this release.

Selected verbatim source files:
- skills/taste-skill/SKILL.md — 8d88f6903b6d34ff9f8dcfe7e21e1475b59b76b8
- skills/taste-copywriting/SKILL.md — a58eb576c3fdbbbc4e00be518e1ee9751dfd1df7
- upstream LICENSE — 48a2f6640b81ff8eca9ce7f6a96337692713ef5b

Upstream v2.6 compact design package:
- design-taste-frontend-2.6.0.zip
- SHA-256: 9b7262eb51a2d6c08e924ccf037743f3dc72870dd9405ddf4d73c56a29e67c02
- Release: https://github.com/Leonxlnx/taste-skill/releases/tag/v2.6.0

## Security / hooks
- The full Taste SKILL.md includes a Claude Stop hook declaration. SECURITY.md explains when an armed build can trigger local gate checks. Do not blindly install the full kit or enable automatic hooks.
- The compact v2.6 package has no Claude Stop hook.
- The skills CLI (npx skills) sends anonymous telemetry by default. When using it, set DISABLE_TELEMETRY=1 to opt out of CLI telemetry/security-audit requests.
- These are reference snapshots, not auto-enabled plugins.

## How we apply both together
Taste leads brief, critique, art direction, responsive composition, browser review and plain-language copy while respecting current identity and stack. Emil leads interaction/motion judgment: whether to animate, frequency, purpose, easing, timing, interruptibility, reduced motion and keyboard responsiveness. Apply both to future relevant work, not merely name-drop them.

## Runtime / install notes
No new production website dependency is justified. Existing project: Astro + CSS. Node 22+ and Chrome/Edge/Chromium are needed for Taste's local browser scripts. The working container has Node 22.16.0 and Chromium at /usr/bin/chromium, but GitHub DNS prevented local cloning and direct headless screenshots timed out this session. Therefore the local browser skill has been read and pinned, but has not yet successfully run here. Do not claim browser QA complete.

When a trusted local checkout is available, manually run Taste's browser review on this project. Use only this trusted build: page JavaScript can run. Avoid auto hooks without owner approval.
