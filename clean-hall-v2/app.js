import * as THREE from './lib/three.module.min.js';

const gsap = window.gsap, ScrollTrigger = window.ScrollTrigger, SplitText = window.SplitText;
gsap.registerPlugin(ScrollTrigger, SplitText);

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
// « Animations réduites » (réglage de Windows/Mac) : on coupe seulement l'intro, le défilement doux et les boucles
// automatiques. Tout ce qui suit le défilement reste actif (sinon le site paraît figé).
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const MOBILE = matchMedia('(max-width: 860px)').matches;
const FINE = matchMedia('(pointer: fine)').matches;
const DEBUG = location.hash === '#debug';
const dbgLines = [];
function dbg(msg) {
  dbgLines.push(msg);
  if (DEBUG) { const d = $('#dbg'); d.style.display = 'block'; d.textContent = dbgLines.slice(-14).join('\n'); }
}
window.addEventListener('error', e => dbg('ERR ' + e.message));

/* ---------------- Lenis ---------------- */
let lenis = null;
if (!RM && window.Lenis) {
  lenis = new window.Lenis({ lerp: 0.1, wheelMultiplier: 1, touchMultiplier: 1.4 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
function goTo(target) {
  const el = typeof target === 'string' ? $(target) : target;
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: 0, duration: 1.3 });
  else el.scrollIntoView({ behavior: 'smooth' });
}
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const id = a.getAttribute('href');
  if (id.length < 2 || a.hasAttribute('data-privacy')) return;
  e.preventDefault(); closeMenu(); goTo(id === '#top' ? document.body : id);
}));

/* ---------------- Hero 3D : mur + raclette (lavage automatique, 3 passes) ---------------- */
const hero = $('#hero');
const state = { wp: 0 };
const N = 3;

