// LVO — The Art of Photography : animations et interactions.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { createLens } from './lens.src.js';

gsap.registerPlugin(ScrollTrigger);

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const range = (t, a, b) => clamp((t - a) / (b - a));
const root = document.documentElement;
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
const isMobile = () => innerWidth < 760;
if (RM) root.classList.add('rm');

/* ---------- Découpage des titres en lettres ---------- */
function split(el) {
  if (el.dataset.split) return $$('.c', el);
  el.dataset.split = '1';
  if (!el.hasAttribute('aria-label')) el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
  const walk = (node) => {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
          const w = document.createElement('span'); w.className = 'w'; w.setAttribute('aria-hidden', 'true');
          for (const ch of part) { const c = document.createElement('span'); c.className = 'c'; c.textContent = ch; w.appendChild(c); }
          frag.appendChild(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
    });
  };
  walk(el);
  return $$('.c', el);
}

/* ---------- Défilement fluide ---------- */
let lenis = null;
if (!RM) {
  lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  lenis.stop();
}
const scrollToTarget = (target) => {
  const el = typeof target === 'string' ? $(target) : target;
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: 0, duration: 1.6 });
  else el.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' });
};
$$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
  const id = a.getAttribute('href');
  if (id.length < 2 || !$(id)) return;
  e.preventDefault();
  closeMenu();
  scrollToTarget(id);
}));

/* ---------- Menu mobile ---------- */
const menuBtn = $('.menu-btn');
const menu = $('.menu');
function closeMenu() { if (!menu) return; root.classList.remove('menu-open'); menuBtn?.setAttribute('aria-expanded', 'false'); }
menuBtn?.addEventListener('click', () => {
  const open = !root.classList.contains('menu-open');
  root.classList.toggle('menu-open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  if (open) gsap.fromTo($$('.menu a'), { yPercent: 110 }, { yPercent: 0, stagger: 0.05, duration: 0.7, ease: 'power4.out' });
});
addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });

/* ---------- Scène 3D ---------- */
const canvas = $('.lens-canvas');
let lens = null;
if (canvas) {
  try { lens = createLens(canvas, { mobile: isMobile() }); } catch (e) { lens = null; }
}
if (!lens) root.classList.add('no-webgl');
const fnumEl = $('[data-fnum]');
const focusEl = $('[data-focus]');

/* ---------- Curseur ---------- */
if (FINE && !RM) {
  const cur = $('.cursor');
  const label = $('.cursor-label', cur);
  const pos = { x: innerWidth / 2, y: innerHeight / 2 }, sm = { ...pos };
  root.classList.add('has-cursor');
  addEventListener('pointermove', (e) => { pos.x = e.clientX; pos.y = e.clientY; cur.classList.add('on'); });
  document.addEventListener('pointerleave', () => cur.classList.remove('on'));
  gsap.ticker.add(() => {
    sm.x += (pos.x - sm.x) * 0.2; sm.y += (pos.y - sm.y) * 0.2;
    cur.style.transform = `translate3d(${sm.x}px, ${sm.y}px, 0)`;
  });
  document.addEventListener('pointerover', (e) => {
    const v = e.target.closest('[data-cursor]');
    const l = e.target.closest('a, button, input, textarea, label, summary');
    cur.classList.toggle('is-view', !!v);
    cur.classList.toggle('is-link', !v && !!l);
    label.textContent = v ? (v.dataset.cursor || 'Voir') : '';
  });
}

