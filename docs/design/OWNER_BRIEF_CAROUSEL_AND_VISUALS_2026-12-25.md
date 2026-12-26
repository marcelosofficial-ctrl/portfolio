# OWNER BRIEF — Carousel controls + visual richness (2026-12-25)

Written by CHOOM, 2026-12-25 ~22:10 America/Recife (UTC-3), from the owner's feedback at 21:59 UTC-3. Code inspected at `main` `46eda1efc1da756aeeed250379556b9c54ab6876` (docs: record Unit 51 and update handoff).

**Priority: this is the #1 owner request after Unit 51.** Do the carousel first (it is broken), then the visual-richness pass starting with CrashScope.

Owner's words (typos kept): "the carosell at the front page isnt auto rotating in a timely basis anymore … the small arrow present on the right middle of the item shown on the carosel doesnt rotate the carossel yo the next item, but it just takes you to the item present on the carosel … should be able to be rotate backwards and forwards using the slider at the bottom, arrows at the bottom, arrows on the middle left and middle right of the carosel that are semi transparent too … on the 'crashscope' page, if you scroll down, there is lots of text, but not much visual aspects like designs, photos, animations … following the apple file i have uploaded and … leonxlnx/taste-skill and emilkowalski/skills."

---

## 1. Carousel root causes (verified in source and on the live site)

### (a) Auto-rotation stopped: the controller script was deleted

- The carousel controller used to live in `src/layouts/BaseLayout.astro`. Last good version: commit `b4fafb9` ("polish: make the language switch and proof labels readable", 2026-12-25 02:43 UTC), where `BaseLayout.astro` was 949 lines and contained the block `const carousel = document.querySelector('[data-carousel]')` (old lines ~791–909).
- Commit `fab1af8` (2026-12-25 02:30 -0300, "Unit 26: import apple-stunning.css last…") **deleted the whole file** `src/layouts/BaseLayout.astro` (949 lines).
- Commit `1b657a2` (02:32 -0300, "Unit 26: restore BaseLayout.astro…") restored a **469-line older version** of the layout that never had the carousel controller. Every later version (HEAD: 484 lines) has 0 references to `data-carousel`.
- Result on `main` today: the markup still exists (`[data-carousel]`, `[data-slide]`, `[data-carousel-prev]`, `[data-carousel-next]`, `[data-carousel-dot]`, `[data-carousel-toggle]`, `[data-carousel-progress]`, `[data-carousel-live]`) in `src/pages/index.astro` (lines 24–61) and `src/pages/ja/index.astro` (same attributes), but **nothing wires the bottom arrows, the dots, the PAUSE button, keyboard arrows, the timer bar, or auto-rotation**. The only carousel JS left is the touch-swipe/counter script in `src/pages/index.astro` lines ~271–350 (and the JA equivalent ~226+), which works by calling `.click()` on the bottom prev/next buttons — so on desktop even those buttons do nothing, and swipe only "works" if a click handler exists (it does not).
- Live check (2026-12-25 ~22:05 UTC-3): https://marcelosofficial-ctrl.github.io/portfolio/ and `/ja/` contain the carousel markup but no `intervalMs` / controller code. Matches the owner's report.
- Side effect of the same restore: the old layout also added `reveal-ready`/`reveal-in` scroll reveals via `IntersectionObserver` (old lines ~917–922) and drove the header scroll-progress bar `#scroll-progress-bar` (old line ~930; markup old line 641 had `<span id="scroll-progress-bar">`). Now `src/layouts/BaseLayout.astro` line 400 renders `<div class="scroll-progress" aria-hidden="true"></div>` with no inner span and no script, and no page script adds the reveal classes, although `src/styles/polish.css` still styles them. Check this while restoring; do not blindly restore the whole old file (header/menu markup changed since).

Old controller behaviour worth keeping (from `b4fafb9`): `intervalMs = 6500`; `setTimeout` chain; progress bar width 0→100% over the interval; pause on hover, on focus-in, when `document.hidden`, and when `prefers-reduced-motion: reduce`; explicit PAUSE/PLAY toggle (`userPaused`); prev/next/dots call `userGo()` which stops and restarts the timer; ArrowLeft/ArrowRight keys; live-region announcement "Slide N of M: title"; inactive slides get `aria-hidden` and `tabindex=-1` on inner links. Known quirk to fix: after `focusout` it stopped rotation permanently until PLAY (APG-style), which can look like "stopped rotating" — prefer resuming when focus leaves the carousel, unless the user pressed PAUSE.

