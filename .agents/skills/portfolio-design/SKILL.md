---
name: portfolio-design
description: Refine the existing MARCELO/LAB portfolio using Taste Skill art direction and browser review plus Emil Kowalski design-engineering and motion principles.
---

# Portfolio design skill

## First rule: improve the existing website
The owner explicitly likes the current site. Keep the Astro stack, identity, palette, product captures, bilingual structure, case studies, navigation and working interactions. Never start a new website from scratch or replace this site with a template.

Read AGENTS.md, the Continuity START_HERE, current state, cross-platform specification, proof inventory and Unit 3 audit.

## Workflow adapted from Taste Skill 2.6
1. Understand the brief, target role, current assets and factual limits.
2. Inspect the rendered page first when a reliable browser is available. Critique the biggest issue first. Study three relevant peers for layout relationships and mobile patterns; learn without copying identity.
3. Make identity, role, strongest proof and next action understandable quickly. Keep the current hero and positioning line unless evidence shows a concrete problem.
4. Build one coherent direction. Use existing fonts, images, tokens and CSS ownership.
5. Recompose for phones rather than shrink desktop. Test 320, 390, 768, 1024, 1440px and, where relevant, 1920px. Check larger text / 200% zoom.
6. Test an important action with pointer/touch and keyboard. Check focus return, Escape, reduced motion, horizontal overflow, crops and readability.
7. Report what was visually checked versus inferred. Keep screenshots private if they contain personal or sensitive information.

The site already has many sections. Do not add more to satisfy a generic eight-section quota. Remove repetition and improve the first-screen-to-proof path.

## Workflow adapted from Emil Kowalski
Before adding motion, ask how often users encounter it and what it explains. Remove motion from frequent keyboard actions. Keep small UI transitions fast and property-specific; avoid transition: all. Use easing appropriate for entry, exit, movement or color. Buttons should acknowledge press where helpful. Popovers originate from their trigger; centered modals remain centered. Prefer interruptible transitions for changing UI. Respect reduced motion and keyboard use.

Do not add decorative motion. Do not install Motion, Framer Motion or another animation library just for polish in this Astro/CSS portfolio.

## Stress testing
Use long names, long labels, long URLs, empty/missing data, small screens, large browser text and longest status strings. At 320px and 200% zoom ensure actions remain reachable and text has intentional wrapping/truncation. Keep every project maturity state accurate.

## Upstream references
- docs/design/reference-skills/upstream/taste/skills/taste-skill/SKILL.md
- docs/design/reference-skills/upstream/taste/skills/taste-copywriting/SKILL.md
- docs/design/reference-skills/upstream/emil/skills/emil-design-eng/SKILL.md
- docs/design/reference-skills/upstream/emil/skills/improve-animations/SKILL.md
- docs/design/reference-skills/upstream/emil/skills/find-animation-opportunities/SKILL.md
- docs/design/reference-skills/upstream/emil/skills/review-animations/SKILL.md
- docs/design/reference-skills/upstream/emil/skills/mobile-native/SKILL.md
- docs/design/reference-skills/upstream/emil/skills/break-ui/SKILL.md
- docs/design/reference-skills/upstream/emil/skills/learn-taste/SKILL.md

Do not infer new user taste rules. Only add permanent rules the owner explicitly confirms. Use learn-taste's propose-then-stop process.