/* ---------- Souris → scène 3D ---------- */
addEventListener('pointermove', (e) => {
  if (!lens) return;
  lens.setPointer((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1);
}, { passive: true });

/* ---------- Diaphragme dessiné (intro et fin de page) ---------- */
function drawIris(cv, r, rot, color = '#060606', line = 'rgba(200,204,212,.22)') {
  const g = cv.getContext('2d');
  const w = cv.width, h = cv.height, cx = w / 2, cy = h / 2;
  g.clearRect(0, 0, w, h);
  g.fillStyle = color; g.fillRect(0, 0, w, h);
  if (r <= 0) return;
  const N = 9, vR = r / Math.cos(Math.PI / N);
  const v = [];
  for (let i = 0; i < N; i++) { const a = rot + i * 2 * Math.PI / N; v.push([cx + Math.cos(a) * vR, cy + Math.sin(a) * vR]); }
  g.save(); g.globalCompositeOperation = 'destination-out';
  g.beginPath(); v.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); g.restore();
  g.strokeStyle = line; g.lineWidth = Math.max(1, w / 900);
  const far = Math.hypot(w, h);
  for (let i = 0; i < N; i++) {
    const a = v[i], b = v[(i + 1) % N];
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1;
    g.beginPath(); g.moveTo(b[0], b[1]); g.lineTo(b[0] + dx / l * far, b[1] + dy / l * far); g.stroke();
  }
}
function fitCanvas(cv) {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  cv.width = Math.round(innerWidth * dpr); cv.height = Math.round(innerHeight * dpr);
}

/* ---------- Intro ---------- */
const loader = $('.loader');
const heroTitle = $('.hero-title');
const heroChars = heroTitle ? split(heroTitle) : [];

function introHero() {
  root.classList.remove('is-loading');
  lenis?.start();
  if (RM) return;
  gsap.from(heroChars, { yPercent: 115, duration: 1.3, stagger: 0.028, ease: 'power4.out' });
  gsap.from('.hero-meta > *, .hud-in', { opacity: 0, y: 16, duration: 1, stagger: 0.06, delay: 0.35, ease: 'power3.out' });
}

function runIntro() {
  if (!loader || RM) { loader?.remove(); introHero(); if (!RM) lens?.start(); return; }
  const letters = $$('.loader-word span', loader);
  const count = $('.loader-count', loader);
  const cv = $('.loader-iris', loader);
  fitCanvas(cv);
  const state = { n: 0, r: 0, rot: 0 };
  const ready = Promise.all([
    document.fonts ? document.fonts.ready : Promise.resolve(),
    new Promise((res) => setTimeout(res, 900))
  ]);
  const tl = gsap.timeline();
  tl.from(letters, { yPercent: 120, duration: 0.9, stagger: 0.09, ease: 'power4.out' }, 0)
    .from('.loader-tag, .loader-note', { opacity: 0, y: 10, duration: 0.6, stagger: 0.1 }, 0.35)
    .to(state, { n: 86, duration: 1.0, ease: 'power2.inOut', onUpdate: () => { count.textContent = String(Math.round(state.n)).padStart(3, '0'); } }, 0);
  ready.then(() => {
    lens?.start();
    tl.to(state, { n: 100, duration: 0.35, ease: 'power1.out', onUpdate: () => { count.textContent = String(Math.round(state.n)).padStart(3, '0'); } })
      .to(letters, { yPercent: -120, duration: 0.6, stagger: 0.05, ease: 'power3.in' }, '>-0.05')
      .to('.loader-tag, .loader-note, .loader-count', { opacity: 0, duration: 0.3 }, '<')
      .set('.loader-bg', { opacity: 0 })
      .to(state, {
        r: Math.hypot(innerWidth, innerHeight) * (devicePixelRatio > 1 ? Math.min(devicePixelRatio, 2) : 1) * 0.62,
        rot: 1.6, duration: 1.15, ease: 'power3.inOut',
        onStart: introHero,
        onUpdate: () => drawIris(cv, state.r, state.rot)
      }, '>-0.1')
      .add(() => loader.remove());
  });
  drawIris(cv, 0, 0);
}

