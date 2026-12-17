/* Epoxy PB · Zone Garage Estrie — maquette LVO */
(() => {
gsap.registerPlugin(ScrollTrigger);
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const isTouch = matchMedia('(hover:none)').matches;
const mobile = () => innerWidth < 761;
const lin = (hex) => new THREE.Color(hex).convertSRGBToLinear();
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.body.classList.add('is-loading');

/* ---------- défilement doux ---------- */
const lenis = new Lenis({ duration: 1.15, smoothWheel: !reduce });
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((t) => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);
lenis.stop();
let scrollVel = 0;
lenis.on('scroll', (e) => { scrollVel = e.velocity || 0; });
$$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
  const id = a.getAttribute('href'); if (id.length < 2) return;
  const el = $(id); if (!el) return; e.preventDefault();
  document.documentElement.classList.remove('menu-open');
  lenis.scrollTo(el, { offset: id === '#processus' || id === '#services' ? 0 : -60, duration: 1.6 });
}));

/* ---------- chargement (court ; sauté si déjà vu ou mouvement réduit) ---------- */
const load = { v: 0 };
let seen = false;
try { seen = sessionStorage.getItem('epb-seen') === '1'; sessionStorage.setItem('epb-seen', '1'); } catch (e) {}
const endLoad = () => { const l = $('#loader'); if (l) l.remove(); document.body.classList.remove('is-loading'); lenis.start(); };
gsap.set('#loader', { clipPath: 'inset(0 0 0% 0)' });
if (seen || reduce) {
  gsap.to('#loader', { opacity: 0, duration: .35, onComplete: endLoad });
  gsap.delayedCall(.05, () => intro());
} else {
  gsap.timeline()
    .to('.loader__hex path', { strokeDashoffset: 0, duration: .7, ease: 'power2.inOut', stagger: .07 })
    .to('.loader__logo span, .loader__logo b', { y: 0, duration: .7, ease: 'expo.out', stagger: .06 }, .15)
    .to(load, { v: 100, duration: .95, ease: 'power2.inOut', onUpdate: () => { $('#loadNum').textContent = Math.round(load.v); } }, .1)
    .to('.loader__hex path', { fill: 'rgba(255,255,255,.9)', duration: .06, repeat: 3, yoyo: true }, '-=.15')
    .to('#loader', { clipPath: 'inset(0 0 100% 0)', duration: .75, ease: 'expo.inOut' })
    .add(endLoad, '-=.3')
    .add(() => intro(), '-=.6');
}

/* ---------- HERO : photo vivante (WebGL) ---------- */
const heroTitle = $('#heroTitle');
$$('.ln', heroTitle).forEach((ln) => { ln.innerHTML = [...ln.textContent].map((c) => c === ' ' ? ' ' : `<span class="ch">${c}</span>`).join(''); });
gsap.set('.hero__title .ch', { yPercent: 110, rotateX: -95, opacity: 0 });
const heroU = { light: 0, on: 0, scroll: 0, mx: 0, my: 0, tmx: 0, tmy: 0 };
const heroGL = (() => {
  const cv = $('#heroGL');
  const gl = cv.getContext('webgl', { antialias: false, alpha: false, premultipliedAlpha: false });
  if (!gl) { document.documentElement.classList.add('no-gl'); return null; }
  const vs = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
  const fs = `precision highp float;varying vec2 v;
  uniform sampler2D uImg,uMask;uniform vec2 uRes,uImgRes,uMouse,uFocus;uniform float uT,uScroll,uOn,uLight;
  float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  void main(){
    float ra=uRes.x/uRes.y, ri=uImgRes.x/uImgRes.y;
    vec2 s = ra>ri ? vec2(1.,ri/ra) : vec2(ra/ri,1.);
    vec2 uv = vec2(v.x, 1.-v.y);
    vec2 c = uFocus;
    if (ra<ri) c.x = clamp(c.x, s.x*.5, 1.-s.x*.5); else c.x=.5;
    float z = 1.06 + uScroll*.28;
    vec2 iuv = (uv-.5)*s/z + c;
    iuv.y = clamp(iuv.y + uScroll*.06, 0., 1.);
    float d = smoothstep(0.,.45,abs(iuv.y-.6));
    iuv += uMouse*vec2(.016,.010)*(.25+d);
    vec3 m = texture2D(uMask, iuv).rgb;
    vec3 col = texture2D(uImg, iuv).rgb;
    float lum = dot(col, vec3(.299,.587,.114));
    vec3 base = col*mix(.025,1.,uOn);
    base += col*m.b*uLight*(1.-uOn)*1.2 + m.b*uLight*.18;
    float ph = fract(uT*.06)*2.4-.7;
    float band = exp(-pow((iuv.x*.75 - iuv.y*.38 - ph)*7.,2.));
    base += m.r*band*.20*uOn*vec3(1.,.96,.92)*(.4+lum);
    vec2 g = floor(iuv*vec2(820.,460.));
    float n = h(g);
    float tw = pow(max(0.,sin(uT*1.7+n*70.)),24.)*step(.9,n);
    base += m.r*tw*1.1*uOn*smoothstep(.15,.6,lum);
    float snow = 0.;
    for(int i=0;i<3;i++){float fi=float(i);
      vec2 q = iuv*vec2(70.+fi*45.,40.+fi*26.);
      q.y -= uT*(1.1+fi*.7); q.x += sin(uT*.5+fi*2.+q.y*.25)*.35;
      vec2 ce=floor(q); vec2 f=fract(q)-.5; float r=h(ce+fi*7.31);
      vec2 o=vec2(h(ce+3.1),h(ce+5.7))-.5;
      snow += smoothstep(.13-fi*.03,0.,length(f-o*.6))*step(.55,r)*(1.-fi*.25);}
    base += snow*m.g*.85*uOn;
    vec2 vv = v-.5; base *= 1.-dot(vv,vv)*.55;
    base *= 1.-uScroll*.55;
    base += (h(v*uRes+uT)-.5)*.025;
    gl_FragColor = vec4(base,1.);
  }`;
  const sh = (t, src) => { const o = gl.createShader(t); gl.shaderSource(o, src); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); return o; };
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr); gl.useProgram(pr);
  const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = {}; ['uImg', 'uMask', 'uRes', 'uImgRes', 'uMouse', 'uFocus', 'uT', 'uScroll', 'uOn', 'uLight'].forEach((n) => U[n] = gl.getUniformLocation(pr, n));
  let ready = 0, imgW = 2200, imgH = 1238;
  const tex = (unit, src, cb) => {
    const t = gl.createTexture(); const im = new Image();
    im.onload = () => {
      gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im);
      [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach((w) => gl.texParameteri(gl.TEXTURE_2D, w, gl.CLAMP_TO_EDGE));
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      if (cb) cb(im); ready++;
    };
    im.src = src;
  };
  tex(0, mobile() ? 'img/hero-s.jpg' : 'img/hero.jpg', (im) => { imgW = im.width; imgH = im.height; });
  tex(1, 'img/hero-mask.png');
  gl.uniform1i(U.uImg, 0); gl.uniform1i(U.uMask, 1);
  function size() { const dpr = Math.min(devicePixelRatio, mobile() ? 1.5 : 1.25); cv.width = cv.clientWidth * dpr; cv.height = cv.clientHeight * dpr; gl.viewport(0, 0, cv.width, cv.height); }
  size(); addEventListener('resize', size);
  let vis = true, t0 = performance.now();
  ScrollTrigger.create({ trigger: '#hero', start: 'top top', end: 'bottom top', onToggle: (s) => vis = s.isActive });
  gsap.ticker.add(() => {
    if (!vis || ready < 2) return;
    heroU.mx += (heroU.tmx - heroU.mx) * .05; heroU.my += (heroU.tmy - heroU.my) * .05;
    gl.uniform2f(U.uRes, cv.width, cv.height); gl.uniform2f(U.uImgRes, imgW, imgH);
    gl.uniform2f(U.uMouse, heroU.mx, heroU.my); gl.uniform2f(U.uFocus, mobile() ? .58 : .5, .5);
    gl.uniform1f(U.uT, (performance.now() - t0) / 1000); gl.uniform1f(U.uScroll, heroU.scroll);
    gl.uniform1f(U.uOn, heroU.on); gl.uniform1f(U.uLight, heroU.light);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  });
  return true;
})();
if (!isTouch) addEventListener('pointermove', (e) => { heroU.tmx = e.clientX / innerWidth - .5; heroU.tmy = e.clientY / innerHeight - .5; });
else addEventListener('deviceorientation', (e) => { if (e.gamma != null) { heroU.tmx = gsap.utils.clamp(-.5, .5, e.gamma / 40); heroU.tmy = gsap.utils.clamp(-.5, .5, (e.beta - 45) / 60); } });

