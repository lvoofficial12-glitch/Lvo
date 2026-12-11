// LVO — scènes 3D des maquettes v6 (électriciens)
// Trois variantes : "panneau" (panneau électrique qui s'ouvre), "maison" (maison filaire
// dont les circuits s'allument), "ampoule" (ampoule à filament qui suit le curseur).
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

const pulseVS = `
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`;
const pulseFS = `
uniform float uTime; uniform vec3 uBase; uniform vec3 uGlow; uniform float uPower; uniform float uSpeed; uniform float uOffset;
varying vec2 vUv;
void main(){
  float x = fract(vUv.x * 2.0 - uTime * uSpeed + uOffset);
  float p = smoothstep(0.0, 0.05, x) * (1.0 - smoothstep(0.05, 0.22, x));
  float x2 = fract(vUv.x * 2.0 - uTime * uSpeed * 0.63 + uOffset + 0.5);
  float p2 = smoothstep(0.0, 0.03, x2) * (1.0 - smoothstep(0.03, 0.1, x2)) * 0.6;
  float rim = 0.55 + 0.45 * sin(vUv.y * 6.2831);
  vec3 c = uBase * rim + uGlow * (p + p2) * uPower * 3.0;
  gl_FragColor = vec4(c, 1.0);
}`;

function pulseMat(base, glow, speed, offset) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 }, uBase: { value: new THREE.Color(base) }, uGlow: { value: new THREE.Color(glow) },
      uPower: { value: 0 }, uSpeed: { value: speed }, uOffset: { value: offset }
    },
    vertexShader: pulseVS, fragmentShader: pulseFS
  });
}

function sparks(n, spread, color) {
  const g = new THREE.BufferGeometry();
  const pos = new Float32Array(n * 3), sp = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    pos[i * 3] = (Math.random() - .5) * spread; pos[i * 3 + 1] = (Math.random() - .5) * spread * .7; pos[i * 3 + 2] = (Math.random() - .5) * spread * .6;
    sp[i] = .2 + Math.random();
  }
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.userData.sp = sp;
  const m = new THREE.PointsMaterial({ color, size: .035, transparent: true, opacity: .75, depthWrite: false, blending: THREE.AdditiveBlending });
  const p = new THREE.Points(g, m);
  p.userData.tick = (dt) => {
    const a = g.attributes.position.array;
    for (let i = 0; i < n; i++) {
      a[i * 3 + 1] += dt * sp[i] * .25;
      if (a[i * 3 + 1] > spread * .35) a[i * 3 + 1] = -spread * .35;
    }
    g.attributes.position.needsUpdate = true;
  };
  return p;
}

