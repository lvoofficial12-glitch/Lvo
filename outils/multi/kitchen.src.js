/* LVO — Multi Comptoirs : cuisine 3D procédurale (aucun modèle externe)
   Matériaux de comptoir et de portes changeables avec un balayage animé. */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, MeshStandardMaterial, MeshPhysicalMaterial,
  MeshBasicMaterial, BoxGeometry, PlaneGeometry, CylinderGeometry, SphereGeometry, TorusGeometry,
  Color, Vector3, PMREMGenerator, DirectionalLight, HemisphereLight, CanvasTexture, TextureLoader,
  SRGBColorSpace, ACESFilmicToneMapping, RepeatWrapping, MirroredRepeatWrapping, PCFSoftShadowMap,
  MathUtils, PointLight, DoubleSide
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export const COUNTERS = {
  calacatta:     { tex: 'calacatta', scale: 0.32, rough: 0.16, cc: 0.7 },
  statuario:     { tex: 'statuario', scale: 0.32, rough: 0.16, cc: 0.7 },
  carrara:       { tex: 'carrara', scale: 0.38, rough: 0.2, cc: 0.5 },
  'granit-blanc':{ tex: 'granit-blanc', scale: 0.9, rough: 0.22, cc: 0.6 },
  'granit-dore': { tex: 'granit-dore', scale: 0.4, rough: 0.2, cc: 0.6 },
  'granit-brun': { tex: 'granit-brun', scale: 0.7, rough: 0.22, cc: 0.6 },
  'quartz-sable':{ tex: 'quartz-sable', scale: 1.1, rough: 0.25, cc: 0.4 },
  'dekton-noir': { tex: 'dekton-noir', scale: 0.3, rough: 0.3, cc: 0.25 },
  'dekton-beton':{ tex: 'dekton-beton', scale: 0.7, rough: 0.55, cc: 0 },
  chene:         { tex: 'chene', scale: 0.55, rough: 0.55, cc: 0.1 },
  noyer:         { tex: 'noyer', scale: 0.6, rough: 0.5, cc: 0.15 },
  'stratifie':   { color: '#e9e6e1', rough: 0.55, cc: 0 },
  'acrylique':   { color: '#f5f4f1', rough: 0.32, cc: 0.3 }
};
export const DOORS = {
  blanc:  { color: '#f1efea', rough: 0.55 },
  greige: { color: '#cdc5ba', rough: 0.6 },
  sauge:  { color: '#a3ae9c', rough: 0.6 },
  marine: { color: '#27354a', rough: 0.5 },
  noir:   { color: '#252628', rough: 0.55 },
  chene:  { tex: 'chene', scale: 0.7, rough: 0.6 },
  noyer:  { tex: 'noyer', scale: 0.8, rough: 0.55 }
};
export const HANDLES = {
  noir:   { color: '#1b1b1c', metal: 0.4, rough: 0.45 },
  laiton: { color: '#c9a868', metal: 1, rough: 0.32 },
  inox:   { color: '#c9ccd0', metal: 1, rough: 0.25 }
};

function solidTex(hex) {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const x = c.getContext('2d'); x.fillStyle = hex; x.fillRect(0, 0, 64, 64);
  // très léger grain pour éviter un aplat « numérique »
  const img = x.getImageData(0, 0, 64, 64);
  for (let i = 0; i < img.data.length; i += 4) { const n = (Math.random() - 0.5) * 5; img.data[i] += n; img.data[i + 1] += n; img.data[i + 2] += n; }
  x.putImageData(img, 0, 0);
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.wrapS = t.wrapT = RepeatWrapping; return t;
}
function radialTex(stops, size = 256) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const x = c.getContext('2d'); const g = x.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  stops.forEach(([o, s]) => g.addColorStop(o, s)); x.fillStyle = g; x.fillRect(0, 0, size, size);
  return new CanvasTexture(c);
}