function initHero3D() {
  let renderer;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2', { antialias: true }) || canvas.getContext('webgl', { antialias: true });
    if (!gl) throw new Error('WebGL indisponible');
    renderer = new THREE.WebGLRenderer({ canvas, context: gl, antialias: true, alpha: false, powerPreference: 'high-performance' });
  } catch (e) { dbg('3D off: ' + e.message); return null; }

  let failed = false;
  renderer.debug.onShaderError = () => { failed = true; dbg('Shader error'); fallbackHero(); };
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.autoClear = false;
  hero.prepend(renderer.domElement);

  /* --- Mur --- */
  const wallScene = new THREE.Scene();
  const ortho = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  let loaded = 0;
  const loader = new THREE.TextureLoader();
  const mk = (src) => { const t = loader.load(src, im => { loaded++; uniforms.uImg.value.set(im.image.width, im.image.height); dbg('texture ' + im.image.width + 'x' + im.image.height); }, undefined, () => { dbg('texture KO'); fallbackHero(); });
    t.colorSpace = THREE.NoColorSpace; t.minFilter = THREE.LinearFilter; t.generateMipmaps = false; return t; };
  const uniforms = {
    uTex: { value: mk(window.TEX_MUR_A || 'img/mur-a.webp') }, uClean: { value: mk(window.TEX_MUR_B || 'img/mur-b.webp') },
    uImg: { value: new THREE.Vector2(1248, 940) }, uRes: { value: new THREE.Vector2(1, 1) },
    uProg: { value: 0 }, uTime: { value: 0 }, uN: { value: N }, uMouse: { value: new THREE.Vector2(0, 0) }
  };
  const wallMat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
    fragmentShader: `
      precision highp float;
      varying vec2 vUv;
      uniform sampler2D uTex; uniform sampler2D uClean; uniform vec2 uImg; uniform vec2 uRes; uniform float uProg; uniform float uTime; uniform float uN; uniform vec2 uMouse;
      float hash(float n){ return fract(sin(n*127.1)*43758.5453); }
      float hash2(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
      float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(hash2(i),hash2(i+vec2(1,0)),f.x), mix(hash2(i+vec2(0,1)),hash2(i+vec2(1,1)),f.x), f.y); }
      float fbm(vec2 p){ float v=0., a=.5; for(int i=0;i<4;i++){ v+=a*noise(p); p*=2.03; a*=.5; } return v; }
      void main(){
        vec2 s = uRes / uImg; float sc = max(s.x, s.y) * 1.03; vec2 sz = uImg * sc; vec2 off = (uRes - sz) * 0.5;
        vec2 tuv = (vUv * uRes - off + uMouse * uRes * 0.01) / sz;
        vec3 col = texture2D(uTex, tuv).rgb;
        vec3 cl  = texture2D(uClean, tuv).rgb;
        float yt = 1.0 - vUv.y;
        float aspect = uRes.x / uRes.y;

        // version jaunie (nicotine) : teinte + coulisses + taches
        float px = vUv.x * aspect * 900.0;
        float wob = (noise(vec2(px * 0.02, yt * 6.0)) - 0.5) * 3.0;
        float cid = floor((px + wob) / 2.6);
        float r1 = hash(cid), r2 = hash(cid + 7.3), r3 = hash(cid + 1.7);
        float len = 0.06 + 0.55 * r1 * r1 * r1;
        float drip = step(0.9, r2) * smoothstep(len, len - 0.2, yt) * (0.4 + 0.6 * r3);
        drip *= smoothstep(0.0, 0.35, fract((px + wob) / 2.6)) * smoothstep(1.0, 0.65, fract((px + wob) / 2.6));
        float stain = fbm(vUv * vec2(2.2 * aspect, 1.6) + 3.1);
        float blot = smoothstep(0.45, 0.8, fbm(vUv * vec2(5.0 * aspect, 4.0) + 9.7));
        float top = smoothstep(0.65, 0.0, yt);
        vec3 dirty = col * vec3(0.97, 0.82, 0.52);
        dirty *= 0.95 - 0.20 * drip - 0.22 * stain - 0.12 * blot - 0.24 * top;
        dirty = mix(dirty, vec3(0.45, 0.31, 0.12), drip * 0.35 + top * 0.12 + blot * 0.08);

        // version propre
        vec3 c = cl * vec3(1.0, 1.03, 1.1);
        float l = dot(c, vec3(0.299, 0.587, 0.114));
        c = mix(vec3(l), c, 0.55);
        vec3 clean = c * 1.12 + 0.05;

        // passes de raclette (bandes horizontales en S)
        float b = floor(yt * uN);
        float t = clamp(uProg * uN - b, 0.0, 1.0);
        float even = 1.0 - mod(b, 2.0);
        float bx = mix(-0.1, 1.1, t);
        bx = mix(1.0 - bx, bx, even);
        float d = mix(vUv.x - bx, bx - vUv.x, even);
        float m = smoothstep(-0.002, 0.002, d);
        float cur = step(0.001, t) * step(t, 0.999);
        vec3 outc = mix(dirty, clean, m);
        float wet = m * cur * exp(-max(d, 0.0) * 18.0);
        outc = mix(outc, outc * 1.12 + 0.06, wet);
        float bead = cur * smoothstep(0.014, 0.0, -d) * step(d, 0.0);
        outc = mix(outc, outc * 0.7, bead * 0.55);
        // reflet brillant qui suit la raclette
        float glint = cur * m * exp(-max(d, 0.0) * 60.0) * 0.25;
        outc += glint;
        // éclats sur le propre
        vec2 g = floor(vUv * uRes / 26.0);
        float h = hash2(g);
        float tw = pow(max(0.0, sin(uTime * (1.5 + h * 2.0) + h * 40.0)), 24.0) * step(0.93, h);
        vec2 gp = fract(vUv * uRes / 26.0) - 0.5;
        float star = tw * smoothstep(0.08, 0.0, abs(gp.x) * abs(gp.y) * 10.0) * smoothstep(0.5, 0.0, length(gp));
        outc += m * star * 0.8;
        vec2 q = vUv - 0.5; outc *= 1.0 - dot(q, q) * 0.5;
        gl_FragColor = vec4(clamp(outc, 0.0, 1.0), 1.0);
      }`
  });
  wallScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), wallMat));

  /* --- Raclette 3D --- */
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  cam.position.set(0, 0, 12);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x3a3020, 1.7));
  const key = new THREE.DirectionalLight(0xffffff, 2.6); key.position.set(-4, 6, 8); scene.add(key);
  const rim = new THREE.DirectionalLight(0xb9ff9a, 1.2); rim.position.set(5, -3, 4); scene.add(rim);

  const tool = new THREE.Group();
  const matRubber = new THREE.MeshStandardMaterial({ color: 0x141414, roughness: 0.55 });
  const matChrome = new THREE.MeshStandardMaterial({ color: 0xe6e9ec, roughness: 0.2, metalness: 0.85, emissive: 0x2a2f33, emissiveIntensity: 0.6 });
  const matLime = new THREE.MeshStandardMaterial({ color: 0x7bdc4f, roughness: 0.3, metalness: 0.3, emissive: 0x1d4a0c, emissiveIntensity: 0.35 });
  const matGrip = new THREE.MeshStandardMaterial({ color: 0x1b1d18, roughness: 0.8 });
  const rubber = new THREE.Mesh(new THREE.BoxGeometry(0.09, 1, 0.14), matRubber);
  const channel = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1, 0.22), matChrome);
  const capA = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.08, 0.28), matLime), capB = capA.clone();
  const mount = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.15, 0.34, 24), matLime);
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 1, 24), matLime);
  const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 1, 24), matGrip);
  tool.add(rubber, channel, capA, capB, mount, handle, grip);
  const shadowTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); })();
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.4, depthWrite: false, map: shadowTex }));
  shadow.position.z = -0.3; tool.add(shadow);
  scene.add(tool);

  // gouttes d'eau qui tombent de la lame
  const DROPS = 90;
  const dGeo = new THREE.BufferGeometry();
  const dPos = new Float32Array(DROPS * 3), dVel = new Float32Array(DROPS * 3), dLife = new Float32Array(DROPS);
  dGeo.setAttribute('position', new THREE.BufferAttribute(dPos, 3));
  const dMat = new THREE.PointsMaterial({ color: 0xeaf6ff, size: 0.07, transparent: true, opacity: 0.85, depthWrite: false, map: shadowTex, alphaTest: 0.01 });
  const drops = new THREE.Points(dGeo, dMat); scene.add(drops);
  for (let i = 0; i < DROPS; i++) { dLife[i] = 0; dPos[i * 3 + 2] = -50; }

  let visW = 1, visH = 1, L = 1, H = 3;
  const Y = new THREE.Vector3(0, 1, 0), dir = new THREE.Vector3(), base = new THREE.Vector3();
  let sign = 1, lastX = null, lean = 0, nextDrop = 0;

  function layout() {
    const w = hero.clientWidth, h = hero.clientHeight;
    renderer.setSize(w, h, false);
    uniforms.uRes.value.set(w * renderer.getPixelRatio(), h * renderer.getPixelRatio());
    cam.aspect = w / h; cam.updateProjectionMatrix();
    visH = 2 * cam.position.z * Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
    visW = visH * cam.aspect;
    L = Math.min(visH / N * 0.9, visW * 0.32);
    H = Math.min(visH * 0.5, 3.4);
    rubber.scale.y = L * 1.02; channel.scale.y = L;
    capA.position.y = L / 2; capB.position.y = -L / 2;
    shadow.scale.set(L * 0.8, L * 1.4, 1);
  }
  layout();
  addEventListener('resize', layout);

  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  if (FINE) addEventListener('pointermove', e => { mouse.tx = e.clientX / innerWidth - 0.5; mouse.ty = e.clientY / innerHeight - 0.5; });
  let visible = true;
  new IntersectionObserver(es => { visible = es[0].isIntersecting; }, { threshold: 0 }).observe(hero);
  const t0 = performance.now(); let last = t0;

  function frame() {
    if (failed) return;
    requestAnimationFrame(frame);
    const now = performance.now(), dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (!visible || loaded < 2) return;
    const time = (now - t0) / 1000;
    mouse.x += (mouse.tx - mouse.x) * 0.06; mouse.y += (mouse.ty - mouse.y) * 0.06;
    const p = state.wp;
    uniforms.uProg.value = p; uniforms.uTime.value = time; uniforms.uMouse.value.set(mouse.x, -mouse.y);

    const s = Math.min(p * N, N - 0.0001);
    const b = Math.floor(s), t = s - b, even = b % 2 === 0;
    let bx = -0.1 + 1.2 * t; if (!even) bx = 1 - bx;
    const yc = (b + 0.5) / N;
    const wx = (bx * 2 - 1) * visW / 2, wy = (1 - 2 * yc) * visH / 2;
    sign += ((even ? 1 : -1) - sign) * 0.14;
    if (lastX !== null) lean += (THREE.MathUtils.clamp((wx - lastX) * 1.5, -0.3, 0.3) - lean) * 0.15;
    const moving = lastX !== null && Math.abs(wx - lastX) > 0.001;
    lastX = wx;
    tool.position.set(wx, wy, 0.1);
    tool.rotation.set(0, 0, -lean * 0.3);
    // la lame touche le mur, le manche monte en arrière (côté déjà lavé)
    rubber.position.set(0, 0, 0.07);
    channel.position.set(-sign * 0.1, 0, 0.18);
    capA.position.x = capB.position.x = -sign * 0.1; capA.position.z = capB.position.z = 0.18;
    dir.set(-sign * 0.5, 0.62, 0.6).normalize();
    base.set(-sign * 0.12, 0, 0.32);
    mount.position.copy(base).addScaledVector(dir, 0.17); mount.quaternion.setFromUnitVectors(Y, dir);
    handle.scale.y = H; handle.position.copy(base).addScaledVector(dir, 0.34 + H / 2); handle.quaternion.setFromUnitVectors(Y, dir);
    grip.scale.y = H * 0.3; grip.position.copy(base).addScaledVector(dir, 0.34 + H * 0.85); grip.quaternion.setFromUnitVectors(Y, dir);
    shadow.position.x = -sign * 0.3; shadow.position.y = -0.15;
    tool.visible = p > 0.0005 && p < 0.9995;

    // gouttes
    if (moving && tool.visible && time > nextDrop) {
      nextDrop = time + 0.025;
      for (let k = 0; k < 2; k++) {
        const i = (Math.random() * DROPS) | 0;
        dPos[i * 3] = wx + (Math.random() - 0.5) * 0.08; dPos[i * 3 + 1] = wy + (Math.random() - 0.5) * L * 0.95; dPos[i * 3 + 2] = 0.2;
        dVel[i * 3] = (Math.random() - 0.5) * 0.4 - sign * 0.3; dVel[i * 3 + 1] = -Math.random() * 0.5; dVel[i * 3 + 2] = Math.random() * 0.5;
        dLife[i] = 1;
      }
    }
    for (let i = 0; i < DROPS; i++) {
      if (dLife[i] <= 0) continue;
      dLife[i] -= dt * 1.1;
      dVel[i * 3 + 1] -= 9 * dt;
      dPos[i * 3] += dVel[i * 3] * dt; dPos[i * 3 + 1] += dVel[i * 3 + 1] * dt; dPos[i * 3 + 2] += dVel[i * 3 + 2] * dt;
      if (dLife[i] <= 0) dPos[i * 3 + 2] = -50;
    }
    dGeo.attributes.position.needsUpdate = true;

    renderer.clear();
    renderer.render(wallScene, ortho);
    renderer.clearDepth();
    renderer.render(scene, cam);
  }
  requestAnimationFrame(frame);
  hero.classList.add('gl');
  dbg('WebGL OK · ' + (renderer.capabilities.isWebGL2 ? 'WebGL2' : 'WebGL1') + ' · dpr ' + renderer.getPixelRatio());
  try { const ext = renderer.getContext().getExtension('WEBGL_debug_renderer_info'); if (ext) dbg('GPU ' + renderer.getContext().getParameter(ext.UNMASKED_RENDERER_WEBGL)); } catch (e) {}
  return { renderer };
}
function fallbackHero() {
  hero.classList.remove('gl');
  const c = hero.querySelector('canvas'); if (c) c.remove();
}
function updateFallback() {
  if (hero.classList.contains('gl')) return;
  const cl = hero.querySelector('.fallback .clean');
  if (cl) cl.style.clipPath = `inset(0 ${(1 - state.wp) * 100}% 0 0)`;
}
initHero3D();