/* ---------- Héros : approche, traversée de l'objectif, tunnel ---------- */
function heroTimeline() {
  const hero = $('.hero');
  const stage = $('.hero-stage');
  if (!hero || RM) {
    $('.portal')?.classList.add('static');
    return;
  }
  const tunnelItems = $$('.tunnel-item');
  const portal = $('.portal');
  const flash = $('.flash');
  const fallback = $('.hero-fallback');
  const P = 1000; // perspective (px)
  const items = tunnelItems.map((el, i) => ({ el, z: -650 - i * 560, x: +el.dataset.x, y: +el.dataset.y }));
  const travel = 650 + (items.length - 1) * 560 + 900;
  const focusSteps = ['∞', '10 m', '5 m', '3 m', '2 m', '1.2 m', '0.8 m', '0.45 m'];

  const st = { p: 0 };
  function apply() {
    const p = st.p;
    // 1) scène 3D : 0 → 0,62 de la timeline
    const t3 = range(p, 0, 0.6);
    if (lens) {
      lens.setProgress(t3);
      if (fnumEl) fnumEl.textContent = lens.fstop;
    } else if (fallback) {
      const s = 1 + Math.pow(range(p, 0, 0.55), 2.2) * 9;
      fallback.style.transform = `scale(${s})`;
      fallback.style.opacity = String(1 - range(p, 0.45, 0.56));
    }
    if (focusEl) focusEl.textContent = focusSteps[Math.min(focusSteps.length - 1, Math.floor(range(p, 0, 0.5) * focusSteps.length))];
    canvas && (canvas.style.opacity = String(1 - range(p, 0.55, 0.6)));
    if (lens) { p > 0.63 ? lens.stop() : lens.start(); }

    // 2) éclair du capteur + ouverture du portail (cercle)
    const fl = range(p, 0.5, 0.56) * (1 - range(p, 0.56, 0.63));
    flash.style.opacity = String(fl * 0.75);
    const pr = range(p, 0.54, 0.66);
    portal.style.clipPath = `circle(${(Math.pow(pr, 1.6) * 75).toFixed(2)}% at 50% 50%)`;
    portal.style.visibility = pr > 0 ? 'visible' : 'hidden';

    // 3) tunnel de photos
    const tp = range(p, 0.55, 1);
    const travelZ = tp * travel;
    for (const it of items) {
      const z = it.z + travelZ;
      const d = P - z; // distance à l'œil
      const fadeIn = clamp((5200 - d) / 1600);
      const fadeOut = clamp((d - 140) / 420);
      const o = fadeIn * fadeOut;
      it.el.style.opacity = o.toFixed(3);
      it.el.style.visibility = o > 0.01 ? 'visible' : 'hidden';
      it.el.style.transform = `translate(-50%, -50%) translate3d(${it.x}vw, ${it.y}vh, ${z.toFixed(1)}px)`;
    }
    const tt = range(p, 0.84, 0.97);
    gsap.set('.portal-title', { opacity: tt, scale: 0.86 + tt * 0.14, filter: `blur(${(1 - tt) * 12}px)` });
    gsap.set('.portal-cue', { opacity: range(p, 0.95, 1) });
  }

  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: hero, start: 'top top',
      end: () => '+=' + Math.round(innerHeight * (isMobile() ? 6 : 7)),
      scrub: 0.9, pin: stage, anticipatePin: 1, invalidateOnRefresh: true
    }
  });
  tl.to(st, { p: 1, duration: 1, onUpdate: apply }, 0)
    .to('.hero-title .l1', { yPercent: -60, opacity: 0, duration: 0.2, ease: 'power2.in' }, 0.02)
    .to('.hero-title .l2', { yPercent: 60, opacity: 0, duration: 0.2, ease: 'power2.in' }, 0.02)
    .to('.hero-meta, .scroll-cue', { opacity: 0, y: 20, duration: 0.1 }, 0)
    .to('.hud', { opacity: 0, duration: 0.06 }, 0.56)
    .to('.hero-bg', { opacity: 0, duration: 0.1 }, 0.5);
  apply();
}

