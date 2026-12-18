// Couche d'animations supplémentaires (s'ajoute à app.js sans le modifier)
const gsap = window.gsap, ScrollTrigger = window.ScrollTrigger, SplitText = window.SplitText;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const MOBILE = matchMedia('(max-width: 860px)').matches;
const FINE = matchMedia('(pointer: fine)').matches && !MOBILE;
const rnd = (a, b) => a + Math.random() * (b - a);

/* ---------- 1. Curseur bulle + traînée de bulles ---------- */
function cursor() {
  if (!FINE || RM) return;
  const ring = document.createElement('div'); ring.className = 'cur'; ring.innerHTML = '<span></span>';
  const dot = document.createElement('div'); dot.className = 'cur-dot';
  document.body.append(ring, dot);
  const label = ring.querySelector('span');
  const rx = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3' }), ry = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3' });
  const dx = gsap.quickTo(dot, 'x', { duration: 0.08 }), dy = gsap.quickTo(dot, 'y', { duration: 0.08 });
  let lx = 0, ly = 0, lastT = 0, live = 0;
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    ring.classList.add('on'); dot.classList.add('on');
    rx(e.clientX); ry(e.clientY); dx(e.clientX); dy(e.clientY);
    const now = performance.now(), d = Math.hypot(e.clientX - lx, e.clientY - ly);
    if (d > 26 && now - lastT > 45 && live < 22) {
      lastT = now; lx = e.clientX; ly = e.clientY; live++;
      const b = document.createElement('i'); b.className = 'tb';
      const s = rnd(6, 16);
      Object.assign(b.style, { width: s + 'px', height: s + 'px', left: (e.clientX - s / 2) + 'px', top: (e.clientY - s / 2) + 'px' });
      document.body.appendChild(b);
      gsap.fromTo(b, { scale: 0.3, opacity: 0.9 }, { scale: 1, y: -rnd(40, 90), x: rnd(-20, 20), opacity: 0, duration: rnd(0.9, 1.5), ease: 'power1.out', onComplete: () => { b.remove(); live--; } });
    }
  }, { passive: true });
  document.addEventListener('mouseleave', () => { ring.classList.remove('on'); dot.classList.remove('on'); });
  const set = (cls, txt) => { ring.classList.remove('big', 'lab'); if (cls) ring.classList.add(cls); label.textContent = txt || ''; };
  document.addEventListener('pointerover', e => {
    const t = e.target;
    if (t.closest('#cmp')) set('lab', 'Glisser');
    else if (t.closest('.svc:not(.end)')) set('lab', 'Défiler');
    else if (t.closest('a,button,label,.qa,input,textarea')) set('big');
    else if (t.closest('.gcard,.tile,.rcard,.stat')) set('big');
    else set();
  });
}

/* ---------- 2. Éclaboussure d'eau au clic / au toucher ---------- */
function ripples() {
  if (RM) return;
  addEventListener('pointerdown', e => {
    const r = document.createElement('div'); r.className = 'rip';
    gsap.set(r, { x: e.clientX, y: e.clientY });
    document.body.appendChild(r);
    gsap.fromTo(r, { scale: 0.4, opacity: 1 }, { scale: 6, opacity: 0, duration: 0.7, ease: 'power2.out', onComplete: () => r.remove() });
    for (let i = 0; i < 7; i++) {
      const d = document.createElement('div'); d.className = 'drp';
      document.body.appendChild(d);
      const a = rnd(-Math.PI * 0.95, -Math.PI * 0.05), v = rnd(40, 95);
      gsap.set(d, { x: e.clientX, y: e.clientY, rotation: a * 57.3 + 90 });
      gsap.timeline({ onComplete: () => d.remove() })
        .to(d, { x: e.clientX + Math.cos(a) * v, duration: 0.6, ease: 'power1.out' }, 0)
        .to(d, { y: e.clientY + Math.sin(a) * v, duration: 0.3, ease: 'power2.out' }, 0)
        .to(d, { y: '+=' + rnd(40, 70), duration: 0.35, ease: 'power2.in' }, 0.3)
        .to(d, { opacity: 0, scale: 0.4, duration: 0.2 }, 0.45);
    }
  }, { passive: true });
}