/* Matériau à projection monde + balayage entre deux textures */
function sweepMaterial(opts) {
  const m = new MeshPhysicalMaterial({ color: 0xffffff, roughness: opts.rough ?? 0.4, metalness: 0, clearcoat: opts.cc ?? 0, clearcoatRoughness: 0.12 });
  const u = {
    uMapB: { value: null }, uScaleA: { value: 0.5 }, uScaleB: { value: 0.5 },
    uSweep: { value: 1 }, uX0: { value: opts.x0 ?? -3.2 }, uX1: { value: opts.x1 ?? 3.2 }, uVert: { value: opts.vert ? 1 : 0 }
  };
  m.userData.u = u;
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, u);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWP; varying vec3 vWN;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvWP = (modelMatrix * vec4(transformed, 1.0)).xyz;\nvWN = normalize(mat3(modelMatrix) * objectNormal);');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
varying vec3 vWP; varying vec3 vWN;
uniform sampler2D uMapB; uniform float uScaleA; uniform float uScaleB; uniform float uSweep; uniform float uX0; uniform float uX1; uniform float uVert;
vec2 projUV(){ vec3 an = abs(vWN);
  if (an.y > max(an.x, an.z)) return vWP.xz;
  if (an.x > an.z) return uVert > 0.5 ? vWP.yz : vWP.zy;
  return uVert > 0.5 ? vWP.yx : vWP.xy; }`)
      .replace('#include <map_fragment>', `
#ifdef USE_MAP
  vec2 puv = projUV();
  vec4 cA = texture2D(map, puv * uScaleA + vec2(0.37, 0.11));
  vec4 cB = texture2D(uMapB, puv * uScaleB + vec2(0.37, 0.11));
  float edge = mix(uX0, uX1, uSweep);
  float k = smoothstep(edge - 0.18, edge + 0.18, vWP.x + vWP.y * 0.25);
  diffuseColor *= mix(cA, cB, k);
  float glow = 1.0 - abs(k - 0.5) * 2.0;
  totalEmissiveRadiance += vec3(0.10, 0.09, 0.08) * glow * step(0.001, uSweep) * step(uSweep, 0.999);
#endif`);
  };
  return m;
}

