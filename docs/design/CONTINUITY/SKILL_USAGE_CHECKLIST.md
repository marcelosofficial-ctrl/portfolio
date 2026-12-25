# Required design workflow — Taste + Emil

This workflow is required for each relevant design unit.

## A. Taste — brief, critique, direction
- Read project brief, proof inventory and existing page before designing.
- Treat current website as the design system; no blank-canvas redesign.
- Identify biggest recruiter/usability issue first.
- Keep identity, role, strongest proof and next action understandable in about three seconds.
- Study three peers for hierarchy, typography, layout, mobile behavior and interaction. Learn; do not copy brand/content.
- Use genuine product captures/assets. Never invent content or proof.
- Do not add sections to satisfy a generic quota; this site already has many sections.

## B. Taste Copywriting
- Plain language, short openings, meaningful headings and specific action labels.
- Keep project status and strongest evidence with the project description.
- Verify each metric, date, capability and release status against a source.
- Never invent urgency, awards, employers, experience, users, terms or success.

## C. Emil — design engineering and motion
For each interaction:
1. How often will the user see it?
2. What does it explain or confirm?
3. Does it feel faster or slower?
4. Which CSS properties need to change?
5. Is the curve appropriate for entry, exit, movement, color or continuous progress?
6. Can it be interrupted and reversed naturally?
7. Does keyboard use remain immediate? Does reduced motion work?

Do not animate frequent keyboard actions. Avoid transition: all. Use responsive easing and short UI durations. Keep existing motion only where it helps.

## D. Responsive / mobile / stress QA
- Use Taste local browser check when available: 1440, 390, 1024, 768 and 320px. Add 1920px for wide desktop.
- Check larger browser text / 200% zoom, long names, long labels, long URLs, empty/missing data and longest project status strings.
- Check keyboard, pointer/touch, focus, reduced motion, image crops and no horizontal overflow.
- Test one real interaction and verify focus returns.
- Do not click submissions, external links or downloads in browser QA. Use trusted local project files only.
- Keep screenshots private when they contain sensitive content.

## E. Learn taste without guessing
At each unit boundary, collect only owner explicit corrections/confirmations. Emil learn-taste says propose durable rules but do not write inferred rules without approval. Do not turn assistant assumptions into permanent user preferences.

## Required report
Record biggest issue, exact before/after, what was visually tested, exact viewports, interaction, keyboard/reduced-motion result, remaining unknowns, and exact GitHub commit/branch.

Never call source-only inspection visual QA.