/* ---------- Manifeste : mots qui s'allument ---------- */
function manifesto() {
  const el = $('.manifesto-text');
  if (!el) return;
  const words = [];
  [...el.childNodes].forEach((n) => {
    if (n.nodeType === 3) {
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
        const s = document.createElement('span'); s.className = 'mw'; s.textContent = part; words.push(s); frag.appendChild(s);
      });
      n.replaceWith(frag);
    } else if (n.nodeType === 1) { n.classList.add('mw'); words.push(n); }
  });
  if (RM) return;
  gsap.fromTo(words, { opacity: 0.14 }, {
    opacity: 1, stagger: 0.08, ease: 'none',
    scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true }
  });
  $$('.pill', el).forEach((p) => gsap.from(p, { width: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: p, start: 'top 85%' } }));
}

/* ---------- Titres de section ---------- */
function titles() {
  $$('[data-split]').forEach((el) => {
    const chars = split(el);
    if (RM) return;
    gsap.from(chars, {
      yPercent: 115, duration: 1.1, stagger: 0.018, ease: 'power4.out',
      scrollTrigger: { trigger: el, start: 'top 88%' }
    });
  });
  if (RM) return;
  $$('[data-fade]').forEach((el) => gsap.from(el, { opacity: 0, y: 40, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } }));
}

/* ---------- Photos : rideau + parallaxe ---------- */
function photos() {
  if (RM) return;
  $$('[data-reveal]').forEach((fig) => {
    const img = $('img', fig);
    gsap.fromTo(fig, { clipPath: 'inset(100% 0% 0% 0%)' }, {
      clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'power4.inOut',
      scrollTrigger: { trigger: fig, start: 'top 92%' }
    });
    if (img) {
      gsap.fromTo(img, { scale: 1.28 }, { scale: 1.08, duration: 1.8, ease: 'power3.out', scrollTrigger: { trigger: fig, start: 'top 92%' } });
      gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: fig, start: 'top bottom', end: 'bottom top', scrub: true } });
    }
  });
  $$('[data-speed]').forEach((el) => {
    const s = parseFloat(el.dataset.speed);
    gsap.fromTo(el, { y: s * 120 }, { y: -s * 120, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}

/* ---------- Bande de grosses lettres ---------- */
function band() {
  if (RM) return;
  $$('.band-row').forEach((row, i) => {
    gsap.fromTo(row, { xPercent: i % 2 ? -32 : 0 }, {
      xPercent: i % 2 ? 0 : -32, ease: 'none',
      scrollTrigger: { trigger: '.band', start: 'top bottom', end: 'bottom top', scrub: true }
    });
  });
}

/* ---------- Planche-contact horizontale ---------- */
function film() {
  const sec = $('.film');
  const strip = $('.film-track');
  if (!sec || !strip) return;
  const prev = $('.film-prev'), next = $('.film-next');
  const scroller = $('.film-scroller');
  const step = () => Math.min(scroller.clientWidth * 0.8, 520);
  prev?.addEventListener('click', () => scroller.scrollBy({ left: -step(), behavior: 'smooth' }));
  next?.addEventListener('click', () => scroller.scrollBy({ left: step(), behavior: 'smooth' }));
  scroller.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); scroller.scrollBy({ left: step(), behavior: 'smooth' }); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); scroller.scrollBy({ left: -step(), behavior: 'smooth' }); }
  });
  if (RM) return;
  const mm = gsap.matchMedia();
  mm.add('(min-width: 900px)', () => {
    sec.classList.add('is-pinned');
    const dist = () => strip.scrollWidth - innerWidth + 80;
    const tw = gsap.to(strip, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: { trigger: sec, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.8, invalidateOnRefresh: true }
    });
    gsap.from($$('.frame', strip), { x: 160, opacity: 0, stagger: 0.08, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: sec, start: 'top 70%' } });
    gsap.fromTo($$('.frame-ph img', strip), { xPercent: -5, scale: 1.12 }, { xPercent: 5, scale: 1.12, ease: 'none', scrollTrigger: { trigger: sec, start: 'top top', end: () => '+=' + dist(), scrub: true } });
    return () => sec.classList.remove('is-pinned');
  });
  mm.add('(max-width: 899px)', () => {
    gsap.from($$('.frame', strip), { x: 120, opacity: 0, stagger: 0.1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: sec, start: 'top 75%' } });
  });
}