**Fix:** re-implement ONE controller (shared by EN and JA homepages), ideally as a small inline script next to the swipe script or restored into `BaseLayout.astro`, porting the `b4fafb9` logic plus the additions in section 2. Do not create a second competing controller (an old commit `f3688c1` had to remove a duplicate).

### (b) The right-middle arrow is a decorative hint drawn on top of the slide link

- Markup: `src/pages/index.astro` line 25: `<span class="carousel-peek" aria-hidden="true"></span>` inside `.project-carousel-window` (JA: line 32).
- Drawing: `src/styles/apple-motion.css` — mobile ~lines 602–606 and desktop ~lines 655–660: `.carousel-peek` is an absolutely positioned strip on the right edge (width 44–48px, `z-index: 6`, `pointer-events: none`), and `.carousel-peek::after` draws the lime chevron (`border-top` + `border-right`, `rotate: 45deg`) at `top: 50%` of the right middle, with a `peek-nudge` animation.
- Because it has `pointer-events: none` and is not a button, a click on that chevron lands on the slide underneath. Slides 1–4 are anchors: `<a class="project-carousel-slide" href="/projects/crashscope/">` (lines 26, 30, 34, 38). So the click opens the project shown — exactly what the owner sees.
- There is no left-middle arrow at all.

**Fix:** replace the decorative `.carousel-peek` chevron with two real `<button type="button">` side controls (previous on the middle-left, next on the middle-right), semi-transparent, placed as siblings of the slides inside `.project-carousel-window` (never inside the slide `<a>`), with their own click handlers that call the controller and `stopPropagation`.

---

## 2. Professional carousel spec

Structure: keep the 5 slides (CrashScope, EasyFlix, RevDev, Retro Game Vision & Resale System, Smaller but Useful). Wrap/loop from last to first and first to last.

Controls (all must move the carousel, none may navigate to a project):
1. **Middle-left and middle-right arrows** on the carousel itself: real buttons, semi-transparent circular/rounded backgrounds (e.g. translucent dark fill + subtle border/blur), visible chevrons, ≥44×44px hit target, vertically centered, inset from the edges so they do not cover slide text or the screenshot. Hover/focus raises opacity; press scales slightly (~0.96). Accessible names: "Previous featured project" / "Next featured project" (JA equivalents on `/ja/`). On narrow phones keep them tappable without covering content (smaller inset or just outside the card edge).
2. **Bottom arrows**: existing `[data-carousel-prev]` / `[data-carousel-next]` (`src/pages/index.astro` lines 55 and 59) must work again.
3. **Bottom slider**: the existing bottom pager `[data-carousel-dot]` (line 56–57) plus the timer bar `[data-carousel-progress]` (line 61). Dots must jump to their slide; make the active dot/progress read as a slider position. Optional: allow dragging/clicking along the progress track to scrub. Keyboard on dots: Left/Right moves selection.
4. **Swipe/drag**: keep the existing touch swipe; add mouse drag on desktop if cheap (pointer events, capture, threshold ~56px or flick velocity, as the swipe script already does). Drag must not trigger the slide link (the swipe script already swallows the click after a drag >6px).
5. **Keyboard**: Left/Right arrow keys move prev/next when focus is inside the carousel. Tab order: side arrows, slide link/CTA, bottom controls.

Card/CTA navigation stays separate: clicking the slide body or "Open case study" still opens the project. Side arrows sit outside the anchor or stop propagation so they never navigate.

Auto-rotation:
- Cadence: 6–7 s per slide (old value 6500 ms). Timer bar shows progress.
- Pause while hovered, while focus is inside, while the tab is hidden, while dragging, and when the user pressed PAUSE. Resume when hover/focus leaves, unless PAUSE was pressed.
- Any manual interaction (arrow, dot, swipe, key) resets the timer to a full interval.
- `prefers-reduced-motion: reduce`: no auto-rotation and no slide animation; controls still work; show instant or short opacity change.
- Respect reduced motion changes live.

Motion quality:
- Slide change animates `transform` + `opacity` only; direction-aware (next enters from the right, previous from the left; reciprocal exit).
- Easing: strong ease-out, e.g. `cubic-bezier(0.23, 1, 0.32, 1)` or the existing `cubic-bezier(.16, 1, .3, 1)`; ~350–500 ms for a slide change (marketing motion may exceed 300 ms).
- Interruptible: rapid clicks retarget from the current position (CSS transitions, not restarting keyframes).
- Announce slide changes politely via the existing `[data-carousel-live]` only for manual changes (not every auto tick).
- Inactive slides: `aria-hidden="true"`, inner links `tabindex="-1"`, no pointer events.