/* ---------- 3. Accueil : bulles de savon, parallaxe, sortie floue ---------- */
function hero() {
  const h = $('#hero');
  if (!RM) {
    const box = document.createElement('div'); box.className = 'hbubbles'; box.setAttribute('aria-hidden', 'true');
    h.insertBefore(box, $('.scrim', h));
    const n = MOBILE ? 7 : 14;
    for (let i = 0; i < n; i++) {
      const b = document.createElement('i'), s = rnd(14, MOBILE ? 50 : 80);
      Object.assign(b.style, { width: s + 'px', height: s + 'px', left: rnd(0, 100) + '%' });
      box.appendChild(b);
      const H = innerHeight + 240, dur = rnd(7, 14);
      const tl = gsap.timeline({ repeat: -1 });
      tl.fromTo(b, { y: 0, opacity: 0 }, { y: -H, duration: dur, ease: 'none' }, 0)
        .to(b, { opacity: rnd(0.5, 0.95), duration: 1 }, 0)
        .to(b, { x: rnd(-60, 60), duration: dur / 2, ease: 'sine.inOut', yoyo: true, repeat: 1 }, 0)
        .to(b, { scaleX: 1.08, scaleY: 0.93, duration: 0.6, yoyo: true, repeat: Math.floor(dur / 0.6), ease: 'sine.inOut' }, 0)
        // éclate en haut
        .to(b, { scale: 1.5, opacity: 0, duration: 0.25, ease: 'power2.out' }, dur * rnd(0.6, 0.95));
      tl.totalTime(rnd(0, dur));
    }
  }
  // le texte de l'accueil suit légèrement la souris
  if (FINE && !RM) {
    const h1 = $('.hero h1'), meta = $('.hero-meta');
    const qx = gsap.quickTo(h1, 'x', { duration: 1, ease: 'power3' }), qy = gsap.quickTo(h1, 'y', { duration: 1, ease: 'power3' });
    const mx = gsap.quickTo(meta, 'x', { duration: 1.2, ease: 'power3' }), my = gsap.quickTo(meta, 'y', { duration: 1.2, ease: 'power3' });
    h.addEventListener('pointermove', e => { const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5; qx(x * -18); qy(y * -10); mx(x * 22); my(y * 14); });
  }
  // en défilant : le contenu monte, devient flou et s'efface
  gsap.to('.hero-c', { yPercent: -14, autoAlpha: 0, filter: 'blur(8px)', ease: 'none', scrollTrigger: { trigger: h, start: 'top top', end: 'bottom 25%', scrub: true } });
  gsap.to('.hero-meta', { yPercent: -40, autoAlpha: 0, ease: 'none', scrollTrigger: { trigger: h, start: 'top top', end: 'bottom 40%', scrub: true } });
}

/* ---------- 4. Nav qui se cache en descendant et revient en montant ---------- */
function nav() {
  const n = $('#nav');
  const show = gsap.quickTo(n, 'yPercent', { duration: 0.45, ease: 'power3.out' });
  ScrollTrigger.create({ start: () => innerHeight * 0.9, end: 'max',
    onUpdate: self => show(self.direction === 1 && self.scroll() > innerHeight * 0.9 ? -110 : 0),
    onLeaveBack: () => show(0) });
}

/* ---------- 5. Bandeau défilant : étoiles qui tournent + penche avec la vitesse ---------- */
function marquee() {
  if (!RM) gsap.to('.marquee .seg i', { rotation: 360, duration: 3, ease: 'none', repeat: -1 });
  const sk = gsap.quickTo('#mq', 'skewX', { duration: 0.5, ease: 'power3' });
  ScrollTrigger.create({ trigger: '.marquee', start: 'top bottom', end: 'bottom top', onUpdate: self => sk(gsap.utils.clamp(-12, 12, self.getVelocity() / -150)) });
}

