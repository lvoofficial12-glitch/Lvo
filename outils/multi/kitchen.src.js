/* LVO — Multi Comptoirs : îlot photoréaliste (three.js + postprocessing + N8AO)
   Aucun modèle externe : géométrie procédurale, textures de pierre/bois réelles,
   éclairage par HDRI d'intérieur, ombres douces, occlusion ambiante, flou de profondeur. */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, MeshStandardMaterial, MeshPhysicalMaterial,
  MeshBasicMaterial, BoxGeometry, PlaneGeometry, CylinderGeometry, SphereGeometry, LatheGeometry, TorusGeometry,
  Color, Vector2, Vector3, PMREMGenerator, DirectionalLight, HemisphereLight, PointLight, RectAreaLight,
  CanvasTexture, TextureLoader, SRGBColorSpace, NoColorSpace, RepeatWrapping, MirroredRepeatWrapping,
  PCFShadowMap, HalfFloatType, NoToneMapping, Fog, DoubleSide, EquirectangularReflectionMapping, BufferAttribute
} from 'three';
import { EXRLoader } from 'three/examples/jsm/loaders/EXRLoader.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib.js';
import {
  EffectComposer, RenderPass, EffectPass, DepthOfFieldEffect, BloomEffect, VignetteEffect,
  NoiseEffect, ToneMappingEffect, ToneMappingMode, BlendFunction, BrightnessContrastEffect, HueSaturationEffect
} from 'postprocessing';
import { N8AOPostPass } from 'n8ao';

export const COUNTERS = {
  calacatta:     { tex: 'calacatta', scale: 0.36, rough: 1, cc: 0.85, nrm: 0.15 },
  statuario:     { tex: 'statuario', scale: 0.36, rough: 1, cc: 0.85, nrm: 0.15 },
  carrara:       { tex: 'carrara', scale: 0.42, rough: 1, cc: 0.7, nrm: 0.2 },
  'quartz-sable':{ tex: 'quartz-sable', scale: 0.9, rough: 1, cc: 0.6, nrm: 0.25 },
  'granit-blanc':{ tex: 'granit-blanc', scale: 0.7, rough: 1, cc: 0.75, nrm: 0.3 },
  'granit-dore': { tex: 'granit-dore', scale: 0.42, rough: 1, cc: 0.75, nrm: 0.3 },
  'granit-brun': { tex: 'granit-brun', scale: 0.6, rough: 1, cc: 0.75, nrm: 0.3 },
  'dekton-noir': { tex: 'dekton-noir', scale: 0.34, rough: 1, cc: 0.35, nrm: 0.25 },
  'dekton-beton':{ tex: 'dekton-beton', scale: 0.6, rough: 1, cc: 0, nrm: 0.6 },
  chene:         { tex: 'chene', scale: 0.55, rough: 1, cc: 0.15, nrm: 0.5 },
  noyer:         { tex: 'noyer', scale: 0.6, rough: 1, cc: 0.2, nrm: 0.5 },
  stratifie:     { color: '#e8e5e0', rough: 0.5, cc: 0.05 },
  acrylique:     { color: '#f4f3f0', rough: 0.3, cc: 0.35 }
};
export const DOORS = {
  blanc:  { color: '#ecebe6', rough: 0.42 },
  greige: { color: '#c9c0b4', rough: 0.45 },
  sauge:  { color: '#9aa694', rough: 0.45 },
  marine: { color: '#243146', rough: 0.4 },
  noir:   { color: '#222325', rough: 0.45 },
  chene:  { tex: 'chene', scale: 0.8, rough: 1, nrm: 0.45 },
  noyer:  { tex: 'noyer', scale: 0.9, rough: 1, nrm: 0.45 }
};
export const HANDLES = {
  noir:   { color: '#1a1a1b', metal: 0.5, rough: 0.42 },
  laiton: { color: '#c7a565', metal: 1, rough: 0.28 },
  inox:   { color: '#d2d5d8', metal: 1, rough: 0.22 }
};

/* UV en mètres, projetées selon la face. « fold » fait couler le motif du dessus sur les chants
   (veinage continu, comme une vraie dalle en cascade). « vert » met le fil du bois à la verticale. */
function worldUV(mesh, { fold = null, vert = false } = {}) {
  mesh.updateWorldMatrix(true, false);
  const g = mesh.geometry, pos = g.attributes.position, nor = g.attributes.normal;
  const uv = new Float32Array(pos.count * 2);
  const p = new Vector3(), n = new Vector3();
  for (let i = 0; i < pos.count; i++) {
    p.fromBufferAttribute(pos, i).applyMatrix4(mesh.matrixWorld);
    n.fromBufferAttribute(nor, i).transformDirection(mesh.matrixWorld);
    const ax = Math.abs(n.x), ay = Math.abs(n.y), az = Math.abs(n.z);
    const isTop = ay >= ax && ay >= az;
    let u, v;
    if (isTop) { u = p.x; v = p.z; }
    else if (ax >= az) {
      if (fold != null) { u = p.x + Math.sign(n.x) * (fold - p.y); v = p.z; } else { u = p.z; v = p.y; }
    } else {
      if (fold != null) { u = p.x; v = p.z + Math.sign(n.z) * (fold - p.y); } else { u = p.x; v = p.y; }
    }
    if (vert && !isTop) { const t = u; u = v; v = t; }
    uv[i * 2] = u; uv[i * 2 + 1] = v;
  }
  g.setAttribute('uv', new BufferAttribute(uv, 2));
}

