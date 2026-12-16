/* Epoxy PB · Zone Garage Estrie — maquette LVO */
(() => {
gsap.registerPlugin(ScrollTrigger);
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const isTouch = matchMedia('(hover:none)').matches;
const mobile = () => innerWidth < 761;
const lin = (hex) => new THREE.Color(hex).convertSRGBToLinear();
document.body.classList.add('is-loading');

/* ---------- défilement doux ---------- */
const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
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

/* ---------- vidéo hero ---------- */
const vid = $('#heroVid');
vid.src = mobile() ? 'vid/hero-m.mp4' : 'vid/hero.mp4';
vid.play().catch(() => {});

/* ---------- chargement ---------- */
const load = { v: 0 };
const tlLoad = gsap.timeline();
tlLoad.to('.loader__logo span, .loader__logo b', { y: 0, duration: .9, ease: 'expo.out', stagger: .08 })
  .to(load, { v: 100, duration: 1.6, ease: 'power2.inOut', onUpdate: () => {
    $('#loadNum').textContent = Math.round(load.v);
    $('#loadBar').style.width = load.v + '%';
  } }, '<.1')
  .to('.loader__logo span, .loader__logo b', { y: '-110%', duration: .6, ease: 'expo.in', stagger: .05 })
  .to('#loader', { clipPath: 'inset(0 0 100% 0)', duration: .9, ease: 'expo.inOut' }, '-=.2')
  .add(() => { $('#loader').remove(); document.body.classList.remove('is-loading'); lenis.start(); intro(); }, '-=.45');
gsap.set('#loader', { clipPath: 'inset(0 0 0% 0)' });

function intro() {
  gsap.to('.hero__title .line>span', { y: 0, duration: 1.3, ease: 'expo.out', stagger: .11 });
  gsap.to('.hero .reveal-up', { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: .1, delay: .35 });
  gsap.fromTo('.hero__media video', { scale: 1.3 }, { scale: 1.08, duration: 2.6, ease: 'expo.out' });
  flakes.burst();
}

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
  $$('.magnetic').forEach((el) => {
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

/* ---------- hero : la vidéo devient une carte ---------- */
gsap.to('#heroMedia', {
  clipPath: 'inset(4% 3% 6% 3% round 32px)', ease: 'none',
  scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true }
});
gsap.to('.hero__content', { y: -120, opacity: 0, ease: 'none', scrollTrigger: { trigger: '#hero', start: '20% top', end: '80% top', scrub: true } });
gsap.set('#heroMedia', { clipPath: 'inset(0% 0% 0% 0% round 0px)' });

/* ---------- flocons 3D dans le hero (vitesse liée au défilement) ---------- */
const flakes = (() => {
  const cv = $('#flakeCanvas');
  const rd = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true });
  rd.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  rd.outputEncoding = THREE.sRGBEncoding;
  const sc = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(45, 1, .1, 100);
  cam.position.set(0, 0, 14);
  sc.add(new THREE.AmbientLight(0xffffff, .55));
  const dl = new THREE.DirectionalLight(0xffffff, 1.4); dl.position.set(3, 6, 8); sc.add(dl);
  const pl = new THREE.PointLight(0xff8a3d, 1.6, 30); pl.position.set(-4, -2, 6); sc.add(pl);
  const shape = new THREE.Shape();
  [[0, .5], [.42, .2], [.36, -.34], [-.1, -.5], [-.46, -.1], [-.3, .38]].forEach(([x, y], i) => i ? shape.lineTo(x, y) : shape.moveTo(x, y));
  const geo = new THREE.ShapeGeometry(shape);
  const mat = new THREE.MeshStandardMaterial({ roughness: .35, metalness: .25, side: THREE.DoubleSide });
  const N = mobile() ? 140 : 260;
  const mesh = new THREE.InstancedMesh(geo, mat, N); sc.add(mesh);
  const pal = ['#2c2e32', '#5a5d63', '#9a9ca0', '#d4d4d1', '#ff6b1a', '#3d4046'];
  const P = [];
  const dummy = new THREE.Object3D();
  for (let i = 0; i < N; i++) {
    P.push({ x: (Math.random() - .5) * 26, y: (Math.random() - .5) * 16, z: (Math.random() - .5) * 8, s: .12 + Math.random() * .22,
      rx: Math.random() * 6, ry: Math.random() * 6, vr: (Math.random() - .5) * .04, vy: .006 + Math.random() * .014, sw: Math.random() * 6 });
    const c = pal[i % 17 === 0 ? 4 : Math.floor(Math.random() * pal.length) % 6 === 4 ? 1 : Math.floor(Math.random() * pal.length)];
    mesh.setColorAt(i, lin(c));
  }
  let boost = 0, mx = 0, my = 0, visible = true, t = 0;
  addEventListener('pointermove', (e) => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
  function size() { const w = cv.clientWidth, h = cv.clientHeight; rd.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
  size(); addEventListener('resize', size);
  ScrollTrigger.create({ trigger: '#hero', start: 'top top', end: 'bottom top', onToggle: (s) => visible = s.isActive });
  gsap.ticker.add(() => {
    if (!visible) return;
    t += .016;
    boost += (Math.min(Math.abs(scrollVel) * .02, 1.4) - boost) * .08;
    cam.position.x += (mx * 1.6 - cam.position.x) * .05;
    cam.position.y += (-my * 1.2 - cam.position.y) * .05;
    cam.lookAt(0, 0, 0);
    for (let i = 0; i < N; i++) {
      const p = P[i];
      p.y -= p.vy * (1 + boost * 9);
      p.rx += p.vr * (1 + boost * 4); p.ry += p.vr * .7;
      if (p.y < -9) { p.y = 9; p.x = (Math.random() - .5) * 26; }
      dummy.position.set(p.x + Math.sin(t + p.sw) * .3, p.y, p.z);
      dummy.rotation.set(p.rx, p.ry, p.rx * .5);
      dummy.scale.setScalar(p.s);
      dummy.updateMatrix(); mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
    rd.render(sc, cam);
  });
  return { burst() { boost = 1.4; } };
})();

/* ---------- bande défilante ---------- */
const band = $('#bandTrack');
const bandTw = gsap.to(band, { xPercent: -50, duration: 26, ease: 'none', repeat: -1 });
gsap.ticker.add(() => {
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

/* ---------- PROCESSUS : coupe 3D du plancher, couche par couche ---------- */
const slab = (() => {
  const cv = $('#slabCanvas');
  const rd = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
  rd.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  rd.outputEncoding = THREE.sRGBEncoding;
  rd.toneMapping = THREE.ACESFilmicToneMapping; rd.toneMappingExposure = 1.05;
  rd.shadowMap.enabled = true; rd.shadowMap.type = THREE.PCFSoftShadowMap;
  const sc = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(32, 1, .1, 100);

  // environnement : boîtes lumineuses (pour les reflets du fini lustré)
  const ec = document.createElement('canvas'); ec.width = 1024; ec.height = 512;
  const g = ec.getContext('2d');
  const grd = g.createLinearGradient(0, 0, 0, 512); grd.addColorStop(0, '#3a3f46'); grd.addColorStop(.5, '#16181b'); grd.addColorStop(1, '#0b0c0e');
  g.fillStyle = grd; g.fillRect(0, 0, 1024, 512);
  g.fillStyle = '#ffffff';
  [[120, 60, 260, 26], [520, 70, 300, 22], [840, 90, 120, 18], [300, 150, 90, 12]].forEach(([x, y, w, h]) => g.fillRect(x, y, w, h));
  g.fillStyle = '#ffb07a'; g.fillRect(40, 200, 60, 40);
  const et = new THREE.CanvasTexture(ec); et.mapping = THREE.EquirectangularReflectionMapping; et.encoding = THREE.sRGBEncoding;
  const pm = new THREE.PMREMGenerator(rd);
  sc.environment = pm.fromEquirectangular(et).texture;

  sc.add(new THREE.HemisphereLight(0xdfe6ee, 0x1a1c20, .55));
  const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(4, 9, 6); key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024); Object.assign(key.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7 });
  sc.add(key);
  const sweep = new THREE.PointLight(0xffffff, 0, 9); sc.add(sweep);

  const W = 8, D = 5;
  const root = new THREE.Group(); sc.add(root);

  // béton : texture procédurale (grain, taches, fissures)
  const tc = document.createElement('canvas'); tc.width = tc.height = 1024;
  const tg = tc.getContext('2d');
  tg.fillStyle = '#8f8b84'; tg.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 26000; i++) { const v = 110 + Math.random() * 70 | 0; tg.fillStyle = `rgba(${v},${v - 4},${v - 10},.5)`; tg.fillRect(Math.random() * 1024, Math.random() * 1024, 2, 2); }
  for (let i = 0; i < 14; i++) { const x = Math.random() * 1024, y = Math.random() * 1024, r = 40 + Math.random() * 120;
    const rg = tg.createRadialGradient(x, y, 0, x, y, r); rg.addColorStop(0, 'rgba(40,34,28,.55)'); rg.addColorStop(1, 'rgba(40,34,28,0)'); tg.fillStyle = rg; tg.fillRect(x - r, y - r, r * 2, r * 2); }
  const sc2 = document.createElement('canvas'); sc2.width = 512; sc2.height = 128;
  const sg = sc2.getContext('2d'); sg.fillStyle = '#9a968f'; sg.fillRect(0, 0, 512, 128);
  for (let i = 0; i < 9000; i++) { const v = 105 + Math.random() * 80 | 0; sg.fillStyle = `rgba(${v},${v - 3},${v - 8},.55)`; sg.fillRect(Math.random() * 512, Math.random() * 128, 1.5, 1.5); }
  for (let i = 0; i < 160; i++) { sg.fillStyle = 'rgba(60,56,50,.5)'; sg.beginPath(); sg.arc(Math.random() * 512, Math.random() * 128, 1 + Math.random() * 2.5, 0, 7); sg.fill(); }
  const conTex = new THREE.CanvasTexture(tc); conTex.encoding = THREE.sRGBEncoding;
  const sideTex = new THREE.CanvasTexture(sc2); sideTex.encoding = THREE.sRGBEncoding;
  const conMat = new THREE.MeshStandardMaterial({ map: conTex, roughness: .95, metalness: 0 });
  const slabMesh = new THREE.Mesh(new THREE.BoxGeometry(W, .9, D), [
    new THREE.MeshStandardMaterial({ map: sideTex, roughness: .95, color: lin('#a8a49c') }),
    new THREE.MeshStandardMaterial({ map: sideTex, roughness: .95, color: lin('#a8a49c') }),
    conMat, conMat,
    new THREE.MeshStandardMaterial({ map: sideTex, roughness: .95, color: lin('#b9b5ad') }),
    new THREE.MeshStandardMaterial({ map: sideTex, roughness: .95, color: lin('#a8a49c') })
  ]);
  slabMesh.position.y = -.45; slabMesh.receiveShadow = true; root.add(slabMesh);

  // fissures (calque transparent)
  const cc = document.createElement('canvas'); cc.width = cc.height = 1024;
  const cg = cc.getContext('2d'); cg.strokeStyle = '#fff'; cg.lineCap = 'round';
  [[80, 300, 7], [600, 80, 6], [300, 900, 5]].forEach(([x, y, n]) => {
    cg.lineWidth = 7; cg.beginPath(); cg.moveTo(x, y);
    let cx = x, cy = y; for (let i = 0; i < n * 3; i++) { cx += 20 + Math.random() * 40; cy += (Math.random() - .45) * 60; cg.lineTo(cx, cy); cg.lineWidth = 3 + Math.random() * 4; }
    cg.stroke();
  });
  const crackTex = new THREE.CanvasTexture(cc);
  const crackMat = new THREE.MeshBasicMaterial({ color: lin('#141210'), alphaMap: crackTex, transparent: true, depthWrite: false });
  const crack = new THREE.Mesh(new THREE.PlaneGeometry(W, D), crackMat);
  crack.rotation.x = -Math.PI / 2; crack.position.y = .003; root.add(crack);

  // meuleuse (étape 1)
  const grinder = new THREE.Group();
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(.55, .55, .18, 40), new THREE.MeshStandardMaterial({ color: lin('#ff6b1a'), roughness: .4, metalness: .3 }));
  const hood = new THREE.Mesh(new THREE.CylinderGeometry(.62, .62, .1, 40), new THREE.MeshStandardMaterial({ color: lin('#202226'), roughness: .5 }));
  hood.position.y = .14;
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, 1.6, 10), new THREE.MeshStandardMaterial({ color: lin('#2a2c30') }));
  handle.position.set(0, .8, .6); handle.rotation.x = -.7;
  grinder.add(disc, hood, handle); grinder.position.y = .1; grinder.traverse((o) => o.castShadow = true); root.add(grinder);

  // mur du fond + remontée sur le mur (étape 3)
  const wall = new THREE.Mesh(new THREE.BoxGeometry(W, 1.3, .25), new THREE.MeshStandardMaterial({ color: lin('#8e8b86'), roughness: .9 }));
  wall.position.set(0, .65, -D / 2 - .125); wall.receiveShadow = true; root.add(wall);
  const BASE = '#3a3d42';
  const coveMat = new THREE.MeshPhysicalMaterial({ color: lin(BASE), roughness: .6, clearcoat: 0, clearcoatRoughness: .08 });
  const cove = new THREE.Mesh(new THREE.BoxGeometry(W, .35, .03), coveMat);
  cove.geometry.translate(0, .175, 0); cove.position.set(0, 0, -D / 2 + .015); root.add(cove);

  // couche de base polyurée (étape 4) : coulée d'un côté à l'autre
  const baseMat = new THREE.MeshPhysicalMaterial({ color: lin(BASE), roughness: .55, metalness: 0, clearcoat: 0, clearcoatRoughness: .06 });
  const base = new THREE.Mesh(new THREE.BoxGeometry(W, .09, D), baseMat);
  base.geometry.translate(W / 2, .045, 0); base.position.x = -W / 2; base.receiveShadow = true; base.castShadow = true; root.add(base);
  const pourEdge = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, D, 16), new THREE.MeshPhysicalMaterial({ color: lin('#4a4e54'), roughness: .2, clearcoat: 1 }));
  pourEdge.rotation.x = Math.PI / 2; pourEdge.position.y = .06; root.add(pourEdge);

  // flocons (étape 5)
  const fs = new THREE.Shape();
  [[0, .5], [.45, .15], [.3, -.4], [-.2, -.45], [-.48, .05]].forEach(([x, y], i) => i ? fs.lineTo(x, y) : fs.moveTo(x, y));
  const fg = new THREE.ShapeGeometry(fs); fg.rotateX(-Math.PI / 2);
  const flakeMat = new THREE.MeshPhysicalMaterial({ roughness: .5, clearcoat: 0, clearcoatRoughness: .06, side: THREE.DoubleSide });
  const FN = mobile() ? 1400 : 2600;
  const fl = new THREE.InstancedMesh(fg, flakeMat, FN); root.add(fl);
  const fpal = ['#1f2023', '#6c6f75', '#a3a5a9', '#d8d8d5', '#4a4d53'];
  const F = [];
  for (let i = 0; i < FN; i++) {
    const x = (Math.random() - .5) * (W - .1), z = (Math.random() - .5) * (D - .1);
    F.push({ x, z, s: .06 + Math.random() * .07, r: Math.random() * 6, d: Math.random(), tilt: (Math.random() - .5) * 5 });
    fl.setColorAt(i, lin(fpal[Math.floor(Math.random() * fpal.length)]));
  }
  const dm = new THREE.Object3D();

  // couche protectrice (étape 6)
  const topMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0, roughness: .02, metalness: 0, clearcoat: 1, clearcoatRoughness: .02, transmission: 0 });
  const top = new THREE.Mesh(new THREE.BoxGeometry(W, .05, D), topMat);
  top.position.y = .115; root.add(top);
  // reflet qui glisse sur le fini lustré
  const shc = document.createElement('canvas'); shc.width = 256; shc.height = 16;
  const shg = shc.getContext('2d'); const sgr = shg.createLinearGradient(0, 0, 256, 0);
  sgr.addColorStop(0, 'rgba(255,255,255,0)'); sgr.addColorStop(.45, 'rgba(255,255,255,.0)'); sgr.addColorStop(.5, 'rgba(255,255,255,.9)'); sgr.addColorStop(.56, 'rgba(255,255,255,.15)'); sgr.addColorStop(.62, 'rgba(255,255,255,.5)'); sgr.addColorStop(.66, 'rgba(255,255,255,0)'); sgr.addColorStop(1, 'rgba(255,255,255,0)');
  shg.fillStyle = sgr; shg.fillRect(0, 0, 256, 16);
  const shineMat = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(shc), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
  const shine = new THREE.Mesh(new THREE.PlaneGeometry(W * 2, D), shineMat);
  shine.rotation.x = -Math.PI / 2; shine.position.y = .145; root.add(shine);
  const clipW = [new THREE.Plane(new THREE.Vector3(1, 0, 0), W / 2), new THREE.Plane(new THREE.Vector3(-1, 0, 0), W / 2)];
  shineMat.clippingPlanes = clipW; rd.localClippingEnabled = true;

  // petite étiquette d'épaisseur : lignes de calques sur la face avant
  function size() { const w = cv.clientWidth, h = cv.clientHeight; rd.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
  size(); addEventListener('resize', size);

  const st = { p: 0 }; let visible = false, t = 0, mx = 0, my = 0;
  cv.parentElement.addEventListener('pointermove', (e) => { const r = cv.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width - .5; my = (e.clientY - r.top) / r.height - .5; });
  const seg = (p, a, b) => gsap.utils.clamp(0, 1, (p - a) / (b - a));
  const ease = (x) => 1 - Math.pow(1 - x, 3);

  function render() {
    t += .016;
    const p = st.p;
    const s1 = seg(p, 0, .16), s2 = seg(p, .16, .32), s3 = seg(p, .32, .48), s4 = seg(p, .48, .64), s5 = seg(p, .64, .82), s6 = seg(p, .82, .97);
    // caméra : légère orbite
    const ang = -.55 + p * .9 + mx * .25;
    const asp = Math.max(.6, Math.min(1.4, cam.aspect));
    const dist = 15.5 / asp - p * 1.4;
    cam.position.set(Math.sin(ang) * dist, dist * .62 + my * 1.2 - p * .6, Math.cos(ang) * dist);
    cam.lookAt(0, -.15, .2);
    // 1 meulage
    grinder.visible = s1 > 0 && s1 < 1;
    const gp = s1 * 4; const row = Math.floor(gp);
    grinder.position.x = ((row % 2 ? 1 - (gp % 1) : gp % 1) - .5) * (W - 1.4);
    grinder.position.z = (row / 3 - .5) * (D - 1.4);
    disc.rotation.y = t * 30; hood.rotation.y = 0;
    conMat.color.copy(lin('#ffffff')).lerp(lin('#d9d6cf'), s1);
    // 2 fissures : orange puis comblées
    crack.visible = s4 < .02;
    const glow = Math.sin(Math.min(s2, 1) * Math.PI);
    crackMat.color.copy(lin('#141210')).lerp(lin('#ff6b1a'), glow).lerp(lin('#bdb8ae'), s2 > .5 ? (s2 - .5) * 2 : 0);
    crackMat.opacity = 1 - (s2 > .5 ? (s2 - .5) * 1.6 : 0);
    // 3 remontée sur le mur
    cove.scale.y = Math.max(.001, ease(s3)); cove.visible = s3 > 0;
    // 4 coulée
    base.visible = s4 > 0; base.scale.x = Math.max(.001, ease(s4));
    pourEdge.visible = s4 > 0 && s4 < 1; pourEdge.position.x = -W / 2 + W * ease(s4);
    // 5 flocons
    fl.visible = s5 > 0;
    if (s5 > 0) {
      for (let i = 0; i < FN; i++) {
        const f = F[i];
        const k = gsap.utils.clamp(0, 1, (s5 * 1.6 - f.d * .6));
        const e = ease(k);
        dm.position.set(f.x, .095 + (1 - e) * (4 + f.d * 3), f.z);
        dm.rotation.set(f.tilt * (1 - e), f.r + (1 - e) * 4, f.tilt * .6 * (1 - e));
        dm.scale.setScalar(k > 0 ? f.s : .0001);
        dm.updateMatrix(); fl.setMatrixAt(i, dm.matrix);
      }
      fl.instanceMatrix.needsUpdate = true;
    }
    // 6 couche protectrice : tout devient lustré
    topMat.opacity = s6 * .22;
    top.visible = s6 > 0;
    const gloss = ease(s6);
    baseMat.roughness = .55 - gloss * .45; baseMat.clearcoat = gloss;
    flakeMat.roughness = .5 - gloss * .4; flakeMat.clearcoat = gloss;
    coveMat.clearcoat = gloss; coveMat.roughness = .6 - gloss * .5;
    sweep.intensity = gloss * 2.2;
    shineMat.opacity = gloss * .55;
    shine.position.x = ((t * .35) % 2 - 1) * W * 1.1 + (p - .9) * 10;
    sweep.position.set(Math.sin(t * .8) * 4.5, 1.4, Math.cos(t * .5) * 1.8);
    root.rotation.y = Math.sin(t * .3) * .02;
    rd.render(sc, cam);
  }

  gsap.ticker.add(() => { if (visible) render(); });
  return {
    set(p) { st.p = p; },
    show(v) { visible = v; if (v) render(); }
  };
})();