/* ---------- 6. Manifeste : raclette lumineuse qui balaie + projecteur ---------- */
function manifest() {
  const sec = $('.manifest');
  const spot = document.createElement('div'); spot.className = 'spot'; sec.prepend(spot);
  const wipe = document.createElement('div'); wipe.className = 'wipe'; sec.prepend(wipe);
  gsap.fromTo(wipe, { xPercent: -100, left: '0%' }, { left: '100%', ease: 'none', scrollTrigger: { trigger: sec, start: 'top 80%', end: 'bottom 30%', scrub: 0.5 } });
  if (FINE) sec.addEventListener('pointermove', e => { const r = sec.getBoundingClientRect(); sec.style.setProperty('--mx', (e.clientX - r.left) + 'px'); sec.style.setProperty('--my', (e.clientY - r.top) + 'px'); });
  else gsap.fromTo(sec, { '--mx': '10%', '--my': '30%' }, { '--mx': '90%', '--my': '70%', ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.from('.manifest .sign', { x: -40, autoAlpha: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: '.manifest .sign', start: 'top 92%', once: true } });
  gsap.from('.manifest .sign svg', { rotation: -360, scale: 0, duration: 1.2, ease: 'back.out(1.6)', scrollTrigger: { trigger: '.manifest .sign', start: 'top 92%', once: true } });
}

/* ---------- 7. Reflet lime qui balaie chaque grand titre ---------- */
function streaks() {
  $$('.h2.split, .quote .big').forEach(h => {
    const onLime = !!h.closest('#avis, #soumission');
    const chars = [...h.querySelectorAll('div')].filter(d => !d.children.length);
    if (!chars.length) return;
    ScrollTrigger.create({ trigger: h, start: 'top 75%', once: true, onEnter: () => {
      const orig = chars.map(c => getComputedStyle(c).color);
      const glow = { textShadow: onLime ? '0 0 22px rgba(255,255,255,.95)' : '0 0 22px rgba(123,220,79,.95)', duration: 0.22, ease: 'power1.out' };
      if (!onLime) glow.color = '#7bdc4f';
      gsap.timeline({ delay: 0.9 })
        .to(chars, { ...glow, stagger: 0.035 })
        .to(chars, { textShadow: '0 0 0px rgba(123,220,79,0)', color: i => orig[i], duration: 0.35, stagger: 0.035 }, 0.25)
        .set(chars, { clearProps: 'color,textShadow' });
    } });
  });
  // petits titres « eyebrow » qui s'écrivent lettre par lettre
  $$('main .eyebrow').forEach(el => {
    if (el.closest('.hero')) return;
    const st = new SplitText(el, { type: 'words,chars' });
    gsap.from(st.chars, { autoAlpha: 0, y: 8, duration: 0.3, stagger: 0.025, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
  });
}

/* ---------- 8. Inclinaison 3D + reflet sur les cartes (ordinateur) ---------- */
function tilt(sel, max = 8) {
  if (!FINE || RM) return;
  $$(sel).forEach(el => {
    el.classList.add('tilt');
    const g = document.createElement('span'); g.className = 'glare'; el.appendChild(g);
    gsap.set(el, { transformPerspective: 900 });
    const rx = gsap.quickTo(el, 'rotationX', { duration: 0.6, ease: 'power3' }), ry = gsap.quickTo(el, 'rotationY', { duration: 0.6, ease: 'power3' });
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      ry((x - 0.5) * max * 2); rx((0.5 - y) * max * 2);
      el.style.setProperty('--gx', x * 100 + '%'); el.style.setProperty('--gy', y * 100 + '%');
    });
    el.addEventListener('pointerleave', () => { rx(0); ry(0); });
  });
}

/* ---------- 9. Services : badges qui tournent, carte finale qui palpite ---------- */
function services() {
  if (FINE && !RM) $$('.svc .num').forEach(n => {
    n.parentElement.addEventListener('pointerenter', () => gsap.fromTo(n, { rotation: 0 }, { rotation: 360, duration: 0.7, ease: 'back.out(1.7)' }));
  });
  if (!RM) gsap.to('.svc.end .btn', { scale: 1.05, duration: 0.8, yoyo: true, repeat: -1, ease: 'sine.inOut' });
}

/* ---------- 10. Avant / après : gouttelettes quand on glisse ---------- */
function proof() {
  const cmp = $('#cmp');
  let down = false, last = 0;
  cmp.addEventListener('pointerdown', () => { down = true; });
  addEventListener('pointerup', () => { down = false; });
  const spray = () => {
    const now = performance.now(); if (now - last < 30) return; last = now;
    const x = parseFloat(getComputedStyle(cmp).getPropertyValue('--x')) || 50;
    for (let i = 0; i < 2; i++) {
      const d = document.createElement('span'); d.className = 'cdrop';
      d.style.left = x + '%'; d.style.top = rnd(5, 95) + '%';
      cmp.appendChild(d);
      gsap.to(d, { x: rnd(-30, 30), y: rnd(40, 110), opacity: 0, duration: rnd(0.5, 0.9), ease: 'power1.in', onComplete: () => d.remove() });
    }
  };
  cmp.addEventListener('pointermove', () => { if (down) spray(); });
  // les étiquettes Avant / Après rebondissent à l'arrivée
  gsap.from('.cmp .tag', { y: -40, autoAlpha: 0, duration: 0.8, stagger: 0.15, ease: 'bounce.out', scrollTrigger: { trigger: '.cmp', start: 'top 75%', once: true } });
  gsap.from('.cmp .knob', { scale: 0, rotation: -180, duration: 0.9, ease: 'back.out(2)', scrollTrigger: { trigger: '.cmp', start: 'top 70%', once: true } });
}

/* ---------- 11. Méthode : anneau qui tourne ---------- */
function method() {
  if (!RM) gsap.to('.stat .ring', { rotation: 360, duration: 14, ease: 'none', repeat: -1 });
  gsap.from('.mstep h3', { x: -30, autoAlpha: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: '#msteps', start: 'top 80%', once: true } });
}

