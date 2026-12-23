/* Maison Samélya, aperçu préparé par LVO */
(function () {
  'use strict';
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches, DEBUG = location.hash === '#debug';
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var dbg = $('#dbg'), errors = [];
  window.addEventListener('error', function (e) { errors.push(e.message); });
  gsap.registerPlugin(ScrollTrigger); ScrollTrigger.config({ ignoreMobileResize: true });
  var mobile = matchMedia('(max-width: 760px)').matches, fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* défilement doux */
  var lenis = null;
  if (!RM && window.Lenis) { lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95 }); lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(function (t) { lenis.raf(t * 1000); }); gsap.ticker.lagSmoothing(0); window.lenis = lenis; }
  function goTo(t) { if (lenis) lenis.scrollTo(t, { duration: 1.4 }); else if (typeof t === 'number') scrollTo(0, t); else t.scrollIntoView(); }
  $$('a[href^="#"]').forEach(function (a) { a.addEventListener('click', function (e) { var el = $(a.getAttribute('href')); if (!el) return; e.preventDefault(); closeMenu(); if (a.dataset.pick) pick(a.dataset.pick); goTo(el.id === 'top' ? 0 : el); }); });
  function pick(t) { var s = $('#fp'); for (var i = 0; i < s.options.length; i++) if (s.options[i].text === t) s.selectedIndex = i; }

  /* titres : les lettres montent */
  function splitChars(el) {
    var walk = function (node) { var out = document.createDocumentFragment(); node.childNodes.forEach(function (n) { if (n.nodeType === 3) n.textContent.split(/(\s+)/).forEach(function (p) { if (!p) return; if (/^\s+$/.test(p)) { out.appendChild(document.createTextNode(' ')); return; } var w = document.createElement('span'); w.className = 'w'; p.split('').forEach(function (ch) { var c = document.createElement('span'); c.className = 'c'; c.textContent = ch; w.appendChild(c); }); out.appendChild(w); }); else out.appendChild(n.cloneNode(true)); }); return out; };
    el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim()); var f = walk(el); el.innerHTML = ''; el.appendChild(f); $$('.w', el).forEach(function (w) { w.setAttribute('aria-hidden', 'true'); }); return $$('.c', el);
  }

  /* ---------- ACCUEIL : la vidéo du salon avance au défilement (code d'origine) ---------- */
  var introEl = $('#intro'), showIntro = !document.documentElement.classList.contains('seen') && !RM;
  try { sessionStorage.setItem('sam2-intro', '1'); } catch (e) {}
  var SETS = {
    h: [[0, 'Hammam privé'], [0.09, 'Balnéothérapie'], [0.24, 'Salle de repos'], [0.55, "Salon d'accueil"], [0.77, 'Sauna finlandais'], [0.88, 'Massothérapie']],
    f: [[0, 'Hammam privé'], [0.12, 'Balnéothérapie'], [0.27, 'Salle de repos'], [0.46, "Salon d'accueil"], [0.7, 'Sauna finlandais'], [0.86, 'Massothérapie']]
  };
  function pickSet() { return innerWidth / innerHeight >= 1 ? 'h' : 'f'; }
  var set = pickSet(), vid = $('#seq'), state = { p: 0 }, target = 0, seeking = false, ready = false;
  function loadVideo() { ready = false; seeking = false; vid.poster = 'v/' + set + '.webp'; vid.src = 'v/' + set + '.mp4'; vid.load(); }
  function doSeek() { if (!ready || seeking) return; var t = Math.min(vid.duration - 0.05, Math.max(0, target)); if (Math.abs(vid.currentTime - t) < 0.03) return; seeking = true; try { if (vid.fastSeek && Math.abs(vid.currentTime - t) > 2) vid.fastSeek(t); else vid.currentTime = t; } catch (e) { seeking = false; } }
  function render() { if (vid.duration) target = state.p * vid.duration; doSeek(); }
  vid.addEventListener('loadedmetadata', function () { ready = true; render(); });
  vid.addEventListener('seeked', function () { seeking = false; if (Math.abs(vid.currentTime - target) > 0.04) doSeek(); });
  vid.addEventListener('loadeddata', function () { $('#hero').classList.add('ready'); });
  function unlock() { var pr = vid.play(); if (pr && pr.then) pr.then(function () { vid.pause(); render(); }).catch(function () {}); }
  vid.addEventListener('canplay', unlock, { once: true });
  ['touchstart', 'pointerdown', 'wheel', 'keydown'].forEach(function (ev) { window.addEventListener(ev, function () { if (vid.paused && vid.currentTime === 0) unlock(); }, { once: true, passive: true }); });
  loadVideo();
  var rT; window.addEventListener('resize', function () { clearTimeout(rT); rT = setTimeout(function () { var ns = pickSet(); if (ns !== set) { set = ns; curCh = -1; loadVideo(); } updateChapter(); }, 150); });
  var chNum = $('.chap .num'), chName = $('.chap .name'), chBar = $('.chap .bar b'), curCh = -1;
  function updateChapter() {
    var CH = SETS[set], p = state.p, c = 0; for (var j = 0; j < CH.length; j++) if (p >= CH[j][0]) c = j;
    var s = CH[c][0], e = c < CH.length - 1 ? CH[c + 1][0] : 1; gsap.set(chBar, { scaleX: Math.min(1, (p - s) / (e - s)) });
    if (c !== curCh) { curCh = c; chNum.textContent = (c + 1) + ' / 6'; gsap.fromTo(chName, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.35, overwrite: true }); chName.textContent = CH[c][1]; }
  }
  var brand = splitChars($('.hero-brand .big'));
  var heroTl = gsap.timeline({ scrollTrigger: { trigger: '#hero', start: 'top top', end: '+=' + (mobile ? 230 : 260) + '%', pin: true, scrub: 0.5, anticipatePin: 1 } });
  heroTl.to(state, { p: 1, ease: 'none', duration: 0.9, onUpdate: function () { render(); updateChapter(); } }, 0)
    .to('.hero-brand', { y: -60, opacity: 0, ease: 'power1.in', duration: 0.12 }, 0).to('.hero-hint', { opacity: 0, duration: 0.04 }, 0).to('.nav-word', { opacity: 1, duration: 0.06 }, 0.05)
    .to('.chap', { opacity: 1, duration: 0.05 }, 0.04).to('.chap', { opacity: 0, duration: 0.04 }, 0.86)
    .fromTo('.hero-end', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.07, ease: 'none' }, 0.88).fromTo('.hero-end .tag', { y: 40 }, { y: 0, duration: 0.08, ease: 'power2.out' }, 0.88).fromTo('.hero-end .row', { y: 24 }, { y: 0, duration: 0.07, ease: 'power2.out' }, 0.9)
    .fromTo('#seq', { filter: 'brightness(1)' }, { filter: 'brightness(.55)', duration: 0.07, ease: 'none' }, 0.88).to({}, { duration: 0.08 });
  function heroIn() { gsap.fromTo(brand, { yPercent: 115 }, { yPercent: 0, duration: 1.1, stagger: 0.045, ease: 'power4.out' }); gsap.fromTo('.hero-brand .pre, .hero-brand .sub', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.8, delay: 0.35, stagger: 0.1, ease: 'power3.out' }); }
  if (showIntro) { if (lenis) lenis.stop(); gsap.fromTo('#intro .word', { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .6, ease: 'power3.out' }); gsap.to(introEl, { yPercent: -100, duration: .8, delay: .85, ease: 'power4.inOut', onStart: function () { setTimeout(heroIn, 260); }, onComplete: function () { introEl.remove(); if (lenis) lenis.start(); } }); }
  else { introEl.remove(); heroIn(); }

  /* menu */
  var menu = $('#menu'), openB = $('#openMenu'), menuOpen = false;
  function openMenu() { menuOpen = true; openB.setAttribute('aria-expanded', 'true'); if (lenis) lenis.stop(); gsap.set(menu, { visibility: 'visible' }); gsap.fromTo(menu, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: .6, ease: 'power4.inOut', overwrite: true }); gsap.fromTo('#menu nav a', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: .6, stagger: .04, delay: .2, ease: 'power3.out', clearProps: 'transform' }); $('#closeMenu').focus({ preventScroll: true }); }
  function closeMenu() { if (!menuOpen) return; menuOpen = false; openB.setAttribute('aria-expanded', 'false'); if (lenis) lenis.start(); gsap.to(menu, { clipPath: 'inset(0 0 100% 0)', duration: .5, ease: 'power4.inOut', overwrite: true, onComplete: function () { gsap.set(menu, { visibility: 'hidden' }); } }); }
  openB.addEventListener('click', openMenu); $('#closeMenu').addEventListener('click', closeMenu); document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  /* ---------- LA LANTERNE ---------- */
  var LAN = window.LAN || { S: {}, show: function () {}, touch: function () {} }, S = LAN.S, lan = $('#lan'), dim = { v: 0 }, L = { a: 1, b: 0, c: 0, rot: .2, swing: 0, px: 0 };
  var where = 0; // 1 : section des trois mondes, 2 : réservation
  function put() {
    var m = innerWidth < 760, w = innerWidth / innerHeight;
    S.lit = dim.v; S.a = where === 2 ? 1 : L.a; S.b = where === 2 ? 0 : L.b; S.c = where === 2 ? 0 : L.c; S.rot = L.rot + L.px * .5; S.sway = L.swing;
    if (where === 2) { S.x = m ? 0 : Math.min(1.5, .82 * w); S.y = m ? -.98 : -.62; S.z = m ? 8.4 : 7.2; }
    else { S.x = m ? 0 : -Math.min(1.42, .76 * w); S.y = m ? -.92 : -.02; S.z = m ? 8 : 6.1; }
    LAN.touch();
  }
  function lampe(n, on) { if (on) { where = n; ($(n === 1 ? '.lan-stage' : '.res-stage')).prepend(lan); LAN.show(true); LAN.size && LAN.size(); put(); } else if (where === n) { where = 0; LAN.show(false); } }
  var allume = function () { gsap.killTweensOf(dim); dim.v = 0; gsap.timeline({ onUpdate: put }).to(dim, { v: .5, duration: .08 }).to(dim, { v: .12, duration: .1 }).to(dim, { v: .85, duration: .12 }).to(dim, { v: .45, duration: .12 }).to(dim, { v: 1, duration: 1.1, ease: 'power2.out' }); };
  ScrollTrigger.create({ trigger: '#lanterne', start: 'top bottom', end: 'bottom top', onToggle: function (s) { lampe(1, s.isActive); } });
  ScrollTrigger.create({ trigger: '#lanterne', start: 'top 45%', onEnter: allume, onLeaveBack: function () { dim.v = 0; } });
  var lps = $$('.lp'), tabs = $$('.lan-tabs button');
  gsap.set(lps, { autoAlpha: 0 }); gsap.set(lps[0], { autoAlpha: 1 });
  var lt = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '#lanterne', start: 'top top', end: 'bottom bottom', scrub: .6, onUpdate: function (s) { var p = s.progress, i = p < .2 ? 0 : p < .5 ? 1 : p < .775 ? 2 : 3; tabs.forEach(function (b, k) { b.classList.toggle('on', k + 1 === i); }); } }, onUpdate: put });
  lt.to(L, { rot: 3.3, duration: 1 }, 0);
  [[0, 1, .16], [1, 2, .46], [2, 3, .74]].forEach(function (k) { lt.to(lps[k[0]], { autoAlpha: 0, x: -50, duration: .05 }, k[2]).fromTo(lps[k[1]], { autoAlpha: 0, x: 70 }, { autoAlpha: 1, x: 0, duration: .06, ease: 'power2.out', immediateRender: false }, k[2] + .05); });
  lt.to(L, { a: 0, b: 1, duration: .1, ease: 'power1.inOut' }, .45).to(L, { b: 0, c: 1, duration: .1, ease: 'power1.inOut' }, .73).to({}, { duration: .001 }, .999);
  tabs.forEach(function (b) { b.addEventListener('click', function () { var t = lt.scrollTrigger, p = [0, .33, .62, .92][+b.dataset.go]; goTo(t.start + (t.end - t.start) * p); }); });
  if (!RM) gsap.ticker.add(function (t) { if (!where) return; L.swing = Math.sin(t * .8) * .022; if (where) L.rot += .0011; put(); });
  if (fine) window.addEventListener('pointermove', function (e) { if (!where) return; gsap.to(L, { px: e.clientX / innerWidth - .5, duration: 1.2, ease: 'power2.out', overwrite: false, onUpdate: put }); });
  /* le retour de la lanterne à la réservation */
  ScrollTrigger.create({ trigger: '#reserver', start: 'top bottom', end: 'bottom top', onToggle: function (s) { if (s.isActive) { L.a = 1; L.b = 0; L.c = 0; dim.v = 0; } lampe(2, s.isActive); } });
  ScrollTrigger.create({ trigger: '#reserver', start: 'top 55%', onEnter: allume });
  gsap.fromTo(L, { rot: 0 }, { rot: 1.6, ease: 'none', immediateRender: false, onUpdate: put, scrollTrigger: { trigger: '#reserver', start: 'top bottom', end: 'bottom top', scrub: .6 } });

  /* ---------- HAMMAM : les portes s'ouvrent ---------- */
  gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.porte', start: 'top 78%', end: mobile ? 'top 12%' : 'top 14%', scrub: .7 } })
    .fromTo('.van.g', { rotationY: 0 }, { rotationY: -104 }, 0).fromTo('.van.d', { rotationY: 0 }, { rotationY: 104 }, 0).fromTo('.porte-in img', { scale: 1.28 }, { scale: 1 }, 0).to(window.FX || {}, { open: 1, onUpdate: function () { window.FX && FX.poke(); } }, 0);
  gsap.from('.rituel li', { x: 60, opacity: 0, duration: .8, stagger: .14, ease: 'power3.out', scrollTrigger: { trigger: '.rituel', start: 'top 78%' } });

  /* titres et mots arabes */
  $$('[data-rise]').forEach(function (el) { gsap.fromTo(splitChars(el), { yPercent: 125 }, { yPercent: 0, duration: 1, stagger: .016, ease: 'power4.out', scrollTrigger: { trigger: el, start: 'top 88%' } }); });
  $$('section:not(#lanterne) .ar').forEach(function (el) { gsap.fromTo(el, { clipPath: 'inset(-30% 0% -30% 100%)' }, { clipPath: 'inset(-30% 0% -30% 0%)', duration: 1.3, ease: 'power3.inOut', scrollTrigger: { trigger: el, start: 'top 88%' } }); }); // l'arabe s'écrit de droite à gauche

  /* ---------- THÉ : l'image se verse, les autres glissent ---------- */
  gsap.fromTo('.the-b', { clipPath: 'inset(0% 0% 100% 0% round 28px)' }, { clipPath: 'inset(0% 0% 0% 0% round 28px)', duration: 1.6, ease: 'power3.inOut', scrollTrigger: { trigger: '.the-b', start: 'top 78%' } });
  gsap.fromTo('.the-a', { clipPath: 'inset(0% 100% 0% 0% round 28px)' }, { clipPath: 'inset(0% 0% 0% 0% round 28px)', duration: 1.3, ease: 'power3.inOut', scrollTrigger: { trigger: '.the-a', start: 'top 85%' } });
  gsap.fromTo('.the-c, .the-d', { clipPath: 'inset(100% 0% 0% 0% round 28px)' }, { clipPath: 'inset(0% 0% 0% 0% round 28px)', duration: 1.2, stagger: .15, ease: 'power3.inOut', scrollTrigger: { trigger: '.the-d', start: 'top 80%' } });
  $$('.the img').forEach(function (i) { gsap.fromTo(i, { scale: 1.16 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: i, start: 'top bottom', end: 'bottom top', scrub: true } }); });

  /* ---------- BOUDDHA ---------- */
  var B = window.BOU;
  ScrollTrigger.create({ trigger: '#bouddha', start: 'top bottom', end: 'bottom top', onToggle: function (s) { B.visible = s.isActive; if (s.isActive) { B.size && B.size(); } }, onUpdate: function (s) { if (!B._ptr) { var m = innerWidth < 760; B.tx = m ? .16 + .7 * s.progress : .06 + .42 * s.progress; B.ty = (m ? .2 : .34) + .16 * Math.sin(s.progress * 6.28); } } });
  var bs = $('.bou-stage'); bs.addEventListener('pointermove', function (e) { var r = bs.getBoundingClientRect(); B._ptr = true; B.tx = Math.min(innerWidth < 760 ? 1 : .5, (e.clientX - r.left) / r.width); B.ty = (e.clientY - r.top) / r.height; }); bs.addEventListener('pointerleave', function () { B._ptr = false; });
  if (!RM) { var br = { k: .75 }; gsap.timeline({ repeat: -1, onUpdate: function () { if (B.visible) { B.k = br.k * (innerWidth < 760 ? .62 : 1); B.dirty = true; } } }).call(function () { bs.classList.remove('exp'); }).to(br, { k: 1.3, duration: 4, ease: 'sine.inOut' }).call(function () { bs.classList.add('exp'); }).to(br, { k: .7, duration: 6, ease: 'sine.inOut' }); } else B.k = innerWidth < 760 ? .75 : 1.15;

  function bol(x, y) { B.strike && B.strike(x, y); }
  $('#bol').addEventListener('click', function () { var m = innerWidth < 760; bol(m ? .5 : .33, m ? .26 : .40); });
  bs.addEventListener('click', function (e) { if (e.target.closest('button')) return; var r = bs.getBoundingClientRect(); bol((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height); });

  /* ---------- MASSAGES ---------- */
  var mps = $$('.mp'); mps.forEach(function (m) { var on = function () { if (innerWidth <= 900) return; mps.forEach(function (x) { x.classList.toggle('on', x === m); }); }; m.addEventListener('pointerenter', on); m.addEventListener('focus', on); m.addEventListener('click', on); });
  gsap.from(mps, { yPercent: 24, opacity: 0, duration: 1.1, stagger: .09, ease: 'power3.out', scrollTrigger: { trigger: '.mas', start: 'top 86%' } });

  /* ---------- LA FENÊTRE EMBUÉE : dehors la neige, dedans le spa ---------- */
  (function () {
    var box = $('#buee'), c = $('#neige'), x = c.getContext('2d'), im = new Image(), ok = false, W, H, d, last = null, prog = 0, hint = $('.buee-h'), man = document.createElement('canvas'), mx = man.getContext('2d'), touched = false;
    function brush(a, X, Y, r) { var g = a.createRadialGradient(X, Y, r * .25, X, Y, r); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(.7, 'rgba(0,0,0,.85)'); g.addColorStop(1, 'rgba(0,0,0,0)'); a.fillStyle = g; a.beginPath(); a.arc(X, Y, r, 0, 7); a.fill(); }
    var base = document.createElement('canvas');
    function size() {
      if (!ok) return; W = box.clientWidth; H = box.clientHeight; d = Math.min(devicePixelRatio || 1, 1.4); [c, man, base].forEach(function (k) { k.width = W * d; k.height = H * d; });
      var b = base.getContext('2d'), s = Math.max(W / im.width, H / im.height) * 1.02 * d, iw = im.width * s, ih = im.height * s, ox = W < 760 ? .97 : .5; b.drawImage(im, (W * d - iw) * ox, (H * d - ih) * .45, iw, ih);
      var g = b.createLinearGradient(0, 0, 0, H * d); g.addColorStop(0, 'rgba(236,242,250,.10)'); g.addColorStop(.5, 'rgba(226,234,246,.12)'); g.addColorStop(1, 'rgba(24,34,92,.62)'); b.fillStyle = g; b.fillRect(0, 0, W * d, H * d);
      for (var i = 0; i < W * .5; i++) { b.fillStyle = 'rgba(255,255,255,' + (.35 + Math.random() * .6) + ')'; b.beginPath(); b.arc(Math.random() * W * d, Math.random() * H * d, (Math.random() * Math.random() * 4 + .8) * d, 0, 7); b.fill(); }
      var t = $('.bt', box), cs = getComputedStyle(t), r = t.getBoundingClientRect(), q = box.getBoundingClientRect(), fs = parseFloat(cs.fontSize) * d, lh = parseFloat(cs.lineHeight) * d; b.fillStyle = '#fff'; b.font = fs + 'px Rakkas'; b.textBaseline = 'alphabetic';
      var y0 = (r.top - q.top) * d + lh * .5 + fs * .30; ['Frette', 'dehors.'].forEach(function (w, i) { b.fillText(w, (r.left - q.left) * d, y0 + i * lh); }); draw();
    }
    function P(t) { var k = 4.5, a = t * k, i = Math.floor(a), f = a - i, dir = i % 2 ? 1 - f : f; return [(-.08 + 1.16 * dir) * W * d, (.1 + .84 * (i + f * .55) / k + .05 * Math.sin(f * 9)) * H * d]; }
    function draw() {
      x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, c.width, c.height); x.globalAlpha = Math.min(1, (1 - prog) / .14); x.drawImage(base, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'destination-out'; x.drawImage(man, 0, 0);
      var pp = Math.min(1, prog / .86), n = Math.round(pp * 130), r = H * d * .2; for (var i = 0; i < n; i++) { var p = P(i / 130); brush(x, p[0], p[1], r); }
    }
    im.onload = function () { ok = true; (document.fonts ? document.fonts.load('80px Rakkas', 'Frette') : Promise.resolve()).then(size, size); }; im.src = 'img/maison-neige.webp';
    var o = { p: 0 }; gsap.to(o, { p: 1, ease: 'none', onUpdate: function () { if (Math.abs(o.p - prog) > .002) { prog = o.p; if (window.FX && FX.ride && prog > .02 && prog < .86) { var w = P(Math.min(1, prog / .86)); FX.ride(w[0] / d, w[1] / d); } if (!touched) hint.style.opacity = prog > .3 ? 0 : 1; if (ok) draw(); } }, scrollTrigger: { trigger: box, start: 'top top', end: mobile ? '+=70%' : '+=85%', scrub: .5, pin: true, anticipatePin: 1 } });
    box.addEventListener('pointermove', function (e) { if (!ok || e.pointerType === 'touch' && !e.isPrimary) return; var r = box.getBoundingClientRect(); window.FX && FX.ride && FX.ride(e.clientX - r.left, e.clientY - r.top); var X = (e.clientX - r.left) * d, Y = (e.clientY - r.top) * d, R = Math.min(W, H) * d * .12; if (last) { var D = Math.hypot(X - last[0], Y - last[1]), n = Math.max(1, Math.ceil(D / (R * .3))); if (D < R * 8) for (var i = 1; i <= n; i++) brush(mx, last[0] + (X - last[0]) * i / n, last[1] + (Y - last[1]) * i / n, R); } last = [X, Y]; if (!touched) { touched = true; hint.style.opacity = 0; } draw(); });
    box.addEventListener('pointerleave', function () { last = null; });
    var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(size, 200); });
  })();
  $$('.qc figure').forEach(function (f, i) { gsap.fromTo(f, { clipPath: 'inset(100% 0% 0% 0% round 28px)' }, { clipPath: 'inset(0% 0% 0% 0% round 28px)', duration: 1.3, ease: 'power4.inOut', scrollTrigger: { trigger: f, start: 'top 86%' } }); gsap.fromTo($('img', f), { yPercent: -5, scale: 1.14 }, { yPercent: 5, scale: 1.14, ease: 'none', scrollTrigger: { trigger: f, start: 'top bottom', end: 'bottom top', scrub: true } }); });

  /* ---------- LE CERCLE : un trait de pinceau qui se referme ---------- */
  (function () {
    var c = $('#enso'), x = c.getContext('2d'), N = 110, bris = [], seed = 7, rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (var i = 0; i < N; i++) { var u = i / N; bris.push({ r: (u - .5), a: .35 + rnd() * .65, w: 1.2 + rnd() * 2.4, s: rnd() * .09, e: rnd() * .22 * (.4 + Math.abs(u - .5) * 2), j: rnd() * 6.28 }); }
    var ST = [['Chaleur', '15 minutes', 'Le hammam ou le sauna, le temps d’emmagasiner la chaleur.'], ['Fraîcheur', 'Quelques secondes', 'Douche froide ou glace sur la peau. Les braves essaient le bain froid.'], ['Repos', '10 à 15 minutes', 'Le corps retrouve sa température. Ne sautez pas cette étape.'], ['Détente', 'À votre rythme', 'Le spa extérieur vous réchauffe doucement. Puis on recommence.']], cur = 0, pr = 0;
    function draw(p) {
      pr = p; var w = c.width = c.clientWidth * Math.min(devicePixelRatio || 1, 1.6), R = w * .39, th = w * .085, A0 = -2.2, k = w / 620; x.translate(w / 2, w / 2); x.lineCap = 'round';
      bris.forEach(function (b) { var a1 = A0 + b.s, span = (6.05 - b.e) * p, th2 = th; if (span <= .02) return; x.strokeStyle = 'rgba(245,165,58,' + b.a + ')'; x.lineWidth = b.w * k; x.beginPath(); var n = Math.max(6, Math.ceil(span * 16)); for (var i = 0; i <= n; i++) { var t = i / n, a = a1 + span * t, full = (a - A0) / 6.05, thin = .55 + .55 * Math.sin(full * 2.6 + .5), rr = R + b.r * th2 * thin + Math.sin(a * 2 + 1) * w * .006; x[i ? 'lineTo' : 'moveTo'](Math.cos(a) * rr, Math.sin(a) * rr); } x.stroke(); });
    }
    c.height = 1; function sz() { c.height = c.clientHeight * Math.min(devicePixelRatio || 1, 1.6); draw(pr); } sz(); window.addEventListener('resize', sz);
    var od = draw; draw = function (p) { c.height = c.clientHeight * Math.min(devicePixelRatio || 1, 1.6); od(p); };
    function txt(i) { if (i === cur) return; cur = i; var el = ['#enT', '#enS', '#enP'].map(function (s) { return $(s); }); gsap.to(el, { opacity: 0, y: -12, duration: .18, overwrite: true, onComplete: function () { el.forEach(function (e, k) { e.textContent = ST[i][k]; }); gsap.fromTo(el, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .45, stagger: .05, ease: 'power3.out' }); } }); }
    var o = { p: 0 }; gsap.to(o, { p: 1, ease: 'none', onUpdate: function () { draw(o.p); txt(Math.min(3, Math.floor(o.p * 3.999))); }, scrollTrigger: { trigger: '#thermal', start: mobile ? 'top 60%' : 'top 62%', end: mobile ? 'top -40%' : 'bottom 88%', scrub: .5 } });
  })();
  var TAR = [[65, 100, 135, 160], [75, 120, 156, 172], [85, 140, 177, 188], [100, 160, 186, 200]], sel = { p: 1, t: 0 }, shown = { v: 100 };
  function prix() { var v = TAR[sel.t][sel.p], n = sel.p + 1; gsap.to(shown, { v: v, duration: .5, ease: 'power2.out', overwrite: true, onUpdate: function () { $('#prix').textContent = Math.round(shown.v) + '\u00a0$'; } }); var each = v / n; $('#prixN').textContent = n === 1 ? 'Toute la maison pour vous, serviettes et thé inclus.' : (each % 1 ? 'Environ ' + Math.round(each) : each) + ' $ par personne, serviettes et thé inclus.'; $('#fq').selectedIndex = sel.p; }
  $$('.seg').forEach(function (s) { s.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; $$('button', s).forEach(function (k) { k.classList.toggle('on', k === b); k.setAttribute('aria-pressed', k === b); }); sel[s.dataset.k] = +b.dataset.v; prix(); }); });

  /* ---------- FORFAITS ---------- */
  var F = [
    ['Massage et spa', 130, '1 h d’accès privé', ['Massage de 60 min', 'Hammam, sauna et spa extérieur'], 'pierres2', 'moi', '50% 70%', 'Massage et spa (130 $)'],
    ['Rituel et massage', 155, '1 h d’accès privé', ['Exfoliation dans le hammam', 'Massage de 30 min', 'Hammam, sauna et spa extérieur'], 'douche', 'moi', '50% 90%', 'Rituel hammam et massage (155 $)'],
    ['Thermale du matin', 95, '2 personnes, 2 h', ['Lundi au vendredi, 9 h à midi', 'Hammam, sauna et spa extérieur', 'Thé à la menthe'], 'spa-jour', 'deux', '60% 60%', 'Thermale du matin (95 $)'],
    ['Solo', 165, '2 h 30', ['Massage de 30 min', 'Rituel hammam', 'Accès privé de 1 h 30', 'Peignoir, gant kessa et thé'], 'hamac', 'moi', '60% 70%', 'Solo (165 $)'],
    ['Duo', 190, 'Pour deux, 3 h', ['Massage de 30 min par personne', 'Accès privé de 2 h', 'Peignoirs et thé à la menthe'], 'bar-duo', 'deux', '50% 60%', 'Duo (190 $)'],
    ['Détente', 160, '2 h 30', ['Massage de 60 min', 'Exfoliation et enveloppement au choix', 'Bain de balnéothérapie', 'Peignoir et thé à la menthe'], 'balneo', 'moi', '0% 90%', 'Détente (160 $)'],
    ['Visage', 180, '3 h', ['Rituel hammam', 'Massage et soin du visage de 1 h 30', 'Peignoir, gant kessa et thé'], 'visage', 'moi', '50% 50%', 'Visage (180 $)'],
    ['Soirée de filles', 200, 'Pour quatre, 3 h 30', ['Hammam, sauna et spa extérieur', 'Serviettes et thé à la menthe'], 'spa-bleu', 'amies', '70% 60%', 'Soirée de filles (200 $)']
  ];
  $('#arches').innerHTML = F.map(function (f) { return '<article class="arc" data-g="' + f[5] + '"><div class="arc-i"><img src="img/' + f[4] + '.webp" alt="" loading="lazy" style="object-position:' + f[6] + '"></div><h3>' + f[0] + '</h3><p class="arc-p"><b>' + f[1] + ' $</b><span>' + f[2] + '</span></p><ul>' + f[3].map(function (l) { return '<li>' + l + '</li>'; }).join('') + '</ul><a class="btn btn-bleu" href="#reserver" data-pk="' + f[7] + '">Réserver</a></article>'; }).join('');
  $('#arches').addEventListener('click', function (e) { var a = e.target.closest('[data-pk]'); if (!a) return; e.preventDefault(); pick(a.dataset.pk); goTo($('#reserver')); });
  $('.filtre').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; $$('.filtre button').forEach(function (k) { k.classList.toggle('on', k === b); }); $$('.arc').forEach(function (a) { a.classList.toggle('off', !!b.dataset.f && a.dataset.g !== b.dataset.f); }); });
  $$('.arc-i').forEach(function (a, i) { gsap.fromTo($('img', a), { yPercent: 104 }, { yPercent: 0, duration: 1.2, delay: (i % (innerWidth > 1000 ? 4 : 2)) * .1, ease: 'power4.out', scrollTrigger: { trigger: a, start: 'top 88%' } }); });

  $$('[data-rail]').forEach(function (r) {
    var d = document.createElement('div'); d.className = 'fl'; d.innerHTML = '<button type="button" aria-label="Précédent"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><button type="button" aria-label="Suivant"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button>'; r.after(d);
    var b = $$('button', d), up = function () { b[0].disabled = r.scrollLeft < 8; b[1].disabled = r.scrollLeft > r.scrollWidth - r.clientWidth - 8; }; r.addEventListener('scroll', up, { passive: true }); up();
    b.forEach(function (k, i) { k.addEventListener('click', function () { r.scrollBy({ left: (i ? 1 : -1) * (r.firstElementChild.offsetWidth + 14), behavior: RM ? 'auto' : 'smooth' }); }); });
  });
  $('.filtre').addEventListener('click', function () { $('#arches').scrollLeft = 0; });

  /* ---------- MERCI : les mots s'allument ---------- */
  $$('[data-allume]').forEach(function (p) { p.innerHTML = p.textContent.split(/\s+/).map(function (w) { return '<span class="mot">' + w + '</span>'; }).join(' '); gsap.to($$('.mot', p), { opacity: 1, stagger: .05, ease: 'none', scrollTrigger: { trigger: p, start: 'top 82%', end: 'top 30%', scrub: .4 } }); });
  $$('.avis figure').forEach(function (f) { gsap.fromTo(f, { opacity: .16 }, { opacity: 1, ease: 'none', scrollTrigger: { trigger: f, start: 'top 90%', end: 'top 62%', scrub: .4 } }); });
  var mer = $('#merci'); gsap.fromTo(mer, { '--ly': '0%', '--lx': '20%' }, { '--ly': '95%', '--lx': '74%', ease: 'none', scrollTrigger: { trigger: mer, start: 'top bottom', end: 'bottom top', scrub: true } });

  /* ---------- CERTIFICAT ---------- */
  var cc = $('#cc'); cc.innerHTML = F.map(function (f) { return '<option>' + f[0] + ', ' + f[1] + ' $</option>'; }).join('') + '<option>Rituel hammam, 100 $</option><option>Montant au choix</option>'; cc.selectedIndex = 3;
  function carte() { var n = $('#cp').value.trim() || 'Maman', v = $('#vp'); v.textContent = n; v.style.fontSize = n.length > 9 ? (100 * 9 / n.length * 1.05).toFixed(0) + '%' : ''; if (n.length > 9) v.style.fontSize = 'clamp(26px,' + (7.4 * 9 / n.length).toFixed(2) + 'vw,' + Math.round(118 * 9 / n.length) + 'px)'; $('#vd').textContent = $('#cd').value.trim() || 'Nous autres'; $('#vc').textContent = 'Forfait ' + cc.value; if (/^Mont|^Ritu.*100/.test(cc.value)) $('#vc').textContent = cc.value; }
  $('#cform').addEventListener('input', carte); carte();
  $('#cform').addEventListener('submit', function (e) { e.preventDefault(); location.href = 'mailto:spa-samelya@outlook.com?subject=' + encodeURIComponent('Certificat-cadeau') + '&body=' + encodeURIComponent('Bonjour,\n\nJe voudrais offrir un certificat-cadeau.\nPour : ' + ($('#cp').value || '') + '\nDe la part de : ' + ($('#cd').value || '') + '\nLa pause : ' + cc.value + '\n\nMon téléphone : '); });
  var ca = $('#carte'); gsap.fromTo(ca, { rotationY: -38, rotationX: 16, y: 90 }, { rotationY: -7, rotationX: 5, y: 0, ease: 'none', scrollTrigger: { trigger: '.carte-p', start: 'top 100%', end: 'top 32%', scrub: .6, onLeave: function () { ca._ok = 1; }, onEnterBack: function () { ca._ok = 0; } } });
  if (fine) $('#cadeau').addEventListener('pointermove', function (e) { var r = ca.getBoundingClientRect(), a = Math.max(-1, Math.min(1, (e.clientX - r.left) / r.width * 2 - 1)), b = Math.max(-1, Math.min(1, (e.clientY - r.top) / r.height * 2 - 1)); ca.style.setProperty('--gx', (50 + a * 45) + '%'); ca.style.setProperty('--gy', (50 + b * 45) + '%'); });

  /* ---------- VISITER ---------- */
  gsap.fromTo('.vis-p img', { scale: 1.18 }, { scale: 1.02, ease: 'none', scrollTrigger: { trigger: '.vis-p', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.from('#days li', { x: 40, opacity: 0, duration: .6, stagger: .06, ease: 'power3.out', scrollTrigger: { trigger: '#days', start: 'top 90%' } });
  (function () {
    var H = { 0: [10, 17], 1: [9, 20], 2: [9, 20], 3: [9, 20], 4: [9, 21], 5: [9, 21], 6: [10, 17] }, N2 = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'], now, d, h;
    try { var f = {}; new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Toronto', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).forEach(function (p) { f[p.type] = p.value; }); d = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(f.weekday.slice(0, 3)); h = +f.hour + f.minute / 60; } catch (e) { now = new Date(); d = now.getDay(); h = now.getHours() + now.getMinutes() / 60; }
    var el = $('#days [data-d="' + d + '"]'); if (el) el.classList.add('on');
    var st = $('#st'), big = $('#stBig'), note = $('#stNote'), t = H[d];
    if (h >= t[0] && h < t[1]) { $('span', st).textContent = 'Ouvert maintenant'; big.textContent = 'Jusqu’à ' + t[1] + ' h'; }
    else if (h < t[0]) { st.classList.add('off'); $('span', st).textContent = 'Fermé pour le moment'; big.textContent = 'Ouvre à ' + t[0] + ' h'; }
    else { var n = (d + 1) % 7; st.classList.add('off'); $('span', st).textContent = 'Fermé pour ce soir'; big.textContent = 'Demain, ' + H[n][0] + ' h'; note.textContent = 'De retour ' + N2[n] + ' à ' + H[n][0] + ' h. Sur réservation seulement.'; }
    var ouv = h >= t[0] && h < t[1], mo = new Date().getMonth(), jr = new Date().getDate(), fetes = (mo === 11 && jr >= 24) || (mo === 0 && jr <= 2);
    $('#dot').classList.toggle('off', !ouv || fetes); $('#direct').textContent = fetes ? 'Temps des Fêtes, appelez-nous' : ouv ? 'Ouvert jusqu’à ' + t[1] + ' h' : h < t[0] ? 'Ouvre à ' + t[0] + ' h' : 'Ouvre demain à ' + H[(d + 1) % 7][0] + ' h';
    $('#cesoir').textContent = fetes ? 'Les heures peuvent changer pendant les Fêtes.' : ouv ? 'On est ouvert jusqu’à ' + t[1] + ' h. Demandez s’il reste une place aujourd’hui.' : ''; if (fetes) note.textContent = 'Les heures peuvent changer pendant les Fêtes : appelez avant de venir.';
  })();
  $$('.faq details').forEach(function (d) { $('summary', d).addEventListener('click', function (e) { e.preventDefault(); var a = $('.ans', d); if (d.open) gsap.to(a, { height: 0, duration: .35, ease: 'power2.inOut', onComplete: function () { d.open = false; a.style.height = ''; ScrollTrigger.refresh(); } }); else { d.open = true; gsap.fromTo(a, { height: 0 }, { height: 'auto', duration: .45, ease: 'power2.out', onComplete: function () { a.style.height = ''; ScrollTrigger.refresh(); } }); } }); });

  /* ---------- RÉSERVER ---------- */
  gsap.from('.form', { y: 110, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: '.form', start: 'top 98%' } });
  gsap.fromTo('.fsig', { yPercent: 34 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.fsig', start: 'top bottom', end: 'bottom bottom', scrub: true } });
  (function () {
    var f = $('#form'), ok = $('#fok'), b = $('#fsend');
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var bad = $$('[required]', f).filter(function (i) { return !i.value.trim(); });
      if (bad.length) { bad[0].focus(); bad.forEach(function (i) { i.style.borderColor = '#C23B2A'; }); ok.textContent = 'Il manque votre nom ou votre téléphone.'; return; }
      var v = function (id) { return document.getElementById(id).value; };
      b.disabled = true; ok.textContent = 'Votre courriel est prêt : il ne reste qu’à l’envoyer.';
      location.href = 'mailto:spa-samelya@outlook.com?subject=' + encodeURIComponent('Demande de réservation : ' + v('fp')) + '&body=' + encodeURIComponent('Bonjour,\n\nJe voudrais réserver : ' + v('fp') + '\nDate souhaitée : ' + (v('fd') || 'à confirmer') + '\nPersonnes : ' + v('fq') + '\n\n' + v('fm') + '\n\n' + v('fn') + '\n' + v('ft'));
      setTimeout(function () { b.disabled = false; }, 4000);
    });
    $$('[required]', f).forEach(function (i) { i.addEventListener('input', function () { i.style.borderColor = ''; }); });
  })();

  /* navigation */
  var nav = $('#nav'), mbar = $('#mbar'), lastY = 0;
  gsap.set('.nav-word', { opacity: 0 });
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: function () { var y = scrollY, end = heroTl.scrollTrigger.end, lz = lt.scrollTrigger, past = y > end + innerHeight * .9 && !(y > lz.start - 80 && y < lz.end); nav.classList.toggle('solid', past); nav.classList.toggle('hide', y > lastY + 3 && y > lz.end); if (y < lastY - 3) nav.classList.remove('hide'); lastY = y; mbar.classList.toggle('on', y > end - 60 && $('#reserver').getBoundingClientRect().top > innerHeight * .55); } });

  var dlg = $('#privacy'); $$('[data-privacy]').forEach(function (b) { b.addEventListener('click', function () { dlg.showModal && dlg.showModal(); }); });
  $('#yr').textContent = new Date().getFullYear();
  function ref() { ScrollTrigger.sort(); ScrollTrigger.refresh(); }
  ref(); window.addEventListener('load', ref); if (document.fonts && document.fonts.ready) document.fonts.ready.then(ref);
  if (DEBUG) { dbg.style.display = 'block'; setInterval(function () { dbg.textContent = 'video ' + set + ' prêt:' + ready + ' t:' + (vid.currentTime || 0).toFixed(1) + '\nlanterne prêt:' + LAN.ready + ' err:' + LAN.err + ' où:' + where + ' lum:' + dim.v.toFixed(2) + '\nréduit:' + RM + ' lenis:' + !!lenis + ' ' + innerWidth + 'x' + innerHeight + '\n' + errors.join('\n'); }, 500); }
})();