/* ---------- Services : bague de diaphragme + image qui suit ---------- */
function services() {
  const rows = $$('.svc');
  if (!rows.length) return;
  const dial = $('.dial-ring');
  const num = $('.dial-num');
  const nameEl = $('.dial-name');
  const setActive = (i) => {
    rows.forEach((r, k) => r.classList.toggle('active', k === i));
    if (num) num.textContent = String(i + 1).padStart(2, '0');
    if (nameEl) nameEl.textContent = rows[i].dataset.short || '';
    if (dial && !RM) gsap.to(dial, { rotate: -i * 40, duration: 1.1, ease: 'power3.out' });
  };
  rows.forEach((r, i) => ScrollTrigger.create({ trigger: r, start: 'top 58%', end: 'bottom 58%', onToggle: (s) => s.isActive && setActive(i) }));
  setActive(0);

  if (!FINE || RM) return;
  const float = $('.svc-float');
  const fimg = $('img', float);
  const xTo = gsap.quickTo(float, 'x', { duration: 0.55, ease: 'power3' });
  const yTo = gsap.quickTo(float, 'y', { duration: 0.55, ease: 'power3' });
  const list = $('.svc-list');
  list.addEventListener('pointermove', (e) => { xTo(e.clientX); yTo(e.clientY); });
  rows.forEach((r) => {
    r.addEventListener('pointerenter', () => {
      if (fimg.getAttribute('src') !== r.dataset.img) fimg.src = r.dataset.img;
      gsap.to(float, { opacity: 1, scale: 1, rotate: gsap.utils.random(-4, 4), duration: 0.45, ease: 'power3.out' });
    });
  });
  list.addEventListener('pointerleave', () => gsap.to(float, { opacity: 0, scale: 0.7, duration: 0.35 }));
}

/* ---------- Artistes : pages de magazine empilées ---------- */
function artists() {
  const spreads = $$('.spread');
  if (RM || !spreads.length) return;
  spreads.forEach((s, i) => {
    const next = spreads[i + 1];
    if (next) {
      gsap.to($('.spread-inner', s), {
        scale: 0.9, filter: 'brightness(0.35)', ease: 'none',
        scrollTrigger: { trigger: next, start: 'top bottom', end: 'top top', scrub: true }
      });
    }
    const name = $('.spread-name', s);
    const chars = split(name);
    gsap.from(chars, { yPercent: 115, duration: 1.1, stagger: 0.025, ease: 'power4.out', scrollTrigger: { trigger: s, start: 'top 55%' } });
    gsap.fromTo($('.spread-photo', s), { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'power4.inOut', scrollTrigger: { trigger: s, start: 'top 70%' } });
    gsap.fromTo($('.spread-photo img', s), { scale: 1.3 }, { scale: 1, duration: 2, ease: 'power3.out', scrollTrigger: { trigger: s, start: 'top 70%' } });
    gsap.from($$('.spread-meta > *', s), { opacity: 0, y: 24, stagger: 0.07, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: s, start: 'top 50%' } });
  });
}

