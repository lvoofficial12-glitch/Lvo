// LVO · comportement du site
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const OS = matchMedia('(prefers-reduced-motion:reduce)').matches, RM = document.documentElement.classList.contains('calme'), FIN = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const { S, MET, COL, STY, nomDe, t, B } = AP, root = document.documentElement;
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), seg = (p, a, b) => cl((p - a) / (b - a)), ez = x => x * x * (3 - 2 * x), dort = ms => new Promise(r => setTimeout(r, ms));
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  const P = (e, cb, o = {}) => { const f = s => cb(s.progress, s); return ScrollTrigger.create({ trigger: e, start: o.start || 'top top', end: o.end || 'bottom bottom', onUpdate: f, onRefresh: f }); };

  /* animations : le visiteur peut les arrêter; l'offre est plus visible s'il l'a demandé à son appareil */
  { const f = () => { try { RM ? localStorage.removeItem('lvo-calme') : localStorage.setItem('lvo-calme', '1'); } catch {} location.href = location.pathname; }, l = RM ? t('Remettre les animations', 'Turn animations on') : t('Arrêter les animations', 'Turn animations off'), a = $('.cal'), b = $('.calp'); a.textContent = b.textContent = l; a.onclick = b.onclick = f; if (OS && !RM) { b.hidden = false; setTimeout(() => b.hidden = true, 14000); } }

  /* défilement doux, sur ordinateur seulement */
  let lenis = null;
  if (!RM && FIN) { lenis = new Lenis({ lerp: .12, anchors: { offset: -80 } }); lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(x => lenis.raf(x * 1000)); gsap.ticker.lagSmoothing(0); }
  const va = (e, o = -80) => lenis ? lenis.scrollTo(e, { offset: o }) : scrollTo({ top: e.getBoundingClientRect().top + scrollY + o, behavior: RM ? 'auto' : 'smooth' });

  /* rideau bleu entre les pages */
  const rid = $('.rid');
  const sort = () => { try { sessionStorage.removeItem('lvo-rideau'); } catch {} gsap.set(rid, { visibility: 'visible' }); gsap.to(rid, { yPercent: -101, duration: .6, ease: 'power3.inOut', delay: .08, onStart: () => { gsap.set(rid, { y: 0, yPercent: 0 }); root.classList.remove('arrive'); }, onComplete: () => gsap.set(rid, { yPercent: 0, y: 0, clearProps: 'all' }) }); };
  if (root.classList.contains('arrive')) sort();
  addEventListener('pageshow', e => { if (e.persisted) { gsap.set(rid, { clearProps: 'all' }); root.classList.remove('arrive'); } });
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]'); if (!a || e.defaultPrevented || RM || e.metaKey || e.ctrlKey || e.shiftKey || e.button || a.target || a.origin !== location.origin || /^(tel|mailto):/.test(a.getAttribute('href')) || a.pathname === location.pathname) return;
    e.preventDefault(); try { sessionStorage.setItem('lvo-rideau', '1'); } catch {}
    gsap.fromTo(rid, { y: 0, yPercent: 101, visibility: 'visible' }, { yPercent: 0, duration: .45, ease: 'power3.inOut', onComplete: () => location.href = a.href });
  });

  /* titres : ajustés à la largeur, puis ouverts de 62 à 125 */
  const H = $$('.h1,.h2').filter(h => $('.ln', h));
  const large = e => { const r = document.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect().width; };
  const ajuste = () => H.forEach(h => { h.style.fontSize = ''; const L = $$('.ln', h).filter(l => l.offsetParent), sv = L.map(l => l.style.getPropertyValue('--wd')); L.forEach(l => { l.style.fontSize = ''; l.style.setProperty('--wd', 125); }); const ps = h.classList.contains('acc') && innerWidth < 701, cs = getComputedStyle(h), cp = getComputedStyle(h.parentElement), w = ps || h.parentElement.classList.contains('w') || h.parentElement.classList.contains('te') || !h.closest('.ec') ? h.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) : h.clientWidth - 2 * parseFloat(cs.paddingLeft);
    if (ps) L.forEach(l => { l.style.fontSize = 20 * w / large(l) * .965 + 'px'; });
    else { let m = 0; const enLigne = L[1] && getComputedStyle(L[0]).display === 'inline-block'; L.forEach(l => { if (getComputedStyle(l).whiteSpace === 'nowrap') m = Math.max(m, large(l)); }); if (enLigne) m = L.reduce((a, l) => a + large(l), 0) * 1.06; if (m > w) h.style.fontSize = parseFloat(cs.fontSize) * w / m * .985 + 'px'; }
    L.forEach((l, i) => sv[i] ? l.style.setProperty('--wd', sv[i]) : l.style.removeProperty('--wd')); });
  const ouvre = () => H.forEach(h => { const L = $$('.ln', h).filter(l => l.offsetParent); if (h.hasAttribute('data-now')) gsap.fromTo(L, { '--wd': 62, opacity: 0 }, { '--wd': 125, opacity: 1, duration: 1.15, stagger: .09, ease: 'expo.out', delay: root.classList.contains('arrive') ? .45 : .05 }); else gsap.fromTo(L, { '--wd': 64 }, { '--wd': 125, stagger: .12, ease: 'none', scrollTrigger: { trigger: h, start: 'top 96%', end: 'top 46%', scrub: .5 } }); });
  document.fonts.load('900 60px Archivo').catch(() => {}).then(() => { ajuste(); if (!RM) ouvre(); ScrollTrigger.refresh(); });
  let lw = innerWidth; addEventListener('resize', () => { if (innerWidth !== lw) { lw = innerWidth; ajuste(); } });

  /* menu */
  const top = $('.top'), mo = $('.mo'), mn = $('.mn'); let ly = scrollY;
  const hb = $('.ouv .hero') || $('.pg.blue'); const bouge = () => { const y = scrollY; top.classList.toggle('plein', y > (hb ? hb.offsetHeight - 90 : 30)); if (Math.abs(y - ly) > 6) { top.classList.toggle('cache', y > ly && y > 260); ly = y; } }; addEventListener('scroll', bouge, { passive: true }); bouge();
  const menu = o => { mo.classList.toggle('on', o); mn.setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : ''; if (o) { $('.x', mo).focus(); if (!RM) gsap.fromTo($$('a.g', mo), { '--w': 62, y: 26, opacity: 0, fontVariationSettings: "'wdth' 62" }, { y: 0, opacity: 1, fontVariationSettings: "'wdth' 118", duration: .7, stagger: .05, ease: 'expo.out', delay: .12 }); } else mn.focus({ preventScroll: true }); };
  mn.onclick = () => menu(true); $('.x', mo).onclick = () => menu(false); mo.addEventListener('click', e => e.target.closest('a') && (document.body.style.overflow = '', mo.classList.remove('on')));
  mo.addEventListener('keydown', e => { if (e.key === 'Escape') menu(false); if (e.key === 'Tab') { const f = $$('a,button', mo), a = f[0], z = f.at(-1); if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } } });

  /* curseur du visiteur : le troisième dans l'atelier, après Zack et Elias */
  if (FIN && !RM) { const m = $('.moi'), b = $('b', m); root.classList.add('cc');
    addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const x = e.target, txt = x.closest?.('input:not([type=checkbox],[type=radio],[type=file]),textarea,iframe,dialog'); m.classList.toggle('on', !txt); m.style.transform = `translate3d(${e.clientX - 3}px,${e.clientY - 2}px,0)`; const d = x.closest?.('[data-cur]'); m.classList.toggle('dit', !!d); if (d && b.textContent !== d.dataset.cur) b.textContent = d.dataset.cur; }, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => m.classList.remove('on')); $$('iframe').forEach(f => f.addEventListener('pointerenter', () => m.classList.remove('on'))); }

  /* ===== atelier d'aperçu ===== */
  const cad = $('.cadre'), ouv = $('.ouv');
  if (cad) {
    const vue = $('.vue', cad), pv = AP.monte($('.pv', vue)), nom = $('#nom'), pl = $('.bar p', cad), autre = $('.aut'), C = {};
    for (const [k, l, c, tx] of [['z', 'Zack', '#1F35F0', '#fff'], ['e', 'Elias', '#FF6A2B', '#0A0F24']]) { const d = document.createElement('div'); d.className = 'cur'; d.style.cssText = `--k:${c};--t:${tx}`; d.innerHTML = `<svg viewBox="0 0 24 26" aria-hidden="true"><path d="M2 2l19 9-8.500 2.600L8.600 22z" fill="${c}" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg><b>${l}</b>`; const s = document.createElement('div'); s.className = 'sel'; s.style.setProperty('--k', c); vue.append(s, d); C[k] = { d, s, x: 0, y: 0 }; }
    const place = () => { const w = vue.clientWidth, h = vue.clientHeight; gsap.set(C.z.d, { x: w * .82, y: h * .78, opacity: RM ? 0 : 1 }); gsap.set(C.e.d, { x: w * .3, y: h * .86, opacity: RM ? 0 : 1 }); }; place();
    const boite = q => { const e = $(q, pv); if (!e) return null; const r = e.getBoundingClientRect(), v = vue.getBoundingClientRect(); return { x: r.left - v.left, y: r.top - v.top, w: r.width, h: r.height }; };
    const barre = () => { pl.innerHTML = `<span>${S.touche ? t('Votre aperçu', 'Your preview') : t('Exemple', 'Example')} : </span>`.replace(' :', AP.EN ? ':' : '\u00a0:'); pl.append(nomDe(S)); };
    const charge = m => Promise.race([Promise.all([$('img', pv)?.src.includes('-s') ? `${m}0-s` : `${m}0`].map(f => { const i = new Image; i.src = `${B}img/p/${f}.webp`; return i.decode().catch(() => {}); })), dort(1200)]);
    let file = 0, tl = null;
    const montage = async o => { const n = ++file, plein = ('met' in o && o.met !== S.met) || ('s' in o && o.s !== S.s), Q = ['.hh .im', '.ti', '.hh .ct', '.lgn', '.su'];
      if (o.met) await charge(o.met); if (n !== file) return; $('.in', pv)?.classList.remove('go'); cad.classList.remove('lu'); if (tl) tl.progress(1);
      if (!plein || RM) { AP.set(o); barre(); if (!RM) { const b = boite('logo' in o ? '.lgn' : '.hh .ct'); if (b) { tl = gsap.timeline(); saisit(tl, 'e', b, b, 0); } } return; }
      const av = Q.map(boite), vx = $('.in', pv).cloneNode(true); vx.style.cssText = 'position:absolute;inset:0;z-index:9;background:' + getComputedStyle(pv).backgroundColor; const sty = pv.dataset.s, k = pv.style.getPropertyValue('--c'), on = pv.style.getPropertyValue('--on');
      AP.set(o, pv); barre(); AP.peint(pv); const ap = Q.map(boite);
      // l'ancien site reste dessous le temps que les curseurs arrivent
      const h = document.createElement('div'); h.className = 'pv'; h.dataset.s = sty; h.style.cssText = `position:absolute;top:0;left:${pv.offsetLeft}px;height:100%;z-index:9;width:${pv.offsetWidth}px;transition:none`; h.style.setProperty('--c', k); h.style.setProperty('--on', on); h.append(vx); vue.append(h);
      tl = gsap.timeline({ onComplete: () => h.remove() }); tl.to(h, { opacity: 0, duration: .3, ease: 'none' }, .36);
      const Qu = ['z', 'e', 'z', 'e'];
      ap.forEach((r, i) => { const f = av[i], e = $(Q[i], pv); if (!r || !f || !e) return; const T = [.34, .5, 1.12, 1.24, .8][i]; let dx = f.x - r.x, dy = f.y - r.y; if (Math.hypot(dx, dy) < 12) { dx = i % 2 ? -46 : 60; dy = i % 2 ? 40 : 34; }
        tl.fromTo(e, { x: dx, y: dy, opacity: i ? 0 : .5 }, { x: 0, y: 0, opacity: 1, duration: .72, ease: 'power3.inOut', clearProps: 'transform,opacity' }, T);
        if (i < 4) saisit(tl, Qu[i], { ...r, x: r.x + dx, y: r.y + dy }, r, T); });
      tl.from($$('.sv>div', pv), { y: 40, opacity: 0, duration: .6, stagger: .08, ease: 'power3.out', clearProps: 'all' }, 1.1); };
    // un curseur va chercher un bloc et le dépose
    const saisit = (l, q, f, r, T) => { const { d, s } = C[q], w = vue.clientWidth, H = vue.clientHeight, px = b => cl(b.x + b.w * .82, 16, w - 84), py = b => cl(b.y + b.h * .84, 16, H - 58), g = 5;
      l.to(d, { x: px(f), y: py(f), duration: Math.min(.34, T || .34), ease: 'power2.out' }, Math.max(0, T - .34)).to(d, { x: px(r), y: py(r), duration: .72, ease: 'power3.inOut' }, T || .34);
      l.fromTo(s, { x: f.x - g, y: f.y - g, width: f.w + g * 2, height: f.h + g * 2, opacity: 0 }, { opacity: 1, duration: .12 }, T || .3).to(s, { x: r.x - g, y: r.y - g, duration: .72, ease: 'power3.inOut' }, T || .34).to(s, { opacity: 0, duration: .25 }, (T || .34) + .8); };

    /* réglages */
    const met = $('#met'), col = $('#col'), sty = $('#sty');
    met.innerHTML = Object.entries(MET).map(([k, m]) => `<button type="button" data-k="${k}">${m.n}</button>`).join(''); col.innerHTML = COL.map(([c, n]) => `<button type="button" data-k="${c}" aria-label="${n}"><i style="--k:${c}"></i></button>`).join(''); sty.innerHTML = STY.map(([k, n]) => `<button type="button" data-k="${k}">${n}</button>`).join('');
    AP.onchange(s => { for (const [g, v] of [[met, s.met], [col, s.c], [sty, s.s]]) $$('button', g).forEach(b => b.setAttribute('aria-pressed', b.dataset.k === v)); autre.hidden = !(s.met === 'autre' && s.touche); $$('[data-nom]').forEach(e => e.textContent = s.touche && s.nom ? s.nom : e.dataset.nom); });
    const ps = $('.ps', cad);
    let auto = !S.touche && !RM, vu = true, fini = null;
    const prend = () => { if (S.touche) return; S.touche = true; auto = false; ps.hidden = true; if (document.activeElement !== nom || nom.dataset.demo) nom.value = ''; delete nom.dataset.demo; AP.nom(''); barre(); };
    nom.addEventListener('focus', () => { if (!S.touche) { S.touche = true; auto = false; ps.hidden = true; nom.value = ''; delete nom.dataset.demo; AP.nom(''); barre(); } });
    nom.addEventListener('input', () => { AP.nom(nom.value.trim()); barre(); if (!RM) { const b = boite('.lgn'); if (b && b.w) gsap.to(C.z.d, { x: cl(b.x + b.w + 4, 0, vue.clientWidth - 80), y: b.y + b.h * .5, duration: .25, overwrite: true }); } });
    nom.addEventListener('keydown', e => { if (e.key === 'Enter') { nom.blur(); if (innerWidth < 941) va(cad, -84); } });
    met.onclick = e => { const b = e.target.closest('button'); if (!b) return; prend(); const m = MET[b.dataset.k]; montage({ met: b.dataset.k, c: m.c, s: m.s }); b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: RM ? 'auto' : 'smooth' }); if (b.dataset.k === 'autre') $('input', autre).focus({ preventScroll: true }); };
    col.onclick = e => { const b = e.target.closest('button'); if (b) { prend(); montage({ c: b.dataset.k }); } };
    sty.onclick = e => { const b = e.target.closest('button'); if (b) { prend(); montage({ s: b.dataset.k }); } };
    $('input', autre).addEventListener('input', e => { AP.set({ autre: e.target.value.trim().slice(0, 40) }); });
    const lf = $('#logo'), li = $('.lo small'); lf.addEventListener('change', () => { const f = lf.files[0]; if (!f) return; if (!/^image\/(png|jpeg|webp|svg\+xml)$/.test(f.type) || f.size > 6e6) { li.textContent = t('Choisissez une image PNG, JPG, WebP ou SVG de moins de 6 Mo.', 'Choose a PNG, JPG, WebP or SVG image under 6 MB.'); return; } prend(); if (S.logo) URL.revokeObjectURL(S.logo); montage({ logo: URL.createObjectURL(f) }); li.textContent = t('Votre logo reste dans votre navigateur.', 'Your logo stays in your browser.'); $('.lo label').firstChild.textContent = t('Changer de logo', 'Change logo'); });
    $$('.sg button', cad).forEach((b, i) => b.onclick = () => { vue.classList.toggle('tel', !!i); $$('.sg button', cad).forEach(x => x.setAttribute('aria-pressed', x === b)); });
    $('.voir', cad).onclick = () => { const i = $('.in', pv); prendSansVider(); i.classList.add('go'); i.setAttribute('data-lenis-prevent', ''); cad.classList.add('lu'); i.scrollTo({ top: vue.clientHeight * .72, behavior: RM ? 'auto' : 'smooth' }); };
    const prendSansVider = () => { auto = false; ps.hidden = true; };
    ps.onclick = () => { auto = !auto; ps.textContent = auto ? t('Arrêter', 'Pause') : t('Reprendre', 'Play'); if (auto) joue(); };
    if (S.touche) { nom.value = S.nom; ps.hidden = true; } else if (RM) ps.hidden = true;
    barre();
    new IntersectionObserver((E) => { const e = E.at(-1); vu = e.isIntersecting; }, { threshold: .15 }).observe(cad);
    const tape = async x => { nom.dataset.demo = 1; for (let i = 1; i <= x.length; i++) { if (!auto) return; nom.value = x.slice(0, i); AP.nom(nom.value); await dort(46); } barre(); };
    const joue = async () => { if (fini) return; fini = 1; const K = ['resto', 'beaute', 'paysage', 'reno']; let i = K.indexOf(S.met); await dort(700);
      while (auto) { while (auto && (!vu || document.hidden || (ouv && ouv.classList.contains('vol') && +ouv.style.getPropertyValue('--cad') < 1))) await dort(400); if (!auto) break; const k = K[i % 4], m = MET[k]; if (S.met !== k || S.s !== m.s) { nom.value = ''; S.nom = ''; await montage({ met: k, c: m.c, s: m.s, nom: '' }); if (!auto) break; await dort(1000); } await tape(m.ex); if (!auto) break; for (let q = 0; q < 26 && auto; q++) await dort(100); i++; }
      if (!S.touche) barre(); fini = null; };
    if (auto) { S.nom = ''; root.classList.contains('arrive') ? setTimeout(joue, 700) : joue(); }
  }
  /* ===== ouverture : le mur de sites, puis une tuile qui vole jusqu'à l'atelier ===== */
  const cm = $('.mur'); let mur = null;
  if (cm) { const vue = ouv && $('.vue', ouv), I = Math.max(0, ['resto', 'beaute', 'paysage', 'reno'].indexOf(S.met)); let k = 0, cad0 = '';
    const etat = () => { if (!ouv) { const b = cm.parentElement.getBoundingClientRect(); return { k: 0, r: null, vu: b.bottom > 0 }; } const r = vue.getBoundingClientRect(), but = Math.max(1, r.top + scrollY - Math.max(84, (innerHeight - r.height) * .55)); k = RM ? (scrollY > innerHeight * .4 ? 1 : 0) : cl((scrollY - innerHeight * .04) / (but * .97 - innerHeight * .04)); { const c = seg(k, .7, .94).toFixed(3); if (c !== cad0) { cad0 = c; ouv.style.setProperty('--cad', c); } } return { k, r: { x: r.left, y: r.top, w: r.width, h: r.height }, vu: k < 1 }; };
    try { mur = MUR(cm, { fixe: !!ouv, etat, vol: ouv ? I : -1, calme: RM, souris: FIN, perdu: () => { ouv?.classList.remove('vol'); root.classList.add('nomur'); } }); } catch (x) { console.error(x); }
    if (mur && ouv) ouv.classList.add('vol'); else if (!mur) { cm.remove(); root.classList.add('nomur'); }
    if (!ouv) { if (mur && !RM) setTimeout(() => S.touche && S.nom && mur.nom(S.nom, true), 1800); else if (S.touche && S.nom) mur?.nom(S.nom); }
    else {
      // la section prend la couleur choisie, en balayage
      const fd = $('.fd', ouv); let c0 = ''; const teinte = c => { if (c === c0) return; c0 = c; const on = AP.clair(c) && c !== '#1F35F0' ? '#0A0F24' : '#fff'; root.style.setProperty('--vc', c); root.style.setProperty('--von', on); ouv.style.setProperty('--von', on); const i = document.createElement('i'); i.style.background = c; fd.append(i); const fin = () => { while (fd.firstChild !== i && fd.contains(i)) fd.firstChild.remove(); }; if (RM) fin(); else { const b = vue.getBoundingClientRect(), o = fd.getBoundingClientRect(), x = b.left + b.width / 2 - o.left, y = b.top + b.height / 2 - o.top; gsap.fromTo(i, { clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${Math.hypot(o.width, o.height)}px at ${x}px ${y}px)`, duration: 1.5, ease: 'power2.inOut', onComplete: fin }); } };
      const suit = () => teinte(scrollY > innerHeight * .5 && k > .86 ? S.c : '#1F35F0'); addEventListener('scroll', suit, { passive: true }); AP.onchange(suit); suit();
      const n0 = $('#nom0'), n1 = $('#nom'), f0 = $('.ent'); let demo = !S.touche && !RM, der = null; const V0 = t('Votre entreprise', 'Your business');
      const dit = (n, vague) => { if (n === der) return; der = n; mur?.nom(n, vague); };
      if (S.touche) { n0.value = S.nom; setTimeout(() => dit(S.nom || V0), 60); }
      const stop = () => { demo = false; if (n0.dataset.demo) { delete n0.dataset.demo; n0.value = ''; } };
      n0.addEventListener('focus', stop); n0.addEventListener('pointerdown', stop);
      n0.addEventListener('input', () => { stop(); const v = n0.value; n1.dispatchEvent(new Event('focus')); n1.value = v; n1.dispatchEvent(new Event('input')); dit(v.trim() || V0, der === null || der === ''); });
      AP.onchange(s => { if (s.touche && document.activeElement !== n0) { n0.value = s.nom; dit(s.nom || V0); } });
      f0.onsubmit = e => { e.preventDefault(); n0.blur(); const y = vue.getBoundingClientRect().top + scrollY - Math.max(84, (innerHeight - vue.clientHeight) * .55); lenis ? lenis.scrollTo(y, { duration: 2.1, easing: ez }) : scrollTo({ top: y, behavior: RM ? 'auto' : 'smooth' }); };
      (async () => { await dort(3000); while (demo && !S.touche) { if (k > .3 || document.hidden) { await dort(500); continue; } n0.dataset.demo = 1; for (let i = 1; i <= V0.length && demo; i++) { n0.value = V0.slice(0, i); await dort(48); } if (!demo) break; dit(V0, true); await dort(5200); if (!demo) break; n0.value = ''; dit('', true); await dort(4600); } })();
      if (!RM) gsap.to('.hero .h1 .ln', { xPercent: i => [-9, 12, -5][i], ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom 20%', scrub: .3 } });
    } }

  /* bande de métiers : avance avec le défilement et sa vitesse */
  $$('.rg2').forEach(g => { let x = 0, v = 0, ly = scrollY, la = 0, vu = false; const d = +g.dataset.d, C = g.innerHTML; new IntersectionObserver(E => { vu = E.at(-1).isIntersecting; ly = scrollY; }).observe(g); if (RM) return; g.innerHTML = C + C; gsap.ticker.add((_, dt) => { if (!vu) return; const dy = scrollY - ly; ly = scrollY; v += (cl(dy, -90, 90) - v) * .12; x += d * (dt * .05 + Math.abs(v) * .9); if (!la || Math.random() < .02) la = g.scrollWidth / 4; const u = ((x % la) + la) % la; g.style.transform = `translate3d(${u - la}px,0,0) skewX(${v * d * .16}deg)`; }); });

  /* le modèle tombe, le vôtre se dessine */
  const dp = $('.decp'); if (dp) { const T = $$('.gr i', dp), v1 = $('.v1', dp), L = $$('.v2 .ln', dp), pl = $('.plume path', dp), H1 = T.map((_, i) => { const a = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1, b = Math.abs(Math.sin(i * 78.233) * 12543.123) % 1; return { d: .16 + a * .34, r: (b - .5) * 70, x: (a - .5) * 34, s: b < .5 ? -1 : 1 }; });
    AP.onchange(s => { const n = Math.max(0, ['resto', 'beaute', 'paysage', 'reno'].indexOf(s.met)) + 1; T.forEach(e => e.style.setProperty('--im', `url(${new URL(`${B}img/mur/m${n}.webp`, location.href)})`)); });
    if (RM) { $('.gr', dp).style.display = v1.style.display = 'none'; dp.style.height = 'auto'; pl.style.strokeDashoffset = 0; }
    else P(dp, p => { T.forEach((e, i) => { const h = H1[i], q = seg(p, h.d, h.d + .24), a = seg(p, h.d - .09, h.d), g = q * q; e.style.transform = `translate3d(${h.x * g}vw,${g * 135}vh,${g * 260}px) rotateX(${-g * 130 - a * 9}deg) rotateZ(${h.s * a * 5 + h.r * g}deg)`; e.style.visibility = q >= 1 ? 'hidden' : 'visible'; });
      const o = seg(p, .3, .46); v1.style.transform = `translateY(${o * o * 110}vh) rotate(${o * o * -16}deg)`; v1.style.visibility = o >= 1 ? 'hidden' : 'visible'; L.forEach((l, i) => { const q = ez(seg(p, .34 + i * .08, .6 + i * .08)); l.style.setProperty('--wd', 62 + q * 63); l.style.opacity = .12 + q * .88; }); const z = seg(p, .68, .93); pl.style.strokeDashoffset = 1 - z; pl.style.opacity = z ? 1 : 0; }, { start: 'top 25%' }); }

  /* autres cadres qui montrent l'aperçu */
  $$('.pv').forEach(v => v.childElementCount || AP.monte(v));
  $$('[data-nom]').length && !cad && AP.onchange(s => $$('[data-nom]').forEach(e => e.textContent = s.touche && s.nom ? s.nom : e.dataset.nom));

  /* ===== un site, tous les écrans ===== */
  const ec = $('.ec'); if (ec) { const cou = $('.cou', ec), tel = $('.tl', ec), po = $('.po', ec), A = $('.cou .pv', ec), T = $('.tl .pv', ec), rol = (v, p) => { const i = $('.in', v); if (i) i.scrollTop = p * (i.scrollHeight - i.clientHeight); };
    P(ec, p => { const a = RM ? 1 : ez(seg(p, 0, .3)), b = RM ? 1 : ez(seg(p, .16, .42)); cou.style.transform = `rotateX(${-88 * (1 - a)}deg)`; cou.style.opacity = a < .02 ? 0 : 1; po.style.transform = `rotateY(${(1 - seg(p, .3, .95)) * -13 * a + 4 * a}deg) scale(${.9 + .1 * a})`; tel.style.transform = `translate3d(0,${(1 - b) * 130}%,70px) rotate(${(1 - b) * 14}deg)`; tel.style.opacity = b < .02 ? 0 : 1; rol(A, seg(p, .34, .96)); rol(T, seg(p, .42, .98)); }); }

  /* ===== démonstrations ===== */
  const es = $('.es'); let choisitDemo = () => {}; if (es) { const fr = $('.fr', es), im = $('img', fr), bs = $$('.pu button', es); let cur = null;
    choisitDemo = k => { const b = bs.find(x => x.dataset.k === k); if (!b || cur === k) return; cur = k; bs.forEach(x => x.setAttribute('aria-pressed', x === b)); im.src = `${B}img/r/${k}-${innerWidth < 700 ? 'm' : 'd'}1.webp`; $('iframe', fr)?.remove(); const f = document.createElement('iframe'); f.title = b.textContent; const q = new URLSearchParams; if (AP.EN) q.set('lang', 'en'); if (RM) q.set('calme', 1); if (S.touche && S.nom) q.set('nom', S.nom); f.src = `${B}demos/${k}/?${q}`; f.onload = () => f.classList.add('pr'); fr.append(f); b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: RM ? 'auto' : 'smooth' }); };
    bs.forEach(b => b.onclick = () => choisitDemo(b.dataset.k)); const io = new IntersectionObserver((E) => { const e = E.at(-1); if (e.isIntersecting && !cur) choisitDemo(bs[0].dataset.k); }, { rootMargin: '300px' }); io.observe(fr);
    AP.onchange(() => { const f = $('iframe', fr); if (f && cur === 'broderie' && S.touche && S.nom) f.contentWindow?.postMessage({ nom: S.nom }, location.origin); }); }
  $$('[data-demo]').forEach(b => b.addEventListener('click', () => { if (!es) return; va($('.pu', es), -92); setTimeout(() => choisitDemo(b.dataset.demo), 60); }));
  const dg = $('dialog'); $$('[data-site]').forEach(b => b.addEventListener('click', () => { $('b', dg).textContent = b.dataset.titre; const f = $('iframe', dg); f.src = b.dataset.site; f.title = b.dataset.titre; dg.showModal(); lenis?.stop(); })); dg?.addEventListener('close', () => { $('iframe', dg).src = 'about:blank'; lenis?.start(); }); dg && ($('button', dg).onclick = () => dg.close());

  /* ===== du croquis au site ===== */
  const et = $('.et'); if (et) { const L = $$('li', et), no = $('.no', et), ph = $$('.no p', et), fil = $('.pv.fil', et), vr = $('.pv.vrai', et), av = $('.avi', et), tr = $('.trait', et); fil.classList.add('fil'); let k0 = -1, notif = false; AP.onchange(s => { const m = MET[s.met]; $$('.no .r', et).forEach((e, i) => e.textContent = m.r[i]); $('[data-av]', et).textContent = m.av; });
    P(et, p => { const x = p * 4.0001, k = Math.min(3, Math.floor(x)); if (k !== k0) { k0 = k; L.forEach((l, i) => l.classList.toggle('on', i === k)); et.style.background = ['#FFB48F', '#C9D3FF', '#FF6A2B', '#1323B4'][k]; et.style.color = k === 3 ? '#fff' : '#0A0F24'; } L.forEach((l, i) => l.style.setProperty('--p', cl(x - i))); ph.forEach((e, i) => { const q = seg(x, .06 + i * .16, .2 + i * .16); e.style.opacity = RM ? 1 : q; e.style.transform = RM ? '' : `translateY(${(1 - q) * 18}px)`; });
      const a = ez(seg(x, .98, 1.4)), b = seg(x, 2.02, 2.85); no.style.clipPath = `inset(0 0 ${a * 100}% 0)`; vr.style.clipPath = `inset(0 ${100 - b * 100}% 0 0)`; if (tr) { tr.style.left = b * 100 + '%'; tr.style.opacity = b > 0 && b < 1 ? 1 : 0; }
      for (const v of [fil, vr]) { const i = $('.in', v); if (i) i.scrollTop = seg(x, 1.5, 3.5) * (i.scrollHeight - i.clientHeight) * .55; }
      const n = x > 3.3; if (n !== notif) { notif = n; gsap.to(av, { opacity: n ? 1 : 0, y: n ? 0 : -46, duration: RM ? 0 : .5, ease: n ? 'back.out(1.5)' : 'power2.in' }); } }); }
  $$('.tr li').forEach((l, i) => RM || gsap.from(l, { y: 36, opacity: 0, duration: .8, delay: i * .09, ease: 'power3.out', scrollTrigger: { trigger: l.parentElement, start: 'top 86%' } }));

  /* services : chaque carte joue sa scène */
  $$('.kt').forEach((c, i, A) => { if (RM) { const s = $('.s2', c); if (s) s.style.setProperty('--x', '50%'); } else if (A[i + 1] && !$('ul', c)) gsap.to(c, { scale: .93, rotate: i % 2 ? .8 : -.8, ease: 'none', scrollTrigger: { trigger: A[i + 1], start: 'top bottom', end: 'top 12%', scrub: true } }); });
  const s1 = $('.s1'); if (s1 && !RM) { const Q = [['.pn', -500, -300, -20], ['.hh .im', 620, -260, 24], ['.ti', -640, 120, -14], ['.su', 420, 420, 18], ['.hh .ct', -260, 560, -40], ['.sv>div:nth-child(1)', -500, 340, 26], ['.sv>div:nth-child(2)', 60, 620, -18], ['.sv>div:nth-child(3)', 560, 360, 30]]; const f = p => Q.forEach(([q, x, y, r], i) => { const e = $(q, s1); if (!e) return; const k = 1 - ez(seg(p, i * .05, .62 + i * .05)); e.style.transform = `translate(${x * k}px,${y * k}px) rotate(${r * k}deg)`; e.style.position ||= 'relative'; }); ScrollTrigger.create({ trigger: s1, start: 'top 88%', end: 'top 14%', onUpdate: s => f(s.progress), onRefresh: s => f(s.progress) });  }
  const s2 = $('.s2'); if (s2) { const i = $('input', s2), x = v => { s2.style.setProperty('--x', v + '%'); }; let main = false; i.addEventListener('input', () => { main = true; x(+i.value); }); i.addEventListener('pointerdown', e => { main = true; const r = s2.getBoundingClientRect(); i.value = (e.clientX - r.left) / r.width * 100; x(+i.value); }); if (!RM) P(s2, p => { if (!main) { i.value = 100 - ez(p) * 88; x(100 - ez(p) * 88); } }, { start: 'top 62%', end: 'top 8%' }); }
  const s3 = $('.s3'); if (s3 && !RM) gsap.timeline({ scrollTrigger: { trigger: s3, start: 'top 66%', toggleActions: 'play none none reset' } }).fromTo($$('.ru path', s3), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.1, stagger: .12, ease: 'power2.inOut' }).fromTo($('.epi', s3), { y: -420, opacity: 0 }, { y: 0, opacity: 1, duration: .85, ease: 'bounce.out' }, .8).fromTo($('.fig', s3), { yPercent: 130 }, { yPercent: 0, duration: .8, ease: 'back.out(1.3)' }, 1.25).fromTo($$('.fig img', s3), { scale: 0 }, { scale: 1, duration: .5, stagger: .1, ease: 'back.out(1.7)' }, 1.7);
  const s4 = $('.s4'); if (s4 && !RM) gsap.timeline({ repeat: -1, repeatDelay: 2.6, scrollTrigger: { trigger: s4, start: 'top 70%', end: 'bottom top', toggleActions: 'play pause resume pause' } }).set($('.ban', s4), { yPercent: -110 }, 0).fromTo($('.bul.a', s4), { scale: 0, transformOrigin: '0 100%' }, { scale: 1, duration: .5, ease: 'back.out(1.6)' }, .3).fromTo($('.bul.b2', s4), { scale: 0, transformOrigin: '100% 100%' }, { scale: 1, duration: .5, ease: 'back.out(1.6)' }, 2.1).to($('.ban', s4), { yPercent: 0, duration: .7, ease: 'back.out(1.4)' }, 2.7).to($$('.bul', s4), { opacity: 0, y: 30, duration: .4, stagger: .08 }, 6.4).to($('.ban', s4), { yPercent: -110, duration: .4 }, 6.6);

  /* lettres qui s'élargissent sous la souris ou le doigt */
  if (!RM) $$('.qui .du').forEach(d => { const Ls = $$('.ln', d).flatMap(l => { const x = [...l.textContent]; l.textContent = ''; return x.map(c => { const s = document.createElement('span'); s.className = 'c'; s.textContent = c; l.append(s); return { s, v: 88, b: 88 }; }); }); let X = null, on = false; new IntersectionObserver(E => on = E.at(-1).isIntersecting).observe(d); d.style.touchAction = 'pan-y'; d.addEventListener('pointermove', e => X = [e.clientX, e.clientY]); d.addEventListener('pointerleave', () => X = null); let tk = 0;
    gsap.ticker.add(tm => { if (!on || (!FIN && tk++ % 2)) return; const R = Ls.map(o => o.s.getBoundingClientRect()); Ls.forEach((o, i) => { const r = R[i], c = X ? 62 + 63 * Math.exp(-(((X[0] - r.left - r.width / 2) / (innerWidth * .15)) ** 2) - (((X[1] - r.top - r.height / 2) / (r.height * .7)) ** 2)) : 88 + 26 * Math.sin(tm * 1.7 - i * .75); o.v += (c - o.v) * .13; o.s.style.fontVariationSettings = `'wdth' ${o.v.toFixed(1)}`; }); }); });

  /* ===== soumission ===== */
  const fo = $('.fo'); if (fo) {
    AP.onchange(s => { const a = fo.elements; if (s.touche) { if (!a.entreprise.dataset.m) a.entreprise.value = s.nom; } $('#resu').textContent = s.touche ? [MET[s.met].n === t('Autre', 'Other') && s.autre ? s.autre : MET[s.met].n, STY.find(x => x[0] === s.s)[1], COL.find(x => x[0] === s.c)?.[1]].filter(Boolean).join(', ') : t('Un exemple. Faites le vôtre à l’accueil.', 'An example. Make yours on the home page.'); });
    fo.elements.entreprise.addEventListener('input', e => { e.target.dataset.m = 1; S.touche = true; AP.nom(e.target.value.trim()); });
    const er = (i, m) => { const z = $('#er-' + i.name); i.setAttribute('aria-invalid', !!m); z.textContent = m; return !m; }, V = { nom: v => v.trim() ? '' : t('Écrivez votre nom.', 'Enter your name.'), courriel: v => /^\S+@\S+\.\S{2,}$/.test(v.trim()) ? '' : t('Écrivez un courriel valide, par exemple vous@entreprise.ca.', 'Enter a valid email, for example you@company.ca.') };
    Object.keys(V).forEach(k => fo.elements[k].addEventListener('blur', e => (e.target.value || e.target.getAttribute('aria-invalid') === 'true') && er(e.target, V[k](e.target.value))));
    fo.addEventListener('submit', async e => { e.preventDefault(); const bad = Object.keys(V).filter(k => !er(fo.elements[k], V[k](fo.elements[k].value))); if (bad.length) { fo.elements[bad[0]].focus(); return; }
      const d = new FormData(fo), g = (k, l) => { const v = d.getAll(k).filter(Boolean).join(', '); return v && `${l}${AP.EN ? '' : ' '}: ${v}`; };
      const txt = [g('nom', t('Nom', 'Name')), g('entreprise', t('Entreprise', 'Company')), g('courriel', t('Courriel', 'Email')), g('telephone', t('Téléphone', 'Phone')), g('page', t('Page actuelle', 'Current page')), g('besoin', t('Fonctions voulues', 'Features')), g('quand', t('Échéancier', 'Timeline')), g('budget', 'Budget'), S.touche && `${t('Aperçu choisi ', 'Chosen preview')}: ${$('#resu').textContent}`, g('message', 'Message')].filter(Boolean).join('\n');
      // LVO_ENVOI(données, texte) sera branché à la mise en ligne. Sans lui, le visiteur envoie lui-même le courriel préparé.
      let ok = false; if (typeof self.LVO_ENVOI === 'function') { const b = $('.b[type=submit]', fo); b.disabled = true; try { ok = await self.LVO_ENVOI(Object.fromEntries(d), txt); } catch {} b.disabled = false; }
      const v = $('.env', fo); $('h3', v).textContent = ok ? t('C’est envoyé.', 'Sent.') : t('Votre demande est prête à partir.', 'Your request is ready to go.'); $('.exp', v).textContent = ok ? t('On vous répond en 24 heures.', 'We’ll reply within 24 hours.') : t('Dernière étape : envoyez-nous ce message par courriel.', 'Last step: send us this message by email.'); $('pre', v).textContent = txt; $('.bs', v).hidden = ok; $('.ml', v).href = `mailto:lvo.official12@gmail.com?subject=${encodeURIComponent(t('Demande de maquette', 'Mockup request') + (d.get('entreprise') ? ` : ${d.get('entreprise')}` : ''))}&body=${encodeURIComponent(txt)}`; fo.classList.add('fait'); v.tabIndex = -1; v.focus({ preventScroll: true }); lenis?.resize(); requestAnimationFrame(() => { va(fo, -100); ScrollTrigger.refresh(); }); });
    $('.cp', fo).onclick = async e => { try { await navigator.clipboard.writeText($('.env pre', fo).textContent); e.target.textContent = t('Copié', 'Copied'); } catch { e.target.textContent = t('Sélectionnez le texte', 'Select the text'); } }; $('.md', fo).onclick = () => { fo.classList.remove('fait'); fo.elements.nom.focus(); };
  }

  /* barre du pouce : après l'accueil, jamais devant le formulaire */
  const po = $('.pouce'); if (po) { let a = false, f = false; const m = () => po.classList.toggle('on', a && !f); addEventListener('scroll', () => { const n = scrollY > innerHeight * 1.1; if (n !== a) { a = n; m(); } }, { passive: true }); const z = $('#soumission') || $('.app'); if (z) new IntersectionObserver((E) => { const e = E.at(-1); f = e.isIntersecting; m(); }).observe(z); }

  /* 3D : chargée seulement à l'approche */
  const re = $('.re'); if (re) new IntersectionObserver((E, o) => { const e = E.at(-1); if (!e.isIntersecting) return; o.disconnect(); import('./appareils.js').then(m => m.lance(re, { RM, P })).catch(x => { console.error(x); root.classList.add('no3d'); ScrollTrigger.refresh(); }); }, { rootMargin: '1400px' }).observe(re);
  addEventListener('load', () => ScrollTrigger.refresh());
})();