function intro() {
  const tl = gsap.timeline();
  if (reduce) { // pas de clignotement : tout s'allume en douceur
    tl.to(heroU, { light: 1, on: 1, duration: .8 }).set('.hero__title .ch', { yPercent: 0, rotateX: 0, opacity: 1 })
      .to('.hero__kicker, .hero .hz', { opacity: 1, y: 0, duration: .5 });
    if (!heroGL) gsap.set('#heroImg', { opacity: 1 });
    return;
  }
  // les néons hexagonaux s'allument en grésillant, puis tout le garage
  tl.to(heroU, { light: 1, duration: .05 })
    .to(heroU, { light: .2, duration: .06 })
    .to(heroU, { light: 1, duration: .04 })
    .to(heroU, { light: .4, duration: .1 })
    .to(heroU, { light: 1, duration: .05 })
    .to(heroU, { on: 1, duration: 1.8, ease: 'power2.inOut' }, '+=.25')
    .to('.hero__title .ch', { yPercent: 0, rotateX: 0, opacity: 1, duration: 1.2, ease: 'expo.out', stagger: .025 }, '-=1.4')
    .to('.hero__kicker', { opacity: 1, duration: .8 }, '-=1')
    .to('.hero .hz', { opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: .08 }, '-=.9');
  if (!heroGL) gsap.set('#heroImg', { opacity: 1 });
}
gsap.to(heroU, { scroll: 1, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true } });
gsap.to('.hero__content', { y: -140, opacity: 0, ease: 'none', scrollTrigger: { trigger: '#hero', start: '15% top', end: '75% top', scrub: true } });
gsap.to('.hero__seal', { y: -220, opacity: 0, ease: 'none', scrollTrigger: { trigger: '#hero', start: '5% top', end: '60% top', scrub: true } });

/* ---------- curseur et boutons magnétiques ---------- */
if (!isTouch) {
  const cur = $('#cursor');
  const qx = gsap.quickTo(cur, 'x', { duration: .25, ease: 'power3' });
  const qy = gsap.quickTo(cur, 'y', { duration: .25, ease: 'power3' });
  addEventListener('pointermove', (e) => { qx(e.clientX); qy(e.clientY); });
  $$('a,button,.ba__wrap').forEach((el) => {
    el.addEventListener('pointerenter', () => cur.classList.add('is-big'));
    el.addEventListener('pointerleave', () => cur.classList.remove('is-big'));
  });
  if (!reduce) $$('.magnetic').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * .25, y: (e.clientY - r.top - r.height / 2) * .35, duration: .4, ease: 'power3' });
    });
    el.addEventListener('pointerleave', () => gsap.to(el, { x: 0, y: 0, duration: .7, ease: 'elastic.out(1,.4)' }));
  });
}