/* ---------- Dernière image : diaphragme qui s'ouvre sur la photo ---------- */
function lastFrame() {
  const foot = $('.last-frame');
  if (!foot) return;
  const chars = split($('.lf-title'));
  if (RM) return;
  const cv = $('.lf-iris');
  const st = { r: 0 };
  const draw = () => { fitCanvas(cv); drawIris(cv, st.r * Math.hypot(cv.width, cv.height) * 0.55, st.r * 2.4, '#050505', 'rgba(200,204,212,.16)'); };
  ScrollTrigger.create({
    trigger: foot, start: 'top bottom', end: 'top 10%', scrub: true,
    onUpdate: (s) => { st.r = s.progress; draw(); }, onRefresh: draw
  });
  gsap.fromTo('.lf-bg img', { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: foot, start: 'top bottom', end: 'top top', scrub: true } });
  gsap.from(chars, { yPercent: 115, duration: 1.2, stagger: 0.02, ease: 'power4.out', scrollTrigger: { trigger: '.lf-title', start: 'top 85%' } });
}

/* ---------- Ligne de lumière qui suit la page ---------- */
function lightLine() {
  const wrap = $('.after');
  const svg = $('.trail', wrap);
  if (!wrap || !svg) return;
  const path = $('path', svg);
  const build = () => {
    const w = wrap.clientWidth, h = wrap.scrollHeight;
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    svg.style.height = h + 'px';
    const n = Math.max(4, Math.round(h / 900));
    let d = `M ${w * 0.92} 0`;
    for (let i = 1; i <= n; i++) {
      const y0 = (i - 1) / n * h, y1 = i / n * h;
      const x = i % 2 ? w * 0.06 : w * 0.94;
      const px = i % 2 ? w * 0.94 : w * 0.06;
      d += ` C ${px} ${y0 + (y1 - y0) * 0.55}, ${x} ${y0 + (y1 - y0) * 0.45}, ${x} ${y1}`;
    }
    path.setAttribute('d', d);
  };
  build();
  ScrollTrigger.addEventListener('refreshInit', build);
  if (RM) { path.style.strokeDashoffset = 0; return; }
  gsap.fromTo(path, { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: wrap, start: 'top 70%', end: 'bottom bottom', scrub: true } });
}

/* ---------- Barre de progression + compteur d'images ---------- */
function progress() {
  const bar = $('.progress span');
  const frame = $('[data-frame]');
  ScrollTrigger.create({
    start: 0, end: 'max',
    onUpdate: (s) => {
      if (bar) bar.style.transform = `scaleX(${s.progress})`;
      if (frame) frame.textContent = String(Math.round(s.progress * 36)).padStart(2, '0');
    }
  });
  const hdr = $('.hdr');
  ScrollTrigger.create({ start: 'top -40', end: 'max', onUpdate: (s) => hdr.classList.toggle('scrolled', s.scroll() > 40) });
  const sticky = $('.m-cta');
  if (sticky) ScrollTrigger.create({ trigger: '.manifesto', start: 'top bottom', endTrigger: '#contact', end: 'top 60%', toggleClass: { targets: sticky, className: 'show' } });
}