const l1 = $('.hero .l1'), l2 = $('.hero .l2');
const sl1 = new SplitText(l1, { type: 'words,chars', mask: 'words', wordsClass: 'sw' });
const sl2 = new SplitText(l2, { type: 'words,chars', mask: 'words', wordsClass: 'sw' });
const meter = $('#meter');
gsap.set(sl2.chars, { yPercent: 115 });
gsap.set(sl1.chars, { color: '#e9cf8a' });

function heroIn() {
  gsap.from(sl1.chars, { yPercent: 110, duration: 0.8, stagger: 0.025, ease: 'power4.out' });
  gsap.from(['.hero .eyebrow', '.hero-sub', '.hero-cta', '.hero-meta > *'], { y: 24, autoAlpha: 0, duration: 0.7, stagger: 0.07, ease: 'power3.out', delay: 0.15 });
  // lavage automatique : 3 passes rapides, sans obliger à défiler
  const tl = gsap.timeline({ delay: 0.5, onUpdate: () => { meter.textContent = Math.round(state.wp * 100); updateFallback(); } });
  for (let k = 0; k < N; k++) tl.to(state, { wp: (k + 1) / N, duration: 1.05, ease: 'power1.inOut' });
  tl.to(sl1.chars, { color: '#ffffff', stagger: 0.015, duration: 0.4, ease: 'none' }, 1.2)
    .to(sl2.chars, { yPercent: 0, stagger: 0.02, duration: 0.6, ease: 'power4.out' }, '-=0.35');
  // en quittant l'accueil : léger zoom du mur
  gsap.to(hero.querySelector('canvas') || '.hero .fallback', { scale: 1.08, yPercent: 6, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
}

/* ---------------- Intro ---------------- */
function intro(done) {
  const root = document.documentElement;
  if (root.classList.contains('no-intro')) { done(); return; }
  try { sessionStorage.setItem('ch-intro', '1'); } catch (e) {}
  lenis && lenis.stop();
  const paths = $$('#intro .dr');
  paths.forEach(p => { const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; });
  const pct = { v: 0 };
  const tl = gsap.timeline({ onComplete: () => { $('#intro').remove(); lenis && lenis.start(); } });
  tl.to(paths, { strokeDashoffset: 0, duration: 0.8, stagger: 0.12, ease: 'power2.inOut' }, 0)
    .from('#intro .in-name span', { yPercent: 110, duration: 0.55, stagger: 0.03, ease: 'power4.out' }, 0.1)
    .to(pct, { v: 100, duration: 0.95, ease: 'power2.inOut', onUpdate: () => $('#pct').textContent = Math.round(pct.v) }, 0)
    .to('#intro', { yPercent: -100, duration: 0.5, ease: 'power4.inOut' }, 1.0)
    .add(done, 1.15);
}

function splitHeadings() {
  $$('.split').forEach(h => {
    const st = new SplitText(h, { type: 'words,chars', mask: 'words', wordsClass: 'sw' });
    gsap.from(st.chars, { yPercent: 115, duration: 0.9, stagger: 0.018, ease: 'power4.out', scrollTrigger: { trigger: h, start: 'top 86%', once: true } });
  });
}

/* ---------------- Sections ---------------- */
function marquee() {
  if (RM) return;
  const row = $('#mq');
  const loop = gsap.to(row, { xPercent: -50, duration: MOBILE ? 18 : 26, ease: 'none', repeat: -1 });
  ScrollTrigger.create({
    trigger: '.marquee', start: 'top bottom', end: 'bottom top',
    onUpdate: self => { const v = Math.min(Math.abs(self.getVelocity()) / 400, 5), d = self.direction; gsap.killTweensOf(loop); gsap.timeline().to(loop, { timeScale: d * (1 + v), duration: 0.2 }).to(loop, { timeScale: d, duration: 0.9 }); }
  });
}

function manifest() {
  const p = $('#manif');
  const st = new SplitText(p, { type: 'words,chars', charsClass: 'ch2' });
  st.words.forEach(w => { w.style.whiteSpace = 'nowrap'; });
  gsap.to(st.chars, { opacity: 1, stagger: 0.02, ease: 'none', scrollTrigger: { trigger: p, start: 'top 82%', end: 'top 30%', scrub: true } });
  gsap.from(p, { y: 40, ease: 'none', scrollTrigger: { trigger: p, start: 'top bottom', end: 'top 40%', scrub: true } });
}

function services() {
  const sec = $('#services'), track = $('#track');
  const cards = $$('.svc', track);
  const dist = () => Math.max(0, track.scrollWidth - innerWidth);
  const skew = cards.map(c => gsap.quickTo(c, 'skewX', { duration: 0.5, ease: 'power3' }));
  const tw = gsap.to(track, { x: () => -dist(), ease: 'none',
    scrollTrigger: { trigger: sec, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1,
      onUpdate: self => {
        const i = Math.min(4, Math.floor(self.progress * 4) + 1);
        $('#svcn').textContent = '0' + i + ' / 04';
        gsap.set('#svcbar', { scaleX: self.progress });
        const v = gsap.utils.clamp(-7, 7, self.getVelocity() / -260);
        skew.forEach(q => q(v));
      } } });
  cards.forEach(c => {
    const img = c.querySelector('img'); if (!img) return;
    gsap.fromTo(img, { xPercent: -6 }, { xPercent: 6, ease: 'none', scrollTrigger: { trigger: c, containerAnimation: tw, start: 'left right', end: 'right left', scrub: true } });
  });
  gsap.fromTo('#ghost', { xPercent: 0 }, { xPercent: -30, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: () => '+=' + (dist() + innerHeight * 2), scrub: true } });
  // bulles de savon (motif) qui montent en parallaxe
  const box = $('#bubbles');
  for (let i = 0; i < 14; i++) {
    const b = document.createElement('i');
    const s = 14 + Math.random() * 70;
    Object.assign(b.style, { width: s + 'px', height: s + 'px', left: (Math.random() * 100) + '%', top: (20 + Math.random() * 80) + '%', opacity: 0.35 + Math.random() * 0.5 });
    box.appendChild(b);
    gsap.to(b, { y: -(120 + s * 6), x: (Math.random() - 0.5) * 80, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: () => '+=' + (dist() + innerHeight * 2), scrub: true } });
  }
  gsap.from(cards, { y: 80, rotate: 3, autoAlpha: 0, duration: 0.9, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: sec, start: 'top 70%', once: true } });
}