/* ---------- nav, menu, progression ---------- */
const nav = $('#nav');
let lastY = 0;
lenis.on('scroll', ({ scroll }) => {
  nav.classList.toggle('is-solid', scroll > 60);
  nav.classList.toggle('is-hidden', scroll > lastY && scroll > 500 && !document.documentElement.classList.contains('menu-open'));
  lastY = scroll;
});
$('#burger').addEventListener('click', () => document.documentElement.classList.toggle('menu-open'));
gsap.to('#progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } });

/* ---------- bande défilante ---------- */
const band = $('#bandTrack');
const bandTw = gsap.to(band, { xPercent: -50, duration: 26, ease: 'none', repeat: -1 });
if (reduce) bandTw.pause();
else gsap.ticker.add(() => {
  const v = gsap.utils.clamp(-4, 4, scrollVel * .25);
  bandTw.timeScale(1 + Math.abs(v) * 1.5);
  gsap.set(band, { skewX: -v * 1.6 });
});

/* ---------- titres découpés ---------- */
$$('.split').forEach((h) => {
  h.innerHTML = h.innerHTML.split(/<br\s*\/?>/i).map((l) => `<span class="line" style="display:block;overflow:hidden"><span style="display:inline-block">${l}</span></span>`).join('');
  gsap.from($$('.line>span', h), { yPercent: 110, rotateX: -35, transformOrigin: '50% 100%', duration: 1.2, ease: 'expo.out', stagger: .1,
    scrollTrigger: { trigger: h, start: 'top 85%' } });
});
$$('.h2:not(.split)').forEach((h) => gsap.from(h, { y: 60, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 88%' } }));

/* ---------- manifeste : les mots s'allument ---------- */
const man = $('#manifest');
man.innerHTML = man.textContent.split(' ').map((w) => `<span class="w">${w}</span>`).join(' ');
gsap.to($$('.w', man), { opacity: 1, stagger: .05, ease: 'none',
  scrollTrigger: { trigger: man, start: 'top 75%', end: 'bottom 45%', scrub: true } });
$$('.w', man).forEach((w) => { if (/fissures|Taches|lustrée|journée\./.test(w.textContent)) w.style.color = 'var(--acc)'; });

/* ---------- PROCESSUS : coupe 3D spectaculaire (6 couches, vue éclatée) ---------- */
const STEPS = [
  ['Préparation de la surface', 'Le béton est meulé au diamant pour ouvrir ses pores et assurer une adhérence parfaite.'],
  ['Réparation des fissures', 'Chaque fissure et chaque trou est rempli et nivelé avant la pose.'],
  ['Surfaces verticales', "Le revêtement remonte sur le bas des murs : l'eau et le sel ne s'infiltrent plus aux joints."],
  ['Couche de polyurée', 'La couche de base, flexible et ultra résistante, est coulée sur tout le plancher.'],
  ['Flocons de vinyle', 'Les flocons sont lancés à la main : fini texturé, antidérapant, qui cache les saletés.'],
  ['Couche protectrice', 'Une couche finale de polyurée scelle le tout. Fini lustré, prêt à utiliser 3 heures après.'],
  ['Le résultat', 'Six couches soudées en une seule. Un plancher fait pour durer, garanti 20 ans.']
];
const proc = (() => {
  const cv = $('#procGL');
  const rd = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
  rd.setPixelRatio(Math.min(devicePixelRatio, 1.6));
  rd.outputEncoding = THREE.sRGBEncoding;
  rd.toneMapping = THREE.ACESFilmicToneMapping; rd.toneMappingExposure = 1.1;
  rd.shadowMap.enabled = true; rd.shadowMap.type = THREE.PCFSoftShadowMap;
  rd.localClippingEnabled = true;
  const sc = new THREE.Scene();
  sc.fog = new THREE.Fog(0x060607, 30, 75);
  const cam = new THREE.PerspectiveCamera(30, 1, .1, 100);

  // environnement studio : boîtes à lumière pour de vrais reflets
  const ec = document.createElement('canvas'); ec.width = 1024; ec.height = 512;
  const g = ec.getContext('2d');
  g.fillStyle = '#07080a'; g.fillRect(0, 0, 1024, 512);
  const glow = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  glow(80, 70, 300, 34, '#ffffff'); glow(520, 60, 360, 30, '#ffffff'); glow(420, 150, 140, 18, '#e8eef8');
  glow(0, 210, 1024, 6, '#ff7a2a'); glow(880, 120, 90, 60, '#ffb070');
  const et = new THREE.CanvasTexture(ec); et.mapping = THREE.EquirectangularReflectionMapping; et.encoding = THREE.sRGBEncoding;
  const pm = new THREE.PMREMGenerator(rd); sc.environment = pm.fromEquirectangular(et).texture;

  sc.add(new THREE.HemisphereLight(0xcfd8e6, 0x0a0a0c, .35));
  const key = new THREE.SpotLight(0xffffff, 2.4, 40, .55, .6, 1.2); key.position.set(-5, 12, 7); key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -.0005; sc.add(key); sc.add(key.target);
  const rim = new THREE.PointLight(0xff6b1a, 3.2, 22); rim.position.set(6, 2.5, -6); sc.add(rim);
  const fill = new THREE.PointLight(0x9fb8ff, .8, 30); fill.position.set(-8, 3, -4); sc.add(fill);
  const sweep = new THREE.PointLight(0xffffff, 0, 10); sc.add(sweep);

  // sol du studio
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.MeshStandardMaterial({ color: lin('#0c0d0f'), roughness: .38, metalness: .4 }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = -1.0; ground.receiveShadow = true; sc.add(ground);
  const gcv = document.createElement('canvas'); gcv.width = gcv.height = 256; const gg = gcv.getContext('2d');
  const rg = gg.createRadialGradient(128, 128, 0, 128, 128, 128); rg.addColorStop(0, 'rgba(255,107,26,.35)'); rg.addColorStop(1, 'rgba(255,107,26,0)'); gg.fillStyle = rg; gg.fillRect(0, 0, 256, 256);
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(22, 22), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(gcv), transparent: true, depthWrite: false }));
  halo.rotation.x = -Math.PI / 2; halo.position.y = -.99; sc.add(halo);

  const W = 8, D = 5;
  const root = new THREE.Group(); sc.add(root);
  const L = [0, 1, 2, 3, 4, 5].map(() => { const o = new THREE.Group(); root.add(o); return o; });

  // 0 · béton
  const tc = document.createElement('canvas'); tc.width = tc.height = 1024; const tg = tc.getContext('2d');
  tg.fillStyle = '#8d8982'; tg.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 40000; i++) { const v = 95 + Math.random() * 90 | 0; tg.fillStyle = `rgba(${v},${v - 3},${v - 9},.45)`; tg.fillRect(Math.random() * 1024, Math.random() * 1024, 2, 2); }
  for (let i = 0; i < 18; i++) { const x = Math.random() * 1024, y = Math.random() * 1024, r = 30 + Math.random() * 110;
    const gr = tg.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(38,32,26,.5)'); gr.addColorStop(1, 'rgba(38,32,26,0)'); tg.fillStyle = gr; tg.fillRect(x - r, y - r, r * 2, r * 2); }
  const conTex = new THREE.CanvasTexture(tc); conTex.encoding = THREE.sRGBEncoding;
  const scv = document.createElement('canvas'); scv.width = 512; scv.height = 64; const sg = scv.getContext('2d');
  sg.fillStyle = '#9b978f'; sg.fillRect(0, 0, 512, 64);
  for (let i = 0; i < 6000; i++) { const v = 100 + Math.random() * 90 | 0; sg.fillStyle = `rgba(${v},${v - 3},${v - 8},.6)`; sg.fillRect(Math.random() * 512, Math.random() * 64, 1.5, 1.5); }
  for (let i = 0; i < 120; i++) { sg.fillStyle = 'rgba(50,46,40,.55)'; sg.beginPath(); sg.arc(Math.random() * 512, Math.random() * 64, .8 + Math.random() * 2.4, 0, 7); sg.fill(); }
  const sideTex = new THREE.CanvasTexture(scv); sideTex.encoding = THREE.sRGBEncoding;
  const sideMat = new THREE.MeshStandardMaterial({ map: sideTex, roughness: .95 });
  const conMat = new THREE.MeshStandardMaterial({ map: conTex, roughness: .95 });
  const slab = new THREE.Mesh(new THREE.BoxGeometry(W, .9, D), [sideMat, sideMat, conMat, conMat, sideMat, sideMat]);
  slab.position.y = -.45; slab.castShadow = slab.receiveShadow = true; L[0].add(slab);
  const wall = new THREE.Mesh(new THREE.BoxGeometry(W, 1.5, .3), new THREE.MeshStandardMaterial({ color: lin('#55575c'), roughness: .85 }));
  wall.position.set(0, .75, -D / 2 - .15); wall.castShadow = wall.receiveShadow = true; L[0].add(wall);

  // fissures
  const cc = document.createElement('canvas'); cc.width = cc.height = 1024; const cg = cc.getContext('2d'); cg.strokeStyle = '#fff'; cg.lineCap = 'round';
  [[60, 280, 8], [560, 70, 7], [260, 880, 6], [760, 600, 4]].forEach(([x, y, n]) => {
    let cx = x, cy = y; for (let i = 0; i < n * 3; i++) { cg.lineWidth = 3 + Math.random() * 5; cg.beginPath(); cg.moveTo(cx, cy); cx += 18 + Math.random() * 38; cy += (Math.random() - .45) * 56; cg.lineTo(cx, cy); cg.stroke();
      if (Math.random() < .25) { cg.lineWidth = 2; cg.beginPath(); cg.moveTo(cx, cy); cg.lineTo(cx + (Math.random() - .5) * 80, cy + Math.random() * 60); cg.stroke(); } }
  });
  const crackMat = new THREE.MeshBasicMaterial({ color: lin('#120f0c'), alphaMap: new THREE.CanvasTexture(cc), transparent: true, depthWrite: false });
  const crack = new THREE.Mesh(new THREE.PlaneGeometry(W, D), crackMat); crack.rotation.x = -Math.PI / 2; crack.position.y = .004; L[0].add(crack);

  // meuleuse + étincelles
  const grinder = new THREE.Group();
  const metal = (c, r = .35, m = .6) => new THREE.MeshStandardMaterial({ color: lin(c), roughness: r, metalness: m });
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(.62, .62, .16, 48), metal('#ff6b1a', .3, .4));
  const hood = new THREE.Mesh(new THREE.CylinderGeometry(.7, .74, .22, 48), metal('#16171a', .4, .5)); hood.position.y = .16;
  const motor = new THREE.Mesh(new THREE.CylinderGeometry(.28, .3, .55, 24), metal('#2a2c30', .3, .7)); motor.position.y = .5;
  const arm = new THREE.Mesh(new THREE.CylinderGeometry(.045, .045, 2.2, 12), metal('#c9ccd1', .25, .9)); arm.position.set(0, 1.1, .85); arm.rotation.x = -.75;
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 1, 12), metal('#111', .6, .2)); bar.rotation.z = Math.PI / 2; bar.position.set(0, 1.92, 1.65);
  grinder.add(disc, hood, motor, arm, bar); grinder.traverse((o) => o.castShadow = true); L[0].add(grinder);
  const SPN = 260; const spGeo = new THREE.BufferGeometry(); const spPos = new Float32Array(SPN * 3); const spVel = new Float32Array(SPN * 3); const spLife = new Float32Array(SPN);
  spGeo.setAttribute('position', new THREE.BufferAttribute(spPos, 3));
  const sparks = new THREE.Points(spGeo, new THREE.PointsMaterial({ color: 0xffb36b, size: .06, transparent: true, opacity: .95, blending: THREE.AdditiveBlending, depthWrite: false }));
  L[0].add(sparks);

  // 2 · remontée sur le mur
  const BASE = '#33363b';
  const coveMat = new THREE.MeshPhysicalMaterial({ color: lin(BASE), roughness: .55, clearcoat: 0, clearcoatRoughness: .05 });
  const cove = new THREE.Mesh(new THREE.BoxGeometry(W, .42, .04), coveMat); cove.geometry.translate(0, .21, 0);
  cove.position.set(0, 0, -D / 2 + .02); L[2].add(cove);

  // 3 · polyurée coulée
  const baseMat = new THREE.MeshPhysicalMaterial({ color: lin(BASE), roughness: .5, clearcoat: 0, clearcoatRoughness: .05 });
  const base = new THREE.Mesh(new THREE.BoxGeometry(W, .1, D), baseMat); base.geometry.translate(W / 2, .05, 0);
  base.position.x = -W / 2; base.castShadow = base.receiveShadow = true; L[3].add(base);
  const wave = new THREE.Mesh(new THREE.CylinderGeometry(.09, .09, D, 20), new THREE.MeshPhysicalMaterial({ color: lin('#4b4f56'), roughness: .1, clearcoat: 1 }));
  wave.rotation.x = Math.PI / 2; wave.position.y = .07; L[3].add(wave);
  const roller = new THREE.Group();
  const rCyl = new THREE.Mesh(new THREE.CylinderGeometry(.16, .16, D * .9, 24), metal('#e9e6e0', .8, 0)); rCyl.rotation.x = Math.PI / 2;
  const rArm = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, 2.4, 10), metal('#ff6b1a', .3, .5)); rArm.position.set(-.9, .9, 0); rArm.rotation.z = .8;
  roller.add(rCyl, rArm); roller.position.y = .28; roller.traverse((o) => o.castShadow = true); L[3].add(roller);

  // 4 · flocons
  const fs = new THREE.Shape();
  [[0, .5], [.45, .15], [.32, -.42], [-.18, -.46], [-.5, .02], [-.22, .4]].forEach(([x, y], i) => i ? fs.lineTo(x, y) : fs.moveTo(x, y));
  const fgeo = new THREE.ShapeGeometry(fs); fgeo.rotateX(-Math.PI / 2);
  const flakeMat = new THREE.MeshPhysicalMaterial({ roughness: .45, clearcoat: 0, clearcoatRoughness: .05, side: THREE.DoubleSide });
  const FN = mobile() ? 1600 : 3200;
  const fl = new THREE.InstancedMesh(fgeo, flakeMat, FN); fl.castShadow = true; L[4].add(fl);
  const fpal = ['#141517', '#1d1e21', '#5d6066', '#8f9297', '#c8c9c6', '#ecebe7', '#44474d'];
  const F = [];
  for (let i = 0; i < FN; i++) {
    const x = (Math.random() - .5) * (W - .08), z = (Math.random() - .5) * (D - .08);
    F.push({ x, z, s: .05 + Math.random() * .07, r: Math.random() * 6, d: (x + W / 2) / W * .55 + Math.random() * .45, tilt: (Math.random() - .5) * .08, sx: (Math.random() - .5) * 2.5, sp: 2 + Math.random() * 6 });
    fl.setColorAt(i, lin(fpal[Math.floor(Math.random() * fpal.length)]));
  }
  const dm = new THREE.Object3D();

  // 5 · couche protectrice
  const topMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: .18, roughness: .02, clearcoat: 1, clearcoatRoughness: .02, metalness: 0 });
  const top = new THREE.Mesh(new THREE.BoxGeometry(W, .06, D), topMat); top.position.y = .14; L[5].add(top);
  const shc = document.createElement('canvas'); shc.width = 256; shc.height = 8; const shg = shc.getContext('2d'); const sgr = shg.createLinearGradient(0, 0, 256, 0);
  [[0, 0], [.44, 0], [.5, .95], [.55, .15], [.6, .5], [.64, 0], [1, 0]].forEach(([o, a]) => sgr.addColorStop(o, `rgba(255,255,255,${a})`)); shg.fillStyle = sgr; shg.fillRect(0, 0, 256, 8);
  const shineMat = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(shc), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false,
    clippingPlanes: [new THREE.Plane(new THREE.Vector3(1, 0, 0), W / 2), new THREE.Plane(new THREE.Vector3(-1, 0, 0), W / 2)] });
  const shine = new THREE.Mesh(new THREE.PlaneGeometry(W * 1.6, D), shineMat); shine.rotation.x = -Math.PI / 2; shine.position.y = .175; L[5].add(shine);

  // étiquettes
  const LBL = [['Béton meulé', 0, [-W / 2, -.45, D / 2]], ['Fissures comblées', 1, [1.4, .02, .6]], ['Remontée murale', 2, [W / 2, .35, -D / 2 + .02]],
    ['Polyurée ZG-SHIELD', 3, [-W / 2, .06, D / 2]], ['Flocons de vinyle', 4, [W / 2 - .4, .1, D / 2 - .3]], ['Couche de finition', 5, [-W / 2 + .4, .17, D / 2]]];
  const lblBox = $('#procLabels');
  const lbls = LBL.map(([t, i, p]) => { const e = document.createElement('div'); e.className = 'plabel'; e.innerHTML = `<i></i><b><em>0${i + 1}</em>${t}</b>`; lblBox.appendChild(e); return { e, i, p: new THREE.Vector3(...p) }; });

  function size() { const w = cv.clientWidth, h = cv.clientHeight; rd.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
  size(); addEventListener('resize', size);

  const seg = (p, a, b) => gsap.utils.clamp(0, 1, (p - a) / (b - a));
  const eo = (x) => 1 - Math.pow(1 - x, 3);
  const eio = (x) => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  const bounce = (x) => { const n = 7.5625, d1 = 2.75; if (x < 1 / d1) return n * x * x; if (x < 2 / d1) return n * (x -= 1.5 / d1) * x + .75; if (x < 2.5 / d1) return n * (x -= 2.25 / d1) * x + .9375; return n * (x -= 2.625 / d1) * x + .984375; };
  const lerp = (a, b, k) => a + (b - a) * k;
  // caméra : points clés (angle, hauteur, distance, cible x)
  const K = [[0, -.75, 8.2, 20, 0], [.14, -.4, 6.4, 16.5, 0], [.26, .05, 6.8, 16.5, 0], [.36, .5, 5.4, 15.5, 0], [.5, -.25, 5.8, 16.5, 0],
    [.64, .15, 4.4, 15, 0], [.74, -.1, 5.2, 16.5, 0], [.86, -.8, 7.2, 21, 0], [.94, .5, 2.4, 12.5, -.5], [1, .65, 1.6, 10.5, -.8]];
  const camAt = (p) => { let i = 0; while (i < K.length - 2 && p > K[i + 1][0]) i++; const a = K[i], b = K[i + 1]; const k = eio(seg(p, a[0], b[0])); return [1, 2, 3, 4].map((j) => lerp(a[j], b[j], k)); };
  let st = 0, visible = false, t = 0, mx = 0, my = 0, shake = 0, lastLand = false;
  cv.parentElement.addEventListener('pointermove', (e) => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
  const v3 = new THREE.Vector3();

  function render() {
    t += .016;
    const p = st;
    const s1 = seg(p, .02, .13), s2 = seg(p, .14, .25), s3 = seg(p, .26, .36), s4 = seg(p, .37, .5), s5 = seg(p, .51, .64), s6 = seg(p, .65, .75), sx = seg(p, .77, .9), sz = seg(p, .9, .96);
    // caméra
    const [ang, hy, dist, tx] = camAt(p);
    const narrow = cam.aspect < .8 ? 2.05 : cam.aspect < 1 ? 1.6 : cam.aspect < 1.3 ? 1.2 : 1;
    const dd = dist * narrow;
    const off = cam.aspect > 1.2 ? -1.3 : 0;
    cam.position.set(Math.sin(ang + mx * .15) * dd + off, hy * narrow + my * .4, Math.cos(ang + mx * .15) * dd);
    const sk = shake * .06; cam.position.x += (Math.random() - .5) * sk; cam.position.y += (Math.random() - .5) * sk;
    cam.lookAt(tx + off, -.1, 0); shake *= .9;
    // 1 · meulage + étincelles
    grinder.visible = s1 > 0 && s1 < 1;
    const gp = s1 * 3.999, row = Math.floor(gp);
    grinder.position.set(((row % 2 ? 1 - gp % 1 : gp % 1) - .5) * (W - 1.6), .08, (row / 3 - .45) * (D - 1.6));
    disc.rotation.y = t * 40;
    conMat.color.copy(lin('#ffffff')).lerp(lin('#d6d3cc'), s1);
    for (let i = 0; i < SPN; i++) {
      if (spLife[i] <= 0 && grinder.visible) { spLife[i] = .4 + Math.random() * .5; const a = Math.random() * 6.28;
        spPos[i * 3] = grinder.position.x + Math.cos(a) * .62; spPos[i * 3 + 1] = .05; spPos[i * 3 + 2] = grinder.position.z + Math.sin(a) * .62;
        spVel[i * 3] = Math.cos(a) * (1 + Math.random() * 3); spVel[i * 3 + 1] = 1 + Math.random() * 2.5; spVel[i * 3 + 2] = Math.sin(a) * (1 + Math.random() * 3); }
      if (spLife[i] > 0) { spLife[i] -= .016; spVel[i * 3 + 1] -= .16; spPos[i * 3] += spVel[i * 3] * .016; spPos[i * 3 + 1] = Math.max(0, spPos[i * 3 + 1] + spVel[i * 3 + 1] * .016); spPos[i * 3 + 2] += spVel[i * 3 + 2] * .016; }
      else spPos[i * 3 + 1] = -50;
    }
    spGeo.attributes.position.needsUpdate = true; sparks.visible = s1 > 0 && s1 < 1.01;
    // 2 · fissures : rougeoient puis disparaissent
    const gl2 = Math.sin(Math.min(s2 * 1.3, 1) * Math.PI);
    crackMat.color.copy(lin('#120f0c')).lerp(lin('#ff6b1a'), gl2).lerp(lin('#bdb8ae'), s2 > .55 ? (s2 - .55) / .45 : 0);
    crackMat.opacity = s2 > .55 ? 1 - (s2 - .55) / .45 : 1;
    crack.visible = crackMat.opacity > .01;
    // 3 · remontée
    cove.visible = s3 > 0; cove.scale.y = Math.max(.001, eo(s3));
    // 4 · coulée au rouleau
    base.visible = s4 > 0; base.scale.x = Math.max(.001, eo(s4));
    const wx = -W / 2 + W * eo(s4);
    wave.visible = roller.visible = s4 > 0 && s4 < 1; wave.position.x = wx; roller.position.x = wx + .25; rCyl.rotation.y = -s4 * 30;
    // 5 · flocons lancés en arc
    fl.visible = s5 > 0;
    if (s5 > 0) {
      for (let i = 0; i < FN; i++) {
        const f = F[i]; const k = gsap.utils.clamp(0, 1, s5 * 1.7 - f.d * .7); const e = eo(k);
        dm.position.set(f.x + f.sx * (1 - e), .11 + (1 - e) * (3.2 + f.sx * .3) - Math.sin(e * Math.PI) * 0, f.z);
        dm.rotation.set(f.tilt + (1 - e) * f.sp, f.r + (1 - e) * f.sp, (1 - e) * f.sp * .5);
        dm.scale.setScalar(k > 0 ? f.s : .0001); dm.updateMatrix(); fl.setMatrixAt(i, dm.matrix);
      }
      fl.instanceMatrix.needsUpdate = true;
    }
    // 6 · couche protectrice qui tombe et « claque »
    top.visible = shine.visible = s6 > 0;
    const drop = bounce(seg(s6, 0, .7));
    L[5].position.y = (1 - drop) * 3.2;
    L[5].rotation.z = (1 - drop) * .08;
    const landed = s6 > .4;
    if (landed && !lastLand && visible && !reduce) shake = 1; lastLand = landed;
    const gloss = eo(seg(s6, .35, 1));
    baseMat.roughness = .5 - gloss * .44; baseMat.clearcoat = gloss; flakeMat.roughness = .45 - gloss * .38; flakeMat.clearcoat = gloss;
    coveMat.clearcoat = gloss; coveMat.roughness = .55 - gloss * .48;
    shineMat.opacity = gloss * .6; shine.position.x = ((t * .3) % 2 - 1) * W * 1.1;
    sweep.intensity = gloss * 2.4; sweep.position.set(Math.sin(t * .7) * 4, 1.3, Math.cos(t * .45) * 1.6);
    // vue éclatée puis recomposition
    const ex = Math.sin(sx * Math.PI) * (1 - sz);
    L[2].position.y = ex * .55; L[3].position.y = ex * 1.1; L[4].position.y = ex * 1.65; L[5].position.y += ex * 2.2;
    L[2].position.z = ex * .2;
    root.rotation.y = Math.sin(t * .25) * .03;
    rim.intensity = 3.2 + ex * 2;
    rd.render(sc, cam);
    // étiquettes
    const cur = Math.min(5, Math.floor(seg(p, .0, .765) * 6));
    lbls.forEach((o) => {
      const on = sx > .15 && sx < .9 ? 1 : (o.i === cur && p < .76 ? 1 : 0);
      v3.copy(o.p); L[o.i === 1 ? 0 : o.i].localToWorld(v3); v3.project(cam);
      const x = (v3.x * .5 + .5) * cv.clientWidth, y = (-v3.y * .5 + .5) * cv.clientHeight;
      o.e.style.transform = `translate(${x}px,${y - 14}px)`;
      o.o = (o.o || 0) + (on - (o.o || 0)) * .15; o.e.style.opacity = o.o.toFixed(3);
    });
  }
  gsap.ticker.add(() => { if (visible) render(); });
  return { set(p) { st = p; }, show(v) { visible = v; if (v) render(); } };
})();

