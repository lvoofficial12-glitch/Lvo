// LVO — The Art of Photography : appareil photo 3D procédural (Three.js).
// Aucun modèle externe : boîtier, objectif, lentilles, diaphragme et capteur sont construits ici.
// setProgress(t) : 0 = appareil posé, 0,5 = l'objectif remplit l'écran, 1 = on arrive sur le capteur.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const range = (t, a, b) => clamp((t - a) / (b - a));
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOut = (t) => 1 - Math.pow(1 - t, 3);

const FSTOPS = [16, 11, 8, 5.6, 4, 2.8, 2, 1.4];

function canvasTex(w, h, draw, srgb = true) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

// Grain de cuir (bump map)
function leather() {
  const t = canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = '#808080'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 26000; i++) {
      const v = 90 + Math.random() * 80 | 0;
      g.fillStyle = `rgb(${v},${v},${v})`;
      const r = 0.6 + Math.random() * 2.2;
      g.beginPath(); g.arc(Math.random() * w, Math.random() * h, r, 0, 6.283); g.fill();
    }
    g.filter = 'blur(1.2px)'; g.drawImage(g.canvas, 0, 0); g.filter = 'none';
  }, false);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(3, 3);
  return t;
}

// Bague striée (bague de mise au point / de zoom) : cylindre ouvert dont le rayon ondule
function ribbed(r, h, count, depth, seg = 480) {
  const g = new THREE.CylinderGeometry(r, r, h, seg, 1, true);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i);
    const a = Math.atan2(z, x);
    const s = Math.sin(a * count);
    const k = Math.pow(Math.abs(s), 0.35) * Math.sign(s) * 0.5 + 0.5;
    const f = 1 - depth * (1 - k);
    p.setX(i, x * f); p.setZ(i, z * f);
  }
  g.computeVertexNormals();
  g.rotateX(Math.PI / 2);
  return g;
}

function cyl(rt, rb, h, seg = 96, open = false) {
  const g = new THREE.CylinderGeometry(rt, rb, h, seg, 1, open);
  g.rotateX(Math.PI / 2); // axe Y → axe Z (top vers +Z)
  return g;
}

// Calotte sphérique tournée vers +Z (lentille). rCap = rayon de la lentille, bulge = flèche
function cap(rCap, bulge) {
  const R = (rCap * rCap + bulge * bulge) / (2 * bulge);
  const th = Math.asin(rCap / R);
  const g = new THREE.SphereGeometry(R, 96, 24, 0, Math.PI * 2, 0, th);
  g.rotateX(Math.PI / 2);
  g.translate(0, 0, -R * Math.cos(th)); // la base de la calotte est à z = 0
  return g;
}