Verify before committing: EN and JA homepages, desktop + phone widths, auto-rotate timing, each control forward and back, wrap-around, keyboard, swipe, pause on hover/focus, PAUSE button, reduced motion, and that clicking the slide still opens the project. Run the repo build/CI.

---

## 3. Design references

### Apple file
Found in the repo: `docs/design/APPLE_INSPIRED_WEBSITE_MASTER_BRIEF.md` (68 KB, "APPLE-INSPIRED WEBSITE — MASTER RESEARCH AND IMPLEMENTATION BRIEF", research date 2026-12-25). The bot attachments folder named in the task (`/cursor/stores/.../attachments/`) does not exist on the box, so no separate uploaded copy was checked there; treat the repo file as the Apple reference unless the owner says the upload differs.

Actionable rules from it:
- Motion communicates, never decorates; if an animation has no purpose, omit it; never make users wait on decoration (§6.1).
- Immediate feedback on press/drag/state change; acknowledge gestures while they happen (§6.2).
- Interruptible and redirectable: retarget from the current visual position, keep controls usable mid-motion, clean up on cancel (§6.3).
- Spatial consistency: next/previous move along reciprocal paths; preserve object identity (§6.4).
- Direct manipulation is one-to-one while dragging; hand off to inertia/spring on release (§6.5, §11.2–11.4).
- Product storytelling: one main visual focus, reveal one capability at a time, connect the visual with the explanation, end with a useful action; no scroll-jacking (§9.5–9.6).
- Product imagery: real, high-quality screenshots, correct aspect ratios, intentional crops, dimensions set to avoid layout shift, lazy-load below the fold (§10.1).
- Accessibility and reduced motion/transparency as design modes (§12.2–12.4).

### leonxlnx/taste-skill
Vendored at `docs/design/reference-skills/upstream/taste/skills/taste-skill/SKILL.md` (pinned `bada7b70eb0c0f0d59ebfeac5c3022d54646b0eb`).
- Respect the brief, identity, stack, accessibility and existing behaviour; scope edits; fix the biggest issue first.
- Opening must make the offer and next step clear fast; one subject dominates.
- Full pages: distinct sections, each answering one new question with evidence; change scale midway.
- Portfolio: show role and work; browse visually or by name.
- Interaction: keep controls next to results; keep native scroll, keys and touch; reduced motion goes straight to the result.
- Use space; avoid decorative clutter; use original or licensed assets; label samples; never invent claims, features or success.

### emilkowalski/skills
Vendored at `docs/design/reference-skills/upstream/emil/skills/` (pinned `82d613b20ae1ef6e8c1951232d8f8edabf784f95`), mainly `emil-design-eng/SKILL.md`.
- Ease-out for entering/exiting UI; ease-in-out for on-screen movement; linear for progress bars/timers. Never ease-in for UI.
- Strong curves: `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`, drawer `cubic-bezier(0.32, 0.72, 0, 1)`.
- UI animations generally under 300 ms; larger surfaces up to ~500 ms.
- Springs/transitions keep velocity when interrupted; prefer CSS transitions over keyframes for interruptible UI.
- Never animate from `scale(0)`; start around `scale(0.95)` + opacity. Origin-aware transforms.
- Animate only `transform` and `opacity`.
- Reduced motion: fewer and gentler animations, not zero; keep opacity/color transitions that aid comprehension.
- Press feedback ~100–160 ms; release snappy.

---

## 4. Visual richness plan (human flair, artistic, sleek)

Rule: use only real assets and facts already in the repo. Available real imagery: `public/shots/crashscope-overview.webp`, `crashscope.webp`, `crashscope-icon.webp`, `easyflix-home.webp`, `easyflix-icon.webp`, `public/easyflix/{home,library,details}.webp`, `revdev-dashboard.webp`, `revdev-icon.webp`, `vektordeck-dashboard.webp`, `reseller.webp`, `reelshelf.webp`, `minimalclock-desktop.webp`, `retro-icon.webp`, `public/brand/*`. Do not invent screenshots, metrics, or diagrams that claim facts not on the page. Diagrams may only restate what the page text already says.

