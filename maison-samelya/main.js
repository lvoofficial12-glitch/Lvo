/* Maison Samélya — LVO */
(function () {
  'use strict';
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var DEBUG = location.hash === '#debug';
  var dbg = document.getElementById('dbg');
  var errors = [];
  function log(m) { if (!DEBUG) return; dbg.style.display = 'block'; dbg.textContent += m + '\n'; }
  window.addEventListener('error', function (e) { errors.push(e.message); log('ERR ' + e.message); });
  window.samLog = log;

  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  var mobile = matchMedia('(max-width: 760px)').matches;

  /* ---------- Lenis ---------- */
  var lenis = null;
  if (!RM && window.Lenis) {
    lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95, smoothWheel: true, syncTouch: false });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
    window.lenis = lenis;
  }
  function goTo(target) {
    var el = typeof target === 'string' ? document.querySelector(target) : target;
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: 0, duration: 1.4 });
    else el.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' });
  }
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var h = a.getAttribute('href');
      if (h.length < 2) return;
      var el = document.querySelector(h);
      if (!el) return;
      e.preventDefault();
      closeMenu();
      if (a.dataset.pick) { var sel = document.getElementById('fp'); for (var i = 0; i < sel.options.length; i++) if (sel.options[i].text === a.dataset.pick) sel.selectedIndex = i; }
      goTo(el);
    });
  });

  /* ---------- Découpe des titres ---------- */
  function splitChars(el) {
    var walk = function (node) {
      var out = document.createDocumentFragment();
      node.childNodes.forEach(function (n) {
        if (n.nodeType === 3) {
          n.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { out.appendChild(document.createTextNode(' ')); return; }
            var w = document.createElement('span'); w.className = 'w';
            part.split('').forEach(function (ch) { var c = document.createElement('span'); c.className = 'c'; c.textContent = ch; w.appendChild(c); });
            out.appendChild(w);
          });
        } else if (n.nodeType === 1 && n.tagName !== 'BR') {
          var clone = n.cloneNode(false); clone.appendChild(walk(n)); out.appendChild(clone);
        } else out.appendChild(n.cloneNode(true));
      });
      return out;
    };
    el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    var f = walk(el); el.innerHTML = ''; el.appendChild(f);
    el.querySelectorAll('.w').forEach(function (w) { w.setAttribute('aria-hidden', 'true'); });
    return el.querySelectorAll('.c');
  }

  /* ---------- Intro ---------- */
  var introEl = document.getElementById('intro');
  var showIntro = !document.documentElement.classList.contains('seen') && !RM;
  try { sessionStorage.setItem('sam-intro', '1'); } catch (e) {}

  /* ---------- HERO : séquence d'images ---------- */
  /* HERO : la vidéo du salon avance au défilement (un seul fichier vidéo par format) */
  var SETS = {
    h: { ch: [[0, 'Hammam privé'], [0.09, 'Balnéothérapie'], [0.24, 'Salle de repos'], [0.55, "Salon d'accueil"], [0.77, 'Sauna finlandais'], [0.88, 'Massothérapie']] },
    f: { ch: [[0, 'Hammam privé'], [0.12, 'Balnéothérapie'], [0.27, 'Salle de repos'], [0.46, "Salon d'accueil"], [0.7, 'Sauna finlandais'], [0.86, 'Massothérapie']] }
  };
  function pickSet() { return innerWidth / innerHeight >= 1 ? 'h' : 'f'; }
  var set = pickSet();
  var vid = document.getElementById('seq');
  var state = { p: 0 };
  var target = 0, seeking = false, ready = false;
  function loadVideo() {
    ready = false; seeking = false;
    vid.poster = 'v/' + set + '.webp';
    vid.src = 'v/' + set + '.mp4';
    vid.load();
  }
  function doSeek() {
    if (!ready || seeking) return;
    var t = Math.min(vid.duration - 0.05, Math.max(0, target));
    if (Math.abs(vid.currentTime - t) < 0.03) return;
    seeking = true;
    try { if (vid.fastSeek && Math.abs(vid.currentTime - t) > 2) vid.fastSeek(t); else vid.currentTime = t; } catch (e) { seeking = false; }
  }
  function render() { if (vid.duration) target = state.p * vid.duration; doSeek(); }
  vid.addEventListener('loadedmetadata', function () { ready = true; render(); });
  vid.addEventListener('seeked', function () { seeking = false; if (Math.abs(vid.currentTime - target) > 0.04) doSeek(); });
  vid.addEventListener('loadeddata', function () { document.getElementById('hero').classList.add('ready'); });
  vid.addEventListener('error', function () { log('video error ' + (vid.error && vid.error.code)); });
  /* certains navigateurs (iPhone) n'affichent l'image qu'après un premier play */
  function unlock() { var pr = vid.play(); if (pr && pr.then) pr.then(function () { vid.pause(); render(); }).catch(function () {}); }
  vid.addEventListener('canplay', unlock, { once: true });
  ['touchstart', 'pointerdown', 'wheel', 'keydown'].forEach(function (ev) { window.addEventListener(ev, function () { if (vid.paused && vid.currentTime === 0) unlock(); }, { once: true, passive: true }); });
  vid.addEventListener('play', function () { if (!vid._unlocked) { vid._unlocked = true; } });
  loadVideo();
  function loadedCount() { return ready ? 100 : 0; }
  var rT;
  window.addEventListener('resize', function () {
    clearTimeout(rT);
    rT = setTimeout(function () { var ns = pickSet(); if (ns !== set) { set = ns; curCh = -1; loadVideo(); } updateChapter(); }, 150);
  });

  /* Chapitres de la visite */
  var chap = document.querySelector('.chap'), chNum = chap.querySelector('.num'), chName = chap.querySelector('.name'), chBar = chap.querySelector('.bar b');
  var curCh = -1;
  function updateChapter() {
    var CH = SETS[set].ch, p = state.p, c = 0;
    for (var j = 0; j < CH.length; j++) if (p >= CH[j][0]) c = j;
    var start = CH[c][0], end = c < CH.length - 1 ? CH[c + 1][0] : 1;
    gsap.set(chBar, { scaleX: Math.min(1, (p - start) / (end - start)) });
    if (c !== curCh) {
      curCh = c;
      chNum.textContent = String(c + 1).padStart(2, '0') + ' / 06';
      gsap.fromTo(chName, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.35, overwrite: true });
      chName.textContent = CH[c][1];
    }
  }

  var brandChars = splitChars(document.querySelector('.hero-brand .big'));
  var heroTl = gsap.timeline({
    scrollTrigger: { trigger: '#hero', start: 'top top', end: '+=' + (mobile ? 230 : 260) + '%', pin: true, scrub: 0.5, anticipatePin: 1 }
  });
  heroTl
    .to(state, { p: 1, ease: 'none', duration: 0.9, onUpdate: function () { render(); updateChapter(); } }, 0)
    .to('.hero-brand', { y: -60, opacity: 0, ease: 'power1.in', duration: 0.12 }, 0)
    .to('.hero-hint', { opacity: 0, duration: 0.04 }, 0)
    .to('.nav-word', { opacity: 1, duration: 0.06 }, 0.05)
    .to('.chap', { opacity: 1, duration: 0.05 }, 0.04)
    .to('.chap', { opacity: 0, duration: 0.04 }, 0.86)
    .fromTo('.hero-end', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.07, ease: 'none' }, 0.88)
    .fromTo('.hero-end .tag', { y: 40 }, { y: 0, duration: 0.08, ease: 'power2.out' }, 0.88)
    .fromTo('.hero-end .row .btn', { y: 24 }, { y: 0, duration: 0.07, stagger: 0.008, ease: 'power2.out' }, 0.9)
    .fromTo('#seq', { filter: 'brightness(1)' }, { filter: 'brightness(.62)', duration: 0.07, ease: 'none' }, 0.88)
    .to({}, { duration: 0.08 });

  /* Intro : lettres + compteur, 1,4 s max */
  function heroIn() {
    gsap.fromTo(brandChars, { yPercent: 110 }, { yPercent: 0, duration: 1.1, stagger: 0.045, ease: 'power4.out' });
    gsap.fromTo('.hero-brand .pre, .hero-brand .sub', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.8, delay: 0.35, stagger: 0.1, ease: 'power3.out' });
    gsap.fromTo('.nav .burger, .nav-r', { opacity: 0 }, { opacity: 1, duration: 0.6, delay: 0.4 });
  }
  if (showIntro) {
    if (lenis) lenis.stop();
    var cnt = introEl.querySelector('.count'), ic = introEl.querySelectorAll('.c');
    gsap.fromTo(ic, { yPercent: 110 }, { yPercent: 0, duration: 0.7, stagger: 0.05, ease: 'power4.out' });
    var t0 = performance.now(), done = false;
    var tick = function () {
      if (done) return;
      var el = performance.now() - t0;
      var pct = Math.min(100, Math.max(el / 1300 * 100 * 0.8, Math.min(1, loadedCount() / 100) * 100));
      cnt.textContent = String(Math.round(pct)).padStart(3, '0');
      if ((pct >= 100 && el > 900) || el > 1400) { done = true; finish(); return; }
      requestAnimationFrame(tick);
    };
    var finish = function () {
      cnt.textContent = '100';
      gsap.to(introEl, { yPercent: -100, duration: 0.8, ease: 'power4.inOut', onComplete: function () { introEl.remove(); if (lenis) lenis.start(); } });
      setTimeout(heroIn, 280);
    };
    requestAnimationFrame(tick);
  } else { if (introEl) introEl.remove(); heroIn(); }

  /* ---------- Nav ---------- */
  var nav = document.getElementById('nav');
  var mbar = document.getElementById('mbar'), lvo = document.getElementById('lvo');
  var lastY = 0;
  function navState() {
    var y = window.scrollY, heroEnd = ScrollTrigger.getById ? null : null;
    var hero = heroTl.scrollTrigger;
    var past = y > hero.end - 80;
    var onDark = false;
    var probe = document.elementsFromPoint(innerWidth / 2, 40);
    for (var i = 0; i < probe.length; i++) {
      var sec = probe[i].closest && probe[i].closest('section, footer, .band');
      if (sec) { onDark = sec.classList.contains('dark') || sec.tagName === 'FOOTER' || sec.id === 'circuit' || sec.id === 'galerie'; break; }
    }
    nav.classList.toggle('solid', past && !onDark);
    nav.classList.toggle('dark', past && onDark);
    nav.classList.toggle('hide', past && y > lastY + 4 && y > hero.end + 400);
    if (y < lastY - 4) nav.classList.remove('hide');
    lastY = y;
    mbar.classList.toggle('on', past);
    lvo.classList.toggle('on', past);
  }
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: navState });
  gsap.to('.progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } });

  /* Menu plein écran */
  var menu = document.getElementById('menu'), openB = document.getElementById('openMenu'), menuOpen = false;
  function openMenu() {
    menuOpen = true; openB.setAttribute('aria-expanded', 'true'); if (lenis) lenis.stop();
    gsap.set(menu, { visibility: 'visible' });
    gsap.fromTo(menu, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.6, ease: 'power4.inOut' });
    gsap.fromTo('#menu nav a', { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.6, stagger: 0.05, delay: 0.2, ease: 'power3.out' });
  }
  function closeMenu() {
    if (!menuOpen) return; menuOpen = false; openB.setAttribute('aria-expanded', 'false'); if (lenis) lenis.start();
    gsap.to(menu, { clipPath: 'inset(0 0 100% 0)', duration: 0.5, ease: 'power4.inOut', onComplete: function () { gsap.set(menu, { visibility: 'hidden' }); } });
  }
  openB.addEventListener('click', openMenu);
  document.getElementById('closeMenu').addEventListener('click', closeMenu);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  /* ---------- Titres qui montent ---------- */
  document.querySelectorAll('[data-split]').forEach(function (el) {
    var cs = splitChars(el);
    gsap.fromTo(cs, { yPercent: 115 }, { yPercent: 0, duration: 1, stagger: 0.018, ease: 'power4.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
  });

  /* ---------- Promesse ---------- */
  gsap.fromTo('.bulle-img', { clipPath: 'inset(100% 0% 0% 0% round 999px 999px 22px 22px)' }, { clipPath: 'inset(0% 0% 0% 0% round 999px 999px 22px 22px)', duration: 1.5, ease: 'power4.inOut', scrollTrigger: { trigger: '.bulle-img', start: 'top 80%' } });
  gsap.fromTo('.bulle-img img', { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.bulle-img', start: 'top bottom', end: 'bottom top', scrub: true } });
  (function () {
    var p = document.querySelector('[data-words]'); if (!p) return;
    var keys = ['hammam,', 'sauna', 'spa', 'réservés', 'vous', 'seul,', 'temps', "s'arrête."];
    p.innerHTML = p.textContent.split(/\s+/).map(function (w) { return '<span class="mw' + (keys.indexOf(w) > -1 ? ' k' : '') + '">' + w + '</span>'; }).join(' ');
    gsap.to(p.querySelectorAll('.mw'), { color: '#0E1514', stagger: 0.05, ease: 'none', scrollTrigger: { trigger: p, start: 'top 80%', end: 'bottom 45%', scrub: true } });
    gsap.to(p.querySelectorAll('.mw.k'), { color: '#1D8C86', stagger: 0.05, ease: 'none', scrollTrigger: { trigger: p, start: 'top 70%', end: 'bottom 40%', scrub: true } });
  })();
  gsap.from('.proof', { y: 40, opacity: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out', scrollTrigger: { trigger: '.proofs', start: 'top 90%' } });

  /* Compteurs */
  document.querySelectorAll('[data-count]').forEach(function (el) {
    var to = parseFloat(el.dataset.count), dec = parseInt(el.dataset.dec || '0', 10);
    var o = { v: 0 }; var suffix = el.querySelector('small') ? el.querySelector('small').outerHTML : '';
    gsap.to(o, { v: to, duration: 1.4, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 92%' }, onUpdate: function () { el.innerHTML = o.v.toFixed(dec).replace('.', ',') + suffix; } });
  });

  /* ---------- Index géant + aperçu photo ---------- */
  gsap.from('.idx a', { yPercent: 40, opacity: 0, duration: 0.9, stagger: 0.07, ease: 'power3.out', scrollTrigger: { trigger: '.idx', start: 'top 80%' } });
  (function () {
    var peek = document.querySelector('.peek'); if (!peek || !matchMedia('(hover: hover)').matches) return;
    var ims = peek.querySelectorAll('img');
    var qx = gsap.quickTo(peek, 'x', { duration: 0.5, ease: 'power3' }), qy = gsap.quickTo(peek, 'y', { duration: 0.5, ease: 'power3' });
    var rot = gsap.quickTo(peek, 'rotation', { duration: 0.6, ease: 'power3' });
    var lx = 0;
    document.querySelectorAll('.idx a').forEach(function (a) {
      a.addEventListener('mouseenter', function () { peek.classList.add('on'); ims.forEach(function (im, i) { im.classList.toggle('on', i === +a.dataset.peek); }); });
      a.addEventListener('mouseleave', function () { peek.classList.remove('on'); });
      a.addEventListener('mousemove', function (e) { qx(e.clientX + 30); qy(e.clientY - peek.offsetHeight / 2); rot(Math.max(-12, Math.min(12, (e.clientX - lx) * 0.6))); lx = e.clientX; });
    });
  })();

  /* ---------- Installations : image collante ---------- */
  (function () {
    var figs = gsap.utils.toArray('.lieux-stage figure'), lbl = document.querySelector('.lieux-stage .lbl');
    var items = gsap.utils.toArray('.lieu');
    var cur = 0;
    function show(n) {
      if (n === cur) return;
      var down = n > cur;
      lbl.textContent = String(n + 1).padStart(2, '0') + ' / 06';
      figs.forEach(function (f, i) { f.style.zIndex = i === n ? 3 : (i === cur ? 2 : 1); });
      gsap.fromTo(figs[n], { clipPath: down ? 'inset(100% 0 0 0)' : 'inset(0 0 100% 0)' }, { clipPath: 'inset(0% 0 0% 0)', duration: 0.9, ease: 'power4.inOut', overwrite: true });
      gsap.fromTo(figs[n].querySelector('img'), { scale: 1.18 }, { scale: 1, duration: 1.3, ease: 'power3.out', overwrite: true });
      cur = n;
    }
    items.forEach(function (it, i) {
      ScrollTrigger.create({ trigger: it, start: 'top 55%', end: 'bottom 55%', onToggle: function (s) { if (s.isActive) show(i); } });
      gsap.from(it.querySelectorAll('.k, h3, p, .tags, .rituel'), { y: 40, opacity: 0, duration: 0.9, stagger: 0.07, ease: 'power3.out', scrollTrigger: { trigger: it, start: 'top 75%' } });
    });
  })();


  /* ---------- Couche de finition ---------- */
  ScrollTrigger.batch('.eyebrow', { start: 'top 92%', onEnter: function (els) { els.forEach(function (e) { e.classList.add('in'); }); } });
  (function () {
    var els = gsap.utils.toArray('.lead, .masso-note, .faq details, .fin-grid > div:first-child, .circ-head, .ptable .foot');
    gsap.set(els, { y: 34, opacity: 0 });
    ScrollTrigger.batch(els, { start: 'top 90%', onEnter: function (b) { gsap.to(b, { y: 0, opacity: 1, duration: 1.1, stagger: 0.08, ease: 'expo.out', overwrite: true }); } });
  })();
  gsap.utils.toArray('.motif').forEach(function (m) {
    gsap.fromTo(m, { yPercent: -5 }, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: m.parentNode, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  gsap.utils.toArray('.ripple').forEach(function (r) {
    gsap.fromTo(r, { rotation: -8 }, { rotation: 8, ease: 'none', scrollTrigger: { trigger: r.parentNode, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  /* Circuit en 4 étapes : la ligne se trace, chaque étape s'allume */
  (function () {
    var track = document.querySelector('.circ-track'); if (!track) return;
    var steps = gsap.utils.toArray('.cstep'), line = track.querySelector('.circ-line b');
    steps.forEach(function (st) {
      var p = st.querySelector('path'), L = p.getTotalLength ? p.getTotalLength() : 100;
      gsap.set(p, { strokeDasharray: L, strokeDashoffset: L });
      st._p = p;
    });
    gsap.from(steps, { y: 50, opacity: 0, duration: 1.1, stagger: 0.12, ease: 'expo.out', scrollTrigger: { trigger: track, start: 'top 85%' } });
    var vertical = function () { return matchMedia('(max-width: 900px)').matches; };
    ScrollTrigger.create({
      trigger: track, start: 'top 75%', end: 'bottom 55%', scrub: true,
      onUpdate: function (s) {
        var v = s.progress;
        gsap.set(line, vertical() ? { scaleY: v, scaleX: 1 } : { scaleX: v, scaleY: 1 });
        steps.forEach(function (st, i) {
          var on = v >= i / (steps.length - 1) - 0.02;
          if (on !== !!st._on) {
            st._on = on; st.classList.toggle('on', on);
            gsap.to(st._p, { strokeDashoffset: on ? 0 : st._p.getTotalLength(), duration: on ? 1.2 : 0.4, ease: 'power2.inOut', overwrite: true });
          }
        });
      }
    });
  })();

  /* Curseur et boutons magnétiques (ordi seulement) */
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    var cur = document.querySelector('.cur'), ci = cur.querySelector('i'), cb = cur.querySelector('b');
    var ix = gsap.quickTo(ci, 'x', { duration: 0.12, ease: 'power3' }), iy = gsap.quickTo(ci, 'y', { duration: 0.12, ease: 'power3' });
    var bx = gsap.quickTo(cb, 'x', { duration: 0.5, ease: 'power3' }), by = gsap.quickTo(cb, 'y', { duration: 0.5, ease: 'power3' });
    window.addEventListener('pointermove', function (e) { cur.classList.add('on'); ix(e.clientX); iy(e.clientY); bx(e.clientX); by(e.clientY); });
    document.addEventListener('pointerleave', function () { cur.classList.remove('on'); });
    document.addEventListener('pointerover', function (e) { cur.classList.toggle('big', !!e.target.closest('a, button, summary, .mcard, .fcard, .grow figure')); });
    document.querySelectorAll('.btn').forEach(function (b) {
      if (b.closest('.hero-end, .mbar')) return;
      b.addEventListener('pointermove', function (e) {
        var r = b.getBoundingClientRect();
        b.style.setProperty('--tx', ((e.clientX - r.left - r.width / 2) * 0.25).toFixed(1) + 'px');
        b.style.setProperty('--ty', ((e.clientY - r.top - r.height / 2) * 0.35).toFixed(1) + 'px');
      });
      b.addEventListener('pointerleave', function () { b.style.setProperty('--tx', '0px'); b.style.setProperty('--ty', '0px'); });
    });
  }

  /* ---------- Tarifs thermal ---------- */
  gsap.from('.ptable .pr', { x: -30, opacity: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out', scrollTrigger: { trigger: '.ptable', start: 'top 80%' } });
  gsap.from('.lbox', { y: 40, opacity: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: '.lists', start: 'top 85%' } });

  /* ---------- Massothérapie ---------- */
  gsap.from('.mcard', { y: 70, opacity: 0, rotationX: -12, transformOrigin: '50% 100%', duration: 1, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: '.mcards', start: 'top 82%' } });
  document.querySelectorAll('.mcard').forEach(function (c) {
    c.addEventListener('pointerenter', function (e) { var r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px'); });
    c.addEventListener('pointerleave', function (e) { var r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px'); });
  });
  if (!RM) {
    var bf = document.querySelector('.bienfaits .track');
    gsap.to(bf, { xPercent: -50, duration: 40, ease: 'none', repeat: -1 });
  }

  /* ---------- Forfaits : défilement horizontal ---------- */
  (function () {
    var track = document.querySelector('.f-track'), pin = document.querySelector('.f-pin');
    var cards = gsap.utils.toArray('.fcard'), num = document.querySelector('.fc-n');
    function dist() { var last = track.lastElementChild; return Math.max(0, last.offsetLeft + last.offsetWidth + 24 - innerWidth); }
    var skew = gsap.quickTo(cards, 'rotation', { duration: 0.5, ease: 'power3' });
    var tween = gsap.to(track, {
      x: function () { return -dist(); }, ease: 'none',
      scrollTrigger: {
        trigger: '#forfaits', start: 'top top', end: function () { return '+=' + dist(); }, pin: pin, scrub: 0.6, invalidateOnRefresh: true,
        onUpdate: function (s) {
          gsap.set('.f-progress b', { scaleX: s.progress });
          num.textContent = String(Math.min(8, Math.floor(s.progress * 8) + 1)).padStart(2, '0');
          skew(Math.max(-4, Math.min(4, s.getVelocity() / -400)));
        }
      }
    });
    cards.forEach(function (c) {
      var pr = c.querySelector('.price');
      gsap.from(pr, { yPercent: 60, opacity: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: c, containerAnimation: tween, start: 'left 90%' } });
    });
  })();

  /* ---------- Bande qui suit la vitesse ---------- */
  (function () {
    var row = document.querySelector('.band .row');
    var x = 0, dir = -1, base = RM ? 0 : 0.6;
    var vel = 0;
    ScrollTrigger.create({ trigger: '.band', start: 'top bottom', end: 'bottom top', onUpdate: function (s) { vel = s.getVelocity(); dir = s.direction === 1 ? -1 : 1; } });
    gsap.ticker.add(function () {
      var w = row.scrollWidth / 2; if (!w) return;
      var add = base * dir + (vel / 300) * -1 * (RM ? 0.6 : 1);
      vel *= 0.9;
      x += add; if (x < -w) x += w; if (x > 0) x -= w;
      gsap.set(row, { x: x, skewX: Math.max(-10, Math.min(10, vel / -120)) });
    });
  })();

  /* ---------- Avis ---------- */
  gsap.to('.stars .fill', { clipPath: 'inset(0 0% 0 0)', duration: 0.5, stagger: 0.14, ease: 'power2.out', scrollTrigger: { trigger: '.stars', start: 'top 88%' } });
  (function () {
    var cards = gsap.utils.toArray('.acard');
    var tl = gsap.timeline({ scrollTrigger: { trigger: '.acards', start: 'top 85%' } });
    cards.forEach(function (c, i) {
      tl.from(c, { y: 120, rotation: (i - 1.5) * 9, rotationY: -25, opacity: 0, duration: 1, ease: 'power3.out' }, i * 0.1);
    });
  })();

  /* ---------- Galerie : deux rangées en sens inverse ---------- */
  gsap.utils.toArray('.grow').forEach(function (r) {
    var d = +r.dataset.dir;
    gsap.fromTo(r, { x: function () { return d < 0 ? 0 : -(r.scrollWidth - innerWidth); } }, {
      x: function () { return d < 0 ? -(r.scrollWidth - innerWidth) : 0; }, ease: 'none',
      scrollTrigger: { trigger: '#galerie', start: 'top bottom', end: 'bottom top', scrub: 0.5, invalidateOnRefresh: true }
    });
  });

  /* ---------- Heures en direct ---------- */
  (function () {
    var H = { 0: [10, 17], 1: [9, 20], 2: [9, 20], 3: [9, 20], 4: [9, 21], 5: [9, 21], 6: [10, 17] };
    var N2 = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
    var now = new Date(), d = now.getDay(), h = now.getHours() + now.getMinutes() / 60;
    var el = document.querySelector('.day[data-d="' + d + '"]'); if (el) el.classList.add('on');
    var st = document.getElementById('st'), big = document.getElementById('stBig'), note = document.getElementById('stNote');
    var t = H[d];
    var f = function (x) { return x + ' h'; };
    if (h >= t[0] && h < t[1]) { st.querySelector('span').textContent = 'Ouvert maintenant'; big.textContent = 'Jusqu’à ' + f(t[1]); }
    else if (h < t[0]) { st.classList.add('off'); st.querySelector('span').textContent = 'Fermé pour le moment'; big.textContent = 'Ouvre à ' + f(t[0]); }
    else { var n = (d + 1) % 7; st.classList.add('off'); st.querySelector('span').textContent = 'Fermé pour ce soir'; big.textContent = 'Demain ' + f(H[n][0]); note.textContent = 'Réouverture ' + N2[n] + ' à ' + f(H[n][0]) + '. Sur réservation seulement.'; }
    gsap.from('.day', { y: 30, opacity: 0, duration: 0.6, stagger: 0.05, ease: 'power3.out', scrollTrigger: { trigger: '.days', start: 'top 92%' } });
    gsap.from('.place .pin', { y: -80, opacity: 0, duration: 0.9, ease: 'bounce.out', scrollTrigger: { trigger: '.place', start: 'top 80%' } });
    gsap.from('.place .map path', { strokeDasharray: 600, strokeDashoffset: 600, duration: 2, stagger: 0.1, ease: 'power2.out', scrollTrigger: { trigger: '.place', start: 'top 85%' } });
    gsap.from('.pill', { y: 30, opacity: 0, duration: 0.7, stagger: 0.07, ease: 'power3.out', scrollTrigger: { trigger: '.pills', start: 'top 92%' } });
  })();

  /* FAQ : ouverture douce */
  document.querySelectorAll('.faq details').forEach(function (d) {
    d.querySelector('summary').addEventListener('click', function (e) {
      e.preventDefault();
      var a = d.querySelector('.ans');
      if (d.open) { gsap.to(a, { height: 0, opacity: 0, duration: 0.35, ease: 'power2.inOut', onComplete: function () { d.open = false; a.style.height = ''; } }); }
      else { d.open = true; gsap.fromTo(a, { height: 0, opacity: 0 }, { height: 'auto', opacity: 1, duration: 0.45, ease: 'power2.out', onComplete: function () { ScrollTrigger.refresh(); } }); }
    });
  });

  /* ---------- Fin ---------- */
  gsap.from('.form', { y: 80, opacity: 0, rotation: 2, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.form', start: 'top 90%' } });
  gsap.fromTo('.fsig', { xPercent: 8 }, { xPercent: -8, ease: 'none', scrollTrigger: { trigger: 'footer', start: 'top bottom', end: 'bottom bottom', scrub: true } });

  /* Formulaire → courriel */
  (function () {
    var f = document.getElementById('form'), ok = document.getElementById('fok'), b = document.getElementById('fsend');
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = [].slice.call(f.querySelectorAll('[required]')).filter(function (i) { return !i.value.trim(); });
      if (bad.length) { bad[0].focus(); bad.forEach(function (i) { i.style.borderColor = '#C9553E'; }); ok.textContent = 'Il manque votre nom ou votre téléphone.'; return; }
      var v = function (id) { return document.getElementById(id).value; };
      var body = 'Bonjour,%0D%0A%0D%0AJe voudrais réserver : ' + encodeURIComponent(v('fp')) + '%0D%0ADate souhaitée : ' + encodeURIComponent(v('fd') || 'à confirmer') + '%0D%0APersonnes : ' + encodeURIComponent(v('fq')) + '%0D%0A%0D%0A' + encodeURIComponent(v('fm')) + '%0D%0A%0D%0A' + encodeURIComponent(v('fn')) + '%0D%0A' + encodeURIComponent(v('ft'));
      b.disabled = true; b.style.opacity = .6;
      ok.textContent = 'Votre courriel est prêt : il ne reste qu’à l’envoyer.';
      location.href = 'mailto:spa-samelya@outlook.com?subject=' + encodeURIComponent('Demande de réservation — ' + v('fp')) + '&body=' + body;
      setTimeout(function () { b.disabled = false; b.style.opacity = 1; }, 4000);
    });
    f.querySelectorAll('[required]').forEach(function (i) { i.addEventListener('input', function () { i.style.borderColor = ''; }); });
  })();

  var dlg = document.getElementById('privacy');
  document.querySelectorAll('[data-privacy]').forEach(function (b) { b.addEventListener('click', function () { if (dlg.showModal) dlg.showModal(); }); });
  document.getElementById('yr').textContent = new Date().getFullYear();

  ScrollTrigger.sort(); ScrollTrigger.refresh();
  window.addEventListener('load', function () { ScrollTrigger.sort(); ScrollTrigger.refresh(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ScrollTrigger.sort(); ScrollTrigger.refresh(); });
  if (DEBUG) setInterval(function () { dbg.textContent = 'video:' + set + ' ready:' + ready + ' t:' + (vid.currentTime||0).toFixed(2) + '/' + (vid.duration||0).toFixed(2) + ' err:' + (vid.error ? vid.error.code : '-') + ' p:' + state.p.toFixed(3) + ' set:' + set + '\nRM:' + RM + ' lenis:' + !!lenis + '\nerr:' + errors.join(' | '); }, 500);
})();
