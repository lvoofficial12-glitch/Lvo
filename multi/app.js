/* Multi Comptoirs — maquette LVO */
(() => {
  const D = document, H = D.documentElement, MC = window.MC || {}, FR = MC.lang !== 'en';
  const calme = H.classList.contains('calme');
  const $ = (s, r = D) => r.querySelector(s), $$ = (s, r = D) => [...r.querySelectorAll(s)];
  const hasG = !!window.gsap && !calme;
  if (window.gsap && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
  if (!hasG) H.classList.add('noanim');

  /* Défilement doux */
  let lenis = null;
  if (hasG && window.Lenis && !matchMedia('(pointer: coarse)').matches) {
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
  }

  /* En-tête */
  const hdr = $('#hdr'); let lastY = 0;
  const onScroll = () => {
    const y = scrollY;
    hdr.classList.toggle('scrolled', y > 30);
    hdr.classList.toggle('hide', y > 500 && y > lastY + 4 && !D.body.classList.contains('menu-open'));
    if (y < lastY - 4) hdr.classList.remove('hide');
    lastY = y;
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const burger = $('#burger');
  burger && burger.addEventListener('click', () => {
    const o = D.body.classList.toggle('menu-open'); burger.setAttribute('aria-expanded', o);
    if (lenis) o ? lenis.stop() : lenis.start();
  });

  /* Rideau de transition */
  const curtain = $('#curtain');
  if (hasG && curtain) {
    if (sessionStorage.getItem('mc-tr')) {
      sessionStorage.removeItem('mc-tr');
      gsap.fromTo(curtain, { scaleY: 1, transformOrigin: 'top' }, { scaleY: 0, duration: 0.75, ease: 'power3.inOut', delay: 0.05 });
    }
    D.addEventListener('click', e => {
      const a = e.target.closest('a'); if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const href = a.getAttribute('href') || '';
      if (a.target || /^(https?:|mailto:|tel:|#)/.test(href) || a.hasAttribute('data-full') || href.includes('#')) return;
      e.preventDefault();
      try { sessionStorage.setItem('mc-tr', 1); } catch (_) {}
      gsap.fromTo(curtain, { scaleY: 0, transformOrigin: 'bottom' }, { scaleY: 1, duration: 0.55, ease: 'power3.inOut', onComplete: () => { location.href = a.href; } });
    });
    addEventListener('pageshow', e => { if (e.persisted) gsap.set(curtain, { scaleY: 0 }); });
  }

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
      if (el.closest('.hero3d')) return;
      gsap.from($$('.mask > span', el), { yPercent: 112, duration: 1.1, ease: 'power4.out', stagger: 0.045, scrollTrigger: { trigger: el, start: 'top 88%' } });
    });
    $$('[data-reveal]').forEach(el => {
      gsap.to(el, { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
    });
    // parallaxe
    $$('[data-par]').forEach(img => {
      gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
    // énoncé mot à mot
    $$('[data-words]').forEach(p => {
      p.innerHTML = p.textContent.split(' ').map(w => `<span class="w">${w}</span>`).join(' ');
      gsap.to($$('.w', p), { opacity: 1, stagger: 0.05, ease: 'none', scrollTrigger: { trigger: p, start: 'top 78%', end: 'bottom 45%', scrub: true } });
    });
    // barre du processus
    const pbar = $('#pbar');
    pbar && gsap.to(pbar, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.process', start: 'top 75%', end: 'bottom 60%', scrub: true } });
  } else {
    $$('[data-words]').forEach(p => p.classList.add('done'));
  }

  /* Compteurs */
  $$('[data-count]').forEach(el => {
    const end = +el.dataset.count;
    if (!hasG) { el.textContent = end; return; }
    const o = { v: 0 };
    gsap.to(o, { v: end, duration: 2, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 90%' }, onUpdate: () => { el.textContent = Math.round(o.v); } });
  });

  /* Matériaux en défilement horizontal (ordinateur) */
  const track = $('#mtrack');
  if (track && hasG) {
    ScrollTrigger.matchMedia({
      '(min-width: 861px)': () => {
        const dist = () => Math.max(0, track.scrollWidth - innerWidth);
        gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '#mats', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1 } });
      }
    });
  }

  /* Libellés matériaux */
  const texUrl = (k, s) => `${MC.base}tex/${k}${s ? '-s' : ''}.jpg`;
  const swStyle = k => k === 'acrylique' ? 'linear-gradient(135deg,#fbfaf8,#e9e6e1)' : k === 'stratifie' ? 'repeating-linear-gradient(90deg,#ebe8e3 0 2px,#e4e0da 2px 4px)' : `url(${texUrl(k, true)})`;

  /* Héros 3D de l'accueil */
  const hero = $('#hero3d');
  if (hero) {
    const STEPS = [
      { c: 'calacatta', d: 'blanc', h: 'noir' },
      { c: 'granit-dore', d: 'greige', h: 'inox' },
      { c: 'dekton-noir', d: 'chene', h: 'noir' },
      { c: 'statuario', d: 'sauge', h: 'laiton' }
    ];
    let K = null;
    const canvas = $('#k3d');
    try { if (window.Kitchen) K = Kitchen.init(canvas, { base: MC.base, shift: 0.2, shiftY: 0.2, counter: 'calacatta', door: 'blanc', handle: 'noir' }); } catch (e) { K = null; }
    if (!K) H.classList.add('nogl');
    const steps = $$('.step', hero), bars = $$('#hprog b');
    const chip = () => { const s = K ? K.state : STEPS[0]; $('#chipsw').style.background = swStyle(s.counter) + ' center/cover'; $('#chipc').textContent = MC.counters[s.counter].n; $('#chipd').textContent = (FR ? 'Portes : ' : 'Doors: ') + MC.doors[s.door].n; };
    chip();
    let cur = 0;
    const show = (i, first) => {
      steps.forEach((s, j) => s.classList.toggle('on', j === i));
      if (hasG) {
        steps.forEach((s, j) => {
          if (j === i) {
            gsap.killTweensOf(s);
            gsap.fromTo(s, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 });
            gsap.fromTo($$('.eyebrow, .lead, .ctas', s), { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', stagger: 0.08, delay: first ? 0.5 : 0.1 });
            const words = $$('.mask > span', s);
            if (words.length) gsap.fromTo(words, { yPercent: 112 }, { yPercent: 0, duration: 1.1, ease: 'power4.out', stagger: 0.04, delay: first ? 0.35 : 0 });
            else gsap.fromTo($$('h2', s), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out' });
          } else if (s.style.visibility !== 'hidden') gsap.to(s, { autoAlpha: 0, duration: 0.35 });
        });
      } else steps.forEach((s, j) => { s.style.opacity = j === i ? 1 : 0; s.style.visibility = j === i ? 'visible' : 'hidden'; });
      if (K && !first) { const S = STEPS[i]; K.setCounter(S.c); K.setDoor(S.d); K.setHandle(S.h); setTimeout(chip, 600); }
    };
    // h2 des étapes : découpe aussi
    show(0, true);
    if (hasG && window.ScrollTrigger) {
      ScrollTrigger.create({
        trigger: hero, start: 'top top', end: 'bottom bottom', scrub: true,
        onUpdate: st => {
          const p = st.progress; K && K.setProgress(p);
          const i = Math.min(3, Math.floor(p * 4 * 0.999 + 0.0001));
          if (i !== cur) { cur = i; show(i); }
          bars.forEach((b, j) => b.style.transform = `scaleX(${Math.max(0, Math.min(1, p * 4 - j))})`);
          const hint = $('#shint'); if (hint) hint.style.opacity = p > 0.02 ? 0 : 1;
        }
      });
    } else {
      addEventListener('scroll', () => {
        const r = hero.getBoundingClientRect(); const p = Math.max(0, Math.min(1, -r.top / (r.height - innerHeight)));
        K && K.setProgress(p); const i = Math.min(3, Math.floor(p * 3.999)); if (i !== cur) { cur = i; show(i); }
      }, { passive: true });
    }
  }

  /* Visualiseur */
  const vz = $('#viz3d');
  if (vz) {
    let K = null;
    const q = new URLSearchParams(location.search);
    try { if (window.Kitchen) K = Kitchen.init(vz, { base: MC.base, orbit: true, counter: 'calacatta', door: 'blanc', handle: 'noir', keys: [{ p: [5.0, 2.9, 6.0], t: [0.1, 0.85, -0.4], fov: 34 }, { p: [5.0, 2.9, 6.0], t: [0.1, 0.85, -0.4], fov: 34 }] }); } catch (e) { K = null; }
    if (!K) { vz.parentElement.style.background = `url(${MC.base}img/cuisine-blanche.jpg) center/cover`; $('.viz .hint').style.display = 'none'; }
    const sel = { c: 'calacatta', d: 'blanc', h: 'noir' };
    const upd = () => {
      $('#nowc').textContent = MC.counters[sel.c].n; $('#nowd').textContent = MC.doors[sel.d].n; $('#nowh').textContent = MC.handles[sel.h].n;
      $('#vizdesc').innerHTML = `<b>${MC.counters[sel.c].n}</b>${MC.counters[sel.c].d}<br><span style="display:block;margin-top:8px">${FR ? 'Portes' : 'Doors'} — ${MC.doors[sel.d].d}</span>`;
      const combo = `${MC.counters[sel.c].n}, ${FR ? 'portes' : 'doors'} ${MC.doors[sel.d].n.toLowerCase()}, ${FR ? 'poignées' : 'pulls'} ${MC.handles[sel.h].n.toLowerCase()}`;
      $('#vizcta').href = `soumission.html?combo=${encodeURIComponent(combo)}&mat=${encodeURIComponent(sel.c)}`;
    };
    $$('.tabs button').forEach(b => b.addEventListener('click', () => {
      $$('.tabs button').forEach(x => x.classList.toggle('on', x === b));
      $$('.swgrp').forEach(g => g.classList.toggle('on', g.dataset.grp === b.dataset.tab));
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
    $$('.filters button').forEach(b => b.addEventListener('click', () => {
      $$('.filters button').forEach(x => x.classList.toggle('on', x === b));
      const f = b.dataset.f;
      items.forEach(it => {
        const show = f === 'all' || it.dataset.cat === f;
        if (hasG) {
          if (show && it.classList.contains('hid')) { it.classList.remove('hid'); gsap.fromTo(it, { opacity: 0, scale: .96 }, { opacity: 1, scale: 1, duration: .6, ease: 'power3.out' }); }
          else if (!show) it.classList.add('hid');
        } else it.classList.toggle('hid', !show);
      });
      hasG && ScrollTrigger.refresh();
    }));
    const lb = $('#lb'), img = $('img', lb), cp = $('.cp', lb); let idx = 0;
    const vis = () => items.filter(i => !i.classList.contains('hid'));
    const open = i => { const v = vis(); idx = (i + v.length) % v.length; const it = v[idx]; img.src = it.dataset.full; img.alt = it.dataset.cap; cp.textContent = it.dataset.cap; lb.classList.add('on'); lenis && lenis.stop(); };
    const close = () => { lb.classList.remove('on'); lenis && lenis.start(); };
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
    const nextLbl = next.innerHTML, sendLbl = (FR ? 'Envoyer ma demande' : 'Send my request') + next.innerHTML.slice(next.innerHTML.indexOf('<svg'));
    let st = 0;
    const go = i => {
      st = i; panes.forEach((p, j) => p.classList.toggle('on', j === i)); dots.forEach((d, j) => d.classList.toggle('on', j <= i));
      prev.style.visibility = i > 0 && i < 4 ? 'visible' : 'hidden'; next.innerHTML = i === 3 ? sendLbl : nextLbl;
      if (i === 4) { prev.style.display = next.style.display = 'none'; }
      const top = form.getBoundingClientRect().top + scrollY - 110; if (scrollY > top) (lenis ? lenis.scrollTo(top) : scrollTo({ top, behavior: 'smooth' }));
    };
    const valid = () => {
      let ok = true;
      [['nom', v => v.trim().length > 1], ['tel', v => v.replace(/\D/g, '').length >= 10], ['cour', v => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)]].forEach(([id, fn]) => {
        const el = $('#' + id); const good = fn(el.value); el.parentElement.classList.toggle('bad', !good); if (!good && ok) { el.focus(); ok = false; }
      });
      return ok;
    };
    next.addEventListener('click', () => {
      if (st < 3) return go(st + 1);
      if (!valid()) return;
      const f = new FormData(form); const lbl = n => { const r = $(`input[name=${n}]:checked`, form); return r ? r.parentElement.querySelector('span').childNodes[r.parentElement.querySelector('span').childNodes.length > 1 && n === 'mat' ? 1 : 0].textContent.trim() : ''; };
      const lines = FR ? [
        `Projet : ${lbl('type')}`, `Matériau : ${lbl('mat')}`, f.get('combo') ? `Combinaison (visualiseur) : ${f.get('combo')}` : '', `Surface approx. : ${f.get('pi') || '-'} pi²`, `Échéancier : ${f.get('quand')}`, '', `${f.get('msg') || ''}`, '',
        `Nom : ${f.get('nom')}`, `Téléphone : ${f.get('tel')}`, `Courriel : ${f.get('cour')}`, `Ville : ${f.get('ville') || '-'}`] : [
        `Project: ${lbl('type')}`, `Material: ${lbl('mat')}`, f.get('combo') ? `Combination (visualizer): ${f.get('combo')}` : '', `Approx. area: ${f.get('pi') || '-'} sq ft`, `Timeline: ${f.get('quand')}`, '', `${f.get('msg') || ''}`, '',
        `Name: ${f.get('nom')}`, `Phone: ${f.get('tel')}`, `Email: ${f.get('cour')}`, `City: ${f.get('ville') || '-'}`];
      const subj = (FR ? 'Demande de soumission – ' : 'Quote request – ') + f.get('nom');
      location.href = `mailto:${MC.mail}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(lines.filter((l, i) => l !== '' || i > 4).join('\n'))}`;
      go(4);
    });
    prev.addEventListener('click', () => go(Math.max(0, st - 1)));
    $$('input', form).forEach(el => el.addEventListener('input', () => el.parentElement.classList.remove('bad')));
  }

  addEventListener('load', () => { hasG && ScrollTrigger.refresh(); });
})();