### CrashScope — `src/pages/projects/crashscope.astro` (first)
Current state: **0 `<img>`/`<figure>`/`<svg>` elements on the page**, ~1,000 words across 9 sections. Visuals today are text panels only: hero status panel (lines 17–24), architecture flow of text nodes (lines 48–52), failure-grid cards (60–62), `field-console` metrics table (lines ~69–84), rules table (privacy), artifact/SHA list (release engineering). The real screenshots exist but are only used on the homepage.

| Section (line) | Now | Add |
|---|---|---|
| Hero (5) | Title, copy, buttons, status panel | Large framed product screenshot `shots/crashscope-overview.webp` (device/window frame, subtle depth), icon badge `shots/crashscope-icon.webp`. |
| The problem (27) | 3 paragraphs | Visual "scattered evidence" motif: small labelled source chips (hardware state, app events, WER, Event Log — wording from the page) converging into one incident timeline. CSS/SVG only. |
| 1.1 → 1.2 (36) | 4 text articles | Horizontal version timeline 1.1 → 1.2 → 1.3 with the four items as nodes; small icons. |
| Architecture (46) | Text node flow | Restyle as a real diagram: boxes, connectors, Core → Infrastructure → Agent → Desktop/ConfigTrace/dashboard, with the sidecar shown as optional branch; animate connector draw-in on scroll (transform/opacity, reduced-motion safe). |
| Observation is not causation (57) | 3 cards | Mini timeline graphic per card: metric spike / config change / event near the incident, labelled "evidence, not proof". |
| Release validation (66) | Metrics console | Keep the console; add simple bar comparisons using only the numbers already listed (e.g. working set OFF vs ON), labelled with the same units. Add `shots/crashscope.webp` as a second screenshot if it shows the UI. |
| Privacy + security (89) | Rules table | Boundary diagram: PC boundary with localhost-only API/dashboard inside, ConfigTrace as separate process. |
| Release engineering (99) | Hash list | Artifact cards with file icons, copy-hash button optional, checksum in mono. |
| Closing (111) | Text + buttons | Subtle branded backdrop using the icon; keep actions. |

Scroll reveals: gentle fade/translate on section entry, staggered, only if content is visible without JS; disabled under reduced motion.

### Other project pages (after CrashScope)
Image count in source today: EasyFlix 6; ConfigTrace, ExactArtifact, ForgeDeck, GapTrace, Media Library, Rainmeter Clock, ReelShelf, Reseller AI, RevDev, VektorDeck: 0.
- **EasyFlix** (`easyflix.astro`): already has screenshots; refine framing, add a small flow/diagram where text explains library/watch-state behaviour.
- **RevDev** (`revdev.astro`): add `shots/revdev-dashboard.webp` + icon in hero; architecture/continuity diagram from page text.
- **VektorDeck** (`vektordeck.astro`, ~1,045 words): add `shots/vektordeck-dashboard.webp`; diagram for its model.
- **Reseller AI / Retro Game Vision** (`reseller-ai.astro`, ~900 words): add `shots/reseller.webp`, `retro-icon.webp`; pipeline diagram (identify → price → decide) only as the page describes.
- **Rainmeter Clock**: `shots/minimalclock-desktop.webp` in a desktop frame.
- **ConfigTrace, GapTrace, ExactArtifact**: no screenshots in `public/shots`; use designed SVG/CSS diagrams and motifs (the homepage "Smaller but Useful" cards already have motifs: clock, SHA-256, DNS/TCP/HTTP, diff) instead of fake screenshots.
- **ForgeDeck, Media Library, ReelShelf**: tiny pages (redirect/stub size); check before designing.
- Japanese project pages are rendered by `src/pages/ja/projects/[slug].astro`; check whether it shares content and apply the same visuals.
- Site-wide: consistent section rhythm, one visual anchor per major section, artistic but restrained backgrounds (no glow clutter), human touches like annotated screenshots and hand-set diagrams.

---

## 5. Order of work
1. Restore the carousel controller (EN + JA) and verify bottom arrows, dots, PAUSE, keys, swipe, auto-rotate.
2. Replace the decorative right chevron with real middle-left/middle-right semi-transparent prev/next buttons; verify they never navigate.
3. Check scroll-reveal / scroll-progress lost in the same restore.
4. CrashScope visual pass, then the other project pages.
5. After each unit: commit on `main`, short note, update `HANDOFF-NEXT-AI.md`. Never touch `preservation/production-2026-12-24`.
