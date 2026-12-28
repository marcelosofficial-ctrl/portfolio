# Scroll and transitions research (2026-12-28)

**VERIFIED** = linked source read today, or measured in Chrome 159 on a scratch copy of the site (marked "test"). **INFERRED** = my judgement. Gallery motion was mostly read about, not watched; each entry says which. Frame rate was **not measured** on a real device.

## Fix this first: scroll-linked motion is dead in the built site

**VERIFIED (test).** The build's CSS minifier (Lightning CSS) folds `animation-timeline` into the shorthand, emitting `animation:linear both fx-pan view()`. Chrome drops the whole declaration. In the current `dist`, the hero exit, progress bar, capture strip and card parallax have no animation at all. New effects written the same way would die too.

**Recipe R** (four places: two in `motion-fx.css`, the `.identity-grid` rule in `apple-motion.css`, `.scroll-progress` in `apple-stunning.css`):

```css
/* replaces: animation: fx-pan linear both; animation-timeline: view(); */
animation-name: fx-pan;
animation-timing-function: linear;
animation-fill-mode: both;
animation-duration: 1ms;   /* Firefox needs a non-zero duration */
animation-timeline: view();
```

Keep each rule's own name, timeline and `animation-range`. **VERIFIED (test):** all four then run, and the project's `npm run verify` passes. Firefox duration note: [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll-driven_animations/Timelines). Guard for the future, which should print nothing: `grep -E 'animation:[^;}]*(view|scroll)\(' dist/_astro/*.css`.

These effects will appear on the live site for the first time (**INFERRED** from the dead build), so review their look before shipping.

## Rules for all four areas

**Support, checked today (all VERIFIED)**

