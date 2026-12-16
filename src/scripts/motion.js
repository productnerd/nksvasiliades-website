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

/* ── counters (start from zero when their block is revealed) ─ */
function countUp(el) {
  if (reduce || el.dataset.counted) return;
  el.dataset.counted = '1';
  const to = +el.dataset.count, w = +(el.dataset.pad || 0), suffix = el.dataset.suffix || '';
  const t0 = performance.now(), D = 1500;
  const step = (now) => {
    const k = Math.min(1, (now - t0) / D);
    el.textContent = pad(Math.round(to * (1 - (1 - k) ** 3)), w) + suffix;
    if (k < 1) requestAnimationFrame(step);
  };
  el.textContent = pad(0, w) + suffix;
  requestAnimationFrame(step);
}

/* ── scroll reveals ───────────────────────────────────────── */
function startReveals() {
  const targets = $$('[data-reveal], [data-lines]');
  const show = (el) => {
    el.classList.add('is-in');
    $$('[data-count]', el).forEach(countUp);
  };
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

/* ── header: solid after the top, hides on the way down, red progress seam ─ */
const head = $('[data-head]');
const bar = $('[data-progress]');
const parallaxEls = $$('[data-parallax]');
let lastY = scrollY, ticking = false;

function parallax() {
  if (reduce) return;
  const vh = innerHeight;
  for (const el of parallaxEls) {
    const r = el.parentElement.getBoundingClientRect();
    if (r.bottom < -200 || r.top > vh + 200) continue;
    const c = (r.top + r.height / 2 - vh / 2) / vh;
    el.style.transform = `translate3d(0, ${(c * -120 * +el.dataset.parallax).toFixed(1)}px, 0)`;
  }
}
function onScroll() {
  ticking = false;
  const y = scrollY;
  head.classList.toggle('is-solid', y > 8);
  if (!html.classList.contains('menu-open') && Math.abs(y - lastY) > 4) {
    head.classList.toggle('is-hidden', y > lastY && y > 260);
    lastY = y;
  }
  const max = html.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max).toFixed(4) : 0})`;
  parallax();
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
addEventListener('resize', onScroll, { passive: true });
onScroll();

/* ── mobile drawer ────────────────────────────────────────── */
const burger = $('[data-burger]');
const setMenu = (open) => {
  html.classList.toggle('menu-open', open);
  burger.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
  if (open) head.classList.remove('is-hidden');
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

/* ── product list: a preview that follows the cursor ──────── */
const plist = $('[data-plist]'), box = $('[data-preview-box]');
if (plist && box && !reduce && matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const frames = $$('.img', box);
  let x = 0, y = 0, tx = 0, ty = 0, raf = 0;
  const aim = (e) => {
    const w = box.offsetWidth, h = box.offsetHeight;
    tx = e.clientX + 32 + w > innerWidth ? e.clientX - 32 - w : e.clientX + 32;
    ty = Math.max(8, Math.min(innerHeight - h - 8, e.clientY - h / 2));
  };
  const loop = () => {
    x += (tx - x) * 0.18; y += (ty - y) * 0.18;
    box.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.4 ? requestAnimationFrame(loop) : 0;
  };
  plist.addEventListener('pointerenter', (e) => { aim(e); x = tx; y = ty; loop(); box.classList.add('is-on'); });
  plist.addEventListener('pointerleave', () => box.classList.remove('is-on'));
  plist.addEventListener('pointermove', (e) => { aim(e); if (!raf) raf = requestAnimationFrame(loop); });
  $$('[data-preview]', plist).forEach((a) => a.addEventListener('pointerenter', () => {
    frames.forEach((f, i) => f.classList.toggle('is-active', i === +a.dataset.preview));
  }));
}

/* ── marquees pause off screen ────────────────────────────── */
for (const m of $$('[data-marquee]')) {
  new IntersectionObserver(([e]) => m.classList.toggle('is-paused', !e.isIntersecting)).observe(m);
}

/* ── rails: previous / next buttons ───────────────────────── */
for (const rail of $$('[data-rail]')) {
  const track = $('[data-rail-track]', rail);
  const step = () => (track.firstElementChild?.getBoundingClientRect().width || 300) + 16;
  $('[data-rail-prev]', rail)?.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: reduce ? 'auto' : 'smooth' }));
  $('[data-rail-next]', rail)?.addEventListener('click', () => track.scrollBy({ left: step(), behavior: reduce ? 'auto' : 'smooth' }));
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