function proof() {
  const cmp = $('#cmp'), sec = $('#preuve'), pm = $('#pm');
  let touched = false, cur = 0, lastSet = 0, lastV = 0;
  const drop = (x) => {
    const d = document.createElement('span'); d.className = 'cdrop';
    d.style.left = x + '%'; d.style.top = (6 + Math.random() * 88) + '%';
    cmp.appendChild(d);
    gsap.to(d, { x: -10 - Math.random() * 30, y: 60 + Math.random() * 120, opacity: 0, duration: 0.6 + Math.random() * 0.5, ease: 'power1.in', onComplete: () => d.remove() });
  };
  const set = v => {
    v = gsap.utils.clamp(0, 100, v);
    const now = performance.now(), speed = Math.abs(v - cur) / Math.max(16, now - lastSet);
    if (Math.abs(v - cur) > 0.25 && v > 0.5 && v < 99.5 && now - lastV > 28) { lastV = now; drop(v); if (speed > 0.02) drop(v); }
    cmp.style.setProperty('--wet', Math.abs(v - cur) > 0.05 ? 1 : 0);
    cur = v; lastSet = now;
    cmp.style.setProperty('--x', v + '%'); cmp.setAttribute('aria-valuenow', Math.round(v));
    pm.textContent = Math.round(v);
  };
  set(0);
  let wetT; const dry = () => { clearTimeout(wetT); wetT = setTimeout(() => cmp.style.setProperty('--wet', 0), 220); };
  const proxy = { x: 0 };
  gsap.set(cmp, { clipPath: 'inset(9% 8% 9% 8% round 28px)' });
  const tl = gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top top', end: '+=210%', pin: '.pstage', scrub: 0.7, anticipatePin: 1 } });
  tl.to(cmp, { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 0.22, ease: 'power2.inOut' }, 0)
    .from('.ptitle', { x: -60, autoAlpha: 0, duration: 0.15 }, 0.06)
    .from('.pmeter', { y: -40, autoAlpha: 0, duration: 0.12 }, 0.12)
    .from('.proof .after .lab, .proof .before .lab', { yPercent: 60, autoAlpha: 0, duration: 0.12 }, 0.14)
    .to(proxy, { x: 100, duration: 0.5, ease: 'power1.inOut', onUpdate: () => { if (!touched) { set(proxy.x); dry(); } } }, 0.24)
    .to(proxy, { x: 50, duration: 0.16, ease: 'power2.inOut', onUpdate: () => { if (!touched) { set(proxy.x); dry(); } } }, 0.76)
    .to('.phint', { autoAlpha: 1, y: 0, duration: 0.06 }, 0.84)
    .to('.pmini', { autoAlpha: 1, duration: 0.08 }, 0.84)
    .to({}, { duration: 0.08 });
  gsap.set('.phint', { y: 20 });
  const fromEvent = e => { const r = cmp.getBoundingClientRect(); return (e.clientX - r.left) / r.width * 100; };
  let drag = false;
  cmp.addEventListener('pointerdown', e => { drag = true; touched = true; cmp.setPointerCapture(e.pointerId); set(fromEvent(e)); });
  cmp.addEventListener('pointermove', e => { if (drag) { set(fromEvent(e)); dry(); } });
  cmp.addEventListener('pointerup', () => { drag = false; });
  cmp.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') { touched = true; set(cur - 5); dry(); e.preventDefault(); }
    if (e.key === 'ArrowRight') { touched = true; set(cur + 5); dry(); e.preventDefault(); }
  });
}

