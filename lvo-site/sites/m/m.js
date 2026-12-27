// LVO · petit moteur commun des sites sur mesure : une seule boucle, tout suit l'horloge du navigateur
(() => {
  const root = document.documentElement, q = new URLSearchParams(location.search), AP = q.has('ap'); if (AP) root.classList.add('ap');
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], cl = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, seg = (p, a, b) => cl((p - a) / (b - a)), ez = x => x * x * (3 - 2 * x), eo = x => 1 - (1 - cl(x)) ** 4, mix = (a, b, t) => a + (b - a) * t;
  const A = [], TT = [], RR = [], M = { W: 1, H: 1, ph: false }; let lente = 0, y = -1, ty = null, pas = 0, t0 = -1, pret = false;
  const S = (e, fn, vue) => { e = typeof e === 'string' ? $(e) : e; A.push({ e, fn, vue, t: 0, h: 1 }); }, T = fn => TT.push(fn);
  const cx = document.createElement('canvas').getContext('2d');
  const mesure = () => { M.W = innerWidth; M.H = innerHeight; M.ph = M.W < 761; root.style.setProperty('--vh', M.H / 100 + 'px');
    $$('[data-fit]').forEach(e => { e.style.fontSize = '100px'; e.style.whiteSpace = 'nowrap'; const r = document.createRange(); r.selectNodeContents(e); const w = r.getBoundingClientRect().width / (e.sc || 1), [f, h] = ((M.ph && e.dataset.fitm) || e.dataset.fit).split(','); e.style.fontSize = Math.min(100 * M.W * f / w, h ? M.H * h : 9e9) + 'px'; });
    // titres sur plusieurs lignes : la plus grande taille qui entre dans la boîte (largeur, hauteur de l'écran)
    $$('[data-box]').forEach(e => { const [w, h] = ((M.ph && e.dataset.boxm) || e.dataset.box).split(',').map(Number), L = [...e.children]; e.style.fontSize = '100px'; let m = 1; L.forEach(l => { l.style.whiteSpace = 'nowrap'; const r = document.createRange(); r.selectNodeContents(l); m = Math.max(m, r.getBoundingClientRect().width); }); e.style.fontSize = Math.min(98 * M.W * w / m, 100 * M.H * h / Math.max(1, e.offsetHeight)) + 'px'; });
    for (const s of A) { const r = s.e.getBoundingClientRect(); s.t = r.top + scrollY; s.h = r.height; s.pp = null; } for (const o of RR) { let e = o.e, t = 0; while (e) { t += e.offsetTop; e = e.offsetParent; } o.t = t; } ty = null; M.apres?.(); };
  const tic = now => { requestAnimationFrame(tic); if (!pret) return; if (t0 < 0) t0 = now; const dt = Math.min(50, now - pas || 16); if (pas && !document.hidden && !root.classList.contains('mou') && now - pas < 300) { lente += now - pas > 24 ? 1 : lente > 0 ? -.5 : 0; if (lente > 14) root.classList.add('mou'); } pas = now; const c = scrollY; if (y < 0 || Math.abs(c - y) > M.H * 3) y = c; else y += (c - y) * (1 - Math.exp(-dt / 85)); if (Math.abs(c - y) < .3) y = c;
    const t = (now - t0) / 1000; for (const s of A) { if (y + M.H < s.t - 50 || y > s.t + s.h + 50) continue; const p = s.vue ? cl((y + M.H - s.t) / (s.h + M.H)) : cl((y - s.t) / Math.max(1, s.h - M.H)); if (p !== s.pp || s.fn.length > 1) { s.pp = p; s.fn(p, t); } } for (const f of TT) f(t, y);
    for (const o of RR) { if (o.k === 1) continue; if (o.d === undefined) { if (y + M.H * .9 < o.t) continue; o.d = now + o.r; } o.k = eo((now - o.d) / 950); o.e.style.opacity = Math.min(1, o.k * 1.6); o.e.style.transform = o.k === 1 ? '' : `translate3d(0,${(1 - o.k) * 54}px,0)`; } };
  // titres découpés en lettres ou en mots
  $$('[data-l]').forEach(e => { const x = e.textContent; e.setAttribute('aria-label', x); e.innerHTML = [...x].map(c => `<i aria-hidden="true">${c === ' ' ? '&nbsp;' : c}</i>`).join(''); });
  $$('[data-r]').forEach(e => { e.style.opacity = 0; RR.push({ e, r: +e.dataset.r || 0 }); });
  $$('.dem').forEach(e => { e.innerHTML = '<span>Démonstration créée par LVO : textes inventés, photos de banque.</span> <a href="../../soumission.html" target="_top">Je veux le mien</a>'; });
  if (AP) addEventListener('click', e => e.target.closest('a') && e.preventDefault(), true); else $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); const c = $(a.getAttribute('href')); c && c.scrollIntoView({ behavior: 'smooth' }); }));
  let rw = 0, rh = 0; addEventListener('resize', () => { if (innerWidth === rw && Math.abs(innerHeight - rh) < 130) return; rw = innerWidth; rh = innerHeight; mesure(); });
  // arrêts du film : data-a="progression,secondes;…"
  self.ARRETS = () => { const R = [[0, 4]]; $$('[data-a]').forEach(e => { const r = e.getBoundingClientRect(), t = r.top + scrollY; e.dataset.a.split(';').forEach(s => { const [p, d] = s.split(',').map(Number); R.push([Math.max(0, Math.min(t + (r.height - innerHeight) * p, root.scrollHeight - innerHeight)), d]); }); }); return R.sort((a, b) => a[0] - b[0]); };
  // lignes qui entrent : quatre façons
  const titre = (e, mode = 0) => { const L = $$('.ln', e); L.forEach(l => { const x = l.textContent; l.setAttribute('aria-hidden', 'true'); l.innerHTML = mode === 1 || mode === 3 ? [...x].map(c => `<i>${c === ' ' ? '&nbsp;' : c}</i>`).join('') : `<i>${x}</i>`; }); const I = $$('i', e); return (t, d = .1) => I.forEach((i, n) => { const k = eo((t - d - n * (mode === 1 || mode === 3 ? .03 : .13)) / 1); i.style.transform = k >= 1 ? '' : mode === 0 ? `translate3d(0,${(1 - k) * 112}%,0)` : mode === 1 ? `translate3d(0,${(1 - k) * -80}%,0)` : mode === 2 ? `translate3d(${(1 - k) * (n % 2 ? 60 : -60)}%,0,0)` : `translate3d(0,${(1 - k) * 50}%,0) scale(${.4 + .6 * k})`; i.style.opacity = Math.min(1, k * 1.8); }); };
  const pas4 = p => cl(p * 3.24 - .12, 0, 3), pres = (x, i, f = 2.3) => ez(cl(1 - Math.abs(x - i) * f));
  Object.assign(self, { titre, pas4, pres, q, $, $$, cl, seg, ez, eo, mix, S, T, M, AP });
  const go = () => { if (pret) return; rw = innerWidth; rh = innerHeight; mesure(); pret = true; root.classList.add('pr'); parent !== self && parent.postMessage({ site: 'pret' }, location.origin); };
  addEventListener('load', () => document.fonts.ready.then(go)); setTimeout(go, 6000); requestAnimationFrame(tic);
})();