| Feature | Chrome / Edge | Safari | Firefox | Source |
|---|---|---|---|---|
| Scroll-driven animations (about 90% global) | 115 | 26 | 159 | [caniuse](https://caniuse.com/wf-scroll-driven-animations) |
| Cross-document view transitions (about 90%) | 126 | 18.2 | 162 (8 Dec 2026) | [caniuse](https://caniuse.com/cross-document-view-transitions), [Firefox 162](https://developer.mozilla.org/en-US/docs/Mozilla/Firefox/Releases/162) |
| `prefers-reduced-motion` | widely available | | | [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion) |
| `overflow: clip` (not a scroll container) | widely available | | | [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overflow) |

The 28 Dec motion note says Firefox just loads pages normally. That is out of date since Firefox 162.

**60 fps**
- **VERIFIED:** prefer `transform` and `opacity`; use `will-change` only for a measured problem; check with DevTools paint flashing and the FPS meter ([web.dev](https://web.dev/articles/animations-guide)).
- **VERIFIED:** CSS scroll timelines can stay smooth while the main thread is busy, unlike `scroll` listeners ([Chrome](https://developer.chrome.com/blog/scroll-animation-performance-case-study)).
- **INFERRED:** `translate` and `scale` behave like `transform`. `clip-path` and `stroke-dashoffset` may repaint, so keep them to small or brief elements.

**Accessibility**
- **VERIFIED:** Apple lists parallax, multi-speed movement, depth effects and animated blur as motion to disable or replace under Reduce Motion, preferring dissolves where motion carries meaning ([Apple criteria](https://developer.apple.com/help/app-store-connect/manage-app-accessibility/reduced-motion-evaluation-criteria)). [WebKit](https://webkit.org/blog/7551/responsive-design-for-motion/) also names scaling and tilted planes.
- **VERIFIED:** auto-starting movement lasting over five seconds beside other content needs a pause, stop or hide control ([WCAG 2.2.2, level A](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html)). Turning off interaction-triggered motion is [2.3.3, level AAA](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html).
- **VERIFIED (test):** the home page starts 27 endless CSS animations, with no control for them. This is the main "messy" and accessibility risk.

**Recipe C1: every decorative loop ends** (`motion-fx.css`)

```css
html body .card-art *, html body .small-project-motif b, html body .small-project-motif i::after,
html body main .revdev-badge::before, html body main .carousel-peek::after { animation-iteration-count: 1 !important; }
html body .art-revdev .flow { animation-iteration-count: 3 !important; }
html body .art-retro .scanline, html body .small-project-motif i::after { animation-duration: 3s !important; }
html body main .identity-hero::before, html body .identity-dot { animation: none !important; }
```

**VERIFIED (test):** no endless animation remains on home, `/ja/`, About or EasyFlix at 1440 and 390. That every one now finishes within five seconds is **INFERRED** from the durations. The carousel already has its own pause button.

## 1. Section transitions

**Apple**
- **VERIFIED:** the guidance asks for purposeful, brief motion that never makes people wait ([HIG Motion](https://developer.apple.com/design/human-interface-guidelines/motion)).
- **VERIFIED (watched):** on [AirPods Pro](https://www.apple.com/airpods-pro/), "Get the highlights" was still fading in as I scrolled to it, and a product navigation bar replaced the global one further down.

**Examples**
- [Emotion Agency write-up](https://tympanus.net/codrops/2026/12/18/emotion-agency/) (read): expanding-ring and grid-shift scene changes. WebGL, far heavier than this site needs, and the article mentions no reduced-motion handling.
- [Renaissance Edition section transition](https://www.awwwards.com/inspiration/section-animation-and-transition-the-renaissance-edition) (listing opened, video not watched): tagged 3D transition.
- [SILEENT homepage to grid](https://www.awwwards.com/inspiration/sileent-homepage-to-grid-sileent) (listing only): hero-to-gallery handover.
- [Stacking cards demo](https://scroll-driven-animations.style/demos/stacking-cards/css/) (watched): each card settles over the last, CSS only.

**Current state:** one-shot rise on cards and case sections, plus the hero exit (dead until R).

**Recipes, ranked**

**S1. An accent rule draws itself above each case-study heading.** All case pages.

```css
@media (prefers-reduced-motion: no-preference) { @supports (animation-timeline: view()) {
  main .case-section-heading { position: relative; }
  main .case-section-heading::before { content: ""; position: absolute; inset: -18px 0 auto; height: 1px;
    background: linear-gradient(90deg, var(--accent), transparent 70%); transform-origin: left;
    animation-name: rule-draw; animation-timing-function: linear; animation-fill-mode: both;
    animation-duration: 1ms; animation-timeline: view(); animation-range: entry 0% cover 35%; }
  @keyframes rule-draw { from { scale: 0 1; } }
}}
```

**S2. Tier headlines wipe in from the left.** Home, `.project-tier-head h3`.

```css
@media (prefers-reduced-motion: no-preference) { @supports (animation-timeline: view()) {
  main .project-tier-head h3 { animation-name: head-wipe; animation-timing-function: linear;
    animation-fill-mode: both; animation-duration: 1ms; animation-timeline: view();
    animation-range: entry 10% cover 30%; }
  @keyframes head-wipe { from { clip-path: inset(0 100% 0 0); translate: -16px 0; }
                         to { clip-path: inset(0 0 0 0); } }
}}
```

Both **VERIFIED (test)** to run. I viewed S1; S2 has not been judged visually.

**Do not** reuse `#work > .section-head::before` (already styled), layer a second reveal on an element that has `.reveal-ready`, or pin full-screen wipes that hold the reader back.

## 2. Page transitions

**Apple**
- **VERIFIED:** under Reduce Motion, Apple advises replacing x, y and z movement with fades ([HIG Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility)).
- Not verified: whether apple.com uses view transitions between its pages.

**Examples** (none watched)
- [au-rel.io write-up](https://tympanus.net/codrops/2026/11/09/au-rel-io/): the project page slides up over home while its label travels to the new hero.
- [Brandon Yasin write-up](https://tympanus.net/codrops/2026/11/04/brandon-yasin-portfolio/): both pages stay mounted under one clip, scale and position curve.
- [Emotion Agency](https://tympanus.net/codrops/2026/12/18/emotion-agency/): a project cover flies into the case-study hero, and reverses on Back.
- [Adrian Wilhelm listing](https://www.awwwards.com/inspiration/page-transition-portfolio-adrian-wilhelm): video only, so no description.

**Current state:** **VERIFIED (test):** root transitions run at 1440 and 390 in Chrome, and are off under reduced motion. `@view-transition` and root animations are spread across `final-polish.css`, `mobile-experience.css`, `apple-motion.css` and `mobile-qa.css`. Same-origin opt-in on both pages is required ([MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@view-transition)).

**Recipes, ranked**

**P1. The EasyFlix capture flies into its case-study hero.** The signature "Apple" moment.

```css
.easyflix-project .priority-screenshot img,
.easyflix-hero-showcase img { view-transition-name: easyflix-shot; }
::view-transition-group(easyflix-shot) { animation-duration: .5s;
  animation-timing-function: cubic-bezier(.16, 1, .3, 1); }
```

**VERIFIED (test):** the shared group forms at both widths (the timing rule was added after testing). Only EasyFlix has a large image near the top of its case page; CrashScope's sits below the fold, so a morph would fly off screen. Japanese case pages lack this element and simply crossfade.

**P2. Stop hiding the case-study hero on arrival.** In `BaseLayout.astro`'s reveal script, drop one selector:

```js
const targets = document.querySelectorAll(
  'main .case-section, main .project, main .about-story-grid > *, main .principle-grid > *');
```

The script currently sets `.case-hero` to opacity 0 until an observer fires (**VERIFIED** from code), so the new page arrives partly empty (**INFERRED**).

**P3. Keep the header still and wipe the content in.** Replace the scattered root rules with one block:

```css
.site-header { view-transition-name: site-header; }
@media (prefers-reduced-motion: no-preference) {
  @view-transition { navigation: auto; }
  ::view-transition-old(root) { animation: apple-fade-out .18s both; }
  ::view-transition-new(root) { animation: vt-wipe .45s cubic-bezier(.16, 1, .3, 1) both; }
  @keyframes vt-wipe { from { opacity: 0; clip-path: inset(12% 0 0 0); } }
}
```

`apple-fade-out` already exists. **VERIFIED (test):** header group and wipe run with the old rules still present; deleting those is untested. Check the header's glass effects afterwards (**INFERRED** risk).

**Do not** give two elements on a page the same name, which skips the whole transition ([MDN](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API/Using)); name carousel slides; add a router library; or exceed about half a second.

## 3. Parallax

**Apple**
- **VERIFIED:** Apple treats parallax as a Reduce Motion trigger ([criteria](https://developer.apple.com/help/app-store-connect/manage-app-accessibility/reduced-motion-evaluation-criteria)). The HIG Motion page as retrieved gives no web parallax recipe.
- Not verified: any parallax on a current apple.com page.

**Examples** (read or listed, not watched)
- [Horizontal parallax gallery](https://tympanus.net/codrops/2026/02/19/creating-a-smooth-horizontal-parallax-gallery-from-dom-to-webgl/): oversized image drifting inside its frame. The closest fit here.
- [Never Ending Story](https://tympanus.net/codrops/2026/05/28/the-never-ending-story-building-a-seamless-infinite-scroll-experience-with-gsap-lenis/): full-screen media lagging scroll for depth.
- [Emotion Agency](https://tympanus.net/codrops/2026/12/18/emotion-agency/): pointer-driven scene rotation.
- [Supahero: Avision](https://supahero.io/hero/avision), inspiration for the existing strip; its live site failed to load today.

**Current state:** **VERIFIED (test):** card parallax is broken twice. Besides the minifier, the image's `view()` tracks its own `overflow: hidden` frame, so progress stays at 0.54 whatever the scroll. `main .priority-screenshot` outranks the `overflow: clip` in `motion-fx.css`, and `.project` is also `hidden`.

**Recipes, ranked**

**X1. Make the product captures actually drift.** Needs R.

```css
@media (prefers-reduced-motion: no-preference) { @supports (animation-timeline: view()) {
  main :is(.project, .priority-screenshot) { overflow: clip; }
  main :is(.active-project-grid, .secondary-grid, .focused-project-grid) { view-timeline-name: --cards; }
  main .project .priority-screenshot img { animation-timeline: --cards; }
}}
```

**VERIFIED (test):** progress now follows the scroll at both widths. The named timeline sits on the grid so that the phone swipe rail does not capture it. The existing 2.5% travel is enough.

**X2. The giant footer wordmark rises into place.** One layer of flare on every page.

```css
@media (prefers-reduced-motion: no-preference) { @supports (animation-timeline: view()) {
  .site-footer::after { animation-name: word-rise; animation-timing-function: linear;
    animation-fill-mode: both; animation-duration: 1ms; animation-timeline: view(); animation-range: entry; }
  @keyframes word-rise { from { translate: 0 45%; } }
}}
```

**VERIFIED (test)** at 1440; at 390 it was already complete at the positions sampled.

**Do not** move text against text, use `background-attachment: fixed`, add pointer parallax on top of the card glow, or travel more than a few percent (all **INFERRED**, guided by the triggers above).

## 4. Scroll animations

**Apple** (VERIFIED, watched or read from the live [AirPods Pro](https://www.apple.com/airpods-pro/) page)
- A heading fades in as it arrives.
- The highlights gallery has a pill-shaped pager beside a play button.
- Individual animations carry their own play or pause buttons.

The lesson (**INFERRED**): one focal movement per screen, with visible control over anything that plays by itself.

**Examples**
- [Stacking cards](https://scroll-driven-animations.style/demos/stacking-cards/css/) (watched): pure CSS timelines.
- [Zoom on scroll, Sobha Privy Collection](https://www.awwwards.com/inspiration/zoom-on-scroll-sobha-privy-collection) (listing only).
- [Horizontal scroll, Bottega 53](https://www.awwwards.com/inspiration/horizontal-scroll-bottega-53) (listing only).
- [Brandon Yasin](https://tympanus.net/codrops/2026/11/04/brandon-yasin-portfolio/) (read): scrubbed scroll with GSAP and smooth scrolling.

**Recipes, ranked** (first is R above)

**A2. Scrolling draws the CrashScope incident trace** instead of looping it. Needs `--cards` from X1.

```css
@media (prefers-reduced-motion: no-preference) { @supports (animation-timeline: view()) {
  main .crashscope-project .art-crashscope .trace { stroke-dasharray: 1;
    animation-name: trace-scrub; animation-iteration-count: 1; animation-timing-function: linear;
    animation-fill-mode: both; animation-duration: 1ms;
    animation-timeline: --cards; animation-range: entry 30% cover 55%; }
  @keyframes trace-scrub { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
}}
```

**VERIFIED (test)** on desktop. Phones hide this art. Tune the range by eye; the line was already half drawn at the first sampled position.

**A3. The wide product shot tilts flat as it enters.** Case pages, the artistic flare.

```css
@media (prefers-reduced-motion: no-preference) { @supports (animation-timeline: view()) {
  .product-shot-wide { animation-name: shot-lift; animation-timing-function: linear;
    animation-fill-mode: both; animation-duration: 1ms; animation-timeline: view();
    animation-range: entry 0% cover 40%; }
  @keyframes shot-lift { from { opacity: .4; transform: perspective(1200px) rotateX(10deg) scale(.94); } }
}}
```

**VERIFIED (test)** to run; not judged visually.

**Do not** add smooth-scroll libraries or scroll-jacking (the site brief rules out the latter), drive position from `scroll` listeners, animate blur on large areas, or ship A3, S2 and X2 all at once without looking at each.

## Suggested order

R, C1, P2, X1, P1, then one flare at a time (S1, A3, P3).

## Not verified
- Frame rate on any real device; Safari and Firefox behavior (only Chrome was run).
- Look and feel of S2, X2, A2, A3, P3 and the revived effects.
- Motion in the gallery entries not marked "watched".
- apple.com parallax, page transitions, durations and easing values.

## Seen in passing (not motion, not changed)
At 1440 the CrashScope status pill is clipped by its card, and the header logo touches the left edge. Both show in the current `dist`.

The scratch build with all recipes applied is `/tmp/research/buildcopy`. Nothing in the project was edited, committed or pushed.