export function createLens(canvas, opts = {}) {
  const mobile = !!opts.mobile;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (e) {
    return null;
  }
  if (!renderer.getContext()) return null;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.6 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(30, 1, 0.01, 80);

  // --- Studio : boîtes à lumière qui se reflètent dans le verre ---
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = new THREE.Scene();
  env.background = new THREE.Color(0x030304);
  const panel = (w, h, pos, color, k) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k), side: THREE.DoubleSide }));
    m.position.set(...pos); m.lookAt(0, 0, 0); env.add(m);
  };
  panel(5, 2.2, [-4.5, 5, 6], 0xffffff, 3.6);   // grande boîte à lumière en haut à gauche
  panel(1.1, 9, [6.5, 1, 4], 0xf4f6ff, 4.2);    // bande verticale à droite
  panel(3.4, 0.9, [3.2, -3.4, 6], 0x48d4ff, 5); // accent bleu glacier (néon LVO)
  panel(2.2, 2.2, [-6, -1, -2.5], 0xffcf9e, 2.2); // contre-jour chaud
  panel(9, 0.5, [0, 7, -3.5], 0xffffff, 3.2);   // liseré de dessus
  panel(2.5, 2.5, [5, 4, -5], 0x9fb4ff, 1.4);
  // derrière le visiteur : anneau lumineux + boîte à lumière, pour que le verre de face reflète quelque chose
  const ringL = new THREE.Mesh(new THREE.TorusGeometry(2.4, 0.16, 16, 96), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffffff).multiplyScalar(3.2) }));
  ringL.position.set(0.4, 0.8, 10); ringL.lookAt(0, 0, 0); env.add(ringL);
  panel(2.6, 1.7, [-3.2, 3.4, 8.5], 0xffffff, 2.6);
  panel(1.6, 1.0, [3.6, -1.6, 9], 0x5ad8ff, 2.4);
  const envRT = pmrem.fromScene(env, 0.03);
  scene.environment = envRT.texture;
  scene.environmentIntensity = 1;

  const key = new THREE.DirectionalLight(0xffffff, 1.4); key.position.set(-3, 5, 6); scene.add(key);
  const rim = new THREE.DirectionalLight(0x6fdcff, 1.1); rim.position.set(5, 1.5, -4); scene.add(rim);
  const top = new THREE.DirectionalLight(0xffffff, 0.6); top.position.set(0, 6, -2); scene.add(top);

  // --- Matériaux ---
  const leatherTex = leather();
  const bodyMat = new THREE.MeshPhysicalMaterial({ color: 0x121214, roughness: 0.6, metalness: 0.05, clearcoat: 0.25, clearcoatRoughness: 0.55, bumpMap: leatherTex, bumpScale: 2.2 });
  const shellMat = new THREE.MeshPhysicalMaterial({ color: 0x141416, roughness: 0.34, metalness: 0.35, clearcoat: 0.6, clearcoatRoughness: 0.25 });
  const satinMat = new THREE.MeshPhysicalMaterial({ color: 0x0d0d0f, roughness: 0.32, metalness: 0.45, clearcoat: 0.5, clearcoatRoughness: 0.3 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0a0a0b, roughness: 0.82, metalness: 0.0 });
  const silverMat = new THREE.MeshStandardMaterial({ color: 0xc9ccd2, roughness: 0.24, metalness: 1 });
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x1b1c1f, roughness: 0.4, metalness: 0.85 });
  const innerMat = new THREE.MeshStandardMaterial({ color: 0x050506, roughness: 0.92, metalness: 0.1, side: THREE.BackSide });
  // verre : couleur noire + mélange additif = seuls les reflets s'ajoutent (le verre reste lisible et profond)
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x000000, roughness: 0.03, metalness: 0.0, clearcoat: 1, clearcoatRoughness: 0.02, ior: 1.7,
    iridescence: 0.85, iridescenceIOR: 1.8, iridescenceThicknessRange: [260, 620],
    transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, envMapIntensity: 1.25, specularIntensity: 1
  });
  const glassTint = new THREE.MeshBasicMaterial({ color: 0x020308, transparent: true, opacity: 0.38, depthWrite: false });
  const innerGlass = new THREE.MeshPhysicalMaterial({
    color: 0x000000, roughness: 0.05, clearcoat: 1, ior: 1.6, iridescence: 1, iridescenceIOR: 1.6,
    iridescenceThicknessRange: [380, 900], transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, envMapIntensity: 0.8
  });
  const accentMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0x5ad8ff).multiplyScalar(1.6) });
  const sensorMat = new THREE.MeshPhysicalMaterial({ color: 0x14202b, roughness: 0.12, metalness: 0.9, iridescence: 1, iridescenceThicknessRange: [200, 700], emissive: new THREE.Color(0xf2efe9), emissiveIntensity: 0 });

  // --- Boîtier ---
  const model = new THREE.Group();
  scene.add(model);
  const LX = 0.22, LY = -0.06; // centre de l'objectif sur la face avant

  const body = new THREE.Mesh(new RoundedBoxGeometry(3.5, 2.16, 1.3, 6, 0.2), bodyMat);
  model.add(body);
  // plaque supérieure plus lisse
  const topPlate = new THREE.Mesh(new RoundedBoxGeometry(3.42, 0.32, 1.26, 4, 0.12), shellMat);
  topPlate.position.set(0, 0.98, 0); model.add(topPlate);
  // poignée (à gauche vue de face)
  const grip = new THREE.Mesh(new RoundedBoxGeometry(0.86, 2.08, 1.06, 6, 0.32), bodyMat);
  grip.position.set(-1.33, -0.03, 0.42); model.add(grip);
  // prisme
  const ps = new THREE.Shape();
  ps.moveTo(-0.78, 0); ps.lineTo(0.78, 0); ps.lineTo(0.5, 0.54); ps.lineTo(-0.5, 0.54); ps.lineTo(-0.78, 0);
  const prismGeo = new THREE.ExtrudeGeometry(ps, { depth: 0.9, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.08, bevelSegments: 5, curveSegments: 4 });
  prismGeo.translate(0, 0, -0.45);
  const prism = new THREE.Mesh(prismGeo, shellMat);
  prism.position.set(LX, 1.08, -0.02); model.add(prism);
  // logo LVO sur le prisme
  const logoTex = canvasTex(1024, 384, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    g.fillStyle = '#ffffff';
    g.font = '600 210px "Inter", "Helvetica Neue", Arial, sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    if ('letterSpacing' in g) g.letterSpacing = '38px';
    g.fillText('LVO', w / 2 + 19, h / 2 + 8);
  });
  const logo = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 0.245),
    new THREE.MeshStandardMaterial({ map: logoTex, transparent: true, metalness: 1, roughness: 0.22, color: 0xe6e8ec }));
  logo.position.set(LX, 1.36, 0.535); model.add(logo);
  // griffe porte-flash
  const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.06, 0.5), silverMat);
  shoe.position.set(LX, 1.83, -0.04); model.add(shoe);
  // molettes
  const dialL = new THREE.Mesh(ribbed(0.34, 0.2, 48, 0.05, 192), darkMetal);
  dialL.rotation.x = -Math.PI / 2; dialL.position.set(-1.0, 1.24, -0.05); model.add(dialL);
  const dialLcap = new THREE.Mesh(new THREE.CircleGeometry(0.33, 64), shellMat);
  dialLcap.rotation.x = -Math.PI / 2; dialLcap.position.set(-1.0, 1.341, -0.05); model.add(dialLcap);
  const dialR = new THREE.Mesh(ribbed(0.3, 0.16, 40, 0.06, 160), darkMetal);
  dialR.rotation.x = -Math.PI / 2; dialR.position.set(1.32, 1.22, 0.05); model.add(dialR);
  const dialRcap = new THREE.Mesh(new THREE.CircleGeometry(0.29, 64), shellMat);
  dialRcap.rotation.x = -Math.PI / 2; dialRcap.position.set(1.32, 1.301, 0.05); model.add(dialRcap);
  // déclencheur
  const shutterRing = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.035, 16, 48), silverMat);
  shutterRing.rotation.x = Math.PI / 2; shutterRing.position.set(-1.36, 1.1, 0.72); model.add(shutterRing);
  const shutter = new THREE.Mesh(cyl(0.12, 0.12, 0.08, 48), shellMat);
  shutter.rotation.x = -Math.PI / 2; shutter.position.set(-1.36, 1.12, 0.72); model.add(shutter);
  // lampe d'assistance AF + boutons avant
  const af = new THREE.Mesh(new THREE.CircleGeometry(0.075, 32), new THREE.MeshPhysicalMaterial({ color: 0x1a0d08, roughness: 0.05, clearcoat: 1 }));
  af.position.set(-0.82, 0.72, 0.656); model.add(af);
  const btn = new THREE.Mesh(cyl(0.085, 0.085, 0.06, 32), silverMat);
  btn.position.set(LX + 1.12, LY - 0.32, 0.67); model.add(btn);
  const btn2 = new THREE.Mesh(cyl(0.06, 0.06, 0.05, 32), shellMat);
  btn2.position.set(LX + 1.12, LY + 0.22, 0.665); model.add(btn2);
  // œillets de courroie
  for (const s of [-1, 1]) {
    const lug = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.025, 12, 32), silverMat);
    lug.rotation.y = Math.PI / 2; lug.position.set(s * 1.78, 0.72, 0.05); model.add(lug);
  }

  // --- Objectif (axe +Z) ---
  const lens = new THREE.Group();
  lens.position.set(LX, LY, 0);
  model.add(lens);
  const at = (mesh, z) => { mesh.position.z = z; lens.add(mesh); return mesh; };

  at(new THREE.Mesh(cyl(1.0, 1.0, 0.07, 96, true), silverMat), 0.69);              // baïonnette
  at(new THREE.Mesh(cyl(0.94, 0.97, 0.3, 96, true), satinMat), 0.87);              // base
  at(new THREE.Mesh(ribbed(0.97, 0.52, 120, 0.035), rubberMat), 1.28);   // bague de mise au point
  at(new THREE.Mesh(cyl(0.97, 0.97, 0.02, 96, true), silverMat), 1.555);
  // échelle des distances imprimée
  const scaleTex = canvasTex(2048, 96, (g, w, h) => {
    g.fillStyle = '#0d0d0f'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#e9e6df'; g.font = '500 34px Inter, Arial, sans-serif'; g.textBaseline = 'middle';
    const marks = ['∞', '10', '5', '3', '2', '1.5', '1.2', '1', '0.8', '0.6 m'];
    for (let r = 0; r < 2; r++) marks.forEach((m, i) => { const x = r * w / 2 + 60 + i * 92; g.fillText(m, x, h / 2); g.fillRect(x + 8, 8, 2, 12); });
    g.fillStyle = '#5ad8ff'; g.fillRect(0, h - 6, w, 3);
  });
  scaleTex.wrapS = THREE.RepeatWrapping;
  at(new THREE.Mesh(cyl(0.965, 0.965, 0.26, 128, true), new THREE.MeshPhysicalMaterial({ map: scaleTex, roughness: 0.35, metalness: 0.3, clearcoat: 0.5 })), 1.69);
  at(new THREE.Mesh(ribbed(1.01, 0.62, 64, 0.06), rubberMat), 2.13);    // bague de zoom
  at(new THREE.Mesh(cyl(1.06, 1.0, 0.24, 96, true), satinMat), 2.56);              // fût avant évasé
  const accent = at(new THREE.Mesh(new THREE.TorusGeometry(1.035, 0.011, 12, 160), accentMat), 2.46); // liseré néon LVO
  // bague avant + inscriptions
  const bezel = at(new THREE.Mesh(new THREE.RingGeometry(0.8, 1.06, 160), new THREE.MeshPhysicalMaterial({ color: 0x0c0c0e, roughness: 0.45, metalness: 0.4, clearcoat: 0.4 })), 2.681);
  const ringTex = canvasTex(1024, 1024, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    g.translate(w / 2, h / 2);
    g.fillStyle = '#ecebe6'; g.font = '600 30px Inter, Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    const txt = 'LVO OPTICS  ·  24–70 mm  1:1.4  ·  ⌀ 82 mm  ·  ASPH  ·  THE ART OF PHOTOGRAPHY  ·  ';
    const rad = 0.93 * 512 * (0.9 / 1.0);
    let ang = -Math.PI / 2 - 1.1;
    for (const ch of txt) {
      const cw = g.measureText(ch).width + 3;
      ang += cw / 2 / rad;
      g.save(); g.rotate(ang + Math.PI / 2); g.fillText(ch, 0, -rad); g.restore();
      ang += cw / 2 / rad;
    }
  });
  const ringText = at(new THREE.Mesh(new THREE.RingGeometry(0.8, 1.06, 160), new THREE.MeshBasicMaterial({ map: ringTex, transparent: true, depthWrite: false })), 2.683);
  // la RingGeometry mappe ses UV sur [-outer, outer] : on corrige pour que le cercle du texte tombe juste
  {
    const uv = ringText.geometry.attributes.uv, pos = ringText.geometry.attributes.position;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, pos.getX(i) / 2.12 + 0.5, pos.getY(i) / 2.12 + 0.5);
  }
  // paroi intérieure (de la bague avant jusqu'au capteur)
  at(new THREE.Mesh(cyl(0.8, 0.8, 2.5, 96, true), innerMat), 1.43);
    // chicanes intérieures : des anneaux qui défilent pendant la traversée
  const baffleMat = new THREE.MeshStandardMaterial({ color: 0x0a0a0c, roughness: 0.55, metalness: 0.6, side: THREE.DoubleSide });
  [[2.36, 0.74], [2.0, 0.7], [1.72, 0.66], [1.22, 0.6], [0.98, 0.54]].forEach(([z, r], i) => {
    at(new THREE.Mesh(new THREE.RingGeometry(r, 0.8, 96), baffleMat), z);
    at(new THREE.Mesh(new THREE.TorusGeometry(r, i % 2 ? 0.008 : 0.013, 8, 128), i % 2 ? darkMetal : silverMat), z + 0.002);
  });
  // lentilles (teinte sombre puis reflets additifs)
  const front = cap(0.8, 0.3);
  const tint = at(new THREE.Mesh(front, glassTint), 2.459); tint.renderOrder = 1;
  const glass = at(new THREE.Mesh(front, glassMat), 2.46); glass.renderOrder = 2;
  at(new THREE.Mesh(cap(0.7, 0.12), innerGlass), 2.05).renderOrder = 2;
  at(new THREE.Mesh(cap(0.65, 0.1), innerGlass), 1.78).renderOrder = 2;
  const rear = at(new THREE.Mesh(cap(0.5, 0.08), innerGlass), 1.06); rear.renderOrder = 2;

  // diaphragme : anneau dont le trou est un polygone à 9 lames
  const N = 9, IRIS_R = 0.79;
  const irisMat = new THREE.MeshStandardMaterial({ color: 0x17181b, roughness: 0.38, metalness: 0.75, side: THREE.DoubleSide });
  const iris = at(new THREE.Mesh(new THREE.BufferGeometry(), irisMat), 1.45);
  const seams = at(new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0x3a3c42 })), 1.452);
  let irisR = -1;
  function setIris(r) {
    if (Math.abs(r - irisR) < 0.0008) return;
    irisR = r;
    const rot = r * 2.2; // les lames tournent en s'ouvrant
    const outer = new THREE.Shape(); outer.absarc(0, 0, IRIS_R + 0.02, 0, Math.PI * 2, false);
    const hole = new THREE.Path();
    const vR = r / Math.cos(Math.PI / N);
    const v = [];
    for (let i = 0; i < N; i++) { const a = rot + i * 2 * Math.PI / N; v.push([Math.cos(a) * vR, Math.sin(a) * vR]); }
    hole.moveTo(v[0][0], v[0][1]);
    for (let i = N - 1; i >= 0; i--) hole.lineTo(v[i][0], v[i][1]);
    outer.holes = [hole];
    iris.geometry.dispose();
    iris.geometry = new THREE.ShapeGeometry(outer, 64);
    const seg = [];
    for (let i = 0; i < N; i++) {
      const a = v[i], b = v[(i + 1) % N];
      const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy);
      // la lame se prolonge depuis le sommet jusqu'au bord
      let t = 0; const ux = dx / l, uy = dy / l;
      for (; t < 3; t += 0.01) { const x = b[0] + ux * t, y = b[1] + uy * t; if (x * x + y * y > IRIS_R * IRIS_R) break; }
      seg.push(b[0], b[1], 0, b[0] + ux * t, b[1] + uy * t, 0);
    }
    seams.geometry.dispose();
    seams.geometry = new THREE.BufferGeometry();
    seams.geometry.setAttribute('position', new THREE.Float32BufferAttribute(seg, 3));
  }
  setIris(0.34);

  // capteur (on y arrive à la fin de la traversée)
  const sensor = at(new THREE.Mesh(new THREE.PlaneGeometry(0.72, 0.48), sensorMat), 0.7);
  const sensorFrame = at(new THREE.Mesh(new THREE.RingGeometry(0.5, 0.62, 4, 1, Math.PI / 4), darkMetal), 0.701);
  at(new THREE.Mesh(new THREE.CircleGeometry(0.8, 96), innerMat.clone()), 0.699).material.side = THREE.FrontSide;
  sensorFrame.scale.set(1.15, 0.8, 1);

  // --- Sol + ombre de contact ---
  const radial = (inner, outerAlpha, mid = 1) => canvasTex(256, 256, (g, w, h) => {
    const gr = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    gr.addColorStop(0, `rgba(255,255,255,${inner})`); gr.addColorStop(mid, `rgba(255,255,255,${outerAlpha})`);
    if (mid < 1) gr.addColorStop(1, `rgba(255,255,255,${outerAlpha})`);
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  }, false);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(12, 12),
    new THREE.MeshBasicMaterial({ color: 0x1d1f24, transparent: true, alphaMap: radial(0.75, 0, 1), depthWrite: false }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = -1.12; model.add(ground);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 3.8),
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, alphaMap: radial(0.95, 0, 0.85), depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.set(0, -1.115, 0.6); model.add(shadow);

  // --- Poussière dans la lumière ---
  const PN = mobile ? 260 : 520;
  const pg = new THREE.BufferGeometry();
  const pp = new Float32Array(PN * 3);
  for (let i = 0; i < PN; i++) { pp[i * 3] = (Math.random() - 0.5) * 12; pp[i * 3 + 1] = (Math.random() - 0.5) * 7; pp[i * 3 + 2] = -3 + Math.random() * 13; }
  pg.setAttribute('position', new THREE.BufferAttribute(pp, 3));
  const dot = canvasTex(64, 64, (g, w) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, w); });
  const dust = new THREE.Points(pg, new THREE.PointsMaterial({ size: 0.045, map: dot, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending, color: 0xd5deea }));
  scene.add(dust);

  // --- État & animation ---
  let W = 1, H = 1, aspect = 1, zStart = 9, offStart = -0.1;
  let progress = 0;
  const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
  let fstop = 8;
  const lookTarget = new THREE.Vector3();
  const tmp = new THREE.Vector3();

  function resize() {
    W = canvas.clientWidth || window.innerWidth; H = canvas.clientHeight || window.innerHeight;
    renderer.setSize(W, H, false);
    aspect = W / H;
    cam.aspect = aspect;
    cam.fov = aspect < 0.8 ? 38 : 30;
    cam.updateProjectionMatrix();
    // reculer pour que le boîtier occupe une part raisonnable de la largeur
    const frac = aspect < 0.8 ? 0.74 : aspect < 1.2 ? 0.52 : 0.37;
    const visW = 2 * Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) * aspect;
    zStart = Math.max(8.6, 3.6 / frac / visW + 1.3);
    offStart = aspect < 0.8 ? -0.1 : -0.16;
  }

  function update(time) {
    const t = progress;
    pointer.sx += (pointer.x - pointer.sx) * 0.06;
    pointer.sy += (pointer.y - pointer.sy) * 0.06;
    const a1 = ease(range(t, 0, 0.5));    // approche
    const a2 = ease(range(t, 0.42, 0.7)); // ouverture du diaphragme
    const a3 = range(t, 0.6, 1);          // traversée
    const idle = 1 - range(t, 0, 0.25);

    // le boîtier se tourne face au visiteur
    model.rotation.y = lerp(-0.26, 0, a1) + pointer.sx * 0.24 * idle;
    model.rotation.x = lerp(0.2, 0, a1) + pointer.sy * 0.1 * idle;
    model.position.y = Math.sin(time * 0.9) * 0.035 * idle;

    // caméra : recul → face à l'objectif → à travers les lentilles
    const lensFront = 2.7;
    const zNear = lensFront + 1.35;
    let z;
    if (t < 0.6) z = lerp(zStart, zNear, ease(range(t, 0, 0.6)));
    else z = lerp(zNear, 0.84, Math.pow(a3, 1.25));
    const cx = lerp(0, LX, a1), cy = lerp(0.18, LY, a1);
    cam.position.set(cx + pointer.sx * 0.25 * idle, cy - pointer.sy * 0.15 * idle, z);
    lookTarget.set(lerp(0, LX, a1), lerp(-0.05, LY, a1), z - 5);
    cam.lookAt(lookTarget);
    cam.rotateZ(easeOut(a3) * 0.55);
    // décale le cadrage : l'appareil est posé sous le titre au départ, puis recentré
    cam.setViewOffset(W, H, 0, lerp(offStart, 0, a1) * H, W, H);

    // diaphragme : f/8 au repos, se ferme un peu puis s'ouvre en grand
    const close = Math.sin(range(t, 0.28, 0.48) * Math.PI) * 0.16;
    const r = lerp(0.34, 0.785, a2) - close * (1 - a2) + Math.sin(time * 1.3) * 0.006 * idle;
    setIris(clamp(r, 0.08, 0.785));
    const fi = clamp(Math.round((r - 0.12) / (0.78 - 0.12) * (FSTOPS.length - 1)), 0, FSTOPS.length - 1);
    fstop = FSTOPS[fi];

    // capteur qui s'illumine à l'arrivée
    // les reflets s'effacent à mesure qu'on entre dans l'objectif
    glassMat.envMapIntensity = 1.25 * (1 - range(t, 0.22, 0.5));
    glass.visible = tint.visible = t < 0.62;
    innerGlass.envMapIntensity = 0.8 * (1 - range(t, 0.42, 0.66));
    sensorMat.emissiveIntensity = Math.pow(range(t, 0.72, 1), 2) * 3.2;
    accent.material.color.setScalar(1).set(0x5ad8ff).multiplyScalar(1.4 + Math.sin(time * 2) * 0.25);

    // reflets qui glissent sur le verre
    scene.environmentRotation.y = Math.sin(time * 0.22) * 0.5 + a1 * 0.6;
    scene.environmentRotation.x = Math.cos(time * 0.17) * 0.12;

    dust.position.y = Math.sin(time * 0.1) * 0.2;
    dust.rotation.y = time * 0.01;
    ground.material.opacity = shadow.material.opacity = 1 - range(t, 0.45, 0.6);
  }

  const clock = new THREE.Clock();
  let raf = 0, running = false;
  function frame() {
    if (!running) return;
    update(clock.getElapsedTime());
    renderer.render(scene, cam);
    raf = requestAnimationFrame(frame);
  }
  function start() { if (running) return; running = true; raf = requestAnimationFrame(frame); }
  function stop() { running = false; cancelAnimationFrame(raf); }
  let fixedTime = null;
  function renderOnce() { update(fixedTime ?? clock.getElapsedTime()); renderer.render(scene, cam); }

  resize();
  // compile les shaders tout de suite pour éviter un à-coup au premier défilement
  renderer.compile(scene, cam);
  renderOnce();

  return {
    setProgress(p) { progress = clamp(p); },
    setPointer(x, y) { pointer.x = x; pointer.y = y; },
    get fstop() { return fstop; },
    resize() { resize(); if (!running) renderOnce(); },
    start, stop, renderOnce, scene, env, renderer, cam, setTime(t) { fixedTime = t; },
    dispose() { stop(); renderer.dispose(); pmrem.dispose(); envRT.dispose(); }
  };
}
