/* LVO m110 · mise en scène : un seul gâteau 3D traverse la page (accueil, fabrication, composeur, bougies). */
(function () {
  'use strict';
  var L = window.LVO, d = document, B = d.body, $ = function (s) { return d.querySelector(s); }, $$ = function (s) { return [].slice.call(d.querySelectorAll(s)); };
  var cl = function (x) { return x < 0 ? 0 : x > 1 ? 1 : x; }, ss = function (a, b, x) { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); }, mix = function (a, b, t) { return a + (b - a) * t; };
  var still = /[?&]calme/.test(location.search), W, H, sy = 0, mob, off = {};
  var lay = L.lay;
  var hero = $('.hero'), fab = $('.fab'), wheel = $('.wheel'), comp = $('.comp'), info = $('.info'), fin = $('.fin'), slot = $('.slot');
  if (window.Lenis && !still && matchMedia('(hover:hover)').matches) { var ln = new Lenis({ lerp: .11 }); (function r(t) { ln.raf(t); requestAnimationFrame(r); })(0); $$('a[href^="#"]').forEach(function (a) { a.addEventListener('click', function (e) { var t = $(a.getAttribute('href')); if (t) { e.preventDefault(); ln.scrollTo(t); } }); }); }

  /* napperon : contour festonné */
  (function () { var p = '', n = 26, i; for (i = 0; i < n; i++) { var a = i / n * 6.2832; p += '<circle cx="' + (50 + 43 * Math.cos(a)).toFixed(2) + '" cy="' + (50 + 43 * Math.sin(a)).toFixed(2) + '" r="5.6"/>'; } var h = ''; for (i = 0; i < n; i++) { var b = (i + .5) / n * 6.2832; h += '<circle cx="' + (50 + 38.5 * Math.cos(b)).toFixed(2) + '" cy="' + (50 + 38.5 * Math.sin(b)).toFixed(2) + '" r="1.25"/>'; } var s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><mask id="m"><rect width="100" height="100" fill="#fff"/><g fill="#000">' + h + '</g></mask><g mask="url(#m)"><circle cx="50" cy="50" r="43.5"/>' + p + '</g></svg>'; d.documentElement.style.setProperty('--nap', 'url("data:image/svg+xml,' + encodeURIComponent(s) + '")'); })();

  var K = null, spec = Object.assign({}, L.spec), sig = L.spec, mode = '';
  function boot() { try { K = window.THREE && Cake3D.start($('#c'), { stand: L.stand, metal: L.metal, poche: L.poche, auto: !still }); } catch (e) { K = null; } if (!K) { B.classList.add('nogl'); return; } K.set(sig); mode = 'sig'; measure(); requestAnimationFrame(tick); }

  function top(e) { return e.getBoundingClientRect().top + scrollY; }
  var bigY = 0;
  function measure() {
    W = innerWidth; H = innerHeight; mob = W <= 800; if (K) K.size();
    off = { fab: top(fab), fabH: fab.offsetHeight, wh: top(wheel), whH: wheel.offsetHeight, co: top(comp), coH: comp.offsetHeight, inf: top(info), infH: info.offsetHeight, fin: top(fin), finH: fin.offsetHeight };
    var bg = $('.big'); if (bg) { bg.style.fontSize = '100px'; var w = bg.getBoundingClientRect().width; bg.style.fontSize = Math.min(100 * (W * (mob ? .9 : .93)) / w, H * .42) + 'px'; var bb = bg.getBoundingClientRect(); bigY = bb.top + scrollY + bb.height * .62; }
    var h1 = $('.hero h1'); h1.style.fontSize = h1.style.maxWidth = ''; var g = 0, x0 = h1.getBoundingClientRect().left, mw = mob ? W - x0 * 2 : lay === 'la' ? W * .56 - x0 : lay === 'lc' ? W * .53 - x0 : lay === 'ld' ? W * .97 - x0 : 0, mh = H * (mob ? .235 : lay === 'lb' ? .27 : .47); if (mw) h1.style.maxWidth = mw + 'px';
    while (g++ < 16 && (h1.scrollWidth > h1.clientWidth + 1 || h1.offsetHeight > mh)) h1.style.fontSize = parseFloat(getComputedStyle(h1).fontSize) * .94 + 'px';
  }

  /* le haut du gâteau ne dépasse jamais la limite donnée */
  function fit(q, lim, ex) { if (K.bento) { if (ex > .7) { q[1] = H * .62; q[2] = Math.min(q[2] * 1.1, H * .72); } return q; } var k = (K.h + ex - .32) / 3; q[2] = Math.min(q[2], (q[1] - lim) / k); return q; }
  function pose(k) {
    var ch = $('#c').clientHeight, big = sig.type === 'bento' ? 1.06 : 1;
    if (mob && k === 'hero') { var ht = hero.getBoundingClientRect().top, h1b = $('.hero h1').getBoundingClientRect().bottom - ht + 8, rt0 = $('.hero .r').getBoundingClientRect().top - ht - 6, gap = Math.max(120, rt0 - h1b), hh = (K.h + .06) / 3, lo = 1.24 / 3, sz = Math.min(W * 1.04, gap / (K.bento ? .82 : hh + lo)); return [W / 2, K.bento ? h1b + gap * .56 : h1b + hh * sz + (gap - (hh + lo) * sz) / 2, sz]; }
    if (mob) { var m = Math.min(W * 1.02, H * .52); return { hero: [W / 2, H * (lay === 'lc' ? .5 : .5), m * (lay === 'lc' ? 1.16 : 1)], fab: fit([W / 2, H * .4, Math.min(W * 1.02, H * .58)], 26, .3), comp: fit([W / 2, H * .27, Math.min(W * .98, H * .5)], 14, .1), fin: fit([W / 2, H * .6, Math.min(W * 1.02, H * .56)], $('.fin h2').offsetHeight + H * .1, .8) }[k]; }
    if (k === 'fin') { var y0 = H * .6, tl = $('.fin h2').offsetHeight + H * .1; return fit([W * .5, y0, Math.min(H * .74, W * .5)], tl, .8); }
    var R = { la: [W * .785, H * .56, Math.min(H * .92, W * .52)], lb: [W * .5, H * .6, Math.min(H * .82, W * .405)], lc: [W * .75, H * .6, Math.min(H * 1.14, W * .64)], ld: [W * .27, H * .54, Math.min(H * .9, W * .5)] };
    if (k === 'hero' && lay === 'lb') { var ql = fit(R.lb, bigY, .1); ql[2] = Math.max(ql[2], Math.min(W * .37, H * .62)); return ql; }
    if (k === 'hero') return fit(R[lay], 106, .3); var rt = fab.classList.contains('rt');
    if (k === 'fab') return fit([rt ? W * .3 : W * .7, H * .56, Math.min(H * .92, W * .54)], 40, .2);
    return fit([comp.classList.contains('rt') ? W * .26 : W * .74, H * .57, Math.min(H * .9, W * .5)], 40, .1);
  }
  var dock = $('.dock'), bgs = L.bgs, bgNow = '', li = $$('.fab li'), pls = $$('.pl'), txs = $$('.wheel .tx>div'), last = 0, blown = false, cur = -1, P0 = null;
  function setBg(c) { if (c !== bgNow) { bgNow = c; B.style.backgroundColor = c; } }

  function tick(t) {
    requestAnimationFrame(tick); var dt = Math.min(.05, (t - last) / 1000 || .016); last = t; var y = scrollY, dy = y - sy; sy = y;
    var a, b, k, p = 1, night = 0, hide = false;
    if (y < off.fab) { k = ss(.12, .95, y / off.fab); a = pose('hero'); b = pose('fab'); P0 = [mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k)]; p = 1 - ss(.3, .96, y / off.fab); if (mob && y < off.fab * .9) P0[1] -= y * (1 - k) * .7; }
    else if (y < off.wh) { P0 = pose('fab').slice(); p = cl((y - off.fab) / ((off.fabH - H) * .94)); var ov = y - (off.fab + off.fabH - H); if (ov > 0) P0[1] -= ov; }
    else if (y < off.inf) { P0 = pose('comp').slice(); var under = y - off.co; if (!mob && under < 0) P0[1] -= under; else if (!mob && y > off.co + off.coH - H) P0[1] -= y - (off.co + Math.max(0, off.coH - H)); else if (mob) { if (under < 0) P0[1] -= under; else { var e = y - (off.co + off.coH - H * .5); if (e > 0) P0[1] -= e; } } }
    else { P0 = pose('fin').slice(); var u2 = y - off.fin; if (u2 < 0) P0[1] -= u2 * .35; night = blown ? 0 : ss(-.55, .02, u2 / H); }
    /* on ne dessine pas la 3D derrière les sections pleines */
    hide = (y > off.wh && y + H < off.co) || (y > off.inf && y + H < off.fin) || d.hidden;
    var want = y < off.wh + off.whH / 2 ? 'sig' : 'comp'; if (want !== mode) { mode = want; K.set(want === 'sig' ? sig : spec); }
    K.place(P0[0], P0[1], P0[2]); K.progress(p); N += (night - N) * Math.min(1, dt * 6); if (Math.abs(N - night) < .004) N = night; K.night(N); var inF = y > off.fin - H * .8; K.candles(inF && !blown ? 1 : 0); K.stay = inF; K.home = mode === 'comp' && !B.dataset.drag && performance.now() < homeT; K.homeA = 0;
    if (!still) K.kick(cl(Math.abs(dy) / 120) * Math.sign(dy) * .35);
    setBg(y > off.fin - H * .55 ? (blown ? bgs.apres : bgs.nuit) : y > off.inf ? bgs.comp : y > off.wh ? bgs.comp : y > off.fab - H * .5 ? bgs.fab : bgs.hero); B.classList.toggle('night', y > off.fin - H * .4 && !blown);
    if (mob) dock.classList.toggle('on', y > H * .7 && !(y > off.co - H * .8 && y < off.co + off.coH - H * .3) && y < off.fin - H * .5);
    /* étapes */
    if (y > off.fab - H && y < off.wh) { var s = Math.min(3, Math.floor(p * 4 * .9999)); if (y < off.fab) s = 0; li.forEach(function (x, i) { x.classList.toggle('on', i === s); x.style.setProperty('--f', y < off.fab ? 0 : cl(p * 4 - i)); }); }
    /* plateau */
    if (y > off.wh - H && y < off.co) { var n = txs.length, q = cl((y - off.wh) / (off.whH - H)) * (n - 1), f = Math.floor(q), z = f + ss(.18, .82, q - f), st = L.pas; wheel.style.setProperty('--ro', (-z * st).toFixed(3)); pls.forEach(function (x, i) { var v = 1 - cl(Math.abs(i - pls.off - z)); x.firstElementChild.style.setProperty('--z', (.62 + .38 * v).toFixed(3)); }); var c = Math.round(z); if (c !== cur) { cur = c; txs.forEach(function (x, i) { x.classList.toggle('on', i === c); }); } }
    if (y > off.inf - H && y < off.fin) { var r = slot.getBoundingClientRect(); slot.style.setProperty('--pr', ss(0, 1, (H * .98 - r.top) / (H * .72)).toFixed(3)); var ph = $('.ph'), rp = ph.getBoundingClientRect(); ph.style.setProperty('--py', cl((H - rp.top) / (H + rp.height)).toFixed(3)); }
    if (lay === 'ld' && y < off.fab) hero.style.setProperty('--turn', (-K.rot * 57.3 * .5).toFixed(2) + 'deg');
    K.frame(dt, hide);
  }
  var N = 0, homeT = 0; pls.off = L.dec;

  /* on fait tourner le plateau à la souris ou au doigt */
  $$('.grab').forEach(function (g) { var x = null, lt = 0, v = 0; g.addEventListener('pointerdown', function (e) { x = e.clientX; v = 0; B.dataset.drag = 1; g.setPointerCapture(e.pointerId); }); g.addEventListener('pointermove', function (e) { if (x === null || !K) return; var dx = e.clientX - x; x = e.clientX; var n = performance.now(); v = dx * .011 / Math.max(.008, (n - lt) / 1000); lt = n; K.rot += dx * .011; if (Math.abs(dx) > 1) B.classList.add('spun'); }); var up = function () { if (x !== null && K) K.kick(Math.max(-9, Math.min(9, v)) * .8); x = null; delete B.dataset.drag; homeT = 0; }; g.addEventListener('pointerup', up); g.addEventListener('pointercancel', up); });

  /* composeur */
  var form = $('#compo'), out = $$('.yo span'), T0 = 0;
  var isCake = function (t) { return t === 'gateau' || t === 'coeur'; };
  function val(n) { var e = form.elements[n]; if (!e) return ''; return e.value; }
  function lab(n) { var e = form.querySelector('[name=' + n + ']:checked'); return e ? (e.dataset.l || e.parentElement.textContent.trim()) : ''; }
  function read(anim) {
    var ty = val('type'), s = Object.assign({}, sig), cake = isCake(ty); s.type = ty === 'coeur' ? 'gateau' : ty; s.forme = ty === 'coeur' ? 'coeur' : 'rond';
    s.c1 = val('col'); s.c2 = val('col2'); if (s.type === 'miel') s.c1 = '#e0ae69'; s.fini = ty === 'bento' ? 'vintage' : ty === 'coeur' ? 'vintage' : val('fini'); s.etages = ty === 'coeur' ? 1 : +val('et') || 1; s.garni = val('garni'); s.msg = val('msg').slice(0, 22); s.haut = undefined;
    var lum = function (h) { var n = parseInt(h.slice(1), 16); return ((n >> 16) * .3 + (n >> 8 & 255) * .59 + (n & 255) * .11); }; s.encre = lum(s.c1) > 150 ? (lum(s.c2) < 120 ? s.c2 : L.encre) : '#ffffff'; if (s.type === 'biscuits') s.encre = lum(s.c2) > 150 ? L.encre : '#ffffff'; spec = s;
    $('#f-et').classList.toggle('hide', ty !== 'gateau'); $('#f-fini').classList.toggle('hide', ty !== 'gateau'); $('#f-garni').classList.toggle('hide', ty === 'pops' || ty === 'biscuits' || ty === 'bento'); $('#f-msg').classList.toggle('hide', ty === 'pops' || ty === 'cupcakes' || ty === 'miel' || ty === 'coupe'); $('#f-col').classList.toggle('hide', ty === 'miel');
    var bits = [lab('type')]; if (ty === 'gateau') { bits.push(s.etages + (s.etages > 1 ? ' étages' : ' étage'), 'finition ' + lab('fini').toLowerCase()); } if (ty !== 'miel') bits.push('couleur ' + lab('col').toLowerCase()); bits.push('détails ' + lab('col2').toLowerCase()); if (!$('#f-garni').classList.contains('hide')) bits.push(lab('garni').toLowerCase()); if (s.msg && !$('#f-msg').classList.contains('hide')) bits.push('message « ' + s.msg + ' »');
    var txt = bits.join(', '); out.forEach(function (o) { o.textContent = txt; }); form.dataset.t = txt;
    if (anim && K) { homeT = performance.now() + 1800; if (mode === 'comp') K.set(spec); if (blown) { blown = false; ui(); } }
  }
  form.addEventListener('change', function (e) { if (e.target.name !== 'msg') read(1); }); form.addEventListener('input', function (e) { if (e.target.name === 'msg') { clearTimeout(T0); T0 = setTimeout(function () { read(1); }, 260); } });
  form.addEventListener('submit', function (e) { e.preventDefault(); var m = 'Bonjour! J’aimerais commander : ' + form.dataset.t + '. Est-ce que c’est possible?', ok = $('.ok'), go = function (c) { ok.textContent = c ? 'Demande copiée. Collez-la dans la conversation Instagram.' : 'Écrivez-nous sur Instagram avec ces choix : ' + form.dataset.t + '.'; }; var w = window.open('https://ig.me/m/' + L.ig, '_blank', 'noopener'); if (navigator.clipboard) navigator.clipboard.writeText(m).then(function () { go(1); }, function () { go(0); }); else go(0); });
  read(0);

  /* souffler les bougies */
  var btn = $('#souffle'), h2 = $('.fin h2'), t1 = h2.innerHTML;
  function ui() { h2.innerHTML = blown ? L.fin2 : t1; btn.textContent = blown ? 'Rallumer les bougies' : 'Souffler les bougies'; }
  btn.addEventListener('click', function () { blown = !blown; ui(); });

  addEventListener('resize', measure); addEventListener('load', measure);
  (d.fonts && d.fonts.load ? Promise.all([d.fonts.load('40px Pacifico', 'Bonne fête'), d.fonts.ready]) : Promise.resolve()).then(boot, boot).then(measure);
  if (d.fonts) d.fonts.ready.then(measure);
  if (window.ResizeObserver) new ResizeObserver(function () { measure(); }).observe(comp);
  window.__K = function () { return K; };
})();