/* ---------- PANNEAU ---------- */
function buildPanel(S, ac, ac2) {
  const root = new THREE.Group();
  const steel = new THREE.MeshStandardMaterial({ color: 0x8d9298, metalness: .75, roughness: .38 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x1a1c20, metalness: .3, roughness: .7 });
  const plastic = new THREE.MeshStandardMaterial({ color: 0x24262b, metalness: .05, roughness: .55 });
  const white = new THREE.MeshStandardMaterial({ color: 0xe9e6df, metalness: 0, roughness: .5 });
  const copper = new THREE.MeshStandardMaterial({ color: 0xb87333, metalness: .9, roughness: .3 });

  const W = 2.1, H = 3.1, D = .5;
  // caisson (5 faces)
  const back = new THREE.Mesh(new THREE.BoxGeometry(W, H, .05), dark); back.position.z = -D / 2; root.add(back);
  const sideG = new THREE.BoxGeometry(.05, H, D);
  [-1, 1].forEach(s => { const m = new THREE.Mesh(sideG, steel); m.position.x = s * W / 2; root.add(m); });
  const topG = new THREE.BoxGeometry(W, .05, D);
  [-1, 1].forEach(s => { const m = new THREE.Mesh(topG, steel); m.position.y = s * H / 2; root.add(m); });
  // barres de cuivre
  [-.12, .12].forEach(x => { const b = new THREE.Mesh(new THREE.BoxGeometry(.06, H * .72, .03), copper); b.position.set(x, -.1, -D / 2 + .08); root.add(b); });
  // disjoncteur principal
  const main = new THREE.Group();
  const mb = new THREE.Mesh(new THREE.BoxGeometry(.9, .42, .22), plastic); main.add(mb);
  const ml = new THREE.Mesh(new THREE.BoxGeometry(.5, .09, .12), white); ml.position.z = .14; main.add(ml);
  main.position.set(0, H / 2 - .45, -.05); root.add(main);
  // disjoncteurs
  const breakers = [];
  const rows = 9;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < 2; c++) {
      const g = new THREE.Group();
      const body = new THREE.Mesh(new THREE.BoxGeometry(.62, .2, .2), plastic); g.add(body);
      const pivot = new THREE.Group(); pivot.position.set(c ? -.1 : .1, 0, .1);
      const lever = new THREE.Mesh(new THREE.BoxGeometry(.18, .07, .12), white); lever.position.z = .05; pivot.add(lever);
      pivot.rotation.y = c ? .55 : -.55; g.add(pivot);
      const ledM = new THREE.MeshBasicMaterial({ color: 0x222222 });
      const led = new THREE.Mesh(new THREE.SphereGeometry(.022, 10, 10), ledM); led.position.set(c ? .2 : -.2, 0, .11); g.add(led);
      g.position.set(c ? .5 : -.5, H / 2 - .95 - r * .25, -.07);
      root.add(g);
      breakers.push({ pivot, ledM, c, on: 0, delay: .35 + (r * 2 + c) * .07 });
    }
  }
  // porte sur charnière
  const hinge = new THREE.Group(); hinge.position.set(-W / 2, 0, D / 2);
  const doorM = new THREE.MeshStandardMaterial({ color: 0x9aa0a6, metalness: .7, roughness: .33 });
  const door = new THREE.Mesh(new THREE.BoxGeometry(W, H, .04), doorM); door.position.x = W / 2; hinge.add(door);
  const handle = new THREE.Mesh(new THREE.BoxGeometry(.06, .3, .06), dark); handle.position.set(W - .18, 0, .05); hinge.add(handle);
  const label = new THREE.Mesh(new THREE.PlaneGeometry(.7, .22), new THREE.MeshBasicMaterial({ color: new THREE.Color(ac) }));
  label.position.set(W / 2, H / 2 - .35, .025); hinge.add(label);
  // grille de ventilation sur la porte
  for (let i = 0; i < 6; i++) { const v = new THREE.Mesh(new THREE.BoxGeometry(.9, .03, .01), dark); v.position.set(W / 2, -H / 2 + .35 + i * .08, .025); hinge.add(v); }
  root.add(hinge);
  // lumière intérieure
  const inner = new THREE.PointLight(new THREE.Color(ac2), 0, 4, 2); inner.position.set(0, 0, .2); root.add(inner);
  // câbles qui sortent par le haut
  const cables = [];
  const N = 6;
  for (let i = 0; i < N; i++) {
    const x0 = -.55 + i * .22;
    const pts = [
      new THREE.Vector3(x0, H / 2 - .1, -.1),
      new THREE.Vector3(x0, H / 2 + .5, -.15),
      new THREE.Vector3(x0 * 2.2 + (i % 2 ? .6 : -.6), H / 2 + 1.6, -.6 - i * .12),
      new THREE.Vector3(x0 * 5 + (i - 2.5) * 1.6, H / 2 + 3.4, -1.6 - i * .3)
    ];
    const curve = new THREE.CatmullRomCurve3(pts);
    const m = pulseMat(0x15161a, ac2, .35 + i * .05, i * .17);
    const t = new THREE.Mesh(new THREE.TubeGeometry(curve, 80, .035 + (i % 3) * .008, 10, false), m);
    root.add(t); cables.push(m);
  }
  root.position.y = -.6;
  S.scene.add(root);
  S.add(sparks(120, 9, new THREE.Color(ac2)));
  S.camera.position.set(1.6, .4, 6.2);
  S.target.set(0, -.1, 0);

  let t0 = 0, openRaw = 0;
  S.update = (t, dt, k) => {
    t0 += dt;
    // intro : les disjoncteurs se ferment un à un
    breakers.forEach(b => {
      const want = t0 > b.delay ? 1 : 0; b.on += (want - b.on) * Math.min(1, dt * 10);
      b.pivot.rotation.y = (b.c ? .55 : -.55) * (1 - 2 * b.on);
      b.ledM.color.setRGB(.13 + b.on * .9 * new THREE.Color(ac).r, .13 + b.on * .9 * new THREE.Color(ac).g, .13 + b.on * .9 * new THREE.Color(ac).b);
    });
    // porte : s'ouvre à l'intro puis avec le défilement
    const wantOpen = Math.min(1, Math.max(0, (t0 - .2) / 1.2)) * .55 + k.scroll * .45;
    openRaw += (wantOpen - openRaw) * Math.min(1, dt * 4);
    hinge.rotation.y = -openRaw * 1.7;
    inner.intensity = openRaw * 3.2;
    const power = Math.min(1, Math.max(0, t0 - 1.2));
    cables.forEach(m => { m.uniforms.uTime.value = t; m.uniforms.uPower.value = power * (.8 + k.scroll * .6); });
    root.rotation.y = -.35 + k.mx * .25;
    root.rotation.x = k.my * .08;
    S.camera.position.z = 6.2 - k.scroll * 1.6;
  };
}