export function init(canvas, opts = {}) {
  const base = opts.base || '';
  const mobile = opts.mobile ?? matchMedia('(max-width: 760px)').matches;
  let renderer;
  try { renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); }
  catch (e) { return null; }
  if (!renderer.getContext()) return null;
  let maxDpr = mobile ? 1.5 : 1.8;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, maxDpr));
  renderer.toneMapping = ACESFilmicToneMapping; renderer.toneMappingExposure = 0.92;
  renderer.setClearColor(0x000000, 0);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = PCFSoftShadowMap; renderer.shadowMap.enabled = !mobile;

  let needRender = 4;
  const scene = new Scene();
  const pm = new PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.62;
  const camera = new PerspectiveCamera(32, 1, 0.1, 80);

  /* Textures */
  const loader = new TextureLoader();
  const texCache = {};
  function getTex(def) {
    const key = def.tex || def.color;
    if (texCache[key]) return texCache[key];
    let t;
    if (def.tex) {
      t = loader.load(base + 'tex/' + def.tex + '.jpg', () => { needRender = 3; });
      t.colorSpace = SRGBColorSpace; t.wrapS = t.wrapT = MirroredRepeatWrapping;
      t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    } else t = solidTex(def.color);
    texCache[key] = t; return t;
  }

  /* Matériaux */
  const counterMat = sweepMaterial({ rough: 0.18, cc: 0.6 });
  const doorMat = sweepMaterial({ rough: 0.55, vert: true });
  const handleMat = new MeshStandardMaterial({ color: 0x1b1b1c, metalness: 0.4, roughness: 0.45 });
  const carcass = new MeshStandardMaterial({ color: 0x2b2a28, roughness: 0.9 });
  const wallMat = new MeshStandardMaterial({ color: 0xe9e4dc, roughness: 0.95 });
  const floorMat = new MeshStandardMaterial({ color: 0xd8cab6, roughness: 0.7, transparent: true });
  floorMat.map = loader.load(base + 'tex/chene.jpg', () => { needRender = 3; });
  floorMat.map.colorSpace = SRGBColorSpace; floorMat.map.wrapS = floorMat.map.wrapT = MirroredRepeatWrapping; floorMat.map.repeat.set(5, 5);
  floorMat.alphaMap = radialTex([[0, '#fff'], [0.55, '#fff'], [1, '#000']]);
  const steel = new MeshStandardMaterial({ color: 0xbfc3c7, metalness: 1, roughness: 0.22 });
  const blackM = new MeshStandardMaterial({ color: 0x1d1d1f, roughness: 0.5, metalness: 0.2 });
  const glassDark = new MeshPhysicalMaterial({ color: 0x0c0d0e, roughness: 0.08, metalness: 0.3, clearcoat: 1 });
  const fabric = new MeshStandardMaterial({ color: 0xd9d2c6, roughness: 0.95 });
  const oakLeg = new MeshStandardMaterial({ color: 0xb98d5e, roughness: 0.6 });
  const plantM = new MeshStandardMaterial({ color: 0x5b6e4c, roughness: 0.8 });
  const potM = new MeshStandardMaterial({ color: 0xe8e2d8, roughness: 0.7 });
  const bulbM = new MeshBasicMaterial({ color: 0xfff1d6 });

  function setSweepPair(mat, defA, defB, t) {
    const u = mat.userData.u;
    mat.map = getTex(defA); u.uScaleA.value = defA.scale || 1;
    u.uMapB.value = getTex(defB); u.uScaleB.value = defB.scale || 1;
    u.uSweep.value = t; mat.needsUpdate = true;
  }

  const root = new Group(); scene.add(root);
  const add = (geo, mat, x, y, z, parent = root, cast = true) => {
    const m = new Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = true; parent.add(m); return m;
  };
  const rbox = (w, h, d, r = 0.006) => new RoundedBoxGeometry(w, h, d, 2, r);

  /* Sol + mur */
  const floor = add(new PlaneGeometry(16, 16), floorMat, 0, 0, 0, root, false); floor.rotation.x = -Math.PI / 2;
  const wall = add(new PlaneGeometry(9, 3.2), wallMat, 0.2, 1.6, -1.86, root, false);
  wall.material = wallMat.clone(); wall.material.transparent = true;
  wall.material.alphaMap = (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 4; const x = c.getContext('2d');
    const g = x.createLinearGradient(0, 0, 256, 0); g.addColorStop(0, '#000'); g.addColorStop(0.12, '#fff'); g.addColorStop(0.88, '#fff'); g.addColorStop(1, '#000');
    x.fillStyle = g; x.fillRect(0, 0, 256, 4); return new CanvasTexture(c); })();

  /* Rangée du fond : armoires basses */
  const BZ = -1.5, BH = 0.87, BD = 0.6, CT = 0.04;
  const runX0 = -2.9, runX1 = 1.9;
  add(new BoxGeometry(runX1 - runX0, 0.1, BD - 0.06), carcass, (runX0 + runX1) / 2, 0.05, BZ - 0.03); // plinthe
  const doorsW = [0.6, 0.6, 0.9, 0.6, 0.6, 0.9, 0.6];
  let x = runX0;
  const handleGeoV = new CylinderGeometry(0.007, 0.007, 0.32, 10);
  const handleGeoH = new CylinderGeometry(0.007, 0.007, 0.42, 10);
  doorsW.forEach((w, i) => {
    const cx = x + w / 2;
    if (w > 0.8) { // tiroirs
      [[0.1, 0.24], [0.36, 0.24], [0.62, 0.24]].forEach(([y0, h]) => {
        add(rbox(w - 0.006, h - 0.006, 0.02), doorMat, cx, y0 + h / 2 + 0.01, BZ + BD / 2 - 0.01);
        const hd = add(handleGeoH, handleMat, cx, y0 + h - 0.04, BZ + BD / 2 + 0.018); hd.rotation.z = Math.PI / 2;
      });
    } else {
      add(rbox(w - 0.006, BH - 0.106, 0.02), doorMat, cx, 0.1 + (BH - 0.1) / 2, BZ + BD / 2 - 0.01);
      add(handleGeoV, handleMat, cx + (i % 2 ? -1 : 1) * (w / 2 - 0.05), BH - 0.2, BZ + BD / 2 + 0.018);
    }
    x += w;
  });
  add(new BoxGeometry(runX1 - runX0, BH - 0.1, BD - 0.04), carcass, (runX0 + runX1) / 2, 0.1 + (BH - 0.1) / 2, BZ - 0.04, root);
  // comptoir arrière
  const backTop = add(rbox(runX1 - runX0 + 0.04, CT, BD + 0.03, 0.004), counterMat, (runX0 + runX1) / 2, BH + CT / 2, BZ + 0.015);
  // dosseret pleine dalle
  add(new BoxGeometry(runX1 - runX0 + 0.04, 0.62, 0.02), counterMat, (runX0 + runX1) / 2, BH + CT + 0.31, -1.84);
  // évier + robinet
  add(rbox(0.62, 0.012, 0.4, 0.004), steel, -0.7, BH + CT + 0.002, BZ + 0.05, root, false);
  add(new BoxGeometry(0.56, 0.01, 0.34), blackM, -0.7, BH + CT + 0.005, BZ + 0.05, root, false);
  const fauc = new Group(); fauc.position.set(-0.7, BH + CT, BZ - 0.2); root.add(fauc);
  add(new CylinderGeometry(0.018, 0.022, 0.36, 16), handleMat, 0, 0.18, 0, fauc);
  const arc = add(new TorusGeometry(0.1, 0.014, 10, 24, Math.PI), handleMat, 0, 0.36, 0.1, fauc); arc.rotation.y = Math.PI / 2;
  add(new CylinderGeometry(0.014, 0.014, 0.08, 12), handleMat, 0, 0.32, 0.2, fauc);
  // plaque de cuisson + hotte
  add(rbox(0.76, 0.008, 0.5, 0.003), glassDark, 1.1, BH + CT + 0.004, BZ + 0.02, root, false);
  [[-0.18, -0.1], [0.18, -0.1], [-0.18, 0.12], [0.18, 0.12]].forEach(([a, b]) => {
    const r = add(new TorusGeometry(0.075, 0.003, 6, 40), new MeshBasicMaterial({ color: 0x3a3a3c }), 1.1 + a, BH + CT + 0.009, BZ + 0.02 + b, root, false); r.rotation.x = Math.PI / 2;
  });
  add(rbox(0.9, 0.5, 0.48, 0.01), doorMat, 1.1, 2.12, -1.62);
  add(new BoxGeometry(0.86, 0.02, 0.44), blackM, 1.1, 1.86, -1.6, root, false);

  /* Armoires hautes */
  [[-2.9, -1.4], [-0.1, 0.6]].forEach(([a, b]) => {
    const w = b - a; const n = Math.round(w / 0.5);
    add(new BoxGeometry(w, 0.78, 0.34), carcass, (a + b) / 2, 1.97, -1.68);
    for (let k = 0; k < n; k++) {
      const dw = w / n, cx = a + dw * (k + 0.5);
      add(rbox(dw - 0.006, 0.78 - 0.006, 0.02), doorMat, cx, 1.97, -1.5);
      add(handleGeoV, handleMat, cx + (k % 2 ? -1 : 1) * (dw / 2 - 0.045), 1.66, -1.48).scale.y = 0.6;
    }
  });
  // tablette ouverte entre les hautes
  add(rbox(1.2, 0.04, 0.26, 0.004), counterMat, -0.75, 1.72, -1.72);
  const vase = add(new CylinderGeometry(0.06, 0.05, 0.2, 20), potM, -1.05, 1.84, -1.72);
  add(new SphereGeometry(0.11, 12, 10), plantM, -1.05, 2.0, -1.72);
  [[-0.65, 0.18], [-0.5, 0.14], [-0.36, 0.1]].forEach(([px, h]) => add(new CylinderGeometry(0.055, 0.055, h, 24), potM, px, 1.74 + h / 2, -1.72));

  /* Colonne garde-manger + frigo */
  const colX = 2.25;
  add(new BoxGeometry(0.7, 2.3, 0.62), carcass, colX, 1.15, -1.53);
  add(rbox(0.694, 1.5, 0.02), doorMat, colX, 0.86, -1.21);
  add(rbox(0.694, 0.68, 0.02), doorMat, colX, 1.96, -1.21);
  add(new CylinderGeometry(0.007, 0.007, 0.9, 10), handleMat, colX - 0.3, 1.0, -1.18);
  add(new BoxGeometry(0.76, 2.3, 0.64), new MeshStandardMaterial({ color: 0xd5d3cf, metalness: 0.9, roughness: 0.3 }), colX + 0.73, 1.15, -1.52);
  add(new CylinderGeometry(0.009, 0.009, 1.1, 10), steel, colX + 0.42, 1.2, -1.17);

  /* Îlot en cascade */
  const IL = 2.7, IW = 1.05, IH = 0.91, IZ = 0.15, T = 0.05;
  const island = new Group(); island.position.set(-0.1, 0, IZ); root.add(island);
  add(rbox(IL, T, IW, 0.004), counterMat, 0, IH - T / 2, 0, island);
  add(rbox(T, IH - T, IW, 0.004), counterMat, -IL / 2 + T / 2, (IH - T) / 2, 0, island);
  add(rbox(T, IH - T, IW, 0.004), counterMat, IL / 2 - T / 2, (IH - T) / 2, 0, island);
  add(new BoxGeometry(IL - 2 * T, IH - T - 0.1, IW - 0.36), carcass, 0, 0.1 + (IH - T - 0.1) / 2, -0.1, island);
  // façade côté cuisine (vers le mur) : tiroirs
  const iw = (IL - 2 * T) / 3;
  for (let k = 0; k < 3; k++) {
    const cx = -IL / 2 + T + iw * (k + 0.5);
    [[0.1, 0.36], [0.47, 0.34]].forEach(([y0, h]) => {
      add(rbox(iw - 0.006, h - 0.006, 0.02), doorMat, cx, y0 + h / 2, -IW / 2 + 0.07, island);
      const hd = add(handleGeoH, handleMat, cx, y0 + h - 0.05, -IW / 2 + 0.05, island); hd.rotation.z = Math.PI / 2;
    });
  }
  // côté salle : panneau de portes (dos de l'îlot)
  add(rbox(IL - 2 * T - 0.01, IH - T - 0.12, 0.02), doorMat, 0, 0.1 + (IH - T - 0.1) / 2, IW / 2 - 0.27, island);
  add(new BoxGeometry(IL - 2 * T, 0.1, IW - 0.4), carcass, 0, 0.05, -0.12, island);

  /* Tabourets */
  for (let k = -1; k <= 1; k++) {
    const s = new Group(); s.position.set(k * 0.72, 0, IW / 2 + 0.28); island.add(s);
    add(new CylinderGeometry(0.19, 0.18, 0.06, 32), fabric, 0, 0.66, 0, s);
    add(new CylinderGeometry(0.17, 0.17, 0.02, 32), fabric, 0, 0.7, 0.0, s).scale.set(1, 1, 1);
    for (let a = 0; a < 4; a++) {
      const ang = a * Math.PI / 2 + Math.PI / 4;
      const leg = add(new CylinderGeometry(0.014, 0.012, 0.66, 8), oakLeg, Math.cos(ang) * 0.13, 0.32, Math.sin(ang) * 0.13, s);
      leg.rotation.z = Math.cos(ang) * 0.09; leg.rotation.x = -Math.sin(ang) * 0.09;
    }
    const ring = add(new TorusGeometry(0.15, 0.008, 8, 32), oakLeg, 0, 0.26, 0, s); ring.rotation.x = Math.PI / 2;
  }

  /* Luminaires suspendus */
  const pendants = [];
  for (let k = -1; k <= 1; k++) {
    const p = new Group(); p.position.set(-0.1 + k * 0.82, 0, IZ); root.add(p);
    add(new CylinderGeometry(0.003, 0.003, 1.0, 6), blackM, 0, 2.55, 0, p, false);
    const dome = add(new SphereGeometry(0.14, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), new MeshStandardMaterial({ color: 0xece8e1, roughness: 0.5, side: DoubleSide }), 0, 1.98, 0, p);
    add(new SphereGeometry(0.045, 16, 12), bulbM, 0, 1.97, 0, p, false);
    pendants.push(p);
  }
  // déco îlot
  add(new CylinderGeometry(0.16, 0.13, 0.05, 32), potM, 0.55, IH + 0.025, IZ - 0.05);
  [0.48, 0.58, 0.62].forEach((px, i) => add(new SphereGeometry(0.045, 14, 10), new MeshStandardMaterial({ color: [0xd9a441, 0x96b24c, 0xc75b3c][i], roughness: 0.5 }), px, IH + 0.07, IZ - 0.05 + (i - 1) * 0.04));
  const board = add(rbox(0.42, 0.025, 0.26, 0.006), oakLeg, -0.8, IH + 0.013, IZ + 0.05); board.rotation.y = 0.25;

  /* Ombres de contact (fiables sur tous les appareils) */
  const shTex = radialTex([[0, 'rgba(0,0,0,0.55)'], [0.5, 'rgba(0,0,0,0.25)'], [1, 'rgba(0,0,0,0)']]);
  const shMat = new MeshBasicMaterial({ map: shTex, transparent: true, depthWrite: false });
  const contact = (w, d, x, z, o = 1) => { const m = new Mesh(new PlaneGeometry(w, d), shMat.clone()); m.material.opacity = o; m.rotation.x = -Math.PI / 2; m.position.set(x, 0.002, z); root.add(m); };
  contact(IL + 0.5, IW + 0.55, -0.1, IZ, 0.9);
  contact(runX1 - runX0 + 0.6, 1.0, (runX0 + runX1) / 2, BZ + 0.05, 0.8);
  contact(1.9, 1.0, colX + 0.35, -1.5, 0.8);
  for (let k = -1; k <= 1; k++) contact(0.55, 0.55, -0.1 + k * 0.72, IZ + IW / 2 + 0.28, 0.7);

  /* Lumières */
  scene.add(new HemisphereLight(0xffffff, 0xe6ddd0, 0.9));
  const sun = new DirectionalLight(0xfff4e4, 2.1);
  sun.position.set(4.5, 6.5, 4); sun.castShadow = true;
  sun.shadow.mapSize.set(mobile ? 1024 : 2048, mobile ? 1024 : 2048);
  Object.assign(sun.shadow.camera, { left: -4.5, right: 4.5, top: 4.5, bottom: -4.5, near: 1, far: 20 });
  sun.shadow.radius = 6; sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02;
  scene.add(sun);
  const fill = new DirectionalLight(0xe8eefc, 0.5); fill.position.set(-5, 3, 2); scene.add(fill);
  const warm = new PointLight(0xffd9a0, 1.2, 3.2, 2); warm.position.set(-0.1, 1.75, IZ); scene.add(warm);

  /* États des matériaux */
  const state = {
    counter: opts.counter || 'calacatta', door: opts.door || 'blanc', handle: opts.handle || 'noir',
    cTween: null, dTween: null
  };
  setSweepPair(counterMat, COUNTERS[state.counter], COUNTERS[state.counter], 0);
  setSweepPair(doorMat, DOORS[state.door], DOORS[state.door], 0);
  applyCounterProps(COUNTERS[state.counter]); applyDoorProps(DOORS[state.door]); applyHandle(state.handle);

  function applyCounterProps(d) { counterMat.roughness = d.rough; counterMat.clearcoat = d.cc; }
  function applyDoorProps(d) { doorMat.roughness = d.rough; }
  function applyHandle(k) { const h = HANDLES[k]; handleMat.color.set(h.color); handleMat.metalness = h.metal; handleMat.roughness = h.rough; needRender = 2; }

  function tweenSweep(mat, fromDef, toDef, apply, key, dur = 1.15) {
    setSweepPair(mat, fromDef, toDef, 0);
    const t0 = performance.now();
    const tw = { mat, done: false };
    tw.step = now => {
      const p = Math.min(1, (now - t0) / (dur * 1000));
      const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      mat.userData.u.uSweep.value = e;
      if (e > 0.5 && !tw.applied) { apply(toDef); tw.applied = true; }
      if (p >= 1) { setSweepPair(mat, toDef, toDef, 0); tw.done = true; }
    };
    return tw;
  }
  function setCounter(k) {
    if (!COUNTERS[k] || k === state.counter) return;
    const from = COUNTERS[state.counter]; state.counter = k;
    state.cTween = tweenSweep(counterMat, from, COUNTERS[k], applyCounterProps);
  }
  function setDoor(k) {
    if (!DOORS[k] || k === state.door) return;
    const from = DOORS[state.door]; state.door = k;
    state.dTween = tweenSweep(doorMat, from, DOORS[k], applyDoorProps);
  }
  function setHandle(k) { if (HANDLES[k]) { state.handle = k; applyHandle(k); } }

  /* Caméra */
  const target = new Vector3(), camPos = new Vector3();
  const KEYS = opts.keys || [
    { p: [4.6, 2.5, 5.4], t: [-0.1, 0.95, -0.5], fov: 32 },
    { p: [-3.4, 1.9, 3.6], t: [-0.2, 0.85, -0.2], fov: 30 },
    { p: [3.0, 1.4, 2.6], t: [0.8, 0.8, 0.05], fov: 30 },
    { p: [-1.6, 2.3, 4.8], t: [0.2, 0.95, -0.6], fov: 32 }
  ];
  let prog = 0, progT = 0;
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  function camAt(p) {
    const n = KEYS.length - 1; const f = Math.min(n - 1e-6, Math.max(0, p * n)); const i = Math.floor(f); let t = f - i;
    t = t * t * (3 - 2 * t);
    const A = KEYS[i], B = KEYS[i + 1];
    camPos.set(MathUtils.lerp(A.p[0], B.p[0], t), MathUtils.lerp(A.p[1], B.p[1], t), MathUtils.lerp(A.p[2], B.p[2], t));
    target.set(MathUtils.lerp(A.t[0], B.t[0], t), MathUtils.lerp(A.t[1], B.t[1], t), MathUtils.lerp(A.t[2], B.t[2], t));
    camera.fov = MathUtils.lerp(A.fov, B.fov, t);
  }

  let controls = null;
  if (opts.orbit) {
    camAt(0);
    camera.position.copy(camPos);
    controls = new OrbitControls(camera, canvas);
    controls.target.copy(target); controls.enableDamping = true; controls.dampingFactor = 0.08;
    controls.enablePan = false; controls.minDistance = 2.4; controls.maxDistance = 9;
    controls.minPolarAngle = 0.35; controls.maxPolarAngle = 1.48;
    controls.minAzimuthAngle = -1.25; controls.maxAzimuthAngle = 1.35;
    controls.addEventListener('change', () => { needRender = 2; });
    controls.update();
  } else if (opts.pointer !== false) {
    addEventListener('pointermove', e => { mouse.tx = (e.clientX / innerWidth - 0.5); mouse.ty = (e.clientY / innerHeight - 0.5); }, { passive: true });
  }

  /* Rendu */
  let visible = true, running = true, slowFrames = 0, lastT = performance.now();
  function size() {
    const r = canvas.getBoundingClientRect(); const w = Math.max(1, r.width), h = Math.max(1, r.height);
    renderer.setSize(w, h, false); camera.aspect = w / h;
    // recule un peu sur écran étroit pour garder l'îlot entier
    camera.zoom = w / h < 0.8 ? 0.6 : (w / h < 1.2 ? 0.78 : (opts.shift ? 0.9 : 1));
    if (opts.shift && w / h > 1.2) camera.setViewOffset(w, h, -w * opts.shift, 0, w, h); else camera.clearViewOffset();
    if (opts.shiftY && w / h < 1.2) camera.setViewOffset(w, h, 0, -h * opts.shiftY, w, h);
    camera.updateProjectionMatrix(); needRender = 2;
  }
  size(); addEventListener('resize', size);
  if ('IntersectionObserver' in window) new IntersectionObserver(es => { visible = es[0].isIntersecting; }, { rootMargin: '120px' }).observe(canvas);

  function frame(now) {
    if (!running) return;
    requestAnimationFrame(frame);
    const dt = now - lastT; lastT = now;
    if (!visible) return;
    let active = needRender > 0;
    [state.cTween, state.dTween].forEach(t => { if (t && !t.done) { t.step(now); active = true; } });
    if (!controls) {
      prog += (progT - prog) * 0.08;
      mouse.x += (mouse.tx - mouse.x) * 0.05; mouse.y += (mouse.ty - mouse.y) * 0.05;
      if (Math.abs(progT - prog) > 1e-4 || Math.abs(mouse.tx - mouse.x) > 1e-4 || Math.abs(mouse.ty - mouse.y) > 1e-4) active = true;
      camAt(prog);
      camera.position.set(camPos.x + mouse.x * 0.35, camPos.y - mouse.y * 0.18, camPos.z);
      camera.lookAt(target); camera.updateProjectionMatrix();
    } else { controls.update(); }
    pendants.forEach((p, i) => { p.rotation.z = Math.sin(now * 0.0006 + i) * 0.012; });
    if (!controls) active = true; // léger balancement des luminaires
    if (active) {
      renderer.render(scene, camera); needRender = Math.max(0, needRender - 1);
      // si l'appareil peine, on baisse la résolution
      if (dt > 34) { if (++slowFrames > 40 && maxDpr > 1) { maxDpr = 1; renderer.setPixelRatio(1); size(); } } else slowFrames = Math.max(0, slowFrames - 1);
    }
  }
  requestAnimationFrame(frame);

  return {
    setCounter, setDoor, setHandle,
    setProgress(p) { progT = Math.max(0, Math.min(1, p)); },
    get state() { return { counter: state.counter, door: state.door, handle: state.handle }; },
    resize: size,
    dispose() { running = false; renderer.dispose(); }
  };
}
