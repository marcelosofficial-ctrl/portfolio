# Cursor, media showcase, micro interactions: research for the portfolio (2026-12-28)

**Marks:** VERIFIED = I opened the linked source for this research. INFERRED = my judgement or general web knowledge. No recipe below has been run, built or measured, and 60 fps is not measured on any device.

## Shared: sources, licences, free limits

| Source | Licence and free limit | Practical verdict |
|---|---|---|
| [21st.dev](https://21st.dev/terms) | Licence is per component. Redistribution needs authorization, and copied or redistributed components need a visible link back. Demos and previews are not reusable. No scraping. [Free plan](https://21st.dev/plans): 2 unlocks a day, unlimited browsing; Pro $15/month. VERIFIED | Check each page; MIT ones are usable |
| [originkit.dev](https://www.originkit.dev/components) | The list showed 873 components (the home page said 931). The [vellum-ai/originkit plugin repo](https://github.com/vellum-ai/originkit) shows an MIT badge and 10 fetches a day per free key. VERIFIED. No licence page found for site components (`/terms` is a 404) | Inspiration only until the licence is confirmed |
| [motionsites.ai](https://motionsites.ai/terms) | Sites built from its prompts and code may be published or sold; prompts and source may not be republished; no scraping. VERIFIED. [Paid plans](https://motionsites.ai/unlimited) from $129 for 3 months; "3 free prompts" comes from a [third party](https://www.stork.ai/blog/motionsites-review-2026.md) | A public repo could count as republishing source (INFERRED) |
| [supahero.io](https://supahero.io/pricing) | A screenshot gallery marked all rights reserved; I saw no component licence. VERIFIED | Ideas only |

**Recommendation (INFERRED):** write your own code, as below. The repo is public, and most gallery components assume React, Tailwind and an animation library, which this Astro site does not have.

---

## 1. Cursor interaction

**What Apple does.** The [HIG on pointing devices](https://developer.apple.com/design/human-interface-guidelines/pointing-devices) asks for a consistent experience across pointer, touch and keyboard. It defines three iPadOS hover effects: highlight (bar controls), lift (small standalone elements) and hover (large elements, using tint, scale or shadow). It reserves scaling for elements with room around them, warns that decorative pointer effects can distract and irritate, and prefers system effects for standard controls. VERIFIED. I did not confirm any custom cursor effect on apple.com.

**What the site has.** `motion-fx.js` adds a spotlight to `main .project`, only for fine pointers and only without reduced motion. This already matches Apple's "hover" idea. Keyboard focus gets no glow. That is the main gap.

**Real examples**
- [21st Spotlight](https://21st.dev/@ibelick/components/spotlight): cursor-following light; React, framer-motion, MIT, source needs a free account. VERIFIED.
- [21st Magic Card](https://21st.dev/@dillionverma/components/magic-card.md): spotlight plus lit border; framer-motion, MIT. VERIFIED. The border idea is the one worth borrowing.
- [originkit Hover Image Reveal](https://www.originkit.dev/components/hover-image-reveal): a text list with a spring-following image window. VERIFIED. Could suit a "focused projects" index, but touch users never see the image.
- [originkit Cursor Ring Field](https://www.originkit.dev/components/cursor-ring-field): a WebGL pointer background. VERIFIED it exists; its preview was blank in my screenshot. Too heavy for this brief (INFERRED).

**Browser support (MDN, today).** [`pointer` media queries](https://developer.mozilla.org/en/docs/Web/CSS/@media/pointer): widely available since 2018. [`translate`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/translate): widely since August 2022. [`prefers-reduced-motion`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion): widely since 2020. VERIFIED.

**Performance (INFERRED).** A frame at 60 fps is about 16.7 ms. Move only `translate`, `scale` or `opacity`; keep listeners passive; never move a glow with `left`/`top`. The existing per-move `getBoundingClientRect()` is acceptable; do not cache it blindly, because cards lift on hover.

**Accessibility and touch.** The glow is decorative and already `aria-hidden`. Keep the system cursor. Touch devices should get nothing that carries information. Under reduced motion, keep it off, as now.

### Recipes, ranked

**C1. Keyboard parity for the card glow** (home and any `.project` list). Add to `motion-fx.css`:

```css
main .project:focus-visible > .fx-glow {
  opacity: 1; top: 50%; left: 50%;
  translate: none !important; /* beats the inline value left by the mouse */
}
```

**C2. A very small tilt on the EasyFlix hero screenshot** (`/projects/easyflix/`). This is the "flare" option and the lowest value, because the HIG cautions against decoration. One element only, 1.5 degrees maximum. JS goes inside the existing fine-pointer block:

```js
document.querySelectorAll('.easyflix-hero-showcase').forEach((el) => {
  el.addEventListener('pointermove', (e) => {
    const b = el.getBoundingClientRect();
    el.style.setProperty('--ry', `${((e.clientX - b.left) / b.width - 0.5) * 3}deg`);
    el.style.setProperty('--rx', `${(0.5 - (e.clientY - b.top) / b.height) * 3}deg`);
  }, { passive: true });
  el.addEventListener('pointerleave', () => ['--rx', '--ry'].forEach((p) => el.style.removeProperty(p)));
});
```
```css
@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .easyflix-hero-showcase { transition: transform .2s ease-out;
    transform: perspective(1200px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)); }
}
```

**Do not:** replace or hide the system cursor; add trails, fluid simulations or magnetic buttons; put glow or tilt on every surface; reveal content only on hover.

---

## 2. Media showcase

**What Apple does.** VERIFIED on [apple.com/airpods-pro](https://www.apple.com/airpods-pro/):
- A highlights gallery of rounded cards with the next card peeking in.
- A floating dot pill where the active dot stretches into a progress bar, with a separate play/pause button.
- Pause and play buttons on individual animations.
- A "closer look" viewer driven by expandable feature buttons.

The HIG says to [keep video's original aspect ratio and use familiar controls](https://developer.apple.com/design/human-interface-guidelines/playing-video), and [not to autoplay media without a way to start and stop it](https://developer.apple.com/design/human-interface-guidelines/accessibility). VERIFIED. I did not check how apple.com behaves under reduced motion.

**What the site has.** A 6.5 s carousel with pause, a scroll-driven screenshot strip with parallax, and static case-study screenshots. It already has Apple's structure. What is missing is a way to read the screenshots: desktop UI captures are tiny on a phone (INFERRED, from the markup).

**Real examples**
- [supahero Avision](https://supahero.io/hero/avision): a huge offset headline with an edge-to-edge image band through it. VERIFIED from the gallery screenshot; the live site did not load.
- [originkit Coverflow Gallery](https://www.originkit.dev/components/coverflowgallery): 3D carousel; the page lists keyboard support, and autoplay defaults to off. VERIFIED. Framer-oriented; too showy for UI captures (INFERRED).
- [originkit Hover Image Reveal](https://www.originkit.dev/components/hover-image-reveal): see section 1.
- [motionsites gallery](https://motionsites.ai/): hero templates, some premium. VERIFIED. Useful for art direction only.

**Browser support (MDN, today).**
- [`<dialog>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog): widely since 2022, with focus handling and Escape built in.
- [`closedby`](https://developer.mozilla.org/en-US/docs/Web/API/HTMLDialogElement/closedBy): newly available since December 2026, so keep a click fallback.
- [Cross-document `@view-transition`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@view-transition): newly available since December 2026, same origin only.
- [`animation-timeline`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-timeline): newly available since October 2026. Keep the `@supports` guard.
- [`<video>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/video): widely since 2015. [Autoplay](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay) is generally allowed when muted; handle a rejected `play()`.

All VERIFIED. "Newly available" means older devices may lack it.

**Performance.** The four strip images are 2560x1440. That is about 14.7 MB of memory each once decoded, against about 2.4 MB at 1040 px wide (INFERRED, 4 bytes per pixel), for a display size of at most 520 CSS px.

**Accessibility and touch.** Real `alt` text, 44x44 px targets ([HIG](https://developer.apple.com/design/human-interface-guidelines/accessibility), VERIFIED), a visible Close button, no gesture-only actions. Reduced motion: no morph or parallax; any future video shows its poster until the visitor presses play.

### Recipes, ranked

**M1. Tap to enlarge case-study screenshots** (`.product-shot img`; EasyFlix, CrashScope, VektorDeck, Rainmeter, and JA pages). Put JS in `motion-fx.js` outside the reduced-motion block. On phones the image stays 900 px wide and pans.

```js
const ja = document.documentElement.lang === 'ja';
const zoom = Object.assign(document.createElement('dialog'), { className: 'zoom', closedBy: 'any' });
zoom.innerHTML = `<form method="dialog"><button>${ja ? '閉じる' : 'Close'}</button></form><img alt="">`;
document.body.append(zoom);
zoom.onclick = (e) => { if (e.target === zoom) zoom.close(); };
document.querySelectorAll('.product-shot img').forEach((img) => {
  const b = Object.assign(document.createElement('button'), { type: 'button', className: 'zoom-open' });
  b.setAttribute('aria-label', (ja ? '拡大: ' : 'Enlarge: ') + img.alt);
  img.replaceWith(b); b.append(img);
  b.onclick = () => { Object.assign(zoom.lastChild, { src: img.currentSrc, alt: img.alt }); zoom.showModal(); };
});
```
```css
.zoom-open { display: block; width: 100%; padding: 0; border: 0; background: none; cursor: zoom-in; }
.zoom { width: 96vw; max-width: 1800px; max-height: 92dvh; padding: 0; background: #080a0b; }
.zoom::backdrop { background: rgb(0 0 0 / .85); }
.zoom img { display: block; width: max(100%, 900px); max-width: none; }
.zoom form { position: sticky; top: 0; left: 0; padding: 8px; }
.zoom button { min-width: 44px; min-height: 44px; }
```

**M2. Smaller image variants** (home `.fx-strip`, then `.priority-screenshot`). Make files first, for example `cwebp -resize 1040 0 in.webp -o in-1040.webp`. Inside the existing map:

```astro
<img src={`${baseURL}shots/${shot}.webp`}
  srcset={`${baseURL}shots/${shot}-1040.webp 1040w, ${baseURL}shots/${shot}.webp 2560w`}
  sizes="clamp(240px, 36vw, 520px)"
  alt="" width="2560" height="1440" loading="lazy" decoding="async" />
```
High-density screens may still pick the large file (INFERRED).

**M3. EasyFlix card grows into the case-study hero** (home to `/projects/easyflix/`). The most "Apple" flourish available for a few lines. Only EasyFlix has its screenshot at the top of the page.

```css
@media (prefers-reduced-motion: no-preference) {
  .easyflix-project .priority-screenshot img,
  .easyflix-hero-showcase img { view-transition-name: easyflix-shot; }
}
```
Test three things: the name stays unique on each page; `shots/easyflix-home.webp` and `easyflix/home.webp` show the same screen; the `.case-hero` scroll reveal does not fade the target during the morph. It only runs where the site's existing `@view-transition` rules apply. If you also build C2, check that tilt and morph do not fight.

**Later:** short muted loops of real product use, self-hosted (the CSP has no `media-src`, so it falls back to `'self'`), with `preload="none"`, a poster, a pause button, and pause when off screen. None are recorded yet.

**Do not:** add WebGL or 3D galleries; autoplay sound; hijack scrolling; crop screenshots until the UI is unreadable; use mockups where real captures exist.

---

## 3. Micro interactions

**What Apple does.** The [HIG motion page](https://developer.apple.com/design/human-interface-guidelines/motion) asks for purposeful, optional motion, with feedback that is brief and precise. It advises against adding motion to frequent interactions and says people should not have to wait for an animation. VERIFIED. The AirPods progress dot and labelled pause buttons above are live examples.

**What the site has.** Button hover and press states, carousel pill and timer, scroll reveals, text effects. One real fault: `BaseLayout.astro` animates the timer's `width` for 6.5 s on every slide, which forces layout work throughout (INFERRED from the code; not profiled).

**Real examples**
- [21st Copy Button](https://21st.dev/@ddoemonn/components/copy-button): idle, copied and error states with reduced-motion support; MIT, React plus `motion`. VERIFIED.
- [21st Action Hint](https://21st.dev/@joyco/components/action-hint): a short "Copied!" hint above the button. VERIFIED; no licence shown.
- [21st copy-button article](https://21st.dev/blog/react-copy-to-clipboard-components): warns about clipboard rejection, silent screen readers and hover-only buttons. VERIFIED.
- [originkit Venom Button](https://www.originkit.dev/components/venom-button): WebGL goo that grabs the cursor, with a plain fallback under reduced motion. VERIFIED. A good example of what would read as messy here.

**Browser support (MDN, today).** [`scale`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scale): widely since August 2022. [`Clipboard.writeText`](https://developer.mozilla.org/en-US/docs/Web/API/Clipboard/writeText): widely since 2020; secure context only and may throw `NotAllowedError`. [`@starting-style`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@starting-style) (for dialog fade-ins): newly available since August 2024. [`startViewTransition`](https://developer.mozilla.org/en-US/docs/Web/API/Document/startViewTransition): newly since October 2025. VERIFIED.

**Performance (INFERRED).** Animate `scale`, `translate`, `opacity`; keep feedback around 100 to 250 ms; no looping blur or shadow.

**Accessibility and touch.** Announce results with `role="status"`, give focus the same state as hover, never use colour as the only result, keep 44 px targets.

### Recipes, ranked

**U1. Compositor-friendly carousel timer** (home, EN and JA share the script). CSS, replacing `width:0` on `.carousel-timer i`:

```css
.carousel-timer i { width: 100%; scale: 0 1; transform-origin: left; }
```
In `resetProgress` and `stopAuto`, replace the three `width` writes:

```js
// both reset places (instead of width = '0%')
progressBar.style.scale = '0 1';
// inside the double requestAnimationFrame
progressBar.style.transition = `scale ${intervalMs}ms linear`;
progressBar.style.scale = '1 1';
```

**U2. "Copy link" beside the QR code** (`/contact/` and `/ja/contact/`), for the "one URL for introductions" section. Place outside the figure:

```html
<button class="button" type="button" data-copy="https://marcelosofficial-ctrl.github.io/portfolio/">Copy link</button>
<span role="status"></span>
```
```js
document.querySelectorAll('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
  const say = b.nextElementSibling, ja = document.documentElement.lang === 'ja';
  try {
    await navigator.clipboard.writeText(b.dataset.copy);
    say.textContent = ja ? 'コピーしました' : 'Copied';
  } catch { say.textContent = ja ? 'コピーできませんでした' : 'Could not copy'; }
  clearTimeout(b.timer);
  b.timer = setTimeout(() => { say.textContent = ''; }, 2000);
}));
```
Translate the button label on the JA page.

**U3. Focus and press states for the proof strip** (home `.identity-proof`), which currently reacts to hover only:

```css
main:has(.identity-hero) .identity-proof div:focus-within { background: rgb(255 255 255 / .04); }
main:has(.identity-hero) .identity-proof div:focus-within strong { color: var(--accent); }
.identity-proof a:active { opacity: .7; }
```

**Do not:** bounce or pulse idle elements; add sounds; delay navigation for an animation; add another `@view-transition` declaration or stylesheet (there are already several overlapping ones).

---

## Suggested order

U1, M1, C1 with U3, M2, M3, U2, then C2 only if it still feels flat. Do one unit per exchange, per the repo's continuity rule, and check each at phone and desktop widths, with keyboard only, and with reduced motion on. Profile the home page in browser dev tools before claiming 60 fps.
