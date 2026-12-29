# Motion research and placement (2026-12-28)

Reference: APPLE_INSPIRED_WEBSITE_MASTER_BRIEF.md (motion needs a purpose; content readable without it; reduced motion is a real mode).
Shared rules: animate transform/translate/scale/opacity; blur only briefly on small text; no scroll hijacking; no new libraries.
60 fps is a target: NOT MEASURED on a real device yet.

## Text effects
| Effect | Vibe | Used on | Never on |
|---|---|---|---|
| Binary decode | technical, "machine reading" | hero kicker "SOFTWARE · SYSTEMS · AI", once | body text, names, Japanese copy |
| Blur in from right | product reveal, calm | CrashScope / EasyFlix / VektorDeck card titles, once | paragraphs, every heading |
| Terminal typing | status line, work in progress | hero footer "BUILDING IN PUBLIC" (JA: 実用から始める), once | navigation, buttons, long text |

The supplied demos looped and rebuilt the DOM. Here each plays once, keeps its space (no layout shift), and screen readers get the plain text.

## Seven areas
1. **Section transition.** How: CSS `view()` timeline with `animation-range`. Site: already has it (apple-motion.css). Decision: keep; no second layer. Supported in current Chrome, Edge, Safari 26+, Firefox 159+; wrap in `@supports`.
2. **Page transition.** How: `@view-transition { navigation: auto }` on both pages. Site: already has it, declared in several files. Chrome 126+, Safari 18.2+; Firefox just loads normally. Next: merge the duplicates into one rule; optionally a shared `view-transition-name` from card image to case-study hero.
3. **Parallax.** How: `view()` timeline moving an image slightly inside a clipped frame. Added: product captures, ±2.5% at scale 1.06. Not on text; no multi-layer scenes.
4. **Cursor interaction.** How: pointer position moves one glow element with `translate`. Added: project cards, mouse only. The system cursor is not replaced.
5. **Scroll animations.** Scroll-linked (follows the finger, reversible) for strip and parallax; scroll-triggered (plays once, IntersectionObserver) for text effects. Scroll progress bar already exists.
6. **Media showcase.** Added: full-width strip of four real product captures that pans with scroll. Idea from supahero.io/hero/avision (oversized type + edge-to-edge image strip). Later: short muted screen recordings with poster and pause, once real recordings exist.
7. **Micro interactions.** Site already has hover lift, press scale, language switch slide. Next candidate: "Copied" feedback where something can be copied.

## Debt found
17 stylesheets (~11k lines) with overlapping motion rules. Consolidate before adding more, checking screenshots at 390 and 1440 before and after.

## Sources
- https://developer.apple.com/design/human-interface-guidelines/motion
- https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll-driven_animations
- https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API
- https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/motion

## Second motion pass (branch design/motion2-2026-12-28, not merged)
- Layout fixes: phone closing panels and quote padding, tier heading alignment, slide 05 counter overlap.
- Desktop hero carousel is one column, so the capture is large.
- Card to case study: the pressed card's title (all pages) and capture (EN, desktop) travel to the case hero.
- LingoMingle card title: letters hop in once.
- Open: phone-size headless Chrome sometimes skips the page transition ("opt-in disabled"), also on main; not checked on a real phone.
