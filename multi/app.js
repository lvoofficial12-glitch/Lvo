/* Multi Comptoirs — maquette LVO (v2) */
(() => {
  const D = document, H = D.documentElement, MC = window.MC || {}, FR = MC.lang !== 'en';
  const calme = H.classList.contains('calme');
  const $ = (s, r = D) => r.querySelector(s), $$ = (s, r = D) => [...r.querySelectorAll(s)];
  const hasG = !!(window.gsap && window.ScrollTrigger) && !calme;
  const fine = matchMedia('(pointer: fine)').matches;
  const MOB = matchMedia('(max-width: 760px)').matches;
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
    const y = scrollY, hz = $('#hero3d'), inHero = hz && y < hz.offsetTop + hz.offsetHeight - innerHeight * 0.5;
    hdr.classList.toggle('scrolled', y > 30 || !!inHero); hdr.classList.toggle('solid', !!inHero);
    if (inHero) hdr.classList.remove('hide');
    else if (y > 500 && y > lastY + 4 && !D.body.classList.contains('menu-open')) hdr.classList.add('hide');
    if (y < lastY - 4) hdr.classList.remove('hide');
    lastY = y;
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const burger = $('#burger');
  burger && burger.addEventListener('click', () => {
    const o = D.body.classList.toggle('menu-open'); burger.setAttribute('aria-expanded', o); lockScroll(o); hdr.classList.toggle('scrolled', o || scrollY > 30);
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
      gsap.from($$('.mask > span', el), { yPercent: 115, rotate: 4, duration: 1.2, ease: 'expo.out', stagger: 0.05, scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none reverse' } });
    });
    $$('[data-reveal]').forEach(el => {
      gsap.to(el, { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 92%', toggleActions: 'play none none reverse' } });
    });
    // images : ouverture en rideau + léger zoom arrière
    $$('.media, .phero .ban, .card.img .ph, .rgrid .ritem, .mcard .tx').forEach(el => {
      const inner = el.querySelector('img');
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none reverse' } });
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
    gsap.fromTo(o, { v: 0 }, { v: end, duration: 2.4, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 92%', toggleActions: 'restart none restart none' }, onUpdate: () => { el.textContent = Math.round(o.v); } });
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
  if (brands) {
    const rows = $$('.row', brands); let off = 0, vel = 0, lastS = scrollY, w = rows[0].offsetWidth || 1, last = performance.now();
    addEventListener('resize', () => { w = rows[0].offsetWidth || 1; });
    const step = now => {
      const dt = Math.min(50, now - last); last = now;
      const s = scrollY; vel += ((s - lastS) - vel) * 0.1; lastS = s;
      off = (off + (0.045 + Math.min(0.8, Math.abs(vel) * 0.015)) * dt) % w;
      const x = -Math.round(off * 10) / 10;
      rows.forEach(r => { r.style.transform = `translate3d(${x}px,0,0)`; });
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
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
    $$('.mcard, .cards .card, .rev, .cbox, .wcard, .scard').forEach(c => {
      c.classList.add('tilt');
      c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5; gsap.to(c, { rotateY: x * 7, rotateX: -y * 7, transformPerspective: 900, duration: 0.5, ease: 'power3.out' }); });
      c.addEventListener('pointerleave', () => gsap.to(c, { rotateY: 0, rotateX: 0, duration: 0.9, ease: 'power3.out' }));
    });
  }

  const doorTxt = k => (FR ? 'Portes ' : 'Doors: ') + MC.doors[k].n.toLowerCase();

  /* ===== Héros 360 : vraie cuisine 3D éclairée d'avance, tour complet de l'îlot au défilement ===== */
  const hero = $('#hero3d');
  if (hero) {
    const canvas = $('#hgl'), loader = $('#loader'), fall = $('#hfall'), card = $('#hcard');
    const KEYS = hero.dataset.mats.split(',');
    let LM = {}; try { LM = JSON.parse(hero.dataset.lm || '{}'); } catch (e) {}
    const pills = $$('#hprog .pill');
    const matV = $('#hmatv'), matD = $('#hmatd'), matK = $('#hmatk'), matS = $('#hmats');
    let shown = -1;
    const setState = (idx, anim) => {
      if (idx === shown) return; shown = idx; const k = KEYS[idx];
      matK.textContent = `0${idx + 1} / 0${KEYS.length}`;
      matV.innerHTML = MC.counters[k].n.split('').map(ch => `<span class="ch">${ch === ' ' ? '&nbsp;' : ch}</span>`).join('');
      matD.textContent = MC.counters[k].d.split('.')[0];
      matS.style.backgroundImage = `url(${MC.base}tex/${k}.jpg)`; matS.classList.remove('base');
      pills.forEach((p, j) => { p.classList.toggle('on', j === idx); p.classList.toggle('done', j < idx); });
      if (anim && hasG) {
        gsap.fromTo($$('.ch', matV), { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1, ease: 'expo.out', stagger: 0.022 });
        gsap.fromTo(matS, { scale: 0.4, rotate: -40, opacity: 0 }, { scale: 1, rotate: 0, opacity: 1, duration: 1, ease: 'expo.out' });
        gsap.fromTo([matK, matD], { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.05 });
      }
    };
    setState(0, false);
    const bar = $('#lbar'), pct = $('#lpct');
    let H3 = null, revealed = false;
    const MATS = [{ k: 'calacatta', rough: 0.12, n: 0.25, size: 1.5 }, { k: 'dekton-noir', rough: 0.22, n: 0.3, size: 1.4, cc: 0.6, ccr: 0.1 }, { k: 'granit-dore', rough: 0.14, n: 0.35, size: 0.9 }, { k: 'quartz-sable', rough: 0.16, n: 0.3, size: 1.0 }, { k: 'noyer', rough: 0.35, n: 0.5, size: 1.3, cc: 0.4, ccr: 0.2 }, { k: 'granit-blanc', rough: 0.14, n: 0.35, size: 0.55 }].filter(m => KEYS.includes(m.k)).sort((a, b) => KEYS.indexOf(a.k) - KEYS.indexOf(b.k));
    // film rendu en qualité photo (Cycles), images intermédiaires calculées → vidéo fluide parcourue au défilement
    const film = () => {
      const v = document.createElement('video'); v.muted = true; v.playsInline = true; v.preload = 'auto'; v.className = 'hvid'; v.setAttribute('aria-hidden', 'true');
      canvas.replaceWith(v);
      const N0 = 121, FPS0 = 30; // images d'origine (nettes) : une toutes les 1/30 s dans la vidéo
      let dur = 0, pT = 0, pC = 0, lastT = -1, ready = false, idle = 0, shown = -1;
      fetch(`${MC.base}k360/hero.mp4?v=${hero.dataset.fv || 1}`).then(async r => {
        const tot = +r.headers.get('content-length') || 6e6, rd = r.body.getReader(), parts = []; let got = 0;
        for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); got += value.length; const f = Math.min(1, got / tot); if (bar) bar.style.transform = `scaleX(${f})`; if (pct) pct.textContent = Math.round(f * 100); }
        v.src = URL.createObjectURL(new Blob(parts, { type: 'video/mp4' }));
        v.addEventListener('loadeddata', () => { dur = v.duration; ready = true; v.currentTime = 0; fall.style.opacity = 0; reveal(); }, { once: true });
      }).catch(() => fail());
      // le défilement ralentit pendant les deux changements de matériau
      const SEG = [[0, 0.19, 1], [0.19, 0.27, 3], [0.27, 0.56, 1], [0.56, 0.64, 3], [0.64, 1, 1]];
      const TOT = SEG.reduce((s, [a, b, w]) => s + (b - a) * w, 0);
      const uOf = p => { let acc = 0; const x = p * TOT; for (const [a, b, w] of SEG) { const len = (b - a) * w; if (x <= acc + len) return a + (x - acc) / w; acc += len; } return 1; };
      const stateOf = u => u < 0.23 ? 0 : u < 0.6 ? 1 : 2;
      const loop = () => {
        requestAnimationFrame(loop);
        if (!ready) return;
        const d = pT - pC; pC += d * 0.1;
        idle = Math.abs(d) < 0.0004 ? idle + 1 : 0;
        const u = uOf(pC);
        let t = u * (N0 - 1) / FPS0;
        if (idle > 8) t = Math.round(t * FPS0) / FPS0; // à l'arrêt : on se pose sur une image d'origine, bien nette
        t = Math.min(dur - 0.001, Math.max(0, t));
        if (Math.abs(t - lastT) > 0.004 && !v.seeking) { v.currentTime = t; lastT = t; }
        const st = stateOf(u); if (st !== shown) { shown = st; setState(st, true); }
      };
      requestAnimationFrame(loop);
      return { setProgress: p => { pT = p; } };
    };
    // vidéo qui joue seule en boucle (rendu photo), le nom du matériau suit la vidéo
    const autoplay = () => {
      const v = document.createElement('video'); v.muted = true; v.loop = true; v.autoplay = true; v.playsInline = true; v.preload = 'auto'; v.className = 'hvid'; v.setAttribute('aria-hidden', 'true');
      v.src = /^https?:/.test(hero.dataset.video) ? hero.dataset.video : MC.base + hero.dataset.video; canvas.replaceWith(v);
      let prog = 0; const tick = setInterval(() => { prog = Math.min(0.9, prog + 0.06); if (bar) bar.style.transform = `scaleX(${prog})`; if (pct) pct.textContent = Math.round(prog * 100); }, 120);
      const go2 = () => { clearInterval(tick); if (bar) bar.style.transform = 'scaleX(1)'; if (pct) pct.textContent = 100; fall.style.opacity = 0; v.play().catch(() => {}); reveal(); };
      v.addEventListener('canplaythrough', go2, { once: true }); setTimeout(go2, 6000);
      const stateOf = u => u < 0.23 ? 0 : u < 0.6 ? 1 : 2; let shown = -1;
      const loop = () => { requestAnimationFrame(loop); if (!v.duration) return; const st = stateOf(v.currentTime / v.duration); if (st !== shown) { shown = st; setState(st, true); } };
      requestAnimationFrame(loop);
      return { setProgress: () => {} };
    };
    // version B (?hero=b) : caméra fixe en gros plan, image affichée tout de suite, aucun écran de chargement
    const HQ = new URLSearchParams(location.search).get('hero'), HB = HQ === 'b';
    // par défaut : vraie vidéo de cuisine (Pexels, licence libre). ?hero=3d → cuisine 3D qui tourne, ?hero=b → 3D en gros plan
    if ((!HQ || HQ === 'photo' || HQ === 'video') && hero.dataset.vsrc) { hero.dataset.video = hero.dataset.vsrc; hero.dataset.mont = HQ === 'video' ? 'video' : 'photo'; hero.classList.add('realvid'); }
    // montage : plusieurs plans enchaînés en fondu, léger zoom lent, une légende par plan
    const montage = kind => {
      const PX = id => `https://videos.pexels.com/video-files/${id}/${id}-hd_1920_1080_30fps.mp4`;
      const SH = kind === 'photo'
        ? [['img/h-quartz.jpg', 'Quartz'], ['img/h-marbre.jpg', 'Îlot en cascade'], ['img/h-granit.jpg', 'Granit'], ['img/h-dekton.jpg', 'Dekton'], ['img/cuisine-blanche.jpg', 'Coupé sur mesure'], ['img/cuisine-chaude.jpg', 'Installé en Estrie']]
        : [[PX('15887298'), 'Granit', 0], [PX('19227878'), 'Quartz', 1], [PX('3444432'), 'Coupé sur mesure', 0], [PX('19227875'), 'Îlots et comptoirs', 1], [PX('3444430'), 'Installé en Estrie', 0]];
      const box = document.createElement('div'); box.className = 'mont'; box.style.zIndex = '0'; box.style.isolation = 'isolate'; canvas.replaceWith(box);
      const cap = document.createElement('div'); cap.className = 'mcap'; hero.querySelector('.hcard').appendChild(cap);
      const dots = document.createElement('div'); dots.className = 'mdots'; dots.innerHTML = SH.map(() => '<i></i>').join(''); hero.querySelector('.hcard').appendChild(dots);
      const DUR = kind === 'photo' ? 4800 : 4600, FADE = 1100;
      const els = SH.map(([src], i) => {
        let el;
        if (kind === 'photo') { el = document.createElement('img'); el.src = (/^https?:/.test(src) ? '' : MC.base) + src; el.decoding = 'async'; }
        else { el = document.createElement('video'); el.muted = true; el.playsInline = true; el.loop = true; el.preload = i < 2 ? 'auto' : 'metadata'; el.src = src; }
        el.className = 'mshot'; box.appendChild(el); return el;
      });
      let k = -1;
      const show = () => {
        const prev = k; k = (k + 1) % SH.length; const el = els[k];
        if (kind !== 'photo') { try { el.currentTime = 0.3; } catch (e) {} el.play().catch(() => {}); const nx = els[(k + 1) % SH.length]; nx.preload = 'auto'; }
        el.style.zIndex = 2; el.classList.remove('on'); void el.offsetWidth; el.classList.add('on');
        if (prev >= 0) { els[prev].style.zIndex = 1; setTimeout(() => { els[prev].classList.remove('on'); if (kind !== 'photo') els[prev].pause(); }, FADE + 50); }
        cap.innerHTML = `<span>${SH[k][1]}</span>`; cap.classList.remove('in'); void cap.offsetWidth; cap.classList.add('in');
        $$('i', dots).forEach((d, j) => d.classList.toggle('on', j === k));
      };
      const start = () => { fall.style.opacity = 0; reveal(); show(); setInterval(show, DUR); };
      const first = els[0];
      if (kind === 'photo') { first.complete ? start() : (first.onload = start, setTimeout(() => { if (k < 0) start(); }, 4000)); }
      else { first.addEventListener('canplay', () => { if (k < 0) start(); }, { once: true }); setTimeout(() => { if (k < 0) start(); }, 6000); }
      return { setProgress: () => {} };
    };
    if (HB) { if (loader) loader.style.display = 'none'; fall.style.backgroundImage = `url(${MC.base}k360/poster-b.jpg?v=${hero.dataset.fv || 2})`; fall.style.opacity = 1; fall.style.transition = 'opacity 1.4s'; setTimeout(() => reveal(), 30); }
    const go = () => {
      if (hero.dataset.mont) { H3 = montage(hero.dataset.mont); return; }
      if (hero.dataset.video) { H3 = autoplay(); return; }
      // mode auto : la caméra tourne seule (orbite) et les matériaux changent toutes les 1,9 s
      if (hero.dataset.film) { H3 = film(); return; }
      if (!window.Hero360) return fail();
      try {
        H3 = Hero360.init(canvas, { base: MC.base, lm: LM, mats: MATS, exposure: 1.18, noWindows: !!hero.dataset.auto, fixed: HB, prep: HB, orbit: hero.dataset.auto ? 11 : 0, cycle: hero.dataset.auto ? 1900 : 0, sweep: hero.dataset.auto ? 0.85 : 1.5,
          onProgress: f => { if (bar) bar.style.transform = `scaleX(${f})`; if (pct) pct.textContent = Math.round(f * 100); },
          onState: i => setState(i, true),
          onReady: () => { fall.style.opacity = 0; reveal(); } });
      } catch (e) { console.warn(e); H3 = null; }
      if (!H3) fail();
    };
    const fail = () => { H.classList.add('nogl'); reveal(); };
    if (hero.dataset.video || hero.dataset.film || hero.dataset.auto && window.Hero360 || document.readyState === 'complete' || window.Hero360) go(); else addEventListener('load', go);
    setTimeout(() => { if (!revealed) reveal(); }, 15000);
    function reveal() {
      if (revealed) return; revealed = true;
      if (!hasG) { loader && loader.remove(); return; }
      lockScroll(false);
      gsap.timeline()
        .to($('.lin', loader), { opacity: 0, y: -12, duration: 0.45, ease: 'power2.in' })
        .to(loader, { clipPath: 'inset(0 0 100% 0)', duration: 0.8, ease: 'expo.inOut', onComplete: () => loader.remove() }, 0.1)
        .from($$('.htitle .mask > span'), { yPercent: 115, duration: 1.1, ease: 'expo.out', stagger: 0.07 }, 0.45)
        .from($$('.hintro .hl'), { opacity: 0, y: 22, duration: 0.9, ease: 'expo.out', stagger: 0.06 }, 0.6)
        .from(['#hmat', '#hprog', '#shint'], { opacity: 0, y: 10, duration: 0.8, stagger: 0.06 }, 0.75);
    }
    if (hasG) lockScroll(true); else loader && loader.remove();
    const introEl = $('#hintro'), hint = $('#shint');
    const P3 = 0.9;
    const update = p => {
      H3 && H3.setProgress(Math.min(1, p / P3));
      const f = Math.min(1, p / 0.05);
      introEl.style.opacity = 1 - f; introEl.style.transform = `translate3d(0,${-f * 60}px,0)`; introEl.style.pointerEvents = f > 0.8 ? 'none' : '';
      if (hint) hint.style.opacity = p > 0.01 ? 0 : '';
      const e = Math.min(1, Math.max(0, (p - P3) / (1 - P3))); const ee = e * e * (3 - 2 * e);
      if (card) { card.style.transform = `scale(${1 - ee * 0.14})`; card.style.borderRadius = `${ee * 32}px`; }
      if (!H3) setState(Math.min(KEYS.length - 1, Math.floor(Math.min(1, p / P3) * KEYS.length)), true);
    };
    if (hero.dataset.video && !hero.dataset.vsrc) {
      // un coup de molette vers le bas dans le héros : on glisse directement à la section suivante
      let jumping = false;
      const jump = () => { if (jumping || scrollY > hero.offsetHeight * 0.5) return; jumping = true; const y = hero.offsetTop + hero.offsetHeight - 70;
        if (lenis) lenis.scrollTo(y, { lock: true, force: true, duration: 1.2, easing: x => 1 - Math.pow(1 - x, 4), onComplete: () => { jumping = false; } }); else { scrollTo({ top: y, behavior: 'smooth' }); setTimeout(() => { jumping = false; }, 1200); } };
      addEventListener('wheel', e => { if (e.deltaY > 0 && scrollY < hero.offsetHeight * 0.5) { e.preventDefault(); jump(); } }, { passive: false });
      addEventListener('keydown', e => { if (['ArrowDown', 'PageDown', ' '].includes(e.key) && scrollY < hero.offsetHeight * 0.5) { e.preventDefault(); jump(); } });
      if (hint) hint.addEventListener('click', jump);
    } else if (hero.dataset.auto) {
      // défilement normal, avec une sortie douce : la 3D glisse plus lentement que la page et le texte s'efface
      if (hasG) {
        gsap.to(card, { yPercent: 22, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
        gsap.to('#hintro, #hmat, #hprog', { opacity: 0, y: -40, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: '60% top', scrub: true } });
      }
    }
    else if (hasG) ScrollTrigger.create({ trigger: hero, start: 'top top', end: 'bottom bottom', onUpdate: st => update(st.progress) });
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
      $$('.qnames li').forEach((l, j) => { l.classList.toggle('on', j === i); l.classList.toggle('done', j < i); });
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
    const lbl = n => { const r = $(`input[name=${n}]:checked`, form); if (!r) return ''; const sp = r.parentElement.querySelector('span'); const bb = sp.querySelector('b'); if (bb) return bb.textContent.trim(); return [...sp.childNodes].filter(x => x.nodeType === 3).map(x => x.textContent.trim()).join(' ').trim(); };
    next.addEventListener('click', () => {
      if (st < 3) return go(st + 1);
      if (!valid()) return;
      const f = new FormData(form);
      const lines = FR ? [
        `Projet : ${lbl('type')}`, `Matériau : ${lbl('mat')}`, f.get('combo') ? `Combinaison (visualiseur) : ${f.get('combo')}` : null, `Éléments : ${f.getAll('quoi').join(', ') || '-'}`, `Forme : ${f.get('forme')}`, `Grandeur : ${f.get('taille')}`, `Évier : ${f.get('evier')}`, `Ancien comptoir à enlever : ${f.get('ancien')}`, `Lieu : ${f.get('lieu') || '-'}`, `Échéancier : ${f.get('quand')}`, '', `${f.get('msg') || ''}`, '',
        `Nom : ${f.get('nom')}`, `Téléphone : ${f.get('tel')}`, `Courriel : ${f.get('cour')}`, `Ville : ${f.get('ville') || '-'}`] : [
        `Project: ${lbl('type')}`, `Material: ${lbl('mat')}`, f.get('combo') ? `Combination (visualizer): ${f.get('combo')}` : null, `Items: ${f.getAll('quoi').join(', ') || '-'}`, `Shape: ${f.get('forme')}`, `Size: ${f.get('taille')}`, `Sink: ${f.get('evier')}`, `Old counter to remove: ${f.get('ancien')}`, `Location: ${f.get('lieu') || '-'}`, `Timeline: ${f.get('quand')}`, '', `${f.get('msg') || ''}`, '',
        `Name: ${f.get('nom')}`, `Phone: ${f.get('tel')}`, `Email: ${f.get('cour')}`, `City: ${f.get('ville') || '-'}`];
      const subj = (FR ? 'Demande de soumission – ' : 'Quote request – ') + f.get('nom');
      location.href = `mailto:${MC.mail}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(lines.filter(l => l !== null).join('\n'))}`;
      go(4);
    });
    prev.addEventListener('click', () => go(Math.max(0, st - 1)));
    const vals = n => $$(`input[name=${n}]:checked`, form).map(x => x.value);
    const texOf = { quartz: 'calacatta', granit: 'granit-blanc', marbre: 'carrara', dekton: 'dekton-noir', bois: 'chene' };
    const rc = () => {
      const set = (id, v) => { const el = $('#' + id); if (!el) return; v = v || '—'; if (el.textContent !== v) { el.textContent = v; el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash'); } };
      set('rc-type', lbl('type')); set('rc-mat', lbl('mat'));
      set('rc-quoi', vals('quoi').join(', ')); set('rc-forme', vals('forme')[0]); set('rc-taille', vals('taille')[0]); set('rc-quand', $('#quand').value);
      const m = ($('input[name=mat]:checked', form) || {}).value; const bg = $('#rcbg');
      if (bg) bg.style.backgroundImage = texOf[m] ? `url(${MC.base}tex/${texOf[m]}-m.jpg)` : `url(${MC.base}img/hero-ilot.jpg)`;
    };
    form.addEventListener('input', rc); form.addEventListener('change', rc); rc();
    $$('input', form).forEach(el => el.addEventListener('input', () => el.parentElement.classList.remove('bad')));
  }


  /* ===== v3 : sections de l'accueil et pages refaites ===== */
  if (hasG) {
    // Énoncé : les mots se remplissent et les pastilles s'ouvrent avec le défilement (dans les deux sens)
    $$('[data-fill]').forEach(p => {
      const walk = node => [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const f = D.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(w => { if (!w) return; if (/^\s+$/.test(w)) f.appendChild(D.createTextNode(w)); else { const s = D.createElement('span'); s.className = 'w'; s.textContent = w; f.appendChild(s); } });
          n.replaceWith(f);
        } else if (n.nodeType === 1 && !n.classList.contains('pill')) walk(n);
      });
      walk(p);
      const ws = $$('.w', p), pills = $$('.pill', p);
      ScrollTrigger.create({ trigger: p, start: 'top 80%', end: 'bottom 40%', scrub: true, onUpdate: st => {
        const k = Math.round(st.progress * ws.length); ws.forEach((w, i) => w.classList.toggle('on', i < k));
      } });
      pills.forEach((pl, i) => gsap.fromTo(pl, { width: 0 }, { width: '1.9em', ease: 'none', scrollTrigger: { trigger: p, start: `top ${78 - i * 8}%`, end: `top ${50 - i * 8}%`, scrub: 0.6 } }));
    });
    // Cartes de chiffres : entrée en cascade (rejouée)
    gsap.utils.toArray('.sgrid').forEach(g => gsap.from($$('.scard', g), { y: 80, opacity: 0, rotate: 2, duration: 1.2, ease: 'expo.out', stagger: 0.1, scrollTrigger: { trigger: g, start: 'top 88%', toggleActions: 'play none none reverse' } }));
    // Réalisations : colonnes qui défilent à des vitesses différentes
    $$('.rcol').forEach(c => gsap.fromTo(c, { yPercent: -(+c.dataset.speed) / 2 }, { yPercent: +c.dataset.speed, ease: 'none', scrollTrigger: { trigger: '.rcols', start: 'top bottom', end: 'bottom top', scrub: 0.5 } }));
    // Comment ça marche : la carte précédente recule quand la suivante arrive
    const pcs = $$('.pcard');
    pcs.forEach((c, i) => { if (i < pcs.length - 1) gsap.to($('.pin', c), { scale: 0.9 + i * 0.02, filter: 'brightness(.92)', ease: 'none', scrollTrigger: { trigger: pcs[i + 1], start: 'top bottom', end: 'top 120px', scrub: true } }); });
    // Ligne de temps (pros)
    const tb = $('#tbar'); tb && gsap.to(tb, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.tline', start: 'top 80%', end: 'bottom 55%', scrub: true } });
    $$('.tdot').forEach((d, i) => gsap.from(d, { scale: 0.4, opacity: 0, duration: 0.9, ease: 'back.out(2)', scrollTrigger: { trigger: '.tline', start: `top ${80 - i * 10}%`, toggleActions: 'play none none reverse' } }));
    // Cartes génériques en cascade
    ['.wgrid', '.lqgrid', '.lqsteps', '.mtgrid'].forEach(sel => $$(sel).forEach(g => gsap.from(g.children, { y: 60, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: g, start: 'top 88%', toggleActions: 'play none none reverse' } })));
    // v6 : les faits s'écrivent lettre par lettre (rejoué à chaque passage)
    $$('[data-type]').forEach((b, k) => {
      const txt = b.textContent.trim(), st = { trigger: '.facts', start: 'top 85%', toggleActions: 'play none none reverse' };
      if (/^\d+\+?$/.test(txt)) {
        // compteur à rouleaux : chaque chiffre défile jusqu'à sa valeur
        b.classList.add('odo'); b.setAttribute('aria-label', txt);
        b.innerHTML = txt.split('').map(c => /\d/.test(c) ? `<span class="od" aria-hidden="true"><span class="ods">${'0123456789'.repeat(2).split('').map(d => `<i>${d}</i>`).join('')}<i>${c}</i></span></span>` : `<span class="ch2" aria-hidden="true">${c}</span>`).join('');
        const cols = $$('.ods', b);
        gsap.fromTo(cols, { yPercent: 0 }, { yPercent: (i) => -100 * 20 / 21, duration: (i) => 1.6 + i * 0.12, ease: 'expo.out', delay: k * 0.1, scrollTrigger: st });
        gsap.from(b, { '--u': 0, duration: 1.4, ease: 'expo.inOut', delay: 0.3, scrollTrigger: st });
      } else {
        b.innerHTML = txt.split('').map(c => `<span class="ch2">${c}</span>`).join('');
        gsap.from($$('.ch2', b), { yPercent: 100, opacity: 0, duration: 0.8, ease: 'expo.out', stagger: 0.04, delay: k * 0.08, scrollTrigger: st });
      }
    });
    // v9 : section Pros — grande image qui s'ouvre, colonnes qui se dessinent
    const ph3 = $('.ph3stage');
    if (ph3) {
      gsap.fromTo($('.ph3frame', ph3), { clipPath: 'inset(9% 14% 9% 14% round 26px)' }, { clipPath: 'inset(0% 0% 0% 0% round 26px)', ease: 'none', scrollTrigger: { trigger: ph3, start: 'top 95%', end: 'top 20%', scrub: 0.6 } });
      gsap.fromTo($('.ph3frame img', ph3), { scale: 1.3 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: ph3, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
      gsap.fromTo($('.ph3float', ph3), { yPercent: 30, rotate: 3 }, { yPercent: -25, rotate: -2, ease: 'none', scrollTrigger: { trigger: ph3, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
      gsap.from($('.phchip', ph3), { opacity: 0, y: 20, duration: 0.9, ease: 'expo.out', scrollTrigger: { trigger: ph3, start: 'top 40%', toggleActions: 'play none none reverse' } });
      const lis = $$('.ph3cols li');
      gsap.from($$('.ph3cols .ln'), { scaleX: 0, duration: 1.2, ease: 'expo.inOut', stagger: 0.1, scrollTrigger: { trigger: '.ph3cols', start: 'top 85%', toggleActions: 'play none none reverse' } });
      gsap.from(lis.map(l => [...l.children].filter(c => !c.classList.contains('ln'))).flat(), { y: 34, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.05, delay: 0.25, scrollTrigger: { trigger: '.ph3cols', start: 'top 85%', toggleActions: 'play none none reverse' } });
    }
    // v9 : mur d'avis — entrée en cascade
    $$('.r6wall .wcol').forEach((c, i) => gsap.from(c, { y: 120, opacity: 0, duration: 1.4, ease: 'expo.out', delay: i * 0.12, scrollTrigger: { trigger: '.r6wall', start: 'top 85%', toggleActions: 'play none none reverse' } }));
    // v10 : page Portes — configurateur de porte et rangées
    const ds = $('#dstage');
    if (ds) {
      const doors = $$('.door', ds), cab = $('.cab', ds);
      gsap.from(doors, { rotateY: (i) => i ? -95 : 95, duration: 1.8, ease: 'expo.out', stagger: 0.12, delay: 0.5 });
      $$('.dsw').forEach(b => b.addEventListener('click', () => {
        $$('.dsw').forEach(x => x.classList.toggle('on', x === b));
        doors.forEach(d => { if (b.dataset.tex) { d.style.setProperty('--c', '#c8a77e'); d.style.backgroundImage = `url(${b.dataset.tex})`; } else { d.style.backgroundImage = 'none'; d.style.setProperty('--c', b.dataset.c); } });
        $('#dn').textContent = b.dataset.n; $('#dd').textContent = b.dataset.d;
        gsap.fromTo(doors, { rotateY: (i) => i ? -24 : 24 }, { rotateY: 0, duration: 1.1, ease: 'expo.out', stagger: 0.06 });
      }));
      $$('.hsw').forEach(b => b.addEventListener('click', () => { $$('.hsw').forEach(x => x.classList.toggle('on', x === b)); doors.forEach(d => d.style.setProperty('--h', b.dataset.h)); $('#hn').textContent = b.dataset.n; }));
      if (fine) ds.addEventListener('pointermove', e => { const r = ds.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5; gsap.to(cab, { rotateY: -14 + x * 22, rotateX: 4 - y * 10, duration: 0.9, ease: 'power3.out' }); });
    }
    $$('.prow').forEach(r => {
      const st = { trigger: r, start: 'top 85%', toggleActions: 'play none none reverse' };
      gsap.from($('.ln', r), { scaleX: 0, duration: 1.2, ease: 'expo.inOut', scrollTrigger: st });
      gsap.from([$('.pn', r), $('.pt', r)], { y: 40, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.08, scrollTrigger: st });
      gsap.fromTo($('.pimg', r), { clipPath: 'inset(0 0 0 100% round 16px)' }, { clipPath: 'inset(0 0 0 0% round 16px)', duration: 1.3, ease: 'expo.inOut', delay: 0.1, scrollTrigger: st });
    });
    gsap.utils.toArray('.hwc').forEach((c, i) => gsap.from(c, { y: 80, opacity: 0, duration: 1.2, ease: 'expo.out', delay: i * 0.1, scrollTrigger: { trigger: '.hwgrid', start: 'top 85%', toggleActions: 'play none none reverse' } }));
    // v5 : cartes empilées (la précédente recule quand la suivante arrive)
    const p5 = $$('.pcard5');
    if (!MOB) p5.forEach((c, i) => { if (i < p5.length - 1) gsap.fromTo($('.pin5', c), { scale: 1 }, { scale: 0.92 + i * 0.015, ease: 'none', scrollTrigger: { trigger: p5[i + 1], start: 'top bottom', end: 'top 110px', scrub: true } }); });
    p5.forEach(c => gsap.from($$('.p5n, h3, p, .pills', c), { y: 40, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: c, start: 'top 75%', toggleActions: 'play none none reverse' } }));
    gsap.utils.toArray('.crgrid').forEach(g => gsap.from(g.children, { y: 30, opacity: 0, duration: 0.9, ease: 'expo.out', stagger: 0.06, scrollTrigger: { trigger: g, start: 'top 88%', toggleActions: 'play none none reverse' } }));
    // v4 : ligne des étapes, mosaïque des réalisations, images des pros
    const hl = $('#hline'); hl && gsap.to(hl, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.hsteps', start: 'top 85%', end: 'bottom 55%', scrub: true } });
    $$('.bitem img').forEach(im => gsap.fromTo(im, { scale: 1.2, yPercent: -5 }, { scale: 1.04, yPercent: 5, ease: 'none', scrollTrigger: { trigger: im.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));
    $$('.bento .bitem').forEach((b, i) => gsap.from(b, { clipPath: 'inset(18% 12% 18% 12% round 22px)', duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: b, start: 'top 90%', toggleActions: 'play none none reverse' } }));
    const pi2 = $('.pi2'); pi2 && gsap.fromTo(pi2, { yPercent: 20 }, { yPercent: -20, ease: 'none', scrollTrigger: { trigger: '.ph2imgs', start: 'top bottom', end: 'bottom top', scrub: true } });
    $$('.hstep .hsimg').forEach(h => gsap.from(h, { clipPath: 'inset(100% 0 0 0 round 20px)', duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: h, start: 'top 88%', toggleActions: 'play none none reverse' } }));
    // Héros pros : léger zoom au défilement
    const phb = $('.phbg'); phb && gsap.to(phb, { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.prohero', start: 'top top', end: 'bottom top', scrub: true } });
    // Liquidations : le titre glisse au défilement
    const lqt = $('.lqtitle'); lqt && gsap.to(lqt, { xPercent: -8, ease: 'none', scrollTrigger: { trigger: '.lqhero', start: 'top top', end: 'bottom top', scrub: true } });
  } else { $$('.pill').forEach(p => p.style.width = '1.9em'); $$('.stmt .w').forEach(w => w.classList.add('on')); }

  // Nos matériaux : la dalle change selon l'élément actif
  const mxl = $$('.mitem');
  if (mxl.length) {
    const layers = $$('.mlayer'), dots = $$('#mxdots i'), name = $('#mxname'); let act = 0;
    const setA = i => {
      if (i === act) return; layers.forEach(l => l.classList.remove('out')); layers[act].classList.add('out'); layers[act].classList.remove('on'); layers[i].classList.add('on');
      mxl.forEach((m, j) => m.classList.toggle('on', j === i)); dots.forEach((d, j) => d.classList.toggle('on', j === i));
      name.textContent = $('h3', mxl[i]).textContent;
      if (hasG) gsap.fromTo(name, { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.7, ease: 'expo.out' });
      act = i;
    };
    if (hasG && !MOB) mxl.forEach((m, i) => ScrollTrigger.create({ trigger: m, start: 'top 55%', end: 'bottom 55%', onToggle: st => { if (st.isActive) setA(i); } }));
    else mxl.forEach(m => m.classList.add('on'));
    const slab = $('.mxslab');
    if (slab && fine && hasG) { slab.addEventListener('pointermove', e => { const r = slab.getBoundingClientRect(); gsap.to(slab, { rotateY: ((e.clientX - r.left) / r.width - 0.5) * 8, rotateX: -((e.clientY - r.top) / r.height - 0.5) * 8, transformPerspective: 1200, duration: 0.6 }); }); slab.addEventListener('pointerleave', () => gsap.to(slab, { rotateX: 0, rotateY: 0, duration: 1 })); }
  }

  // Avis vedette qui tourne
  const spot = $('#spot');
  if (spot) {
    const qs = $$('.spq', spot), ds = $$('.spdots i', spot); let si = 0;
    const show = k => { qs.forEach((q, j) => q.classList.toggle('on', j === k)); ds.forEach((d, j) => { d.classList.remove('on'); if (j === k) { void d.offsetWidth; d.classList.add('on'); } }); };
    setInterval(() => { si = (si + 1) % qs.length; show(si); }, 6000);
  }
  // Formulaire compte pro
  const pf = $('#proform');
  if (pf) pf.addEventListener('submit', e => {
    e.preventDefault(); let ok = true;
    [['pe', v => v.trim().length > 1], ['pn', v => v.trim().length > 1], ['ptel', v => v.replace(/\D/g, '').length >= 10], ['pc', v => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)]].forEach(([id, fn]) => { const el = $('#' + id); const g = fn(el.value); el.parentElement.classList.toggle('bad', !g); if (!g && ok) { el.focus(); ok = false; } });
    if (!ok) return;
    const f = new FormData(pf);
    const body = (FR ? [`Entreprise : ${f.get('ent')}`, `Type : ${f.get('type')}`, `Nom : ${f.get('nom')}`, `Téléphone : ${f.get('tel')}`, `Courriel : ${f.get('cour')}`, '', f.get('msg') || ''] : [`Company: ${f.get('ent')}`, `Type: ${f.get('type')}`, `Name: ${f.get('nom')}`, `Phone: ${f.get('tel')}`, `Email: ${f.get('cour')}`, '', f.get('msg') || '']).join('\n');
    location.href = `mailto:${MC.mail}?subject=${encodeURIComponent((FR ? 'Compte pro – ' : 'Trade account – ') + f.get('ent'))}&body=${encodeURIComponent(body)}`;
    $('.okmsg', pf).hidden = false;
  });
  // Liquidations : filtres
  $$('[data-lf]').forEach(b => b.addEventListener('click', () => {
    $$('[data-lf]').forEach(x => x.classList.toggle('on', x === b));
    $$('.lqcard').forEach(c => { const sh = b.dataset.lf === 'all' || c.dataset.cat === b.dataset.lf; if (sh && c.classList.contains('hid')) { c.classList.remove('hid'); hasG && gsap.fromTo(c, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7, ease: 'expo.out' }); } else if (!sh) c.classList.add('hid'); });
    hasG && ScrollTrigger.refresh();
  }));

  /* ===== Version mobile ===== */
  if (MOB) {
    D.documentElement.classList.add('mob');
    // Multi Comptoirs : les faits défilent seuls, à la verticale
    const facts = $('.facts');
    if (facts) {
      const items = $$('.fact', facts), tr = D.createElement('div'); tr.className = 'ftrack';
      items.forEach(f => tr.appendChild(f));
      items.forEach(f => { const c = f.cloneNode(true); c.setAttribute('aria-hidden', 'true'); $$('[data-type]', c).forEach(b => { b.textContent = b.getAttribute('aria-label') || b.textContent; b.removeAttribute('style'); }); tr.appendChild(c); });
      facts.appendChild(tr);
    }
    // Nos matériaux : carrousel à glisser, la texture en haut de chaque carte
    const mimgs = $$('.mlayer .mimg');
    $$('.mitem').forEach((m, i) => { const im = D.createElement('div'); im.className = 'mimgm'; if (mimgs[i]) im.setAttribute('style', mimgs[i].getAttribute('style')); m.prepend(im); m.classList.add('on'); });
    // Avis : bande horizontale qui défile seule
    const wall = $('.r6wall');
    if (wall) {
      const seen = new Set(), cards = [];
      $$('.rw', wall).forEach(r => { const k = $('blockquote', r).textContent; if (!seen.has(k)) { seen.add(k); cards.push(r.cloneNode(true)); } });
      const band = D.createElement('div'), tr = D.createElement('div'); band.className = 'rband'; tr.className = 'rbtrack';
      cards.forEach(c => tr.appendChild(c)); cards.forEach(c => { const d = c.cloneNode(true); d.setAttribute('aria-hidden', 'true'); tr.appendChild(d); });
      band.appendChild(tr); wall.replaceWith(band);
    }
    // Bouton Soumission toujours visible
    if (!/soumission/.test(location.pathname)) {
      const hb = $('.hdr .btn'), sb = D.createElement('a'); sb.className = 'mcta'; sb.href = hb ? hb.getAttribute('href') : 'soumission.html'; sb.innerHTML = hb ? hb.innerHTML : 'Soumission gratuite';
      D.body.appendChild(sb);
      const tg = () => sb.classList.toggle('show', scrollY > innerHeight * 0.55 && scrollY < D.documentElement.scrollHeight - innerHeight * 1.6);
      addEventListener('scroll', tg, { passive: true }); tg();
    }
    // Carrousels : les cartes arrivent en cascade
    if (hasG) ['.sgrid', '.mxlist', '.pstack5', '.ph3cols', '.hwgrid', '.prows'].forEach(sel => $$(sel).forEach(g => {
      const kids = [...g.children]; if (!kids.length) return;
      gsap.from(kids.slice(0, 3), { x: 70, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: 0.1, scrollTrigger: { trigger: g, start: 'top 88%', toggleActions: 'play none none reverse' } });
    }));
    // Indicateur de glisse sous chaque carrousel
    ['.sgrid', '.mxlist', '.pstack5', '.ph3cols'].forEach(sel => $$(sel).forEach(g => {
      const bar = D.createElement('div'); bar.className = 'swipebar'; bar.innerHTML = '<i></i>'; g.after(bar);
      const upd = () => { const m = g.scrollWidth - g.clientWidth; bar.firstChild.style.transform = `translateX(${m > 0 ? (g.scrollLeft / m) * 200 : 0}%)`; };
      g.addEventListener('scroll', upd, { passive: true }); upd();
    }));
  }

  addEventListener('load', () => { hasG && ScrollTrigger.refresh(); });
})();
