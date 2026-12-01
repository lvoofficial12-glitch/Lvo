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
    $$('.mcard, .cards .card, .rev, .cbox, .wcard, .scard').forEach(c => {
      c.classList.add('tilt');
      c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5; gsap.to(c, { rotateY: x * 7, rotateX: -y * 7, transformPerspective: 900, duration: 0.5, ease: 'power3.out' }); });
      c.addEventListener('pointerleave', () => gsap.to(c, { rotateY: 0, rotateX: 0, duration: 0.9, ease: 'power3.out' }));
    });
  }

  const doorTxt = k => (FR ? 'Portes ' : 'Doors: ') + MC.doors[k].n.toLowerCase();

  /* ===== Héros : vraies photos, mouvements de drone et changement de matériau sur le vrai comptoir ===== */
  const hero = $('#hero3d');
  if (hero) {
    const canvas = $('#hgl'), loader = $('#loader'), fall = $('#hfall');
    const slides = $$('#hslides i').map(i => ({ src: i.dataset.src, n: i.dataset.n, d: i.dataset.d, mask: i.dataset.mask, H: i.dataset.h ? i.dataset.h.split(',').map(Number) : null, w: +i.dataset.w || 0.93, mats: i.dataset.mats ? i.dataset.mats.split(',') : [] }));
    const N = slides.length;
    // mouvements de caméra (zoom, décalage x, décalage y, rotation en degrés) au début et à la fin de chaque photo
    const CAM = [
      [[1.03, 0.00, 0.00, 0.0], [1.34, 0.07, 0.05, -0.9]],
      [[1.28, -0.09, 0.02, 0.6], [1.06, 0.06, -0.01, -0.3]],
      [[1.08, 0.07, -0.03, 0.5], [1.36, -0.05, 0.05, -0.5]],
      [[1.42, 0.13, 0.07, -0.6], [1.03, 0.00, 0.00, 0.0]],
    ];
    const matV = $('#hmatv'), matD = $('#hmatd'), matK = $('#hmatk');
    let shownKey = '';
    const labelOf = (i, st) => { const s = slides[i]; if (!s.mats.length || st < 0.5) return [s.n, s.d]; const k = s.mats[st < 1.5 ? 0 : 1]; return [MC.counters[k].n, s.d]; };
    const setMat = (i, st, anim) => {
      const [n, d] = labelOf(i, st); const key = i + n; if (key === shownKey) return; shownKey = key;
      matK.textContent = `0${i + 1} / 0${N}`;
      matV.innerHTML = n.split('').map(ch => `<span class="ch">${ch === ' ' ? '&nbsp;' : ch}</span>`).join('');
      matD.textContent = d;
      if (anim && hasG) {
        gsap.fromTo($$('.ch', matV), { yPercent: 110 }, { yPercent: 0, duration: 0.9, ease: 'expo.out', stagger: 0.02 });
        gsap.fromTo([matK, matD], { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', stagger: 0.05 });
      }
    };
    setMat(0, 0, false);

    let gl = null, prog, U = {};
    try { gl = canvas.getContext('webgl2', { antialias: false }) || canvas.getContext('webgl', { antialias: false }); } catch (e) { gl = null; }
    const VS = `attribute vec2 p; varying vec2 vUv; void main(){ vUv = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }`;
    const FS = `precision highp float; varying vec2 vUv;
      uniform sampler2D uA, uB, uD, uM, uT1, uT2;
      uniform vec2 uRes, uSA, uSB, uMouse; uniform float uP, uIn, uSt, uHasM, uWh, uTS, uTime;
      uniform vec4 uCA, uCB; uniform mat3 uH;
      vec2 cover(vec2 uv, vec2 img, vec4 cam, vec2 pan){
        vec2 s = uRes / img; float sc = max(s.x, s.y); vec2 size = img * sc; vec2 off = (uRes - size) * 0.5;
        vec2 q = (uv * uRes - off) / size;
        vec2 c = q - 0.5; float asp = size.x / size.y; c.x *= asp;
        float r = radians(cam.w); c = mat2(cos(r), -sin(r), sin(r), cos(r)) * c; c.x /= asp;
        q = c / cam.x + 0.5 + cam.yz + pan; return vec2(q.x, 1.0 - q.y); }
      float lum(vec3 c){ return dot(c, vec3(0.299, 0.587, 0.114)); }
      float sw(float t, vec2 uv, float d){ float e = t * 1.5 - 0.25; return 1.0 - smoothstep(e - 0.06, e + 0.06, uv.x * 0.7 + (1.0 - uv.y) * 0.1 + d * 0.3); }
      void main(){
        vec2 uv = vUv;
        float d = texture2D(uD, uv * vec2(1.3, 0.9) + vec2(0.11, 0.23)).r;
        vec2 pan = uMouse * vec2(0.012, 0.008);
        float iz = 1.0 + (1.0 - uIn) * 0.18;
        vec2 ua = cover(uv + (d - 0.5) * 0.05 * uP, uSA, vec4(uCA.x * iz, uCA.yzw), pan);
        vec2 ub = cover(uv - (d - 0.5) * 0.05 * (1.0 - uP), uSB, uCB, pan);
        vec3 a = texture2D(uA, ua).rgb;
        if (uHasM > 0.5 && uSt > 0.001) {
          float m = texture2D(uM, ua).r;
          if (m > 0.002) {
            vec3 h = uH * vec3(ua, 1.0); vec2 pl = h.xy / h.z * uTS + vec2(0.13, 0.21);
            vec3 t1 = texture2D(uT1, pl).rgb, t2 = texture2D(uT2, pl).rgb;
            float k1 = sw(clamp(uSt, 0.0, 1.0), uv, d), k2 = sw(clamp(uSt - 1.0, 0.0, 1.0), uv, d);
            vec3 mat = mix(t1, t2, k2);
            float L = lum(a); float shade = clamp(L / uWh, 0.0, 1.25);
            vec3 sw2 = mat * mix(1.0, shade, 0.85) + vec3(max(0.0, L - 0.9) * 2.2);
            a = mix(a, sw2, m * k1);
            float e1 = uSt * 1.5 - 0.25, e2 = (uSt - 1.0) * 1.5 - 0.25; float x = uv.x * 0.7 + (1.0 - uv.y) * 0.1 + d * 0.3;
            float g = exp(-abs(x - (uSt < 1.0 ? e1 : e2)) * 45.0) * (uSt < 1.0 ? step(0.02, uSt) * step(uSt, 0.98) : step(1.02, uSt) * step(uSt, 1.98));
            a += vec3(1.0, 0.97, 0.9) * g * m * 0.45;
          }
        }
        vec3 b = texture2D(uB, ub).rgb;
        float v = mix(d, 1.0 - uv.x * 0.7 - uv.y * 0.3, 0.55); float edge = 1.0 - uP * 1.35 + 0.15;
        float k = smoothstep(edge - 0.10, edge + 0.10, v);
        vec3 c = mix(a, b, k);
        c += vec3(1.0, 0.97, 0.92) * exp(-abs(v - edge) * 30.0) * (uP * (1.0 - uP) * 4.0) * 0.22;
        c *= smoothstep(0.0, 0.6, uIn);
        float vig = smoothstep(1.25, 0.35, length((uv - vec2(0.5, 0.55)) * vec2(1.1, 1.3)));
        c *= mix(0.9, 1.0, vig);
        gl_FragColor = vec4(c, 1.0); }`;
    function mk(type, src) { const sh = gl.createShader(type); gl.shaderSource(sh, src); gl.compileShader(sh); if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh)); return sh; }
    const isGL2 = () => typeof WebGL2RenderingContext !== 'undefined' && gl instanceof WebGL2RenderingContext;
    function texFrom(img, unit) {
      gl.activeTexture(gl.TEXTURE0 + unit);
      const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      const pot = (img.width & (img.width - 1)) === 0 && (img.height & (img.height - 1)) === 0;
      if (isGL2() || pot) { gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); }
      else gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      const wrap = pot ? gl.MIRRORED_REPEAT : gl.CLAMP_TO_EDGE;
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
      return t;
    }
    if (gl) {
      try {
        prog = gl.createProgram(); gl.attachShader(prog, mk(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, mk(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(prog);
        if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('link');
        gl.useProgram(prog);
        const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
        const loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
        ['uA', 'uB', 'uD', 'uM', 'uT1', 'uT2', 'uRes', 'uSA', 'uSB', 'uMouse', 'uP', 'uIn', 'uSt', 'uHasM', 'uWh', 'uTS', 'uTime', 'uCA', 'uCB', 'uH'].forEach(n => U[n] = gl.getUniformLocation(prog, n));
        gl.uniform1i(U.uA, 0); gl.uniform1i(U.uB, 1); gl.uniform1i(U.uD, 2); gl.uniform1i(U.uM, 3); gl.uniform1i(U.uT1, 4); gl.uniform1i(U.uT2, 5);
        gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
      } catch (e) { console.warn(e); gl = null; }
    }
    if (!gl) H.classList.add('nogl');

    // chargement : photos, masques, textures de matériaux
    const need = [];
    const load = src => new Promise(ok => { const im = new Image(); im.decoding = 'async'; im.onload = () => ok(im); im.onerror = () => ok(null); im.src = src; });
    const bar = $('#lbar'), pct = $('#lpct'); let done = 0;
    const track = pr => { need.push(pr); pr.then(() => { done++; const f = done / need.length; if (bar) bar.style.transform = `scaleX(${f})`; if (pct) pct.textContent = Math.round(f * 100); }); return pr; };
    const photoP = slides.map(s => track(load(s.src)));
    const maskP = slides.map(s => s.mask ? track(load(s.mask)) : Promise.resolve(null));
    const matKeys = [...new Set(slides.flatMap(s => s.mats))];
    const matP = {}; matKeys.forEach(k => { matP[k] = track(load(`${MC.base}tex/${k}.jpg`)); });
    const dispP = track(load(`${MC.base}tex/calacatta-m.jpg`));

    let dpr = Math.min(devicePixelRatio || 1, 2);
    const size = () => { const r = canvas.getBoundingClientRect(); canvas.width = Math.max(2, r.width * dpr | 0); canvas.height = Math.max(2, r.height * dpr | 0); if (gl) gl.viewport(0, 0, canvas.width, canvas.height); };
    size(); addEventListener('resize', size);
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    addEventListener('pointermove', e => { mouse.tx = e.clientX / innerWidth - 0.5; mouse.ty = e.clientY / innerHeight - 0.5; }, { passive: true });
    let pT = 0, pC = 0, intro = 0, introOn = false, visible = true, ready = false;
    const T = { photo: [], mask: [], mat: {}, disp: null }, imgs = [];
    if ('IntersectionObserver' in window) new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(canvas);
    const L = (a, b, t) => a + (b - a) * t;
    const camAt = (i, t) => { const [s, e] = CAM[i % CAM.length]; const tt = t * t * (3 - 2 * t); return s.map((v, k) => L(v, e[k], tt)); };

    function draw(now) {
      requestAnimationFrame(draw);
      if (!ready || !visible) return;
      pC += (pT - pC) * 0.085;
      mouse.x += (mouse.tx - mouse.x) * 0.05; mouse.y += (mouse.ty - mouse.y) * 0.05;
      if (introOn && intro < 1) intro = Math.min(1, intro + 1 / 150);
      const ie = 1 - Math.pow(1 - intro, 3);
      const seg = Math.min(N - 1e-4, pC * N), i = Math.floor(seg), local = seg - i;
      const t = i >= N - 1 ? 0 : Math.min(1, Math.max(0, (local - 0.6) / 0.38)); const te = t * t * (3 - 2 * t);
      const j = Math.min(N - 1, i + 1);
      const s = slides[i];
      const sm = x => Math.min(1, Math.max(0, x)); const ease = x => x * x * (3 - 2 * x);
      const st = s.mats.length ? ease(sm((local - 0.05) / 0.2)) + ease(sm((local - 0.32) / 0.2)) : 0;
      if (te > 0.5) setMat(j, 0, true); else setMat(i, st, true);
      const breath = Math.sin(now * 0.00025) * 0.01;
      const ca = camAt(i, local), cb = camAt(j, 0);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, T.photo[i]);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, T.photo[j]);
      gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, T.disp);
      const hasM = !!(T.mask[i] && s.H && s.mats.length === 2 && T.mat[s.mats[0]] && T.mat[s.mats[1]]);
      if (hasM) {
        gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, T.mask[i]);
        gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_2D, T.mat[s.mats[0]]);
        gl.activeTexture(gl.TEXTURE5); gl.bindTexture(gl.TEXTURE_2D, T.mat[s.mats[1]]);
        gl.uniformMatrix3fv(U.uH, false, s.H);
      }
      gl.uniform1f(U.uHasM, hasM ? 1 : 0); gl.uniform1f(U.uSt, st); gl.uniform1f(U.uWh, s.w); gl.uniform1f(U.uTS, 0.52);
      gl.uniform2f(U.uRes, canvas.width, canvas.height);
      gl.uniform2f(U.uSA, imgs[i].width, imgs[i].height); gl.uniform2f(U.uSB, imgs[j].width, imgs[j].height);
      gl.uniform4f(U.uCA, ca[0] + breath, ca[1], ca[2], ca[3]); gl.uniform4f(U.uCB, cb[0] + breath, cb[1], cb[2], cb[3]);
      gl.uniform1f(U.uP, te); gl.uniform1f(U.uIn, ie); gl.uniform1f(U.uTime, now * 0.001);
      gl.uniform2f(U.uMouse, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    let started = false;
    async function start() {
      if (started) return; started = true;
      const photos = await Promise.all(photoP), masks = await Promise.all(maskP), disp = await dispP;
      const mats = {}; for (const k of matKeys) mats[k] = await matP[k];
      if (gl && photos.every(Boolean) && disp) {
        try {
          photos.forEach((im, k) => { imgs[k] = im; T.photo[k] = texFrom(im, 0); });
          masks.forEach((im, k) => { if (im) T.mask[k] = texFrom(im, 3); });
          Object.entries(mats).forEach(([k, im]) => { if (im) T.mat[k] = texFrom(im, 4); });
          T.disp = texFrom(disp, 2);
          ready = true; requestAnimationFrame(draw); fall.style.opacity = 0;
        } catch (e) { console.warn(e); gl = null; H.classList.add('nogl'); }
      } else { H.classList.add('nogl'); }
      reveal();
    }
    Promise.all(need).then(start);
    setTimeout(start, 12000);
    let revealed = false;
    function reveal() {
      if (revealed) return; revealed = true; introOn = true;
      if (!hasG) { intro = 1; loader && loader.remove(); return; }
      lockScroll(false);
      gsap.timeline()
        .to($('.lin', loader), { opacity: 0, y: -12, duration: 0.45, ease: 'power2.in' })
        .to(loader, { clipPath: 'inset(0 0 100% 0)', duration: 1.25, ease: 'expo.inOut', onComplete: () => loader.remove() }, 0.25)
        .from($$('.htitle .mask > span'), { yPercent: 115, duration: 1.4, ease: 'expo.out', stagger: 0.09 }, 0.95)
        .from($$('.hintro .hl'), { opacity: 0, y: 22, duration: 1.1, ease: 'expo.out', stagger: 0.08 }, 1.15)
        .from(['#hmat', '#hprog', '#shint'], { opacity: 0, y: 10, duration: 1, stagger: 0.08 }, 1.4);
    }
    if (hasG) lockScroll(true); else loader && loader.remove();
    const bars = $$('#hprog b'), introEl = $('#hintro'), hint = $('#shint');
    const update = p => {
      pT = p;
      bars.forEach((b, k) => b.style.transform = `scaleX(${Math.max(0, Math.min(1, p * N - k))})`);
      const f = Math.min(1, p / 0.06);
      introEl.style.opacity = 1 - f; introEl.style.transform = `translate3d(0,${-f * 60}px,0)`; introEl.style.pointerEvents = f > 0.8 ? 'none' : '';
      if (hint) hint.style.opacity = p > 0.02 ? 0 : '';
      if (!gl) { const k = Math.min(N - 1, Math.floor(p * N)); fall.style.backgroundImage = `url(${slides[k].src})`; setMat(k, 0, true); }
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
    // v5 : cartes empilées (la précédente recule quand la suivante arrive)
    const p5 = $$('.pcard5');
    p5.forEach((c, i) => { if (i < p5.length - 1) gsap.fromTo($('.pin5', c), { scale: 1 }, { scale: 0.92 + i * 0.015, ease: 'none', scrollTrigger: { trigger: p5[i + 1], start: 'top bottom', end: 'top 110px', scrub: true } }); });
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
    if (hasG) mxl.forEach((m, i) => ScrollTrigger.create({ trigger: m, start: 'top 55%', end: 'bottom 55%', onToggle: st => { if (st.isActive) setA(i); } }));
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

  addEventListener('load', () => { hasG && ScrollTrigger.refresh(); });
})();