/* ---------- 12. Galerie : penche selon la vitesse de défilement ---------- */
function gallery() {
  const sk = gsap.quickTo('.wrows', 'skewX', { duration: 0.6, ease: 'power3' });
  ScrollTrigger.create({ trigger: '.wrows', start: 'top bottom', end: 'bottom top', onUpdate: self => sk(gsap.utils.clamp(-6, 6, self.getVelocity() / -250)) });
  gsap.from('.gcard .lab', { scale: 0, transformOrigin: '0% 100%', duration: 0.6, stagger: 0.05, ease: 'back.out(2.2)', delay: 0.6, scrollTrigger: { trigger: '.wrows', start: 'top 80%', once: true } });
}

/* ---------- 13. Avis : étoiles géantes en parallaxe, guillemets qui se balancent ---------- */
function reviews() {
  const sec = $('#avis');
  const spots = [[6, 12, 120], [82, 8, 90], [90, 62, 160], [4, 70, 80], [48, 4, 60], [62, 86, 110]];
  spots.forEach(([l, t, s], i) => {
    const sv = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    sv.setAttribute('viewBox', '0 0 24 24'); sv.setAttribute('class', 'bgstar'); sv.setAttribute('aria-hidden', 'true');
    sv.innerHTML = '<use href="#i-star" fill="currentColor"/>';
    Object.assign(sv.style, { left: l + '%', top: t + '%', width: s + 'px', height: s + 'px' });
    sec.prepend(sv);
    gsap.fromTo(sv, { y: 80 * (i % 2 ? 1 : -1), rotation: -20 }, { y: -80 * (i % 2 ? 1 : -1), rotation: 40, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  if (!RM) gsap.to('.rcard .q', { rotation: 10, transformOrigin: '20% 80%', duration: 1.4, yoyo: true, repeat: -1, ease: 'sine.inOut', stagger: 0.3 });
  gsap.from('.rcard .av', { scale: 0, rotation: -90, duration: 0.7, stagger: 0.12, ease: 'back.out(2.5)', scrollTrigger: { trigger: '#rgrid', start: 'top 80%', once: true } });
}

/* ---------- 14. Carte : camionnettes qui roulent sur les routes ---------- */
function zone() {
  const svg = $('#mapsvg'), NS = 'http://www.w3.org/2000/svg';
  const g = document.createElementNS(NS, 'g'); svg.insertBefore(g, $('#base'));
  ScrollTrigger.create({ trigger: '.map', start: 'top 72%', once: true, onEnter: () => gsap.delayedCall(2.8, () => {
    $$('#routes path').forEach((p, i) => {
      const L = p.getTotalLength();
      const c = document.createElementNS(NS, 'circle'); c.setAttribute('r', '5'); c.setAttribute('fill', '#fff'); c.setAttribute('class', 'van');
      g.appendChild(c);
      const o = { t: 0 };
      const put = () => { const pt = p.getPointAtLength(o.t * L); c.setAttribute('cx', pt.x); c.setAttribute('cy', pt.y); };
      put();
      gsap.from(c, { opacity: 0, duration: 0.4 });
      if (!RM) gsap.to(o, { t: 1, duration: 2.4 + L / 160, delay: i * 0.35, ease: 'sine.inOut', yoyo: true, repeat: -1, repeatDelay: 0.4, onUpdate: put });
    });
    if (!RM) $$('#cities .city circle:first-child').forEach((c, i) => gsap.to(c, { attr: { r: 22 }, opacity: 0.25, duration: 1.2, yoyo: true, repeat: -1, delay: i * 0.2, ease: 'sine.inOut' }));
  }) });
}

/* ---------- 15. FAQ : lignes qui glissent, réponses qui apparaissent ---------- */
function faq() {
  gsap.from('.qa', { x: 80, autoAlpha: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: '.faq .grid', start: 'top 80%', once: true } });
  $$('.qa button').forEach(b => b.addEventListener('click', () => {
    const qa = b.parentElement;
    if (qa.classList.contains('open')) gsap.fromTo(qa.querySelector('.ans p'), { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.5, delay: 0.1, ease: 'power3.out' });
    gsap.fromTo(b.querySelector('.pm'), { scale: 0.7 }, { scale: 1, duration: 0.5, ease: 'back.out(3)' });
  }));
}

/* ---------- 16. Soumission : titre qui ondule, champs en cascade, bulles ---------- */
function quote() {
  const sec = $('#soumission');
  if (!RM) {
    const box = document.createElement('div'); box.className = 'qbubbles'; box.setAttribute('aria-hidden', 'true');
    sec.insertBefore(box, $('.wrap', sec));
    for (let i = 0; i < (MOBILE ? 6 : 12); i++) {
      const b = document.createElement('i'), s = rnd(16, 70);
      Object.assign(b.style, { width: s + 'px', height: s + 'px', left: rnd(0, 100) + '%' });
      box.appendChild(b);
      const dur = rnd(8, 16);
      gsap.fromTo(b, { y: 0 }, { y: -(sec.offsetHeight + 200), x: rnd(-50, 50), duration: dur, ease: 'none', repeat: -1 }).totalTime(rnd(0, dur));
    }
    ScrollTrigger.create({ trigger: '.quote .big', start: 'top 80%', once: true, onEnter: () => gsap.delayedCall(1.4, () => {
      const chars = $$('.quote .big div').filter(d => !d.children.length);
      gsap.to(chars, { y: -10, duration: 0.9, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: { each: 0.06, from: 'start' } });
    }) });
    gsap.timeline({ repeat: -1, repeatDelay: 4, delay: 4 }).to('.qside .ph', { rotation: 2.5, duration: 0.07, yoyo: true, repeat: 7, ease: 'none' }).set('.qside .ph', { rotation: 0 });
  }
  const fields = $$('form.card > *');
  gsap.from(fields, { y: 30, autoAlpha: 0, duration: 0.6, stagger: 0.07, ease: 'power3.out', scrollTrigger: { trigger: 'form.card', start: 'top 75%', once: true } });
  gsap.fromTo('.qside .truck', { clipPath: 'inset(0% 100% 0% 0% round 22px)' }, { clipPath: 'inset(0% 0% 0% 0% round 22px)', duration: 1.2, ease: 'power4.inOut', scrollTrigger: { trigger: '.qside .truck', start: 'top 85%', once: true } });
  gsap.fromTo('.qside .truck img', { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.qside .truck', start: 'top bottom', end: 'bottom top', scrub: true } });
  $$('.pills input').forEach(i => i.addEventListener('change', () => gsap.fromTo(i.nextElementSibling, { scale: 0.85 }, { scale: 1, duration: 0.5, ease: 'back.out(3)' })));
  const out = $('#pout');
  $('#pieces').addEventListener('input', () => gsap.fromTo(out, { scale: 1.35 }, { scale: 1, duration: 0.35, ease: 'back.out(3)' }));
}

/* ---------- 17. Pied de page : « CLEAN HALL » géant qui monte et devient lime ---------- */
function footer() {
  const huge = $('footer .huge');
  const st = new SplitText(huge, { type: 'chars', charsClass: 'fc' });
  gsap.fromTo(st.chars, { yPercent: 100, color: '#22261e' }, { yPercent: 0, color: '#7bdc4f', stagger: 0.05, ease: 'power2.out', scrollTrigger: { trigger: 'footer', start: 'top 85%', end: 'bottom bottom', scrub: 0.6 } });
  gsap.from('footer .grid > *', { y: 40, autoAlpha: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: 'footer', start: 'top 85%', once: true } });
  if (!RM) gsap.from('footer .fbrand svg', { rotation: -270, scale: 0.4, duration: 1.4, ease: 'back.out(1.4)', scrollTrigger: { trigger: 'footer', start: 'top 80%', once: true } });
}

/* ---------- 18. Équipe : légendes qui glissent au survol ---------- */
function team() {
  if (!FINE || RM) return;
  $$('.tile').forEach(t => {
    const cap = t.querySelector('figcaption');
    t.addEventListener('pointerenter', () => gsap.to(cap, { y: -8, duration: 0.4, ease: 'power3.out' }));
    t.addEventListener('pointerleave', () => gsap.to(cap, { y: 0, duration: 0.4, ease: 'power3.out' }));
  });
}

/* ---------- Démarrage ---------- */
const run = [cursor, ripples, hero, nav, marquee, manifest, streaks, services, proof, method, gallery, reviews, zone, faq, quote, footer, team];
run.forEach(f => { try { f(); } catch (e) { console.warn('extra:', f.name, e); } });
tilt('.svc', 7); tilt('.stat', 10); tilt('.tile', 6); tilt('.rcard', 8);
ScrollTrigger.refresh();