function canvasTex(w, h, draw, srgb = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new CanvasTexture(c); if (srgb) t.colorSpace = SRGBColorSpace; return t;
}

/* Matériau avec balayage entre deux couleurs/textures (relief et rugosité basculent à mi-course) */
function sweepMaterial(base) {
  const m = new MeshPhysicalMaterial(Object.assign({ color: 0xffffff, roughness: 0.4, metalness: 0, clearcoatRoughness: 0.06 }, base));
  const u = { uMapA: { value: null }, uMapB: { value: null }, uSA: { value: 1 }, uSB: { value: 1 }, uSweep: { value: 0 }, uX0: { value: -3.4 }, uX1: { value: 3.4 } };
  m.userData.u = u;
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, u);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWP; varying vec2 vM;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvWP = (modelMatrix * vec4(transformed, 1.0)).xyz; vM = uv;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWP; varying vec2 vM;\nuniform sampler2D uMapA; uniform sampler2D uMapB; uniform float uSA; uniform float uSB; uniform float uSweep; uniform float uX0; uniform float uX1;')
      .replace('#include <map_fragment>', `
  vec4 cA = texture2D(uMapA, vM * uSA + vec2(0.31, 0.17));
  vec4 cB = texture2D(uMapB, vM * uSB + vec2(0.31, 0.17));
  float edge = mix(uX0, uX1, uSweep);
  float k = smoothstep(edge - 0.25, edge + 0.25, vWP.x + vWP.z * 0.35 + vWP.y * 0.2);
  diffuseColor *= mix(cB, cA, k);
  float rim = (1.0 - abs(k - 0.5) * 2.0) * step(0.0005, uSweep) * step(uSweep, 0.9995);
  totalEmissiveRadiance += vec3(0.95, 0.9, 0.82) * pow(rim, 3.0) * 0.55;`);
  };
  m.customProgramCacheKey = () => 'sweep';
  return m;
}