function method() {
  const steps = $$('.mstep'), wrap = $('#msteps');
  const dropIn = (host, x, y) => {
    const d = document.createElement('span'); d.className = 'mdrop'; d.style.left = x + 'px'; d.style.top = y + 'px';
    host.appendChild(d);
    gsap.to(d, { y: 50 + Math.random() * 60, x: -6 - Math.random() * 14, opacity: 0, duration: 0.7, ease: 'power1.in', onComplete: () => d.remove() });
  };
  const clean = (el, f) => { el.querySelector('.dirt').style.setProperty('--c', (f * 100) + '%'); el.classList.toggle('clean', f > 0.97); };
  if (!MOBILE) {
    const sq = $('#sq');
    const geo = () => { const w = wrap.getBoundingClientRect(); return steps.map(c => { const r = c.getBoundingClientRect(); return { a: r.left - w.left, b: r.right - w.left }; }); };
    let G = geo(); addEventListener('resize', () => { G = geo(); });
    const o = { x: -40 }; let lastX = -40, lastD = 0;
    const paint = () => {
      gsap.set(sq, { x: o.x });
      G.forEach((g, i) => clean(steps[i], gsap.utils.clamp(0, 1, (o.x - g.a) / (g.b - g.a))));
      const now = performance.now();
      if (Math.abs(o.x - lastX) > 2 && now - lastD > 40 && G.some(g => o.x > g.a && o.x < g.b)) { lastD = now; dropIn(wrap, o.x - 6, 40 + Math.random() * (wrap.offsetHeight - 80)); }
      lastX = o.x;
    };
    const tl = gsap.timeline({ scrollTrigger: { trigger: '#mpin', start: 'top top', end: '+=170%', pin: true, scrub: 0.6, anticipatePin: 1, invalidateOnRefresh: true, onRefresh: () => { G = geo(); paint(); } } });
    tl.fromTo(sq, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.05 }, 0)
      .to(o, { x: () => wrap.offsetWidth + 40, duration: 1, ease: 'none', onUpdate: paint }, 0.04)
      .to(sq, { autoAlpha: 0, duration: 0.05 })
      .to({}, { duration: 0.08 });
    paint();
  } else {
    steps.forEach(c => {
      const m = document.createElement('div'); m.className = 'msq'; m.innerHTML = '<span class="head"></span>'; c.appendChild(m);
      const o = { f: 0 };
      gsap.to(o, { f: 1, ease: 'none', scrollTrigger: { trigger: c, start: 'top 82%', end: 'top 42%', scrub: 0.5 },
        onUpdate: () => { clean(c, o.f); gsap.set(m, { x: o.f * c.offsetWidth, autoAlpha: o.f > 0.01 && o.f < 0.99 ? 1 : 0 }); if (o.f > 0.02 && o.f < 0.98 && Math.random() < 0.35) dropIn(c, o.f * c.offsetWidth - 6, 10 + Math.random() * (c.offsetHeight - 20)); } });
    });
  }
  gsap.from(steps, { y: 50, autoAlpha: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: '#msteps', start: 'top 90%', once: true } });
  gsap.from('.stat', { rotateX: -75, y: 60, autoAlpha: 0, transformOrigin: '50% 0%', duration: 1, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: '.stats', start: 'top 85%', once: true } });
  $$('.cnt').forEach(el => {
    const to = parseFloat(el.dataset.to), dec = +(el.dataset.dec || 0), o = { v: 0 };
    ScrollTrigger.create({ trigger: el, start: 'top 92%', once: true, onEnter: () => gsap.to(o, { v: to, duration: 1.8, ease: 'power3.out', onUpdate: () => el.textContent = o.v.toFixed(dec).replace('.', ',') }) });
  });
  ScrollTrigger.create({ trigger: '.stats', start: 'top 85%', once: true, onEnter: () => gsap.to('.ring .rg', { strokeDashoffset: 0, duration: 1.8, ease: 'power3.out', delay: 0.2 }) });
}

