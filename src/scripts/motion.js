// Motion and interaction for the whole site. Only opacity and transform are ever animated.
const html = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches || html.classList.contains('no-motion');
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const pad = (n, w = 2) => String(n).padStart(w, '0');

/* ── images fade in over their tinted placeholder ─────────── */
const loaded = (img) => img.closest('.img')?.classList.add('is-loaded');
for (const img of $$('.img img')) {
  if (img.complete && img.naturalWidth) loaded(img);
  else {
    img.addEventListener('load', () => loaded(img), { once: true });
    img.addEventListener('error', () => loaded(img), { once: true });
  }
}

/* ── scroll reveals ───────────────────────────────────────── */
function startReveals() {
  const targets = $$('[data-reveal], [data-lines]');
  const show = (el) => el.classList.add('is-in');
  if (reduce || !('IntersectionObserver' in window)) return targets.forEach((el) => el.classList.add('is-in'));
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { show(e.target); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -9% 0px', threshold: 0 });
  targets.forEach((el) => io.observe(el));
}

/* ── intro: first visit per session ───────────────────────── */
function runIntro() {
  const intro = $('[data-intro]');
  if (!intro || !html.classList.contains('intro-on')) return Promise.resolve();
  return new Promise((resolve) => {
    const count = $('[data-intro-count]', intro);
    const MIN = 1500, MAX = 3400, t0 = performance.now();
    let ready = false, leaving = false, shown = 0;
    html.style.overflow = 'hidden';
    const hero = $('main img[fetchpriority="high"]');
    const heroReady = hero && !hero.complete
      ? new Promise((r) => { hero.addEventListener('load', r, { once: true }); hero.addEventListener('error', r, { once: true }); })
      : null;
    Promise.all([document.fonts?.ready, heroReady]).then(() => { ready = true; });

    const leave = () => {
      if (leaving) return;
      leaving = true;
      count.textContent = '100';
      html.classList.add('intro-exit');
      html.style.overflow = '';
      try { sessionStorage.setItem('nks-intro', '1'); } catch {}
      setTimeout(resolve, 480); // the sheet starts to split here: let the page rise with it
      setTimeout(() => html.classList.remove('intro-on', 'intro-exit'), 1500);
    };
    const tick = (now) => {
      if (leaving) return;
      const t = now - t0;
      const goal = Math.min(t / MIN, ready ? 1 : 0.92);
      shown += (goal - shown) * 0.2;
      count.textContent = pad(Math.round(shown * 100), 3);
      if ((ready && t >= MIN && shown > 0.995) || t > MAX) return leave();
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    setTimeout(leave, MAX + 400); // in case animation frames are paused (background tab)
    intro.addEventListener('click', leave);
    addEventListener('keydown', leave, { once: true });
  });
}

runIntro().then(startReveals);

/* ── hero: a stack of prints; every few seconds the top one is lifted and tucked under ── */
const stack = $('[data-stack]');
if (stack) {
  const SLOTS = [[0, 0, -2], [20, -16, 3.5], [-18, -26, -5.5], [28, -36, 6.5], [-8, -44, -1.5], [14, -52, 2.5], [-22, -60, -4]]; // as in HeroStack.astro
  let order = $$('[data-print]', stack);
  const place = (el, k) => {
    const [x, y, r] = SLOTS[k];
    el.style.setProperty('--x', `${x}px`); el.style.setProperty('--y', `${y}px`);
    el.style.setProperty('--r', `${r}deg`); el.style.setProperty('--k', k);
    el.style.zIndex = String(order.length - k);
  };
  const cycle = () => {
    const top = order[0];
    top.classList.add('is-out');
    setTimeout(() => {
      order = [...order.slice(1), top];
      order.forEach(place);
      top.classList.remove('is-out');
    }, 650);
  };
  let timer = 0, onScreen = true;
  const run = () => {
    clearInterval(timer);
    if (!reduce && onScreen && !document.hidden && stack.classList.contains('is-dealt')) timer = setInterval(cycle, 5000);
  };
  new MutationObserver(() => {
    if (stack.classList.contains('is-in') && !stack.classList.contains('is-dealt')) {
      setTimeout(() => { stack.classList.add('is-dealt'); run(); }, 700 + 6 * 1300 + 2100); // after the last print lands
    }
  }).observe(stack, { attributes: true, attributeFilter: ['class'] });
  new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; run(); }).observe(stack);
  // a click flips to the next print straight away, then the slow shuffle carries on
  let busy = false;
  stack.addEventListener('click', () => {
    if (busy || !stack.classList.contains('is-dealt')) return;
    busy = true;
    cycle();
    run();
    setTimeout(() => { busy = false; }, 900);
  });
  document.addEventListener('visibilitychange', run);
}