export function init(canvas, opts = {}) {
  const base = opts.base || '';
  const mobile = opts.mobile ?? (matchMedia('(max-width: 760px)').matches || matchMedia('(pointer: coarse)').matches);
  let renderer;
  try { renderer = new WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance', stencil: false, depth: true }); }
  catch (e) { return null; }
  if (!renderer.getContext()) return null;
  let dpr = Math.min(devicePixelRatio || 1, mobile ? 1.4 : 1.6);
  renderer.setPixelRatio(dpr);
  renderer.toneMapping = NoToneMapping;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = PCFShadowMap;
  RectAreaLightUniformsLib.init();

  let needRender = 6;
  const listeners = {};
  const emit = (e, d) => (listeners[e] || []).forEach(f => f(d));

  const scene = new Scene();
  const BG = new Color(opts.bg || '#d9d3ca');
  scene.background = BG; scene.fog = new Fog(BG, 9, 22);
  const camera = new PerspectiveCamera(30, 1, 0.05, 60);

  /* Chargement suivi (pour l'écran d'intro) */
  let toLoad = 0, loaded = 0;
  const track = () => { toLoad++; let fired = false; return () => { if (fired) return; fired = true; loaded++; needRender = 4; emit('progress', loaded / toLoad); if (loaded === toLoad) emit('ready'); }; };

  const pm = new PMREMGenerator(renderer);
  const doneEnv = track();
  new EXRLoader().load(base + 'tex/piece.exr', t => {
    t.mapping = EquirectangularReflectionMapping;
    scene.environment = pm.fromEquirectangular(t).texture; t.dispose(); doneEnv();
  }, undefined, () => doneEnv());
  scene.environmentIntensity = 0.62;
  scene.environmentRotation.y = 2.2;

  const loader = new TextureLoader();
  const texCache = {};
  const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  function tex(name, color = true) {
    if (texCache[name]) return texCache[name];
    const done = track();
    const t = loader.load(base + 'tex/' + name + '.jpg', done, undefined, done);
    t.colorSpace = color ? SRGBColorSpace : NoColorSpace; t.wrapS = t.wrapT = MirroredRepeatWrapping; t.anisotropy = aniso;
    return texCache[name] = t;
  }
  const solidCache = {};
  const solid = hex => solidCache[hex] || (solidCache[hex] = canvasTex(8, 8, (x, w, h) => { x.fillStyle = hex; x.fillRect(0, 0, w, h); }));
  const flatN = canvasTex(4, 4, (x, w, h) => { x.fillStyle = 'rgb(128,128,255)'; x.fillRect(0, 0, w, h); }, false);
  const colorOf = d => d.tex ? tex(d.tex + (mobile ? '-m' : '')) : solid(d.color);

  /* Matériaux */
  const counterMat = sweepMaterial({ clearcoat: 0.8 });
  const doorMat = sweepMaterial({ clearcoat: 0.05 });
  const handleMat = new MeshStandardMaterial({ color: 0x1a1a1b, metalness: 0.5, roughness: 0.4 });
  const carcass = new MeshStandardMaterial({ color: 0x1e1d1c, roughness: 0.85 });
  const toe = new MeshStandardMaterial({ color: 0x141414, roughness: 0.9 });
  const sinkMat = new MeshStandardMaterial({ color: 0x2a2a2b, roughness: 0.35, metalness: 0.2 });
  const ceramic = new MeshPhysicalMaterial({ color: 0xf2efe9, roughness: 0.35, clearcoat: 0.6, clearcoatRoughness: 0.2 });
  const ceramicDark = new MeshPhysicalMaterial({ color: 0x3b3833, roughness: 0.55, clearcoat: 0.3 });
  const oak = new MeshStandardMaterial({ map: tex('chene-m'), roughness: 0.6, color: 0xf2e6d4 });
  const leather = new MeshPhysicalMaterial({ color: 0x5a3320, roughness: 0.42, sheen: 0.3, sheenRoughness: 0.5, sheenColor: new Color(0xd9b38c) });
  const blackMetal = new MeshStandardMaterial({ color: 0x1b1b1c, roughness: 0.38, metalness: 0.8 });
  const lemonM = new MeshPhysicalMaterial({ color: 0xe9c22a, roughness: 0.42, clearcoat: 0.4, clearcoatRoughness: 0.4 });
  const leafM = new MeshStandardMaterial({ color: 0x55663f, roughness: 0.6, side: DoubleSide });
  const glassM = new MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.06, transmission: 1, thickness: 0.02, ior: 1.45 });
  const bulbM = new MeshBasicMaterial({ color: new Color(4, 3.3, 2.4) }); bulbM.toneMapped = false;
  const floorMat = new MeshStandardMaterial({ map: tex('plancher'), roughnessMap: tex('plancher-r', false), normalMap: tex('plancher-n', false), roughness: 1, color: 0xbdb5aa });
  [floorMat.map, floorMat.roughnessMap, floorMat.normalMap].forEach(t => { t.wrapS = t.wrapT = RepeatWrapping; t.repeat.set(5, 5); });
  floorMat.normalScale.set(0.25, 0.25);
  const wallMat = new MeshStandardMaterial({ map: tex('mur'), normalMap: tex('mur-n', false), roughness: 0.95, color: 0xddd7ce });
  [wallMat.map, wallMat.normalMap].forEach(t => { t.wrapS = t.wrapT = RepeatWrapping; t.repeat.set(4, 2); });
  wallMat.normalScale.set(0.4, 0.4); wallMat.shadowSide = DoubleSide;

  function applyDef(mat, d) {
    if (d.tex) {
      const n = tex(d.tex + '-n', false), r = tex(d.tex + '-r', false);
      [n, r].forEach(t => { t.repeat.set(d.scale, d.scale); t.offset.set(0.31, 0.17); });
      mat.normalMap = n; mat.roughnessMap = r; mat.normalScale.set(d.nrm, d.nrm);
    } else { mat.normalMap = flatN; mat.roughnessMap = null; mat.normalScale.set(0, 0); }
    mat.roughness = d.rough;
    if (d.cc != null) mat.clearcoat = d.cc;
    mat.needsUpdate = true;
  }
  function setPair(mat, a, b, t) {
    const u = mat.userData.u;
    u.uMapA.value = colorOf(a); u.uSA.value = a.scale || 1;
    u.uMapB.value = colorOf(b); u.uSB.value = b.scale || 1;
    u.uSweep.value = t;
  }

  /* Scène */
  const root = new Group(); scene.add(root);
  const add = (geo, mat, x, y, z, parent = root, cast = true, recv = true) => {
    const m = new Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = recv; parent.add(m); return m;
  };
  const rb = (w, h, d, r = 0.004, s = 3) => new RoundedBoxGeometry(w, h, d, s, r);

  // Sol et murs
  const floor = add(new PlaneGeometry(30, 30), floorMat, 0, 0, 0, root, false); floor.rotation.x = -Math.PI / 2;
  add(new PlaneGeometry(14, 3.4), wallMat, 0.6, 1.7, -1.86, root, false);
  // mur de gauche avec grande fenêtre (lumière et reflets sur la pierre)
  const leftWall = new Group(); leftWall.position.set(-3.6, 0, 0); leftWall.rotation.y = Math.PI / 2; root.add(leftWall);
  [[-2.75, 1.7, 2.9, 3.4], [3.05, 1.7, 2.9, 3.4], [0.15, 0.22, 2.9, 0.44], [0.15, 3.17, 2.9, 0.46]].forEach(([x, y, w, h]) => add(new PlaneGeometry(w, h), wallMat, x, y, 0, leftWall, true, true));
  const skyM = new MeshBasicMaterial({ color: new Color(1.7, 1.66, 1.6) }); skyM.toneMapped = false;
  add(new PlaneGeometry(3.0, 2.6), skyM, 0.15, 1.7, -0.4, leftWall, false, false);
  [[0.15, 1.7, 0.04, 2.5], [0.15, 1.7, 2.9, 0.04]].forEach(([x, y, w, h]) => add(new BoxGeometry(w, h, 0.06), blackMetal, x, y, -0.02, leftWall, true, false));

  /* Rangée du fond (floue grâce à la profondeur de champ) */
  const BZ = -1.52, BH = 0.88, BD = 0.62, CT = 0.03;
  const runX0 = -2.6, runX1 = 2.0;
  const fronts = [];
  add(new BoxGeometry(runX1 - runX0, 0.1, 0.6), toe, (runX0 + runX1) / 2, 0.05, -1.54);
  add(new BoxGeometry(runX1 - runX0, BH - CT - 0.1, BD - 0.04), carcass, (runX0 + runX1) / 2, 0.1 + (BH - CT - 0.1) / 2, BZ - 0.03);
  let x = runX0;
  [0.6, 0.9, 0.6, 0.6, 0.9, 0.6, 0.4].forEach((w, i) => {
    const cx = x + w / 2, fz = BZ + BD / 2 - 0.01;
    if (w > 0.8) {
      [[0.1, 0.26], [0.36, 0.26], [0.62, 0.23]].forEach(([y0, h]) => {
        fronts.push(add(rb(w - 0.004, h - 0.004, 0.019, 0.002), doorMat, cx, y0 + h / 2, fz));
        add(rb(w * 0.55, 0.012, 0.012, 0.004), handleMat, cx, y0 + h - 0.045, fz + 0.022);
      });
    } else {
      fronts.push(add(rb(w - 0.004, BH - CT - 0.104, 0.019, 0.002), doorMat, cx, 0.1 + (BH - CT - 0.1) / 2, fz));
      add(rb(0.012, 0.22, 0.012, 0.004), handleMat, cx + (i % 2 ? -1 : 1) * (w / 2 - 0.045), BH - 0.2, fz + 0.022);
    }
    x += w;
  });
  const backTop = add(rb(runX1 - runX0 + 0.02, CT, BD + 0.02, 0.003), counterMat, (runX0 + runX1) / 2, BH - CT / 2, BZ + 0.01);
  const splash = add(new BoxGeometry(runX1 - runX0 + 0.02, 0.84, 0.015), counterMat, (runX0 + runX1) / 2, BH + 0.42, -1.845);
  add(new BoxGeometry(0.62, 0.004, 0.4), sinkMat, -0.55, BH + 0.0005, BZ + 0.04, root, false);
  const fauc = new Group(); fauc.position.set(-0.55, BH, BZ - 0.21); root.add(fauc);
  add(new CylinderGeometry(0.017, 0.021, 0.34, 24), handleMat, 0, 0.17, 0, fauc);
  const arc = add(new TorusGeometry(0.11, 0.014, 16, 40, Math.PI), handleMat, 0, 0.34, 0.11, fauc); arc.rotation.y = Math.PI / 2;
  add(new CylinderGeometry(0.014, 0.012, 0.07, 16), handleMat, 0, 0.305, 0.22, fauc);
  add(rb(0.78, 0.006, 0.52, 0.002), new MeshPhysicalMaterial({ color: 0x0b0b0c, roughness: 0.06, clearcoat: 1 }), 1.15, BH + 0.003, BZ + 0.02, root, false);
  // armoires hautes + DEL dessous
  add(new BoxGeometry(runX1 - runX0, 0.72, 0.36), carcass, (runX0 + runX1) / 2, 2.1, -1.68);
  x = runX0; for (let k = 0; k < 9; k++) { const w = (runX1 - runX0) / 9; fronts.push(add(rb(w - 0.004, 0.716, 0.019, 0.002), doorMat, x + w / 2, 2.1, -1.49)); x += w; }
  add(new BoxGeometry(runX1 - runX0, 0.03, 0.34), new MeshStandardMaterial({ color: 0x1b1a19, roughness: 0.7 }), (runX0 + runX1) / 2, 1.73, -1.68, root, false);
  const ledM = new MeshBasicMaterial({ color: new Color(3.2, 2.7, 2.1) }); ledM.toneMapped = false;
  add(new BoxGeometry(runX1 - runX0 - 0.1, 0.006, 0.02), ledM, (runX0 + runX1) / 2, 1.714, -1.56, root, false, false);
  const ledL = new RectAreaLight(0xffe2bd, 3.2, runX1 - runX0, 0.05); ledL.position.set((runX0 + runX1) / 2, 1.71, -1.6); ledL.lookAt((runX0 + runX1) / 2, 0, -1.6); root.add(ledL);
  // colonne + frigo encastré
  const colX = 2.36;
  add(new BoxGeometry(0.72, 2.46, 0.64), carcass, colX, 1.23, -1.53);
  fronts.push(add(rb(0.714, 1.6, 0.019, 0.002), doorMat, colX, 0.9, -1.2));
  fronts.push(add(rb(0.714, 0.74, 0.019, 0.002), doorMat, colX, 2.08, -1.2));
  add(rb(0.012, 0.6, 0.012, 0.004), handleMat, colX - 0.3, 1.05, -1.17);
  add(new BoxGeometry(0.8, 2.46, 0.64), carcass, colX + 0.76, 1.23, -1.53);
  fronts.push(add(rb(0.794, 2.34, 0.019, 0.002), doorMat, colX + 0.76, 1.21, -1.2));
  add(rb(0.012, 0.9, 0.012, 0.004), handleMat, colX + 0.42, 1.2, -1.17);
  const vasePts = []; for (let i = 0; i <= 20; i++) { const t = i / 20; vasePts.push(new Vector2(0.045 + Math.sin(t * Math.PI) * 0.035 - t * 0.01, t * 0.24)); }
  add(new LatheGeometry(vasePts, 40), ceramicDark, -1.75, BH, BZ - 0.12);
  [[-1.6, 0.18], [-1.49, 0.12]].forEach(([px, h]) => add(new CylinderGeometry(0.05, 0.05, h, 32), ceramic, px, BH + h / 2, BZ - 0.15));

  /* L'îlot en cascade */
  const IL = 2.8, IW = 1.05, IH = 0.92, IZ = 0.25, T = 0.03;
  const island = new Group(); island.position.set(-0.15, 0, IZ); root.add(island);
  const top = add(rb(IL, T, IW, 0.003, 4), counterMat, 0, IH - T / 2, 0, island);
  const sideL = add(rb(T, IH - T + 0.001, IW, 0.003, 4), counterMat, -IL / 2 + T / 2, (IH - T) / 2, 0, island);
  const sideR = add(rb(T, IH - T + 0.001, IW, 0.003, 4), counterMat, IL / 2 - T / 2, (IH - T) / 2, 0, island);
  add(new BoxGeometry(IL - 2 * T - 0.01, IH - T - 0.08, IW - 0.34), carcass, 0, 0.08 + (IH - T - 0.08) / 2, -0.12, island);
  add(new BoxGeometry(IL - 2 * T - 0.004, 0.086, 0.69), toe, 0, 0.043, -0.11, island);
  const iw = (IL - 2 * T) / 3;
  for (let k = 0; k < 3; k++) {
    const cx = -IL / 2 + T + iw * (k + 0.5);
    [[0.085, 0.4], [0.488, 0.4]].forEach(([y0, h]) => {
      fronts.push(add(rb(iw - 0.004, h - 0.004, 0.019, 0.002), doorMat, cx, y0 + h / 2, -IW / 2 + 0.05, island));
      add(rb(iw * 0.5, 0.012, 0.012, 0.004), handleMat, cx, y0 + h - 0.045, -IW / 2 + 0.03, island);
    });
  }
  fronts.push(add(rb(IL - 2 * T - 0.006, IH - T - 0.09, 0.019, 0.002), doorMat, 0, 0.085 + (IH - T - 0.09) / 2, -0.12 + (IW - 0.34) / 2 + 0.011, island));

  /* Tabourets (chêne + cuir) */
  for (let k = -1; k <= 1; k++) {
    const s = new Group(); s.position.set(k * 0.78, 0, IW / 2 + 0.26); s.rotation.y = k * 0.07; island.add(s);
    const cushion = []; for (let i = 0; i <= 18; i++) { const a = i / 18 * Math.PI / 2; cushion.push(new Vector2(0.155 + Math.sin(a) * 0.03, 0.03 + Math.cos(a) * 0.03)); }
    cushion.unshift(new Vector2(0, 0.06)); cushion.push(new Vector2(0.185, 0), new Vector2(0, 0));
    add(new LatheGeometry(cushion, 56), leather, 0, 0.655, 0, s);
    add(new CylinderGeometry(0.19, 0.19, 0.012, 48), oak, 0, 0.65, 0, s);
    for (let a = 0; a < 4; a++) {
      const ang = a * Math.PI / 2 + Math.PI / 4;
      const leg = add(new CylinderGeometry(0.016, 0.013, 0.66, 12), oak, Math.cos(ang) * 0.13, 0.32, Math.sin(ang) * 0.13, s);
      leg.rotation.z = Math.cos(ang) * 0.09; leg.rotation.x = -Math.sin(ang) * 0.09;
    }
    const ring = add(new TorusGeometry(0.152, 0.008, 10, 48), blackMetal, 0, 0.25, 0, s); ring.rotation.x = Math.PI / 2;
  }

  /* Objets sur l'îlot */
  const bowlPts = [];
  for (let i = 0; i <= 24; i++) { const t = i / 24; bowlPts.push(new Vector2(Math.sin(t * Math.PI / 2) * 0.17 + 0.0001, (1 - Math.cos(t * Math.PI / 2)) * 0.085)); }
  for (let i = 24; i >= 0; i--) { const t = i / 24; bowlPts.push(new Vector2(Math.sin(t * Math.PI / 2) * 0.163 + 0.0001, (1 - Math.cos(t * Math.PI / 2)) * 0.085 + 0.006)); }
  add(new LatheGeometry(bowlPts, 64), ceramic, 0.52, IH, -0.06, island);
  [[0.48, -0.08, 0], [0.56, -0.03, 1], [0.53, -0.13, 2], [0.53, -0.07, 3]].forEach(([px, pz, i]) => {
    const l = add(new SphereGeometry(0.038, 24, 18), lemonM, px, IH + 0.04 + (i === 3 ? 0.045 : 0), pz, island); l.scale.set(1, 0.92, 1.18); l.rotation.y = i;
  });
  const board = add(rb(0.46, 0.022, 0.28, 0.008), oak, -0.72, IH + 0.011, 0.05, island); board.rotation.y = 0.18;
  const v2 = []; for (let i = 0; i <= 24; i++) { const t = i / 24; v2.push(new Vector2(0.03 + Math.sin(t * Math.PI * 0.9) * 0.055, t * 0.3)); }
  add(new LatheGeometry(v2, 48), ceramic, -0.15, IH, -0.22, island);
  const twig = new MeshStandardMaterial({ color: 0x4a3a2c, roughness: 0.9 });
  for (let b = 0; b < 5; b++) {
    const br = new Group(); br.position.set(-0.15, IH + 0.25, -0.22); br.rotation.set((b - 2) * 0.16, b * 1.3, (b % 2 ? 1 : -1) * 0.2); island.add(br);
    add(new CylinderGeometry(0.003, 0.005, 0.55, 6), twig, 0, 0.27, 0, br, true, false);
    for (let l = 0; l < 6; l++) { const lf = add(new SphereGeometry(0.022, 8, 6), leafM, Math.sin(l * 2.1) * 0.03, 0.18 + l * 0.06, Math.cos(l * 2.1) * 0.03, br, true, false); lf.scale.set(1, 0.25, 0.55); lf.rotation.z = l; }
  }

  /* Luminaires globes en verre */
  const pendants = [];
  for (let k = -1; k <= 1; k += 2) {
    const p = new Group(); p.position.set(-0.15 + k * 0.62, 0, IZ); root.add(p);
    add(new CylinderGeometry(0.003, 0.003, 1.2, 6), blackMetal, 0, 2.62, 0, p, false, false);
    add(new CylinderGeometry(0.03, 0.03, 0.05, 20), blackMetal, 0, 2.0, 0, p, false, false);
    add(new SphereGeometry(0.15, 40, 28), glassM, 0, 1.85, 0, p, false, false);
    add(new SphereGeometry(0.035, 20, 14), bulbM, 0, 1.86, 0, p, false, false);
    const pl = new PointLight(0xffd5a0, 0.6, 2.6, 2); pl.position.set(0, 1.8, 0); p.add(pl);
    pendants.push(p);
  }

  /* Ombres de contact (ancrent les meubles au sol) */
  const shTex = canvasTex(256, 256, (x, w, h) => { const g = x.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(0,0,0,0.6)'); g.addColorStop(0.55, 'rgba(0,0,0,0.3)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); }, false);
  const boxSh = canvasTex(256, 256, (x, w, h) => { x.filter = 'blur(14px)'; x.fillStyle = 'rgba(0,0,0,0.55)'; x.fillRect(40, 40, w - 80, h - 80); }, false);
  const contact = (tx, w, d, x, z, o = 1) => { const m = new Mesh(new PlaneGeometry(w, d), new MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false, opacity: o, toneMapped: false })); m.rotation.x = -Math.PI / 2; m.position.set(x, 0.0015, z); m.renderOrder = 1; root.add(m); };
  contact(boxSh, IL + 0.32, IW + 0.3, -0.15, IZ, 0.75);
  contact(boxSh, runX1 - runX0 + 0.3, BD + 0.3, (runX0 + runX1) / 2, BZ - 0.02, 0.7);
  contact(boxSh, 1.9, 0.95, colX + 0.38, -1.5, 0.7);
  for (let k = -1; k <= 1; k++) contact(shTex, 0.5, 0.5, -0.15 + k * 0.78, IZ + IW / 2 + 0.26, 0.6);

  /* Lumières */
  scene.add(new HemisphereLight(0xfbf6ef, 0xb9ad9c, 0.32));
  const win = new RectAreaLight(0xfff6ea, 6, 2.8, 2.4); win.position.set(-3.5, 1.7, 0.4); win.lookAt(0, 1.0, 0.4); root.add(win);
  const sun = new DirectionalLight(0xffe7c8, 4.2);
  sun.position.set(-6, 5.2, 2.2); sun.target.position.set(0, 0, 0); scene.add(sun.target);
  sun.castShadow = true;
  const sm = mobile ? 1024 : 2048; sun.shadow.mapSize.set(sm, sm);
  Object.assign(sun.shadow.camera, { left: -4.2, right: 4.2, top: 4, bottom: -4, near: 1, far: 18 });
  sun.shadow.radius = 3; sun.shadow.bias = -0.00015; sun.shadow.normalBias = 0.004;
  scene.add(sun);
  const fill = new DirectionalLight(0xe8eefc, 0.35); fill.position.set(5, 3, 6); scene.add(fill);

  // UV en mètres, motif continu sur les chants de l'îlot
  root.updateMatrixWorld(true);
  [top, sideL, sideR].forEach(m => worldUV(m, { fold: IH }));
  worldUV(backTop, { fold: BH }); worldUV(splash);
  fronts.forEach(m => worldUV(m, { vert: true }));

  /* États */
  const state = { counter: opts.counter || 'calacatta', door: opts.door || 'blanc', handle: opts.handle || 'noir', tw: [] };
  setPair(counterMat, COUNTERS[state.counter], COUNTERS[state.counter], 0); applyDef(counterMat, COUNTERS[state.counter]);
  setPair(doorMat, DOORS[state.door], DOORS[state.door], 0); applyDef(doorMat, DOORS[state.door]);
  const applyHandle = k => { const h = HANDLES[k]; handleMat.color.set(h.color); handleMat.metalness = h.metal; handleMat.roughness = h.rough; needRender = 3; };
  applyHandle(state.handle);
  const preload = () => (opts.preload || []).forEach(k => { const d = COUNTERS[k] || DOORS[k]; if (d && d.tex) { colorOf(d); tex(d.tex + '-n', false); tex(d.tex + '-r', false); } });

  function sweep(mat, from, to, dur = 1.5) {
    setPair(mat, from, to, 0);
    const t0 = performance.now(); const tw = { done: false, applied: false };
    tw.step = now => {
      const p = Math.min(1, (now - t0) / (dur * 1000)); const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      mat.userData.u.uSweep.value = e;
      if (e > 0.5 && !tw.applied) { applyDef(mat, to); tw.applied = true; }
      if (p >= 1) { setPair(mat, to, to, 0); tw.done = true; }
    };
    state.tw.push(tw);
  }
  const setCounter = k => { if (!COUNTERS[k] || k === state.counter) return; const f = COUNTERS[state.counter]; state.counter = k; sweep(counterMat, f, COUNTERS[k]); };
  const setDoor = k => { if (!DOORS[k] || k === state.door) return; const f = DOORS[state.door]; state.door = k; sweep(doorMat, f, DOORS[k]); };
  const setHandle = k => { if (HANDLES[k]) { state.handle = k; applyHandle(k); } };

  /* Post-traitement : occlusion, flou de profondeur, halo, tonalité AgX, vignette, grain */
  const composer = new EffectComposer(renderer, { frameBufferType: HalfFloatType, multisampling: mobile ? 0 : 4 });
  composer.addPass(new RenderPass(scene, camera));
  let ao = null;
  if (!mobile && opts.ao !== false) {
    ao = new N8AOPostPass(scene, camera, 2, 2);
    Object.assign(ao.configuration, { aoRadius: 0.55, distanceFalloff: 0.9, intensity: 3.2, aoSamples: 16, denoiseSamples: 8, denoiseRadius: 10, halfRes: true, gammaCorrection: false });
    composer.addPass(ao);
  }
  const dof = new DepthOfFieldEffect(camera, { focusDistance: 4, focusRange: 1.6, bokehScale: mobile ? 2 : 3.2, resolutionScale: 0.5 });
  const bloom = new BloomEffect({ luminanceThreshold: 1.35, luminanceSmoothing: 0.3, intensity: 0.6, mipmapBlur: true, radius: 0.7 });
  const vign = new VignetteEffect({ offset: 0.32, darkness: 0.42 });
  const grain = new NoiseEffect({ premultiply: true, blendFunction: BlendFunction.SCREEN }); grain.blendMode.opacity.value = 0.035;
  const tone = new ToneMappingEffect({ mode: ToneMappingMode.AGX });
  const effects = [];
  if (opts.dof !== false) effects.push(dof);
  effects.push(bloom, tone, new BrightnessContrastEffect({ brightness: -0.015, contrast: 0.14 }), new HueSaturationEffect({ saturation: 0.08 }), vign);
  if (!mobile) effects.push(grain);
  composer.addPass(new EffectPass(camera, ...effects));

  /* Caméra : images clés (position, cible, point net, intensité du flou) */
  const KEYS = opts.keys || [
    { p: [3.4, 1.55, 3.9], t: [-0.25, 0.85, -0.1], f: [1.25, 0.92, 0.55], fov: 30, b: 2.6 },
    { p: [2.05, 1.18, -0.72], t: [-1.1, 0.88, 0.3], f: [0.55, 0.92, 0.05], fov: 32, b: 3.6 },
    { p: [2.75, 1.25, 2.3], t: [1.05, 0.72, 0.55], f: [1.25, 0.9, 0.78], fov: 26, b: 4.2 },
    { p: [-2.4, 2.25, 4.6], t: [0.1, 0.9, -0.5], f: [-0.1, 0.92, 0.2], fov: 32, b: 2.2 }
  ];
  const camPos = new Vector3(), target = new Vector3(), focus = new Vector3();
  let bokeh = 3;
  function camAt(p) {
    const n = Math.max(1, KEYS.length - 1); const f = Math.min(n - 1e-6, Math.max(0, p * n)); const i = Math.floor(f); let t = f - i;
    t = t * t * (3 - 2 * t);
    const A = KEYS[i], B = KEYS[i + 1] || KEYS[i], L = (a, b) => a + (b - a) * t;
    camPos.set(L(A.p[0], B.p[0]), L(A.p[1], B.p[1]), L(A.p[2], B.p[2]));
    target.set(L(A.t[0], B.t[0]), L(A.t[1], B.t[1]), L(A.t[2], B.t[2]));
    focus.set(L(A.f[0], B.f[0]), L(A.f[1], B.f[1]), L(A.f[2], B.f[2]));
    camera.fov = L(A.fov, B.fov); bokeh = L(A.b, B.b);
  }
  const intro = { t: opts.intro === false ? 1 : 0, on: false };

  let controls = null;
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  if (opts.orbit) {
    camAt(0); camera.position.copy(camPos);
    controls = new OrbitControls(camera, canvas);
    controls.target.copy(target); controls.enableDamping = true; controls.dampingFactor = 0.07;
    controls.enablePan = false; controls.minDistance = 1.6; controls.maxDistance = 8;
    controls.minPolarAngle = 0.4; controls.maxPolarAngle = 1.5; controls.minAzimuthAngle = -1.1; controls.maxAzimuthAngle = 1.35;
    controls.zoomSpeed = 0.6; controls.rotateSpeed = 0.6; controls.enableZoom = opts.zoom !== false;
    controls.addEventListener('change', () => { needRender = 3; });
    controls.update();
  } else {
    addEventListener('pointermove', e => { mouse.tx = e.clientX / innerWidth - 0.5; mouse.ty = e.clientY / innerHeight - 0.5; }, { passive: true });
  }

  let prog = 0, progT = 0, visible = true, running = true, lastT = performance.now(), slow = 0, level = 2;
  function size() {
    const r = canvas.getBoundingClientRect(); const w = Math.max(2, r.width | 0), h = Math.max(2, r.height | 0);
    renderer.setSize(w, h, false); composer.setSize(w, h, false); camera.aspect = w / h;
    const a = w / h;
    camera.zoom = a < 0.75 ? 0.6 : a < 1.15 ? 0.76 : 1;
    if (opts.shift && a > 1.15) camera.setViewOffset(w, h, -w * opts.shift, 0, w, h);
    else if (opts.shiftY && a <= 1.15) camera.setViewOffset(w, h, 0, -h * opts.shiftY, w, h);
    else camera.clearViewOffset();
    camera.updateProjectionMatrix(); needRender = 3;
  }
  size(); addEventListener('resize', size);
  if ('IntersectionObserver' in window) new IntersectionObserver(es => { visible = es[0].isIntersecting; }, { rootMargin: '100px' }).observe(canvas);

  function degrade() {
    if (level === 2 && ao) { ao.enabled = false; level = 1; }
    else if (level >= 1) { dpr = Math.max(0.85, dpr * 0.75); renderer.setPixelRatio(dpr); size(); level = 0; }
  }

  function frame(now) {
    if (!running) return;
    requestAnimationFrame(frame);
    const dt = Math.min(100, now - lastT); lastT = now;
    if (!visible) return;
    let active = needRender > 0;
    state.tw.forEach(t => { if (!t.done) { t.step(now); active = true; } });
    state.tw = state.tw.filter(t => !t.done);
    if (!controls) {
      prog += (progT - prog) * (1 - Math.exp(-dt / 260));
      mouse.x += (mouse.tx - mouse.x) * 0.04; mouse.y += (mouse.ty - mouse.y) * 0.04;
      camAt(prog);
      if (intro.on && intro.t < 1) intro.t = Math.min(1, intro.t + dt / 3400);
      const ie = 1 - Math.pow(1 - intro.t, 3);
      const drift = Math.sin(now * 0.00018) * 0.05;
      camera.position.set(camPos.x + mouse.x * 0.2 + drift + (1 - ie) * 1.1, camPos.y - mouse.y * 0.1 + (1 - ie) * 0.3, camPos.z + (1 - ie) * 1.5);
      camera.lookAt(target);
      camera.updateProjectionMatrix();
      const fd = camera.position.distanceTo(focus);
      dof.cocMaterial.focusDistance = fd * (1 - (1 - ie) * 0.55);
      dof.cocMaterial.focusRange = Math.max(0.3, fd * 0.2);
      dof.bokehScale = bokeh * (mobile ? 0.45 : 1) * (1 + (1 - ie) * 1.8);
      active = true;
    } else {
      controls.update();
      const fd = camera.position.distanceTo(controls.target);
      dof.cocMaterial.focusDistance = fd; dof.cocMaterial.focusRange = Math.max(1.4, fd * 0.5); dof.bokehScale = 1.4;
    }
    pendants.forEach((p, i) => { p.rotation.z = Math.sin(now * 0.0005 + i * 2) * 0.006; });
    if (active) {
      composer.render(dt / 1000); needRender = Math.max(0, needRender - 1);
      if (dt > 40) { if (++slow > 40) { slow = 0; degrade(); } } else slow = Math.max(0, slow - 1);
    }
  }
  requestAnimationFrame(frame);

  return {
    setCounter, setDoor, setHandle, preload,
    start() { intro.on = true; needRender = 4; },
    setProgress(p, snap) { progT = Math.max(0, Math.min(1, p)); if (snap) prog = progT; },
    on(e, f) { (listeners[e] || (listeners[e] = [])).push(f); if (e === 'ready' && toLoad && loaded === toLoad) f(); },
    get state() { return { counter: state.counter, door: state.door, handle: state.handle }; },
    resize: size, camera, scene, composer,
    dispose() { running = false; composer.dispose(); renderer.dispose(); }
  };
}