const procNum = $('#procNum'), procK = $('#procK'), procT = $('#procT'), procP = $('#procP'), rail = $$('#procRail i');
let curStep = -1;
const setStep = (i) => {
  if (i === curStep) return; curStep = i;
  rail.forEach((r, k) => r.classList.toggle('is-on', k <= Math.min(i, 5)));
  gsap.to([procK, procT, procP], { y: -16, opacity: 0, duration: .18, stagger: .03, onComplete: () => {
    procK.textContent = i < 6 ? 'Étape 0' + (i + 1) : 'Vue éclatée'; procT.textContent = STEPS[i][0]; procP.textContent = STEPS[i][1];
    procNum.textContent = i < 6 ? '0' + (i + 1) : '1J';
    gsap.fromTo([procK, procT, procP], { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: .5, stagger: .05, ease: 'expo.out' });
  } });
};
ScrollTrigger.create({
  trigger: '#procPin', start: 'top top', end: () => '+=' + innerHeight * (mobile() ? 6 : 7), pin: true, scrub: true,
  onUpdate: (s) => {
    const p = s.progress; proc.set(p);
    setStep(p < .765 ? Math.min(5, Math.floor(p / .765 * 6)) : 6);
    const h = 7 + Math.min(p / .96, 1) * 10, mm = Math.floor((h % 1) * 4) * 15;
    $('#clockTxt').textContent = Math.floor(h) + ' h' + (mm ? String(mm).padStart(2, '0') : '');
    gsap.set('#clockBar', { scaleX: Math.min(p / .96, 1) });
    gsap.set(procNum, { yPercent: -50 - p * 20 });
  }
});
ScrollTrigger.create({ trigger: '#processus', start: 'top bottom', end: 'bottom top', onToggle: (s) => proc.show(s.isActive) });