const stepsEl = $$('#steps li');
const clockFill = $('#clockFill'), clockTxt = $('#clockTxt'), layerNum = $('#layerNum');
let curStep = -1;
ScrollTrigger.create({
  trigger: '#processPin', start: 'top top', end: () => '+=' + innerHeight * (mobile() ? 4 : 5), pin: true, scrub: true,
  onToggle: (s) => slab.show(s.isActive || s.progress > 0 && s.progress < 1),
  onUpdate: (s) => {
    const p = s.progress; slab.set(p);
    const i = Math.min(5, Math.floor(p / .1666));
    if (i !== curStep) {
      curStep = i; stepsEl.forEach((li, k) => li.classList.toggle('is-on', k === i));
      layerNum.textContent = '0' + (i + 1);
    }
    clockFill.style.strokeDashoffset = 327 * (1 - p);
    const h = 7 + p * 10, mm = Math.floor((h % 1) * 4) * 15; clockTxt.textContent = Math.floor(h) + ' h' + (mm ? String(mm).padStart(2, '0') : '');
  }
});
ScrollTrigger.create({ trigger: '#processus', start: 'top bottom', end: 'bottom top', onToggle: (s) => slab.show(s.isActive) });

/* ---------- avant / après ---------- */
const baWrap = $('#baWrap'), baAfter = $('#baAfter'), baHandle = $('#baHandle');
const ba = { v: 50 };
const setBA = () => { baAfter.style.clipPath = `inset(0 0 0 ${ba.v}%)`; baHandle.style.left = ba.v + '%'; };
let dragging = false;
const moveBA = (e) => { const r = baWrap.getBoundingClientRect(); gsap.killTweensOf(ba); ba.v = gsap.utils.clamp(0, 100, (e.clientX - r.left) / r.width * 100); setBA(); };
baWrap.addEventListener('pointerdown', (e) => { dragging = true; baWrap.setPointerCapture(e.pointerId); moveBA(e); });
baWrap.addEventListener('pointermove', (e) => { if (dragging || (!isTouch && e.buttons === 0 && false)) moveBA(e); });
baWrap.addEventListener('pointerup', () => dragging = false);
ScrollTrigger.create({ trigger: baWrap, start: 'top 70%', once: true, onEnter: () => {
  gsap.timeline().to(ba, { v: 88, duration: 1.1, ease: 'power3.inOut', onUpdate: setBA })
    .to(ba, { v: 14, duration: 1.4, ease: 'power3.inOut', onUpdate: setBA })
    .to(ba, { v: 50, duration: 1, ease: 'power3.inOut', onUpdate: setBA });
} });
gsap.from(baWrap, { clipPath: 'inset(12% 12% 12% 12% round 60px)', ease: 'none', scrollTrigger: { trigger: baWrap, start: 'top bottom', end: 'top 35%', scrub: true } });
const baImg = $('#baAfterImg');
['granite', 'tuxedo', 'nordique'].forEach((n) => { const i = new Image(); i.src = `img/apres-${n}.jpg`; });
$$('.blend').forEach((b) => b.addEventListener('click', () => {
  $$('.blend').forEach((x) => x.classList.toggle('is-on', x === b));
  gsap.to(baImg, { opacity: 0, duration: .25, onComplete: () => {
    baImg.src = `img/apres-${b.dataset.b}.jpg`;
    const done = () => gsap.to(baImg, { opacity: 1, duration: .45 });
    baImg.complete ? done() : baImg.onload = done;
  } });
  if (ba.v > 70) gsap.to(ba, { v: 35, duration: .8, ease: 'power3.inOut', onUpdate: setBA });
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
gsap.ticker.add(() => {
  if (mobile()) return;
  const v = gsap.utils.clamp(-5, 5, scrollVel * .25);
  cards.forEach((c) => gsap.to(c, { rotate: v * .4, skewX: -v * .3, duration: .5, overwrite: 'auto' }));
});
cards.forEach((c) => gsap.to($('img', c), { xPercent: 8, ease: 'none',
  scrollTrigger: { trigger: c, containerAnimation: hTween, start: 'left right', end: 'right left', scrub: true } }));

/* ---------- pourquoi / avis ---------- */
gsap.from('.why__col', { y: 80, opacity: 0, stagger: .15, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.why__grid', start: 'top 80%' } });
gsap.from('.why__col li', { x: -20, opacity: 0, stagger: .06, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: '.why__grid', start: 'top 70%' } });
gsap.from('.reviews__score b', { scale: .6, opacity: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: '.reviews', start: 'top 75%' } });
gsap.from('.review', { y: 50, opacity: 0, stagger: .15, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.reviews', start: 'top 70%' } });

/* ---------- galerie : rideau + parallaxe ---------- */
$$('.g').forEach((g, i) => {
  gsap.to(g, { clipPath: 'inset(0% 0 0 0 round 20px)', duration: 1.4, ease: 'expo.inOut', delay: (i % 3) * .12, scrollTrigger: { trigger: g, start: 'top 88%' } });
  gsap.fromTo($('img', g), { yPercent: -6, scale: 1.2 }, { yPercent: 6, scale: 1, ease: 'none', scrollTrigger: { trigger: g, start: 'top bottom', end: 'bottom top', scrub: true } });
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
