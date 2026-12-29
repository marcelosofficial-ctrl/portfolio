// Text effects and cursor light. Without JS or with reduced motion the page stays as written.
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Screen readers get the real text once; the animated copy is hidden from them.
const stage = (el) => {
  const text = el.textContent;
  const real = Object.assign(document.createElement('span'), { className: 'visually-hidden', textContent: text });
  const show = document.createElement('span');
  show.setAttribute('aria-hidden', 'true');
  el.replaceChildren(real, show);
  return [text, show];
};

// Untyped characters stay in place but invisible, so nothing on the page shifts.
const run = (el, ms, frame) => {
  const [text, show] = stage(el);
  let step = 0;
  const tick = () => {
    const [shown, rest, done] = frame(text, step++);
    show.replaceChildren(shown, Object.assign(document.createElement('span'), { className: 'fx-rest', textContent: rest }));
    if (!done) setTimeout(tick, ms);
  };
  tick();
};

const effects = {
  decode: (el) => run(el, 40, (t, s) => {
    const out = [...t].map((c, i) => (c === ' ' || s >= i + 10 ? c : Math.random() > 0.5 ? '1' : '0')).join('');
    return [out, '', s >= t.length + 10];
  }),
  type: (el) => run(el, 70, (t, s) => [t.slice(0, s), t.slice(s), s >= t.length]),
  blur: (el) => el.classList.add('fx-blur-in'),
  wave: (el) => {
    const [text, show] = stage(el);
    show.className = 'fx-wave';
    show.append(...[...text].map((c, i) => {
      const letter = Object.assign(document.createElement('span'), { textContent: c });
      letter.style.setProperty('--i', i);
      return letter;
    }));
  },
};

if (!still) {
  const seen = new IntersectionObserver((entries) => entries.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    seen.unobserve(target);
    effects[target.dataset.fx](target);
  }), { threshold: 0 }); // start on first pixel, so a heading is never shown and then hidden again
  document.querySelectorAll('[data-fx]').forEach((el) => seen.observe(el));

  // Card artwork plays once, starting when it is first seen. Switching it on and off restyled hundreds of elements while scrolling.
  const loops = new IntersectionObserver((entries) => entries.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    loops.unobserve(target);
    target.classList.remove('fx-idle');
  }));
  document.querySelectorAll('.card-art, .lm-stage').forEach((el) => { el.classList.add('fx-idle'); loops.observe(el); });

  // Scrolled down, the header is out of sight: its line and pill must not fly in from there. See page-motion.css.
  ['pageswap', 'pagereveal'].forEach((when) => addEventListener(when, () => document.documentElement.classList.toggle('vt-deep', scrollY > 40)));

  // Name only the pressed card, so no other card flies in from off screen on the next page.
  let named = [];
  addEventListener('click', (e) => {
    const card = e.target.closest('a[href*="/projects/"]');
    if (!card) return;
    named.forEach((el) => { el.style.viewTransitionName = ''; });
    named = [['h2, h3', 'case-title'], ['.priority-screenshot img, .carousel-visual img, .lm-stage', 'case-shot']].flatMap(([part, name]) => {
      const el = card.querySelector(part);
      if (!el) return [];
      el.style.viewTransitionName = name;
      if (name === 'case-title') el.style.width = 'fit-content'; // same shape as the h1, so the text scales cleanly
      return [el];
    });
  });

  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    // Cards passing under a resting mouse ran every hover effect mid-scroll, which kept the graphics chip busy.
    // A clear sheet takes the mouse while the page moves; a click on it goes to what is underneath.
    const sheet = Object.assign(document.createElement('div'), { hidden: true });
    sheet.style.cssText = 'position:fixed;inset:0;z-index:70';
    document.body.append(sheet);
    let rest;
    addEventListener('scroll', () => {
      if (sheet.hidden) sheet.hidden = false;
      clearTimeout(rest);
      rest = setTimeout(() => { sheet.hidden = true; }, 140);
    }, { passive: true });
    addEventListener('pointermove', (e) => { if (e.movementX || e.movementY) sheet.hidden = true; }, { passive: true });
    sheet.addEventListener('click', (e) => {
      sheet.hidden = true;
      document.elementFromPoint(e.clientX, e.clientY)?.closest('a, button')?.click();
    });

    document.querySelectorAll('main .project').forEach((card) => {
      const glow = Object.assign(document.createElement('span'), { className: 'fx-glow' });
      glow.setAttribute('aria-hidden', 'true');
      card.append(glow);
      card.addEventListener('pointermove', (e) => {
        const box = card.getBoundingClientRect();
        glow.style.translate = `${e.clientX - box.left}px ${e.clientY - box.top}px`;
      }, { passive: true });
    });
  }
}

// Product captures are unreadably small on phones: press one to see it large.
const captures = document.querySelectorAll('main .product-shot img');
if (captures.length) {
  const ja = document.documentElement.lang === 'ja';
  const zoom = Object.assign(document.createElement('dialog'), { className: 'zoom' });
  zoom.innerHTML = `<form method="dialog"><button>${ja ? '閉じる' : 'Close'}</button></form><img alt="">`;
  document.body.append(zoom);
  zoom.addEventListener('click', (e) => { if (e.target === zoom) zoom.close(); });
  captures.forEach((img) => {
    const open = Object.assign(document.createElement('button'), { type: 'button', className: 'zoom-open' });
    open.setAttribute('aria-label', (ja ? '拡大: ' : 'Enlarge: ') + img.alt);
    img.replaceWith(open);
    open.append(img);
    open.addEventListener('click', () => {
      Object.assign(zoom.lastElementChild, { src: img.src, alt: img.alt });
      zoom.showModal();
    });
  });
}