/* ---------- avant / après : le revêtement s'applique au défilement ---------- */
const baSec = $('#avant-apres'), baFrame = $('#baFrame'), baAfter = $('#baAfter'), baEdge = $('#baEdge');
const ba = { v: 0 }; let baUser = false, sweepTO;
const setBA = () => { baAfter.style.clipPath = `inset(0 ${100 - ba.v}% 0 0)`; baEdge.style.left = ba.v + '%'; };
setBA();
const baTl = gsap.timeline({ scrollTrigger: { trigger: '#baPin', start: 'top top', end: () => '+=' + innerHeight * 1.6, pin: true, scrub: .6,
  onUpdate: (s) => { baSec.classList.add('is-sweeping'); clearTimeout(sweepTO); sweepTO = setTimeout(() => baSec.classList.remove('is-sweeping'), 160);
    baSec.classList.toggle('is-ready', s.progress > .9); } } });
baTl.fromTo(baFrame, { scale: .82, borderRadius: 60 }, { scale: 1, borderRadius: 28, duration: .3, ease: 'power2.out' })
  .fromTo(ba, { v: 0 }, { v: 100, duration: .55, ease: 'power1.inOut', onUpdate: () => { if (!baUser) setBA(); } }, .12)
  .to(ba, { v: 50, duration: .2, ease: 'power2.inOut', onUpdate: () => { if (!baUser) setBA(); } });