function team() {
  $$('.tp').forEach((t, i) => {
    const ph = t.querySelector('.ph'), img = t.querySelector('img'), wb = t.querySelector('.wb');
    const tl = gsap.timeline({ scrollTrigger: { trigger: t, start: 'top 88%', once: true } });
    // la photo se révèle de haut en bas, comme une raclette qui descend
    tl.fromTo(ph, { clipPath: 'inset(0% 0% 100% 0% round 20px)' }, { clipPath: 'inset(0% 0% 0% 0% round 20px)', duration: 1.1, ease: 'power3.inOut' }, 0)
      .fromTo(wb, { top: '0%', autoAlpha: 1 }, { top: '100%', duration: 1.1, ease: 'power3.inOut' }, 0)
      .to(wb, { autoAlpha: 0, duration: 0.25 }, 1.05)
      .fromTo(img, { scale: 1.3 }, { scale: 1.001, duration: 1.6, ease: 'power3.out' }, 0)
      .from(t.querySelectorAll('figcaption > *'), { y: 20, autoAlpha: 0, duration: 0.6, stagger: 0.07, ease: 'power3.out' }, 0.6);
    gsap.fromTo(img, { yPercent: -4 }, { yPercent: 4, ease: 'none', scrollTrigger: { trigger: t, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  // la 2e colonne défile un peu plus vite (effet de profondeur)
  if (!MOBILE) gsap.to('.tcol.t2', { y: -90, ease: 'none', scrollTrigger: { trigger: '.tphotos', start: 'top bottom', end: 'bottom top', scrub: true } });
  // la liste à gauche suit la photo visible
  const items = $$('.tlist li');
  const order = ['01', '02', '03', '04', '05'];
  $$('.tp').forEach(t => {
    const k = order.indexOf(t.querySelector('.tn').textContent);
    ScrollTrigger.create({ trigger: t, start: 'top 60%', end: 'bottom 40%', onToggle: self => { if (self.isActive) items.forEach((li, j) => li.classList.toggle('on', j === k)); } });
  });
}

function gallery() {
  // deux rangées qui glissent en sens inverse au défilement (aucun clic nécessaire)
  const r1 = $('#wr1'), r2 = $('#wr2');
  const d1 = () => Math.max(0, r1.scrollWidth - innerWidth) + 40, d2 = () => Math.max(0, r2.scrollWidth - innerWidth) + 40;
  gsap.fromTo(r1, { x: () => innerWidth * 0.05 }, { x: () => -d1(), ease: 'none', scrollTrigger: { trigger: '.wrows', start: 'top bottom', end: 'bottom top', scrub: 0.6, invalidateOnRefresh: true } });
  gsap.fromTo(r2, { x: () => -d2() }, { x: () => innerWidth * 0.05, ease: 'none', scrollTrigger: { trigger: '.wrows', start: 'top bottom', end: 'bottom top', scrub: 0.6, invalidateOnRefresh: true } });
  $$('.gcard').forEach((c, i) => {
    gsap.fromTo(c.querySelector('.im'), { clipPath: 'inset(0% 0% 100% 0% round 22px)' }, { clipPath: 'inset(0% 0% 0% 0% round 22px)', duration: 1, ease: 'power4.inOut', delay: (i % 5) * 0.06, scrollTrigger: { trigger: '.wrows', start: 'top 85%', once: true } });
    gsap.fromTo(c.querySelector('img'), { scale: 1.3 }, { scale: 1.08, duration: 1.4, ease: 'power3.out', delay: (i % 5) * 0.06, scrollTrigger: { trigger: '.wrows', start: 'top 85%', once: true } });
  });
}

function reviews() {
  const stars = $$('#stars svg');
  const rects = stars.map((s, i) => {
    const id = 'sc' + i;
    s.insertAdjacentHTML('beforeend', `<defs><clipPath id="${id}"><rect x="0" y="0" width="0" height="24"/></clipPath></defs><use class="fg" href="#i-star" clip-path="url(#${id})"/>`);
    return s.querySelector('rect');
  });
  // compteur à rouleaux (comme un odomètre) : 4,6
  const sc = $('#score'); sc.setAttribute('aria-label', '4,6');
  const col = () => '<span class="dg"><span class="col">' + Array.from({ length: 20 }, (_, i) => `<span>${i % 10}</span>`).join('') + '</span></span>';
  sc.innerHTML = '<span class="odo" aria-hidden="true">' + col() + '<span class="cm">,</span>' + col() + '</span>';
  const cols = $$('.odo .col', sc);
  const roll = { v: 0 };
  const paintStars = () => rects.forEach((r, i) => r.setAttribute('width', 24 * Math.max(0, Math.min(1, roll.v - i))));
  let burst = false;
  function sparkle() {
    if (burst) return; burst = true;
    const box = $('#scorebox');
    for (let i = 0; i < 18; i++) {
      const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('class', 'spark');
      s.innerHTML = '<use href="#i-star" fill="currentColor"/>';
      box.appendChild(s);
      const a = (i / 18) * Math.PI * 2, r = 120 + Math.random() * 160;
      gsap.fromTo(s, { scale: 0, x: 0, y: 0, rotate: 0 }, { scale: 0.6 + Math.random() * 0.9, x: Math.cos(a) * r, y: Math.sin(a) * r * 0.7, rotate: Math.random() * 360, duration: 1.1, ease: 'power3.out' });
      gsap.to(s, { autoAlpha: 0, duration: 0.5, delay: 0.8, onComplete: () => s.remove() });
    }
  }
  const odo = (tl, at, dur) => {
    tl.fromTo(cols[0], { yPercent: 0 }, { yPercent: -70, duration: dur, ease: 'power3.out' }, at)
      .fromTo(cols[1], { yPercent: 0 }, { yPercent: -80, duration: dur * 1.15, ease: 'power3.out' }, at)
      .to(roll, { v: 4.6, duration: dur, ease: 'power2.out', onUpdate: paintStars }, at + dur * 0.2);
    stars.forEach((s, i) => tl.fromTo(s, { scale: 0.6, rotate: -40 }, { scale: 1, rotate: 0, duration: dur * 0.3, ease: 'back.out(3)' }, at + dur * 0.2 + i * dur * 0.14));
  };
  const cards = $$('.rcard');
  const words = cards.map(c => new SplitText(c.querySelector('blockquote'), { type: 'words', wordsClass: 'rw' }).words);
  if (!MOBILE) {
    gsap.set(cards, { transformPerspective: 1200, transformOrigin: '50% 100%' });
    const tl = gsap.timeline({ scrollTrigger: { trigger: '#avis', start: 'top top', end: '+=240%', pin: true, scrub: 0.7, anticipatePin: 1,
      onUpdate: self => { if (self.progress > 0.9) sparkle(); } } });
    odo(tl, 0, 0.5);
    cards.forEach((c, i) => {
      const at = 0.35 + i * 0.42;
      tl.fromTo(c, { rotationX: -95, rotationZ: [-6, 4, -3][i], y: 160, z: -260, autoAlpha: 0 },
        { rotationX: 0, rotationZ: 0, y: 0, z: 0, autoAlpha: 1, duration: 0.3, ease: 'back.out(1.3)' }, at)
        .from(c.querySelector('.av'), { scale: 0, rotate: -120, duration: 0.15, ease: 'back.out(3)' }, at + 0.18)
        .to(words[i], { opacity: 1, stagger: 0.25 / Math.max(1, words[i].length), duration: 0.05, ease: 'none' }, at + 0.2);
    });
    tl.to(cards, { y: -10, duration: 0.15, stagger: 0.04, ease: 'sine.inOut' }).to(cards, { y: 0, duration: 0.15, stagger: 0.04, ease: 'sine.inOut' });
  } else {
    const tl = gsap.timeline({ paused: true, onComplete: sparkle }); odo(tl, 0, 1.6);
    ScrollTrigger.create({ trigger: '#avis', start: 'top 70%', once: true, onEnter: () => tl.play() });
    cards.forEach((c, i) => {
      gsap.fromTo(c, { rotationX: -80, y: 90, autoAlpha: 0, transformPerspective: 900, transformOrigin: '50% 100%' }, { rotationX: 0, y: 0, autoAlpha: 1, ease: 'power2.out', scrollTrigger: { trigger: c, start: 'top 95%', end: 'top 65%', scrub: 0.5 } });
      gsap.to(words[i], { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: c, start: 'top 75%', end: 'top 40%', scrub: 0.5 } });
    });
  }
}

function zone() {
  const NS = 'http://www.w3.org/2000/svg';
  const B = { x: 472, y: 432 };
  const cities = [
    { n: 'Iberville', x: 518, y: 420, lx: 518, ly: 398, a: 'middle' },
    { n: 'Chambly', x: 446, y: 181, lx: 432, ly: 186, a: 'end' },
    { n: 'Richelieu', x: 499, y: 196, lx: 532, ly: 170, a: 'middle' },
    { n: 'Saint-Hubert', x: 293, y: 92, lx: 307, ly: 97, a: 'start' },
    { n: 'Brossard', x: 215, y: 167, lx: 229, ly: 172, a: 'start' },
    { n: 'Candiac', x: 150, y: 300, lx: 164, ly: 297, a: 'start' },
    { n: 'Delson', x: 108, y: 326, lx: 108, ly: 352, a: 'middle' }
  ];
  const routes = $('#routes'), g = $('#cities');
  const tl = gsap.timeline({ paused: true });
  ScrollTrigger.create({ trigger: '.map', start: 'top 72%', once: true, onEnter: () => tl.timeScale(0.42).play() });
  cities.forEach((c, i) => {
    const mx = (B.x + c.x) / 2, my = (B.y + c.y) / 2, dx = c.x - B.x, dy = c.y - B.y;
    const cx = mx - dy * 0.18, cy = my + dx * 0.18;
    const p = document.createElementNS(NS, 'path');
    p.setAttribute('d', `M${B.x} ${B.y} Q${cx} ${cy} ${c.x} ${c.y}`);
    p.setAttribute('pathLength', '1'); p.style.strokeDasharray = '1'; p.style.strokeDashoffset = '1'; p.setAttribute('stroke-dasharray', '1');
    routes.appendChild(p);
    const grp = document.createElementNS(NS, 'g'); grp.setAttribute('class', 'city');
    grp.innerHTML = `<circle cx="${c.x}" cy="${c.y}" r="14" fill="rgba(123,220,79,.18)"/><circle cx="${c.x}" cy="${c.y}" r="6" fill="#7bdc4f"/><text x="${c.lx}" y="${c.ly}" text-anchor="${c.a}">${c.n}</text>`;
    g.appendChild(grp);
    gsap.set(grp, { transformOrigin: `${c.x}px ${c.y}px`, scale: 0, autoAlpha: 0 });
    const at = i * 0.12;
    tl.to(p, { strokeDashoffset: 0, duration: 0.35, ease: 'power1.inOut' }, at)
      .to(grp, { scale: 1, autoAlpha: 1, duration: 0.15, ease: 'back.out(3)' }, at + 0.3);
  });
  routes.removeAttribute('stroke-dasharray');
  gsap.from('#base', { scale: 0, transformOrigin: '472px 432px', duration: 0.8, ease: 'back.out(2)', scrollTrigger: { trigger: '.map', start: 'top 85%', once: true } });
  if (!RM) gsap.to('#base circle:first-child', { attr: { r: 40 }, opacity: 0, duration: 1.8, repeat: -1, ease: 'power1.out' });
  gsap.from('.map', { y: 60, rotate: 2, autoAlpha: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.map', start: 'top 90%', once: true } });
}

function quote() {
  gsap.fromTo('#bgc', { clipPath: 'circle(0% at 50% 20%)' }, { clipPath: 'circle(150% at 50% 20%)', ease: 'none', scrollTrigger: { trigger: '#soumission', start: 'top 85%', end: 'top 15%', scrub: true } });
  gsap.from('form.card', { y: 80, autoAlpha: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: 'form.card', start: 'top 90%', once: true } });
}

function chrome() {
  // barre de progression + nav + barre mobile
  gsap.to('#progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } });
  const nav = $('#nav'), mbar = $('#mbar');
  ScrollTrigger.create({ trigger: '.marquee', start: 'top 70px', onEnter: () => { nav.classList.add('solid'); mbar.classList.add('on'); document.body.classList.add('past'); },
    onLeaveBack: () => { nav.classList.remove('solid'); mbar.classList.remove('on'); document.body.classList.remove('past'); } });
  // boutons magnétiques
  if (FINE && !RM) $$('.mag').forEach(b => {
    const qx = gsap.quickTo(b, 'x', { duration: 0.4, ease: 'power3' }), qy = gsap.quickTo(b, 'y', { duration: 0.4, ease: 'power3' });
    b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); qx((e.clientX - r.left - r.width / 2) * 0.25); qy((e.clientY - r.top - r.height / 2) * 0.35); });
    b.addEventListener('pointerleave', () => { qx(0); qy(0); });
  });
}

/* menu mobile */
const mm = $('#mmenu');
function openMenu() { mm.style.visibility = 'visible'; mm.setAttribute('aria-hidden', 'false'); $('#burger').setAttribute('aria-expanded', 'true'); gsap.to(mm, { clipPath: 'circle(150% at calc(100% - 44px) 37px)', duration: 0.7, ease: 'power3.inOut' }); gsap.from('#mmenu a', { y: 40, autoAlpha: 0, stagger: 0.05, delay: 0.2, duration: 0.5 }); lenis && lenis.stop(); }
function closeMenu() { if (mm.getAttribute('aria-hidden') === 'true') return; mm.setAttribute('aria-hidden', 'true'); $('#burger').setAttribute('aria-expanded', 'false'); gsap.to(mm, { clipPath: 'circle(0% at calc(100% - 44px) 37px)', duration: 0.5, ease: 'power3.inOut', onComplete: () => mm.style.visibility = 'hidden' }); lenis && lenis.start(); }
$('#burger').addEventListener('click', openMenu);
$('#mclose').addEventListener('click', closeMenu);

/* FAQ */
$$('.qa button').forEach(b => b.addEventListener('click', () => {
  const qa = b.parentElement, open = !qa.classList.contains('open');
  $$('.qa').forEach(q => { q.classList.remove('open'); q.querySelector('button').setAttribute('aria-expanded', 'false'); });
  if (open) { qa.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
  setTimeout(() => ScrollTrigger.refresh(), 450);
}));

/* formulaire → courriel prérempli */
const pieces = $('#pieces'), pout = $('#pout');
pieces.addEventListener('input', () => pout.textContent = pieces.value === '12' ? '12+' : pieces.value);
$('#qform').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target, msg = $('#fmsg');
  if (!f.nom.value.trim() || !f.tel.value.trim()) { msg.textContent = 'Il manque votre nom ou votre téléphone.'; return; }
  if (!$('#ok').checked) { msg.textContent = 'Cochez la case de consentement pour envoyer.'; return; }
  const body = `Service : ${f.service.value}\nLieu : ${f.lieu.value}\nPièces : ${pout.textContent}\nVille : ${f.ville.value}\nNom : ${f.nom.value}\nTéléphone : ${f.tel.value}\nCourriel : ${f.mail.value}\n\n${f.msg.value}`;
  location.href = 'mailto:mrcleanhall@gmail.com?subject=' + encodeURIComponent('Demande de soumission – ' + f.service.value) + '&body=' + encodeURIComponent(body);
  msg.textContent = 'Votre demande est prête dans votre logiciel de courriel. S\'il ne s\'est pas ouvert, appelez au 438 508-0486 ou écrivez à mrcleanhall@gmail.com.';
});

/* confidentialité */
const dlg = $('#privacy');
$$('[data-privacy]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); dlg.showModal(); }));
dlg.querySelector('.x').addEventListener('click', () => dlg.close());
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });

/* ---------------- Démarrage ---------------- */
marquee();
manifest();
services();
proof();
splitHeadings();
method();
team();
gallery();
reviews();
zone();
quote();
chrome();
intro(heroIn);
addEventListener('load', () => ScrollTrigger.refresh());
document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
dbg('vw ' + innerWidth + 'x' + innerHeight + ' · mobile ' + MOBILE + ' · animations réduites ' + RM);
addEventListener('load', () => dbg('défilable : ' + (document.scrollingElement.scrollHeight - innerHeight > 200 ? 'oui' : 'NON')));
window.__CH = { state, lenis, ScrollTrigger };