/* ---------- MAISON ---------- */
function buildHouse(S, ac, ac2) {
  const root = new THREE.Group();
  const lineM = new THREE.LineBasicMaterial({ color: 0x5b6270, transparent: true, opacity: .55 });
  const addEdges = (geo, pos, rot) => {
    const e = new THREE.LineSegments(new THREE.EdgesGeometry(geo), lineM);
    if (pos) e.position.copy(pos); if (rot) e.rotation.set(rot.x, rot.y, rot.z);
    root.add(e); return e;
  };
  // corps de la maison
  addEdges(new THREE.BoxGeometry(4, 2.6, 3), new THREE.Vector3(0, 1.3, 0));
  // étage
  addEdges(new THREE.BoxGeometry(4, .02, 3), new THREE.Vector3(0, 1.3, 0));
  // toit
  const roof = new THREE.BufferGeometry();
  const r = [-2, 2.6, -1.5, 2, 2.6, -1.5, 2, 2.6, 1.5, -2, 2.6, 1.5, 0, 4, -1.5, 0, 4, 1.5];
  const idx = [0, 1, 4, 3, 2, 5, 0, 4, 5, 0, 5, 3, 1, 2, 5, 1, 5, 4];
  roof.setAttribute('position', new THREE.Float32BufferAttribute(r, 3)); roof.setIndex(idx);
  root.add(new THREE.LineSegments(new THREE.EdgesGeometry(roof, 1), lineM));
  // garage
  addEdges(new THREE.BoxGeometry(2, 1.6, 2.6), new THREE.Vector3(3, .8, .2));
  // sol (grille)
  const grid = new THREE.GridHelper(14, 28, 0x2a2e36, 0x1b1e24); grid.position.y = -.01; root.add(grid);
  // pièces (fenêtres lumineuses)
  const rooms = [
    [-1.2, .65, 1.51], [0, .65, 1.51], [1.2, .65, 1.51],
    [-1.2, 1.95, 1.51], [1.2, 1.95, 1.51], [0, 3.05, 1.51], [3, .7, 1.51]
  ];
  const winGeo = new THREE.PlaneGeometry(.62, .62);
  const wins = rooms.map((p, i) => {
    const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(0x101216), transparent: true, opacity: 1 });
    const w = new THREE.Mesh(i === 6 ? new THREE.PlaneGeometry(1.4, .9) : winGeo, m); w.position.set(p[0], p[1], p[2]); root.add(w);
    return { m, lit: 0, at: 1.0 + i * .45 };
  });
  // panneau au sous-sol + circuits vers chaque pièce
  const panelPos = new THREE.Vector3(-1.7, .35, -1.2);
  const pb = new THREE.Mesh(new THREE.BoxGeometry(.35, .5, .1), new THREE.MeshBasicMaterial({ color: new THREE.Color(ac) }));
  pb.position.copy(panelPos); root.add(pb);
  const mats = [];
  rooms.forEach((p, i) => {
    const end = new THREE.Vector3(p[0], p[1], p[2] - .05);
    const mid1 = new THREE.Vector3(panelPos.x, end.y * .5 + .2, panelPos.z + .3);
    const mid2 = new THREE.Vector3(end.x, end.y, panelPos.z + .9);
    const c = new THREE.CatmullRomCurve3([panelPos.clone(), mid1, mid2, end], false, 'catmullrom', .2);
    const m = pulseMat(0x1c2027, ac2, .45, i * .13);
    root.add(new THREE.Mesh(new THREE.TubeGeometry(c, 70, .022, 8, false), m));
    mats.push(m);
  });
  // borne de recharge au garage
  const ev = new THREE.Mesh(new THREE.BoxGeometry(.25, .4, .1), new THREE.MeshBasicMaterial({ color: new THREE.Color(ac2) }));
  ev.position.set(3.9, .7, 1.2); root.add(ev);
  root.position.set(-.5, -1.6, 0);
  S.scene.add(root);
  S.add(sparks(90, 12, new THREE.Color(ac2)));
  S.camera.position.set(5.5, 3.2, 8.5); S.target.set(0, .3, 0);
  const acC = new THREE.Color(ac2), offC = new THREE.Color(0x101216);
  let t0 = 0;
  S.update = (t, dt, k) => {
    t0 += dt;
    wins.forEach(w => { const want = t0 > w.at ? 1 : 0; w.lit += (want - w.lit) * Math.min(1, dt * 3); w.m.color.copy(offC).lerp(acC, w.lit * (.75 + .25 * Math.sin(t * 2 + w.at))); });
    mats.forEach((m, i) => { m.uniforms.uTime.value = t; m.uniforms.uPower.value = Math.min(1, Math.max(0, t0 - .4 - i * .2)); });
    root.rotation.y = -.25 + k.mx * .35 + t * .02 + k.scroll * .6;
    S.camera.position.y = 3.2 + k.my * -.6 - k.scroll * .8;
    S.camera.position.z = 8.5 - k.scroll * 2;
  };
}