let baDrag = false;
const moveBA = (e) => { const r = baFrame.getBoundingClientRect(); ba.v = gsap.utils.clamp(0, 100, (e.clientX - r.left) / r.width * 100); setBA(); };
baFrame.addEventListener('pointerdown', (e) => { baDrag = baUser = true; baFrame.setPointerCapture(e.pointerId); moveBA(e); baSec.classList.add('is-ready'); });
baFrame.addEventListener('pointermove', (e) => { if (baDrag) moveBA(e); });
baFrame.addEventListener('pointerup', () => baDrag = false);
const baImg = $('#baAfterImg');
new Image().src = 'img/ba-granite.jpg';
$$('.blend').forEach((b) => b.addEventListener('click', () => {
  $$('.blend').forEach((x) => x.classList.toggle('is-on', x === b));
  gsap.to(baImg, { opacity: 0, duration: .25, onComplete: () => { baImg.src = `img/ba-${b.dataset.b}.jpg`; const done = () => gsap.to(baImg, { opacity: 1, duration: .5 }); baImg.complete ? done() : baImg.onload = done; } });
  if (ba.v < 30 || ba.v > 70) { baUser = true; gsap.to(ba, { v: 50, duration: .8, ease: 'power3.inOut', onUpdate: setBA }); }
}));

