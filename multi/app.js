/* Multi Comptoirs — maquette LVO (v2) */
(() => {
  const D = document, H = D.documentElement, MC = window.MC || {}, FR = MC.lang !== 'en';
  const calme = H.classList.contains('calme');
  const $ = (s, r = D) => r.querySelector(s), $$ = (s, r = D) => [...r.querySelectorAll(s)];
  const hasG = !!(window.gsap && window.ScrollTrigger) && !calme;
  const fine = matchMedia('(pointer: fine)').matches;
  if (window.gsap && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
  if (!hasG) H.classList.add('noanim');

  /* Défilement doux */
  let lenis = null;
  if (hasG && window.Lenis && fine) {
    lenis = new Lenis({ lerp: 0.09, smoothWheel: true, wheelMultiplier: 0.9 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
  }
  const lockScroll = on => { if (lenis) on ? lenis.stop() : lenis.start(); H.style.overflow = on ? 'hidden' : ''; };

  /* En-tête */
  const hdr = $('#hdr'); let lastY = 0;
  const onScroll = () => {
    const y = scrollY;
    hdr.classList.toggle('scrolled', y > 30);
    if (y > 500 && y > lastY + 4 && !D.body.classList.contains('menu-open')) hdr.classList.add('hide');
    if (y < lastY - 4) hdr.classList.remove('hide');
    lastY = y;
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const burger = $('#burger');
  burger && burger.addEventListener('click', () => {
    const o = D.body.classList.toggle('menu-open'); burger.setAttribute('aria-expanded', o); lockScroll(o);
    if (o && hasG) gsap.from($$('.mnav a.big'), { yPercent: 60, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.05, delay: 0.15 });
  });

  /* Rideau de transition entre les pages */
  const curtain = $('#curtain');
  if (hasG && curtain) {
    const mk = $('.mk', curtain);
    if (sessionStorage.getItem('mc-tr')) {
      sessionStorage.removeItem('mc-tr');
      gsap.set(curtain, { scaleY: 1, transformOrigin: 'top' }); gsap.set(mk, { opacity: 1 });
      gsap.timeline({ delay: 0.1 }).to(mk, { opacity: 0, scale: 0.6, duration: 0.3 }).to(curtain, { scaleY: 0, duration: 0.8, ease: 'expo.inOut' }, 0.1);
    }
    D.addEventListener('click', e => {
      const a = e.target.closest('a'); if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const href = a.getAttribute('href') || '';
      if (a.target || /^(https?:|mailto:|tel:|#)/.test(href) || a.hasAttribute('data-full') || href.includes('#')) return;
      e.preventDefault();
      try { sessionStorage.setItem('mc-tr', 1); } catch (_) {}
      gsap.timeline({ onComplete: () => { location.href = a.href; } })
        .fromTo(curtain, { scaleY: 0, transformOrigin: 'bottom' }, { scaleY: 1, duration: 0.65, ease: 'expo.inOut' })
        .fromTo(mk, { opacity: 0, scale: 0.6, rotate: 0 }, { opacity: 1, scale: 1, rotate: 90, duration: 0.4, ease: 'power3.out' }, 0.35);
    });
    addEventListener('pageshow', e => { if (e.persisted) gsap.set(curtain, { scaleY: 0 }); });
  }

  /* Barre de progression */
  const sprog = $('#sprog');
  if (hasG && sprog) gsap.to(sprog, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });

  /* Titres découpés en mots masqués */
  $$('[data-split]').forEach(el => {
    const walk = node => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = D.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(w => {
            if (!w) return;
            if (/^\s+$/.test(w)) { frag.appendChild(D.createTextNode(w)); return; }
            const m = D.createElement('span'); m.className = 'mask'; m.style.display = 'inline-block';
            const s = D.createElement('span'); s.textContent = w; m.appendChild(s); frag.appendChild(m);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
      });
    };
    walk(el);
  });

  if (hasG) {
    $$('[data-split]').forEach(el => {
      gsap.from($$('.mask > span', el), { yPercent: 115, rotate: 4, duration: 1.2, ease: 'expo.out', stagger: 0.05, scrollTrigger: { trigger: el, start: 'top 88%' } });
    });
    $$('[data-reveal]').forEach(el => {
      gsap.to(el, { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
    });
    // images : ouverture en rideau + léger zoom arrière
    $$('.media, .phero .ban, .card.img .ph, .rgrid .ritem, .mcard .tx').forEach(el => {
      const inner = el.querySelector('img');
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 88%' } });
      tl.fromTo(el, { clipPath: 'inset(14% 10% 14% 10% round 18px)' }, { clipPath: 'inset(0% 0% 0% 0% round 18px)', duration: 1.6, ease: 'expo.out' });
      if (inner) tl.fromTo(inner, { scale: 1.32 }, { scale: 1, duration: 1.8, ease: 'expo.out' }, 0);
    });
    $$('[data-par]').forEach(img => {
      gsap.fromTo(img, { yPercent: -7 }, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
    $$('[data-words]').forEach(p => {
      p.innerHTML = p.textContent.split(' ').map(w => `<span class="w">${w}</span>`).join(' ');
      gsap.to($$('.w', p), { opacity: 1, stagger: 0.05, ease: 'none', scrollTrigger: { trigger: p, start: 'top 78%', end: 'bottom 45%', scrub: true } });
    });
    const pbar = $('#pbar');
    pbar && gsap.to(pbar, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.process', start: 'top 75%', end: 'bottom 60%', scrub: true } });
    $$('.pstep .dot').forEach((d, i) => gsap.from(d, { scale: 0, duration: 0.9, ease: 'back.out(2)', scrollTrigger: { trigger: '.process', start: `top ${75 - i * 6}%` } }));
  }

  /* Compteurs */
  $$('[data-count]').forEach(el => {
    const end = +el.dataset.count;
    if (!hasG) { el.textContent = end; return; }
    const o = { v: 0 };
    gsap.to(o, { v: end, duration: 2.2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' }, onUpdate: () => { el.textContent = Math.round(o.v); } });
  });

  /* Matériaux en défilement horizontal */
  const track = $('#mtrack');
  if (track && hasG) {
    ScrollTrigger.matchMedia({
      '(min-width: 861px)': () => {
        const dist = () => Math.max(0, track.scrollWidth - innerWidth);
        const tw = gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '#mats', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.7, invalidateOnRefresh: true, anticipatePin: 1 } });
        $$('.mcard .tx', track).forEach(tx => gsap.fromTo(tx, { backgroundPosition: '30% 50%' }, { backgroundPosition: '70% 50%', ease: 'none', scrollTrigger: { trigger: tx, containerAnimation: tw, start: 'left right', end: 'right left', scrub: true } }));
      }
    });
  }

  /* Marques : défilement qui accélère avec le défilement de la page */
  const brands = $('.brands');
  if (brands && hasG) {
    const rows = $$('.row', brands); let off = 0, vel = 0, lastS = scrollY;
    gsap.ticker.add((t, dt) => {
      const s = scrollY; vel += ((s - lastS) - vel) * 0.1; lastS = s;
      const w = rows[0].offsetWidth || 1;
      off = (off + (0.04 + Math.min(1.2, Math.abs(vel) * 0.02)) * dt) % w;
      rows.forEach(r => { r.style.transform = `translate3d(${-off}px,0,0)`; });
    });
  }

  /* Curseur, boutons magnétiques, cartes inclinables (ordinateur) */
  if (hasG && fine) {
    const cur = D.createElement('div'); cur.className = 'cur'; cur.innerHTML = '<span></span>'; D.body.appendChild(cur);
    const lab = $('span', cur);
    const xTo = gsap.quickTo(cur, 'x', { duration: 0.35, ease: 'power3' }), yTo = gsap.quickTo(cur, 'y', { duration: 0.35, ease: 'power3' });
    addEventListener('pointermove', e => { xTo(e.clientX); yTo(e.clientY); });
    D.addEventListener('pointerover', e => {
      const c = e.target.closest('[data-cursor]'), l = e.target.closest('a, button, label, input, select, textarea');
      cur.classList.toggle('big', !!c); cur.classList.toggle('link', !c && !!l);
      if (c) lab.textContent = c.dataset.cursor;
    });
    D.addEventListener('pointerleave', () => cur.classList.add('hide')); D.addEventListener('pointerenter', () => cur.classList.remove('hide'));
    $$('.btn').forEach(b => {
      b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * 0.22, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: 0.4, ease: 'power3.out' }); });
      b.addEventListener('pointerleave', () => gsap.to(b, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.4)' }));
    });
    $$('.mcard, .cards .card, .rev, .cbox').forEach(c => {
      c.classList.add('tilt');
      c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5; gsap.to(c, { rotateY: x * 7, rotateX: -y * 7, transformPerspective: 900, duration: 0.5, ease: 'power3.out' }); });
      c.addEventListener('pointerleave', () => gsap.to(c, { rotateY: 0, rotateX: 0, duration: 0.9, ease: 'power3.out' }));
    });
  }

  const doorTxt = k => (FR ? 'Portes ' : 'Doors: ') + MC.doors[k].n.toLowerCase();

  /* ===== Héros photoréaliste ===== */
  const hero = $('#hero3d');
  if (hero) {
    const STEPS = [
      { c: 'calacatta', d: 'chene', h: 'noir' },
      { c: 'granit-blanc', d: 'noir', h: 'laiton' },
      { c: 'dekton-noir', d: 'greige', h: 'inox' },
      { c: 'statuario', d: 'sauge', h: 'laiton' }
    ];
    let K = null;
    const canvas = $('#k3d'), loader = $('#loader');
    try { if (window.Kitchen) K = Kitchen.init(canvas, { base: MC.base, counter: STEPS[0].c, door: STEPS[0].d, handle: STEPS[0].h, intro: hasG, shiftY: -0.16, ao: !/[?&]noao/.test(location.search), dof: !/[?&]nodof/.test(location.search), preload: ['granit-blanc', 'dekton-noir', 'statuario'] }); } catch (e) { K = null; }
    window.__K = K;
    const matV = $('#hmatv'), matD = $('#hmatd'), matK = $('#hmatk');
    const setMat = (i, anim) => {
      const S = STEPS[i];
      matK.textContent = `0${i + 1} / 04`;
      matV.innerHTML = MC.counters[S.c].n.split('').map(ch => `<span class="ch">${ch === ' ' ? '&nbsp;' : ch}</span>`).join('');
      matD.textContent = doorTxt(S.d);
      if (anim && hasG) {
        gsap.fromTo($$('.ch', matV), { yPercent: 110 }, { yPercent: 0, duration: 0.9, ease: 'expo.out', stagger: 0.022 });
        gsap.fromTo([matK, matD], { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', stagger: 0.05 });
      }
    };
    setMat(0, false);
    let revealed = false;
    const reveal = () => {
      if (revealed) return; revealed = true;
      K && K.start();
      if (!hasG) { loader && loader.remove(); return; }
      lockScroll(false);
      const tl = gsap.timeline();
      tl.to($('.lin', loader), { opacity: 0, y: -12, duration: 0.45, ease: 'power2.in' })
        .to(loader, { clipPath: 'inset(0 0 100% 0)', duration: 1.25, ease: 'expo.inOut', onComplete: () => loader.remove() }, 0.25)
        .from($$('.htitle .mask > span'), { yPercent: 115, duration: 1.4, ease: 'expo.out', stagger: 0.09 }, 0.95)
        .from($$('.hintro .hl'), { opacity: 0, y: 22, duration: 1.1, ease: 'expo.out', stagger: 0.08 }, 1.15)
        .add(() => setMat(0, true), 1.3)
        .from(['#hprog', '#shint'], { opacity: 0, duration: 1 }, 1.5);
      setTimeout(() => K && K.preload(), 2500);
    };
    if (!K) { H.classList.add('nogl'); loader && loader.remove(); }
    else if (!hasG) { loader && loader.remove(); K.start(); }
    else {
      lockScroll(true);
      const bar = $('#lbar'), pct = $('#lpct'); let shown = 0;
      K.on('progress', p => { shown = Math.max(shown, p); bar.style.transform = `scaleX(${shown})`; pct.textContent = Math.round(shown * 100); });
      K.on('ready', () => setTimeout(reveal, 350));
      setTimeout(reveal, 9000);
    }
    let cur = 0;
    const bars = $$('#hprog b'), intro = $('#hintro'), hint = $('#shint');
    const update = p => {
      K && K.setProgress(p);
      const i = Math.min(3, Math.floor(p * 4 * 0.9999));
      if (i !== cur) { cur = i; const S = STEPS[i]; if (K) { K.setCounter(S.c); K.setDoor(S.d); K.setHandle(S.h); } setMat(i, true); }
      bars.forEach((b, j) => b.style.transform = `scaleX(${Math.max(0, Math.min(1, p * 4 - j))})`);
      const f = Math.min(1, p / 0.09);
      intro.style.opacity = 1 - f; intro.style.transform = `translate3d(0,${-f * 60}px,0)`; intro.style.pointerEvents = f > 0.8 ? 'none' : '';
      if (hint) hint.style.opacity = p > 0.02 ? 0 : '';
    };
    if (hasG) ScrollTrigger.create({ trigger: hero, start: 'top top', end: 'bottom bottom', onUpdate: st => update(st.progress) });
    else addEventListener('scroll', () => { const r = hero.getBoundingClientRect(); update(Math.max(0, Math.min(1, -r.top / (r.height - innerHeight)))); }, { passive: true });
  }

  /* ===== Visualiseur ===== */
  const vz = $('#viz3d');
  if (vz) {
    let K = null;
    try {
      if (window.Kitchen) K = Kitchen.init(vz, { base: MC.base, orbit: true, intro: false, counter: 'calacatta', door: 'blanc', handle: 'noir',
        keys: [{ p: [3.1, 1.75, 3.6], t: [-0.35, 0.72, -0.25], f: [0.2, 0.9, 0.3], fov: 33, b: 1.5 }] });
    } catch (e) { K = null; }
    if (K) { K.start(); vz.style.opacity = 0; K.on('ready', () => { vz.style.transition = 'opacity 1.2s'; vz.style.opacity = 1; }); setTimeout(() => { vz.style.opacity = 1; }, 8000); }
    else { vz.parentElement.style.background = `url(${MC.base}img/cuisine-blanche.jpg) center/cover`; $('.viz .hint').style.display = 'none'; }
    if (lenis) vz.setAttribute('data-lenis-prevent', '');
    const sel = { c: 'calacatta', d: 'blanc', h: 'noir' };
    const upd = () => {
      $('#nowc').textContent = MC.counters[sel.c].n; $('#nowd').textContent = MC.doors[sel.d].n; $('#nowh').textContent = MC.handles[sel.h].n;
      $('#vizdesc').innerHTML = `<b>${MC.counters[sel.c].n}</b>${MC.counters[sel.c].d}<br><span style="display:block;margin-top:8px">${FR ? 'Portes' : 'Doors'} — ${MC.doors[sel.d].d}</span>`;
      const combo = `${MC.counters[sel.c].n}, ${FR ? 'portes' : 'doors'} ${MC.doors[sel.d].n.toLowerCase()}, ${FR ? 'poignées' : 'pulls'} ${MC.handles[sel.h].n.toLowerCase()}`;
      $('#vizcta').href = `soumission.html?combo=${encodeURIComponent(combo)}&mat=${encodeURIComponent(sel.c)}`;
      if (hasG) gsap.fromTo('#vizdesc', { opacity: 0.3 }, { opacity: 1, duration: 0.5 });
    };
    $$('.tabs button').forEach(b => b.addEventListener('click', () => {
      $$('.tabs button').forEach(x => x.classList.toggle('on', x === b));
      $$('.swgrp').forEach(g => g.classList.toggle('on', g.dataset.grp === b.dataset.tab));
      if (hasG) gsap.from($$(`.swgrp[data-grp="${b.dataset.tab}"] .swatch`), { y: 14, opacity: 0, duration: 0.5, ease: 'power3.out', stagger: 0.025 });
    }));
    $$('.swatch').forEach(b => b.addEventListener('click', () => {
      const k = b.dataset.c ? 'c' : b.dataset.d ? 'd' : 'h'; const v = b.dataset[k];
      $$(`.swatch[data-${k}]`).forEach(x => x.classList.toggle('on', x === b));
      sel[k] = v;
      if (K) { if (k === 'c') K.setCounter(v); else if (k === 'd') K.setDoor(v); else K.setHandle(v); }
      upd();
    }));
    upd();
  }

  /* Galerie + visionneuse */
  const gal = $('#gal');
  if (gal) {
    const items = $$('.ritem', gal);
    if (hasG) ScrollTrigger.batch(items, { start: 'top 92%', onEnter: b => gsap.fromTo(b, { opacity: 0, y: 40, clipPath: 'inset(10% 0 10% 0 round 14px)' }, { opacity: 1, y: 0, clipPath: 'inset(0% 0 0% 0 round 14px)', duration: 1.2, ease: 'expo.out', stagger: 0.08 }) });
    $$('.filters button').forEach(b => b.addEventListener('click', () => {
      $$('.filters button').forEach(x => x.classList.toggle('on', x === b));
      const f = b.dataset.f;
      items.forEach(it => {
        const show = f === 'all' || it.dataset.cat === f;
        if (show && it.classList.contains('hid')) { it.classList.remove('hid'); hasG && gsap.fromTo(it, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.7, ease: 'expo.out' }); }
        else if (!show) it.classList.add('hid');
      });
      hasG && ScrollTrigger.refresh();
    }));
    const lb = $('#lb'), img = $('img', lb), cp = $('.cp', lb); let idx = 0;
    const vis = () => items.filter(i => !i.classList.contains('hid'));
    img.addEventListener('error', () => { const it = vis()[idx]; const fb = it && it.querySelector('img').dataset.fallback; if (fb && img.src !== fb) img.src = fb; });
    const open = i => { const v = vis(); idx = (i + v.length) % v.length; const it = v[idx]; img.src = it.dataset.full; img.alt = it.dataset.cap; cp.textContent = it.dataset.cap; lb.classList.add('on'); lockScroll(true); hasG && gsap.fromTo(img, { scale: 0.94, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, ease: 'expo.out' }); };
    const close = () => { lb.classList.remove('on'); lockScroll(false); };
    items.forEach(it => it.addEventListener('click', e => { e.preventDefault(); open(vis().indexOf(it)); }));
    $('.x', lb).addEventListener('click', close); $('.pv', lb).addEventListener('click', () => open(idx - 1)); $('.nx', lb).addEventListener('click', () => open(idx + 1));
    lb.addEventListener('click', e => { if (e.target === lb) close(); });
    addEventListener('keydown', e => { if (!lb.classList.contains('on')) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') open(idx - 1); if (e.key === 'ArrowRight') open(idx + 1); });
  }

  /* Formulaire de soumission */
  const form = $('#qform');
  if (form) {
    const q = new URLSearchParams(location.search);
    if (q.get('type')) { const r = $(`input[name=type][value="${q.get('type')}"]`, form); r && (r.checked = true); }
    if (q.get('combo')) $('#combo').value = q.get('combo');
    const map = { calacatta: 'quartz', statuario: 'quartz', 'quartz-sable': 'quartz', carrara: 'marbre', 'granit-blanc': 'granit', 'granit-dore': 'granit', 'granit-brun': 'granit', 'dekton-noir': 'dekton', 'dekton-beton': 'dekton', chene: 'bois', noyer: 'bois', acrylique: 'acrylique', stratifie: 'stratifie' };
    if (q.get('mat') && map[q.get('mat')]) { const r = $(`input[name=mat][value="${map[q.get('mat')]}"]`, form); r && (r.checked = true); }
    const panes = $$('.qpane', form), dots = $$('.qsteps i', form), prev = $('#qprev'), next = $('#qnext');
    const nextLbl = next.innerHTML, sendLbl = (FR ? 'Envoyer ma demande ' : 'Send my request ') + next.innerHTML.slice(next.innerHTML.indexOf('<svg'));
    let st = 0;
    const go = i => {
      st = i; panes.forEach((p, j) => p.classList.toggle('on', j === i)); dots.forEach((d, j) => d.classList.toggle('on', j <= i));
      prev.style.visibility = i > 0 && i < 4 ? 'visible' : 'hidden'; next.innerHTML = i === 3 ? sendLbl : nextLbl;
      if (i === 4) { prev.style.display = next.style.display = 'none'; hasG && gsap.from('.qdone .ck', { scale: 0, rotate: -90, duration: 0.9, ease: 'back.out(2)' }); }
      if (hasG && i < 4) gsap.from($$('.opt, .fld', panes[i]), { y: 16, opacity: 0, duration: 0.6, ease: 'power3.out', stagger: 0.035 });
      const top = form.getBoundingClientRect().top + scrollY - 110; if (scrollY > top) (lenis ? lenis.scrollTo(top) : scrollTo({ top, behavior: 'smooth' }));
    };
    const valid = () => {
      let ok = true;
      [['nom', v => v.trim().length > 1], ['tel', v => v.replace(/\D/g, '').length >= 10], ['cour', v => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)]].forEach(([id, fn]) => {
        const el = $('#' + id); const good = fn(el.value); el.parentElement.classList.toggle('bad', !good);
        if (!good && hasG) gsap.fromTo(el, { x: -6 }, { x: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' });
        if (!good && ok) { el.focus(); ok = false; }
      });
      return ok;
    };
    const lbl = n => { const r = $(`input[name=${n}]:checked`, form); if (!r) return ''; const sp = r.parentElement.querySelector('span'); return [...sp.childNodes].filter(x => x.nodeType === 3).map(x => x.textContent.trim()).join(' ').trim(); };
    next.addEventListener('click', () => {
      if (st < 3) return go(st + 1);
      if (!valid()) return;
      const f = new FormData(form);
      const lines = FR ? [
        `Projet : ${lbl('type')}`, `Matériau : ${lbl('mat')}`, f.get('combo') ? `Combinaison (visualiseur) : ${f.get('combo')}` : null, `Surface approx. : ${f.get('pi') || '-'} pi²`, `Échéancier : ${f.get('quand')}`, '', `${f.get('msg') || ''}`, '',
        `Nom : ${f.get('nom')}`, `Téléphone : ${f.get('tel')}`, `Courriel : ${f.get('cour')}`, `Ville : ${f.get('ville') || '-'}`] : [
        `Project: ${lbl('type')}`, `Material: ${lbl('mat')}`, f.get('combo') ? `Combination (visualizer): ${f.get('combo')}` : null, `Approx. area: ${f.get('pi') || '-'} sq ft`, `Timeline: ${f.get('quand')}`, '', `${f.get('msg') || ''}`, '',
        `Name: ${f.get('nom')}`, `Phone: ${f.get('tel')}`, `Email: ${f.get('cour')}`, `City: ${f.get('ville') || '-'}`];
      const subj = (FR ? 'Demande de soumission – ' : 'Quote request – ') + f.get('nom');
      location.href = `mailto:${MC.mail}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(lines.filter(l => l !== null).join('\n'))}`;
      go(4);
    });
    prev.addEventListener('click', () => go(Math.max(0, st - 1)));
    $$('input', form).forEach(el => el.addEventListener('input', () => el.parentElement.classList.remove('bad')));
  }

  addEventListener('load', () => { hasG && ScrollTrigger.refresh(); });
})();