/* ---------- AMPOULE ---------- */
function buildBulb(S, ac, ac2) {
  const root = new THREE.Group();
  // verre
  const pts = [];
  // profil : sphère de rayon 1.05 centrée en 0, puis col qui se resserre jusqu'au culot
  const R = 1.05, yJoin = .72, rJoin = Math.sqrt(R * R - yJoin * yJoin);
  for (let i = 0; i <= 48; i++) {
    const y = -R + (yJoin + R) * i / 48;
    pts.push(new THREE.Vector2(Math.max(.001, Math.sqrt(Math.max(0, R * R - y * y))), y));
  }
  for (let i = 1; i <= 16; i++) {
    const a = i / 16, y = yJoin + a * (1.62 - yJoin);
    const e = a * a * (3 - 2 * a);
    pts.push(new THREE.Vector2(rJoin + (.43 - rJoin) * e, y));
  }
  const glassM = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { uC: { value: new THREE.Color(ac2) }, uGlow: { value: 0 } },
    vertexShader: `varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }`,
    fragmentShader: `uniform vec3 uC; uniform float uGlow; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(1.-abs(dot(vN,vV)),2.2); gl_FragColor = vec4(mix(vec3(.75,.8,.9), uC, uGlow)*(f*1.1+uGlow*.12), f*.75+uGlow*.06); }`
  });
  const glass = new THREE.Mesh(new THREE.LatheGeometry(pts, 64), glassM); root.add(glass);
  // culot
  const brass = new THREE.MeshStandardMaterial({ color: 0xb08d57, metalness: .9, roughness: .3 });
  for (let i = 0; i < 5; i++) { const t = new THREE.Mesh(new THREE.TorusGeometry(.43, .05, 10, 40), brass); t.rotation.x = Math.PI / 2; t.position.y = 1.62 + i * .11; root.add(t); }
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, .55, 40, 1, true), brass); cap.position.y = 1.83; root.add(cap);
  // fil de suspension
  const cord = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, 8, 8), new THREE.MeshStandardMaterial({ color: 0x111111, roughness: .8 })); cord.position.y = 6.1; root.add(cord);
  // filament : spirale tendue entre deux supports, en forme de « M » doux
  const f = [];
  for (let i = 0; i <= 260; i++) {
    const a = i / 260, x = (a - .5) * 1.0;
    const y = .12 + Math.sin(a * Math.PI) * .22 - Math.sin(a * Math.PI * 2) ** 2 * .1;
    const ph = a * Math.PI * 2 * 22;
    f.push(new THREE.Vector3(x, y + Math.sin(ph) * .025, Math.cos(ph) * .025));
  }
  const filM = new THREE.MeshBasicMaterial({ color: new THREE.Color(ac2) });
  const fil = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(f), 520, .009, 5, false), filM); root.add(fil);
  // supports du filament
  const wireM = new THREE.MeshStandardMaterial({ color: 0x777777, metalness: .8, roughness: .3 });
  [[-.5, .12], [.5, .12]].forEach(([x, y]) => {
    const c = new THREE.CatmullRomCurve3([new THREE.Vector3(x, y, 0), new THREE.Vector3(x * .5, .8, 0), new THREE.Vector3(x * .2, 1.5, 0)]);
    root.add(new THREE.Mesh(new THREE.TubeGeometry(c, 30, .008, 5, false), wireM));
  });
  const light = new THREE.PointLight(new THREE.Color(ac2), 0, 12, 1.6); light.position.y = .1; root.add(light);
  // pièce sombre : quelques objets éclairés par l'ampoule
  const floorM = new THREE.MeshStandardMaterial({ color: 0x14161a, roughness: .9 });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), floorM); floor.rotation.x = -Math.PI / 2; floor.position.y = -3.4; S.scene.add(floor);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(30, 14), floorM); wall.position.set(0, 2, -4); S.scene.add(wall);
  root.scale.setScalar(.92);
  S.scene.add(root);
  S.add(sparks(70, 8, new THREE.Color(ac2)));
  S.camera.position.set(0, .2, 6.4); S.target.set(0, .3, 0);
  const base = new THREE.Color(0x3a2a18), hot = new THREE.Color(ac2);
  let t0 = 0, glow = 0, swing = 0, vel = 0;
  S.update = (t, dt, k) => {
    t0 += dt;
    // intro : scintillement puis allumage
    let target = t0 < .5 ? 0 : t0 < 1.4 ? (Math.sin(t0 * 40) > .2 ? .9 : .1) : 1;
    target *= .55 + .45 * (1 - Math.min(1, k.dist));
    glow += (target - glow) * Math.min(1, dt * 12);
    filM.color.copy(base).lerp(hot, glow).multiplyScalar(1 + glow * 1.8);
    glassM.uniforms.uGlow.value = glow;
    light.intensity = glow * 14;
    // balancement : suit le curseur comme un pendule
    const want = k.mx * .35; vel += (want - swing) * dt * 8; vel *= .94; swing += vel * dt * 3;
    root.rotation.z = swing; root.rotation.y = Math.sin(t * .35) * .5;
    root.position.y = -.25 + k.scroll * 1.2;
    S.camera.position.z = 6.4 - k.scroll * 1.4;
  };
}