/* ---------- chiffres ---------- */
$$('.stat b').forEach((b) => {
  const n = +b.dataset.count; const o = { v: n === 0 ? 9 : 0 };
  gsap.to(o, { v: n, duration: 1.8, ease: 'expo.out', scrollTrigger: { trigger: b, start: 'top 85%' }, onUpdate: () => b.textContent = Math.round(o.v) });
});
gsap.from('.stat', { y: 60, opacity: 0, stagger: .1, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.stats', start: 'top 80%' } });

/* ---------- services : défilement horizontal ---------- */
const track = $('#servicesTrack');
const dist = () => track.scrollWidth - (innerWidth - track.getBoundingClientRect().left) + 40;
const hTween = gsap.to(track, { x: () => -Math.max(0, track.scrollWidth - innerWidth + (mobile() ? 20 : track.offsetLeft) + 40), ease: 'none',
  scrollTrigger: { trigger: '#servicesPin', start: 'top top', end: () => '+=' + track.scrollWidth * .9, pin: true, scrub: 1, invalidateOnRefresh: true,
    onUpdate: (s) => { gsap.set('#servicesBar', { scaleX: s.progress }); } } });
const cards = $$('.card');
let lastTilt = 0;
gsap.ticker.add(() => {
  if (mobile() || reduce) return;
  const v = gsap.utils.clamp(-5, 5, scrollVel * .25);
  if (Math.abs(v - lastTilt) < .02) return; lastTilt = v;
  cards.forEach((c) => gsap.to(c, { rotate: v * .4, skewX: -v * .3, duration: .5, overwrite: 'auto' }));
});
cards.forEach((c) => gsap.to($('img', c), { xPercent: 8, ease: 'none',
  scrollTrigger: { trigger: c, containerAnimation: hTween, start: 'left right', end: 'right left', scrub: true } }));

/* ---------- écriture manuscrite au défilement ---------- */
const writers = {};
fetch('script.json').then((r) => r.json()).then((data) => {
  $$('.script').forEach((el) => {
    const d = data[el.dataset.w]; if (!d) return;
    el.innerHTML = `<svg viewBox="${d.vb.join(' ')}" preserveAspectRatio="xMinYMid meet" aria-hidden="true">${d.g.map((p) => `<path d="${p}"/>`).join('')}</svg>`;
    const paths = $$('path', el);
    paths.forEach((p) => { const l = p.getTotalLength(); p.style.strokeDasharray = l; p.style.strokeDashoffset = l; p._l = l; });
    const tl = gsap.timeline({ paused: true });
    let at = 0;
    paths.forEach((p) => { const dur = Math.max(.12, p._l / 900); tl.to(p, { strokeDashoffset: 0, duration: dur, ease: 'power1.inOut' }, at); at += dur * .72; });
    tl.to(paths, { fill: 'var(--acc)', duration: .6, ease: 'power2.out' }, at * .85).to(paths, { strokeWidth: 0, duration: .4 }, '<.2');
    writers[el.dataset.w] = tl;
  });
  const play = (k) => writers[k] && writers[k].play();
  ScrollTrigger.create({ trigger: '#servicesPin', start: 'top 60%', once: true, onEnter: () => play('intro') });
  ScrollTrigger.create({ trigger: '#revPin', start: 'top 30%', once: true, onEnter: () => gsap.delayedCall(1.4, () => play('rev')) });
  $$('.card').forEach((c, i) => ScrollTrigger.create({ trigger: c, containerAnimation: hTween, start: 'left 85%', once: true, onEnter: () => play('c' + (i + 1)) }));
  ScrollTrigger.refresh();
});

/* ---------- pourquoi / avis ---------- */
gsap.from('.why__col', { y: 80, opacity: 0, stagger: .15, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.why__grid', start: 'top 80%' } });
gsap.from('.why__col li', { x: -20, opacity: 0, stagger: .06, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: '.why__grid', start: 'top 70%' } });

/* ---------- avis : note qui monte, étoiles qui se remplissent, carrousel 3D ---------- */
const ring = $('#revRing'), rcs = $$('.rc', ring);
let ringR = 0;
const ringRot = { a: 40 };
const drawRing = () => rcs.forEach((c, i) => { const a = i * 60 + ringRot.a; c.style.transform = `rotateY(${a}deg) translateZ(${ringR}px)`;
  const k = Math.cos(a * Math.PI / 180); c.style.opacity = k > -.1 ? Math.min(1, (k + .1) * 2.5) : 0; c.style.zIndex = Math.round(k * 100) + 100; });
const sizeRing = () => { ringR = rcs[0].offsetWidth * (mobile() ? .78 : 1.1); drawRing(); };
sizeRing(); addEventListener('resize', sizeRing);
ring.style.transform = 'rotateX(-6deg)';
const revN = { v: 0 };
const revTl = gsap.timeline({ scrollTrigger: { trigger: '#revPin', start: 'top top', end: () => '+=' + innerHeight * 2.6, pin: true, scrub: .8 } });
revTl.to(revN, { v: 5, duration: .25, ease: 'power2.out', onUpdate: () => $('#revNum').textContent = revN.v.toFixed(1).replace('.', ',') }, 0)
  .to('#revStars b', { scaleX: 1, duration: .05, stagger: .04, ease: 'none' }, .05)
  .fromTo('#revStars i', { scale: .6 }, { scale: 1, duration: .05, stagger: .04, ease: 'back.out(3)' }, .05)
  .fromTo(ringRot, { a: 40 }, { a: -340, duration: 1, ease: 'none', onUpdate: drawRing }, 0)
  .fromTo('.rev__glow', { scale: .6, opacity: .3 }, { scale: 1.2, opacity: 1, duration: 1, ease: 'none' }, 0);

/* ---------- inspiration : rideau, parallaxe, légendes ---------- */
$$('.ig').forEach((g, i) => {
  gsap.to(g, { clipPath: 'inset(0 0 0% 0 round 22px)', duration: 1.5, ease: 'expo.inOut', delay: (i % 2) * .15,
    scrollTrigger: { trigger: g, start: 'top 88%', onEnter: () => setTimeout(() => g.classList.add('is-in'), 900) } });
  gsap.fromTo($('img', g), { yPercent: -5, scale: 1.18 }, { yPercent: 5, scale: 1.02, ease: 'none', scrollTrigger: { trigger: g, start: 'top bottom', end: 'bottom top', scrub: true } });
});

/* ---------- région ---------- */
gsap.fromTo('#regionBig', { xPercent: 10 }, { xPercent: -30, ease: 'none', scrollTrigger: { trigger: '.region', start: 'top bottom', end: 'bottom top', scrub: true } });

/* ---------- soumission : cercle qui s'ouvre ---------- */
gsap.to('#quoteBg', { clipPath: 'circle(150% at 50% 100%)', ease: 'none', scrollTrigger: { trigger: '#soumission', start: 'top 95%', end: 'top 15%', scrub: true } });
gsap.from('.form', { y: 100, rotate: 3, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.form', start: 'top 90%' } });
$$('#seg button').forEach((b) => b.addEventListener('click', () => $$('#seg button').forEach((x) => x.classList.toggle('is-on', x === b))));
const sizes = ['Simple', 'Double', 'Triple', 'Commercial'];
$('#size').addEventListener('input', (e) => $('#sizeOut').textContent = sizes[e.target.value - 1]);

addEventListener('load', () => ScrollTrigger.refresh());
})();