/* ── typeface switcher (only shown while choosing a font) ── */
const tpick = $('[data-tpick]');
if (tpick) {
  const mark = () => {
    const cur = html.getAttribute('data-type') || 'literata';
    $$('[data-type-set]', tpick).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.typeSet === cur)));
  };
  tpick.addEventListener('click', (e) => {
    const b = e.target.closest('[data-type-set]');
    if (b) {
      const t = b.dataset.typeSet;
      if (t === 'literata') html.removeAttribute('data-type'); else html.setAttribute('data-type', t);
      try { sessionStorage.setItem('nks-type', t); } catch {}
      mark();
    }
    if (e.target.closest('[data-tpick-close]')) {
      html.classList.remove('picker-on');
      try { sessionStorage.removeItem('nks-picker'); } catch {}
    }
  });
  mark();
}

/* ── mobile drawer ────────────────────────────────────────── */
const burger = $('[data-burger]');
const setMenu = (open) => {
  html.classList.toggle('menu-open', open);
  burger.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
};
burger?.addEventListener('click', () => setMenu(!html.classList.contains('menu-open')));
$$('[data-drawer] a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && html.classList.contains('menu-open')) setMenu(false); });

$('[data-top]')?.addEventListener('click', (e) => {
  e.preventDefault();
  scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
});

/* ── lightbox for every [data-gallery] ────────────────────── */
const lb = $('[data-lb]');
if (lb) {
  const imgEl = $('[data-lb-img]', lb), countEl = $('[data-lb-count]', lb), capEl = $('[data-lb-cap]', lb), stage = $('[data-lb-stage]', lb);
  let list = [], idx = 0, label = '', swiped = false, x0 = null;
  const show = (i) => {
    idx = (i + list.length) % list.length;
    const b = list[idx], src = b.dataset.full;
    countEl.textContent = `${pad(idx + 1)} / ${pad(list.length)}`;
    capEl.textContent = label;
    imgEl.classList.add('is-swapping');
    const pre = new Image();
    pre.src = src;
    pre.decode().catch(() => {}).then(() => {
      if (list[idx] !== b) return;
      imgEl.src = src; imgEl.width = +b.dataset.w; imgEl.height = +b.dataset.h; imgEl.alt = `${label}, ${idx + 1}`;
      requestAnimationFrame(() => imgEl.classList.remove('is-swapping'));
    });
    for (const d of [1, -1]) new Image().src = list[(idx + d + list.length) % list.length].dataset.full;
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-gallery] [data-full]');
    if (!b) return;
    const g = b.closest('[data-gallery]');
    list = $$('[data-full]', g);
    label = g.dataset.label || '';
    imgEl.removeAttribute('src');
    lb.showModal();
    document.body.style.overflow = 'hidden';
    show(list.indexOf(b));
  });
  $('[data-lb-prev]', lb).addEventListener('click', () => show(idx - 1));
  $('[data-lb-next]', lb).addEventListener('click', () => show(idx + 1));
  $('[data-lb-close]', lb).addEventListener('click', () => lb.close());
  lb.addEventListener('close', () => { document.body.style.overflow = ''; list[idx]?.focus({ preventScroll: true }); });
  lb.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') show(idx + 1);
    if (e.key === 'ArrowLeft') show(idx - 1);
  });
  stage.addEventListener('pointerdown', (e) => { x0 = e.clientX; swiped = false; });
  stage.addEventListener('pointerup', (e) => {
    if (x0 === null) return;
    const dx = e.clientX - x0;
    x0 = null;
    if (Math.abs(dx) > 45) { swiped = true; show(idx + (dx < 0 ? 1 : -1)); }
  });
  lb.addEventListener('click', (e) => {
    if (swiped) { swiped = false; return; }
    if (e.target === lb || e.target === stage) lb.close();
  });
}

/* ── map: Google Maps loads only when asked (it sets cookies) ─ */
for (const m of $$('[data-map]')) {
  $('button', m)?.addEventListener('click', () => {
    const f = document.createElement('iframe');
    f.src = m.dataset.map;
    f.title = m.dataset.title;
    f.loading = 'lazy';
    f.referrerPolicy = 'no-referrer-when-downgrade';
    m.append(f);
    m.classList.add('is-live');
  });
}

/* ── contact form: opens the visitor's email app with the message ─ */
for (const form of $$('form[data-mailto]')) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const d = new FormData(form);
    const lines = [d.get('message'), '', d.get('name'), d.get('email'), d.get('phone')].filter((v, i) => v || i === 1);
    location.href = `mailto:${form.dataset.mailto}?subject=${encodeURIComponent(`${form.dataset.subject}: ${d.get('name')}`)}&body=${encodeURIComponent(lines.join('\n'))}`;
    form.classList.add('is-sent');
  });
}
