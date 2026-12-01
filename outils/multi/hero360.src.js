// LVO — héros 360 Multi Comptoirs : vraie cuisine 3D éclairée d'avance (cartes de lumière Blender),
// la caméra fait le tour de l'îlot au défilement et le comptoir change de matériau.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

// l'environnement ne sert qu'aux reflets : la lumière diffuse vient déjà des cartes de lumière
THREE.ShaderChunk.lights_fragment_maps = THREE.ShaderChunk.lights_fragment_maps.replace(/iblIrradiance \+= getIBLIrradiance\( geometryNormal \);/, '');

export function init(canvas, o) {
  const base = o.base, onProgress = o.onProgress || (() => {}), onState = o.onState || (() => {});
  const MATS = o.mats; // [{k, rough, nscale, rep}]
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); } catch (e) { return null; }
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = o.exposure || 1.0;
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#e9edf2');
  const cam = new THREE.PerspectiveCamera(48, 16 / 9, 0.05, 60);
  const mgr = new THREE.LoadingManager(); mgr.onProgress = (u, a, b) => onProgress(a / b);
  const tl = new THREE.TextureLoader(mgr);
  const tex = (url, srgb = true, rep = 1) => { const t = tl.load(url); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); t.anisotropy = 8; return t; };
  const LM = o.lm; // {part: M}
  const lmTex = {};
  const lightmap = p => { if (!lmTex[p]) { const t = tl.load(`${base}k360/lm_${p}.jpg`); t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.channel = 1; lmTex[p] = t; } return lmTex[p]; };
  const K = o.lmScale || 1.0;
  const std = (p, props) => { const m = new THREE.MeshStandardMaterial(props); if (LM[p]) { m.lightMap = lightmap(p); m.lightMapIntensity = LM[p] * Math.PI * K; } return m; };
  const stoneTex = {};
  const stone = k => { if (stoneTex[k]) return stoneTex[k]; const r = 1 / (MATS.find(m => m.k === k).size || 1.4); return (stoneTex[k] = { map: tex(`${base}tex/${k}.jpg`, true, r), normalMap: tex(`${base}tex/${k}-n.jpg`, false, r) }); };
  const MAT = {
    sol: std('sol', { map: tex(`${base}tex/chene.jpg`, true, 1 / 0.62), color: '#d8c2a6', roughness: 0.5 }),
    murs: std('murs', { color: '#efebe5', roughness: 1 }),
    plafond: std('plafond', { color: '#f6f4f0', roughness: 1 }),
    armoires: std('armoires', { color: '#f1efeb', roughness: 0.32 }),
    bois: std('bois', { map: tex(`${base}tex/chene.jpg`, true, 1 / 1.2), roughness: 0.55 }),
    noir: std('noir', { color: '#1d1d1f', roughness: 0.35, metalness: 0.5 }),
    dosseret: std('dosseret', { color: '#eceae6', roughness: 0.18 }),
    electro: std('electro', { color: '#101113', roughness: 0.08, metalness: 0.3 }),
    inox: std('inox', { color: '#c9c9c7', roughness: 0.25, metalness: 1 }),
    tissu: std('tissu', { color: '#c9b49a', roughness: 0.85 }),
    citron: std('citron', { color: '#e8c536', roughness: 0.4 }),
    toile: std('toile', { map: tex(`${base}tex/granit-dore.jpg`, true, 0.55), roughness: 0.95 }),
    lum: new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 2.7, 2.1) }),
  };
  // comptoir : deux couches, la 2e se dévoile par un balayage lumineux
  const sweepU = { uS: { value: -1 }, uDir: { value: 1 } };
  const counterMat = (k, top) => {
    const s = stone(k), c = MATS.find(m => m.k === k);
    const m = std('comptoir', { map: s.map, normalMap: s.normalMap, normalScale: new THREE.Vector2(c.n, c.n), roughness: c.rough });
    if (top) {
      m.polygonOffset = true; m.polygonOffsetFactor = -1; m.polygonOffsetUnits = -1;
      m.onBeforeCompile = sh => {
        Object.assign(sh.uniforms, sweepU);
        sh.vertexShader = 'varying vec3 vWp;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvWp = (modelMatrix * vec4(transformed, 1.0)).xyz;');
        sh.fragmentShader = 'varying vec3 vWp; uniform float uS, uDir;\n' + sh.fragmentShader
          .replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nfloat sx = (vWp.x * uDir - vWp.z * 0.35 + sin(vWp.z * 7.0 + vWp.x * 3.0) * 0.06) / 4.6 + 0.5; if (sx > uS) discard;')
          .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vec3(1.0, 0.96, 0.88) * exp(-abs(sx - uS) * 55.0) * 2.2 * step(0.001, uS) * step(uS, 0.999);');
      };
      m.customProgramCacheKey = () => 'sweep';
    }
    return m;
  };
  let meshA = null, meshB = null, cur = 0, target = 0, sweepT = 1, sweeping = false;
  let ready = false;
  const gl = new GLTFLoader(mgr);
  gl.load(`${base}k360/cuisine.glb`, g => {
    g.scene.traverse(n => {
      if (!n.isMesh) return;
      const p = n.name.replace(/[._]\d+$/, '');
      if (p === 'comptoir') { meshA = n; n.material = counterMat(MATS[0].k, false); return; }
      n.material = MAT[p] || MAT.murs;
    });
    scene.add(g.scene);
    meshB = meshA.clone(); meshB.material = counterMat(MATS[0].k, true); meshB.visible = false; meshB.renderOrder = 2; meshA.parent.add(meshB);
    // ciel derrière la fenêtre et la porte-patio
    const sky = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 2.55, 2.75) });
    const win = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.6), sky); win.position.set(-4.12, 1.65, 0.1); win.rotation.y = Math.PI / 2; scene.add(win);
    const door = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 2.5), sky); door.position.set(-0.1, 1.15, 3.62); door.rotation.y = Math.PI; scene.add(door);
    // cadres noirs de la fenêtre et de la porte-patio
    const fm = new THREE.MeshStandardMaterial({ color: '#1b1b1c', roughness: 0.5, emissive: '#2a2a2a' });
    const bar = (x0, x1, y0, y1, z0, z1) => { const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), fm); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); scene.add(m); };
    const W = 0.05;
    for (const yb of [-1.6, -0.6, 0.4, 1.4]) bar(-4.09, -4.02, 0.95, 2.35, -yb - W / 2, -yb + W / 2);
    for (const zz of [0.95, 2.35 - W]) bar(-4.09, -4.02, zz, zz + W, -1.4, 1.6);
    for (const xb of [-1.7, -0.1, 1.5]) bar(xb - W / 2, xb + W / 2, 0, 2.35, 3.53, 3.6);
    bar(-1.7, 1.5, 2.35 - W, 2.35, 3.53, 3.6);
  });
  mgr.onLoad = () => {
    // reflets : on photographie la cuisine elle-même depuis l'îlot
    const pm = new THREE.PMREMGenerator(renderer);
    const env = pm.fromScene(scene, 0.015, 0.05, 40, { position: new THREE.Vector3(0, 1.35, -0.1) }).texture;
    const glossy = { armoires: 0.45, noir: 0.8, dosseret: 0.7, electro: 1, inox: 1, sol: 0.3, citron: 0.4 };
    for (const [k, v] of Object.entries(glossy)) { MAT[k].envMap = env; MAT[k].envMapIntensity = v; MAT[k].needsUpdate = true; }
    scene.userData.env = env;
    [meshA, meshB].forEach(m => { m.material.envMap = env; m.material.envMapIntensity = 0.9; m.material.needsUpdate = true; });
    ready = true; o.onReady && o.onReady();
  };
  const setCounter = (mesh, k, top) => { const nm = counterMat(k, top); nm.envMap = scene.userData.env; nm.envMapIntensity = 0.9; mesh.material.dispose(); mesh.material = nm; };
  // caméra
  const C = new THREE.Vector3(0, 0.82, -0.05);
  let pT = 0, pC = 0, intro = 0, t0 = performance.now();
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  addEventListener('pointermove', e => { mouse.tx = e.clientX / innerWidth - 0.5; mouse.ty = e.clientY / innerHeight - 0.5; }, { passive: true });
  const size = () => { const w = canvas.clientWidth, h = canvas.clientHeight; renderer.setSize(w, h, false); cam.aspect = w / h; cam.fov = w / h < 1.3 ? 58 : 48; cam.updateProjectionMatrix(); };
  size(); addEventListener('resize', size);
  let visible = true;
  if ('IntersectionObserver' in window) new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(canvas);
  const stateOf = p => Math.min(MATS.length - 1, Math.floor(p * MATS.length));
  function frame(now) {
    requestAnimationFrame(frame);
    if (!ready || !visible) return;
    const dt = Math.min(0.05, (now - t0) / 1000); t0 = now;
    pC += (pT - pC) * (1 - Math.pow(0.0008, dt));
    mouse.x += (mouse.tx - mouse.x) * 0.05; mouse.y += (mouse.ty - mouse.y) * 0.05;
    intro = Math.min(1, intro + dt / 2.6); const ie = 1 - Math.pow(1 - intro, 3);
    // un tour complet de l'îlot
    const a = THREE.MathUtils.degToRad(-62 + pC * 360 - (1 - ie) * 28);
    const bob = Math.sin(pC * Math.PI * 4) * 0.06;
    cam.position.set(3.05 * Math.cos(a), 1.52 + bob + (1 - ie) * 0.25, -(2.3 * Math.sin(a) + 0.05));
    const look = C.clone(); look.x += mouse.x * 0.25; look.y -= mouse.y * 0.15;
    cam.lookAt(look);
    // matériaux
    const s = stateOf(pC);
    if (s !== target && !sweeping) {
      target = s; sweeping = true; sweepT = 0;
      setCounter(meshB, MATS[target].k, true); meshB.visible = true; sweepU.uDir.value = target > cur ? 1 : -1;
      onState(target);
    }
    if (sweeping) {
      sweepT = Math.min(1, sweepT + dt / 1.5);
      const e = sweepT < 0.5 ? 4 * sweepT ** 3 : 1 - Math.pow(-2 * sweepT + 2, 3) / 2;
      sweepU.uS.value = e * 1.1;
      if (sweepT >= 1) { setCounter(meshA, MATS[target].k, false); meshB.visible = false; cur = target; sweeping = false; sweepU.uS.value = -1; }
    }
    renderer.render(scene, cam);
  }
  requestAnimationFrame(frame);
  return { setProgress: p => { pT = p; }, renderer };
}