export function mount(canvas, opts) {
  const ac = opts.ac || '#ff7a1a', ac2 = opts.ac2 || '#ffc07a', bg = opts.bg || '#0b0c0e';
  const small = innerWidth < 760;
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: !small, alpha: false, powerPreference: 'high-performance' }); }
  catch (e) { canvas.classList.add('no-gl'); return null; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.4 : 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(bg);
  scene.fog = new THREE.Fog(new THREE.Color(bg), 8, 22);
  const camera = new THREE.PerspectiveCamera(small ? 48 : 38, 1, .1, 80);
  scene.add(new THREE.HemisphereLight(0xbfc8d6, 0x0b0c0e, .55));
  const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(4, 6, 5); scene.add(key);
  const rim = new THREE.DirectionalLight(new THREE.Color(ac), 1.4); rim.position.set(-5, 2, -4); scene.add(rim);
  const extras = [];
  const S = { scene, camera, target: new THREE.Vector3(), add: (o) => { scene.add(o); extras.push(o); }, update: () => { } };
  const v = opts.scene || 'panneau';
  if (v === 'maison') buildHouse(S, ac, ac2); else if (v === 'ampoule') buildBulb(S, ac, ac2); else buildPanel(S, ac, ac2);
  // décalage du sujet : texte à gauche sur ordinateur
  const shift = small ? 0 : (opts.shift == null ? 1.25 : opts.shift);
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), small ? .7 : .95, .55, .18);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
  const k = { mx: 0, my: 0, tx: 0, ty: 0, scroll: 0, dist: 1, tdist: 1 };
  function size() {
    const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight;
    renderer.setSize(w, h, false); composer.setSize(w, h);
    bloom.resolution.set(w * (small ? .4 : .5), h * (small ? .4 : .5));
    camera.aspect = w / h;
    camera.setViewOffset(w, h, -shift * w * .12, small ? h * .2 : 0, w, h);
    camera.updateProjectionMatrix();
  }
  size(); addEventListener('resize', size);
  addEventListener('pointermove', e => {
    k.tx = e.clientX / innerWidth * 2 - 1; k.ty = e.clientY / innerHeight * 2 - 1;
    const r = canvas.getBoundingClientRect();
    const cx = r.left + r.width * (small ? .5 : .62), cy = r.top + r.height * .48;
    k.tdist = Math.min(1.4, Math.hypot(e.clientX - cx, e.clientY - cy) / (Math.min(r.width, r.height) * .55));
  }, { passive: true });
  // gyroscope léger sur cellulaire
  if (small && 'DeviceOrientationEvent' in window) addEventListener('deviceorientation', e => { if (e.gamma != null) { k.tx = Math.max(-1, Math.min(1, e.gamma / 30)); k.ty = Math.max(-1, Math.min(1, (e.beta - 45) / 40)); } }, { passive: true });
  let visible = true, running = true;
  new IntersectionObserver(es => { visible = es[0].isIntersecting; }, { threshold: 0 }).observe(canvas);
  const clock = new THREE.Clock();
  let t = 0;
  const perf = { n: 0, sum: 0, done: false };
  function frame() {
    if (!running) return;
    requestAnimationFrame(frame);
    const dt = Math.min(.05, clock.getDelta());
    if (!visible || document.hidden) return;
    t += dt;
    k.mx += (k.tx - k.mx) * Math.min(1, dt * 3); k.my += (k.ty - k.my) * Math.min(1, dt * 3);
    k.dist += (k.tdist - k.dist) * Math.min(1, dt * 4);
    const h = canvas.parentElement ? canvas.parentElement.offsetHeight : innerHeight;
    k.scroll = Math.max(0, Math.min(1, scrollY / (h * .9)));
    // qualité adaptative : si l'appareil peine, on réduit la résolution puis le halo
    if (t < 4) { perf.n++; perf.sum += dt; }
    else if (!perf.done) {
      perf.done = true;
      const avg = perf.sum / Math.max(1, perf.n);
      if (avg > .03) { renderer.setPixelRatio(1); size(); }
      if (avg > .045) { bloom.enabled = false; }
    }
    S.update(t, dt, k);
    extras.forEach(o => o.userData.tick && o.userData.tick(dt));
    camera.lookAt(S.target);
    composer.render();
  }
  frame();
  // pour les captures de test
  window.__lvo3d = { renderOnce(n) { for (let i = 0; i < (n || 1); i++) { t += .033; S.update(t, .033, k); } camera.lookAt(S.target); composer.render(); }, stop() { running = false; } };
  canvas.classList.add('ready');
  return S;
}