/* ---------- Visionneuse plein écran ---------- */
function lightbox() {
  const lb = $('.lightbox');
  if (!lb) return;
  const all = $$('[data-lb]');
  const img = $('.lb-img', lb), cap = $('.lb-cap', lb), idx = $('.lb-idx', lb);
  let cur = 0, open = false, lastFocus = null, sx = 0;
  const unique = [];
  const seen = new Map();
  all.forEach((el) => {
    const k = el.dataset.lb;
    if (!seen.has(k)) { seen.set(k, unique.length); unique.push(el); }
  });
  const show = (i, dir = 0) => {
    cur = (i + unique.length) % unique.length;
    const el = unique[cur];
    const doSwap = () => {
      img.src = el.dataset.lb; img.alt = el.dataset.alt || '';
      cap.innerHTML = el.dataset.cap || '';
      idx.textContent = `${String(cur + 1).padStart(2, '0')} / ${String(unique.length).padStart(2, '0')}`;
    };
    if (!dir || RM) { doSwap(); return; }
    gsap.to(img, { opacity: 0, x: -dir * 60, duration: 0.25, ease: 'power2.in', onComplete: () => {
      doSwap();
      const go = () => gsap.fromTo(img, { opacity: 0, x: dir * 60 }, { opacity: 1, x: 0, duration: 0.5, ease: 'power3.out' });
      img.complete ? go() : img.addEventListener('load', go, { once: true });
    } });
  };
  const openAt = (el) => {
    lastFocus = document.activeElement;
    open = true;
    show(seen.get(el.dataset.lb));
    lb.hidden = false;
    lenis?.stop();
    root.classList.add('lb-open');
    if (!RM) {
      gsap.fromTo(lb, { opacity: 0 }, { opacity: 1, duration: 0.35 });
      gsap.fromTo(img, { clipPath: 'inset(12% 12% 12% 12%)', scale: 0.92, opacity: 0 }, { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, opacity: 1, duration: 0.9, ease: 'power4.out' });
    }
    $('.lb-close', lb).focus();
  };
  const close = () => {
    if (!open) return;
    open = false;
    const done = () => { lb.hidden = true; root.classList.remove('lb-open'); lenis?.start(); lastFocus?.focus?.(); };
    RM ? done() : gsap.to(lb, { opacity: 0, duration: 0.3, onComplete: done });
  };
  all.forEach((el) => {
    el.addEventListener('click', (e) => { e.preventDefault(); openAt(el); });
    if (el.tagName !== 'A' && el.tagName !== 'BUTTON') {
      el.setAttribute('tabindex', '0'); el.setAttribute('role', 'button');
      el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openAt(el); } });
    }
  });
  $$('[data-lb-open]').forEach((b) => b.addEventListener('click', () => { const t = $(`[data-lb="${b.dataset.lbOpen}"]`); t && openAt(t); }));
  $('.lb-close', lb).addEventListener('click', close);
  $('.lb-prev', lb).addEventListener('click', () => show(cur - 1, -1));
  $('.lb-next', lb).addEventListener('click', () => show(cur + 1, 1));
  lb.addEventListener('click', (e) => { if (e.target === lb || e.target.classList.contains('lb-stage')) close(); });
  addEventListener('keydown', (e) => {
    if (!open) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') show(cur + 1, 1);
    if (e.key === 'ArrowLeft') show(cur - 1, -1);
    if (e.key === 'Tab') { // garder le focus dans la visionneuse
      const f = $$('button', lb); const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  lb.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', (e) => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1); });
}

/* ---------- Formulaire : ouvre le courriel pré-rempli ---------- */
function form() {
  const f = $('.contact-form');
  if (!f) return;
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    const bad = $$('input[required], textarea[required]', f).filter((i) => !i.checkValidity());
    $$('.field', f).forEach((x) => x.classList.remove('err'));
    if (bad.length) { bad.forEach((i) => i.closest('.field').classList.add('err')); bad[0].focus(); return; }
    const d = new FormData(f);
    const body = `Nom : ${d.get('nom')}\nCourriel : ${d.get('courriel')}\nPortfolio / Instagram : ${d.get('lien') || '—'}\n\n${d.get('message') || ''}`;
    const btn = $('button[type=submit]', f);
    btn.disabled = true;
    $('.form-ok', f).hidden = false;
    location.href = `mailto:${f.dataset.to}?subject=${encodeURIComponent('Projet de site — ' + d.get('nom'))}&body=${encodeURIComponent(body)}`;
    setTimeout(() => { btn.disabled = false; }, 4000);
  });
}

/* ---------- Démarrage ---------- */
function init() {
  heroTimeline();
  manifesto();
  titles();
  photos();
  band();
  film();
  services();
  artists();
  lastFrame();
  lightLine();
  progress();
  lightbox();
  form();
  runIntro();
  let rw = innerWidth;
  addEventListener('resize', () => {
    lens?.resize();
    if (Math.abs(innerWidth - rw) > 40) { rw = innerWidth; ScrollTrigger.refresh(); }
  });
  // les images qui finissent de charger peuvent changer les hauteurs
  addEventListener('load', () => ScrollTrigger.refresh());
}
init();
