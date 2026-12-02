// LVO — héros 360 Multi Comptoirs : vraie cuisine 3D éclairée d'avance (cartes de lumière Blender),
// la caméra fait le tour de l'îlot au défilement et le comptoir change de matériau.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';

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
    murs: std('murs', { color: '#f3eee7', roughness: 1 }),
    plafond: std('plafond', { color: '#f8f6f2', roughness: 1 }),
    plante: std('plante', { color: '#55743d', roughness: 0.55, side: THREE.DoubleSide }),
    pot: std('pot', { color: '#d9d1c5', roughness: 0.75 }),
    vaisselle: std('vaisselle', { color: '#f3f0ea', roughness: 0.12 }),
    livre: std('livre', { color: '#3c5563', roughness: 0.75 }),
    tapis: std('tapis', { map: tex(`${base}k360/tapis.jpg`, true, 1 / 1.1), roughness: 1 }),
    led: new THREE.MeshBasicMaterial({ color: new THREE.Color(3.4, 2.8, 2.1) }),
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
    const m = new THREE.MeshPhysicalMaterial({ map: s.map, normalMap: s.normalMap, normalScale: new THREE.Vector2(c.n ?? 0.3, c.n ?? 0.3), roughness: (c.rough ?? 0.12) + 0.15, clearcoat: c.cc ?? 1, clearcoatRoughness: c.ccr ?? 0.04 });
    m.lightMap = lightmap('comptoir'); m.lightMapIntensity = LM.comptoir * Math.PI * K;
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
  MATS.forEach(m => stone(m.k));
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
    // fenêtre et porte-patio retirées : on bouche les ouvertures avec un mur
    if (!o.noWindows) {
      const view = img => new THREE.MeshBasicMaterial({ map: tex(`${base}k360/${img}`, true, 1), color: new THREE.Color(1.35, 1.35, 1.35) });
      const win = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 1.72), view('jardin.jpg')); win.position.set(-4.45, 1.62, 0.1); win.rotation.y = Math.PI / 2; scene.add(win);
      const door = new THREE.Mesh(new THREE.PlaneGeometry(3.9, 2.85), view('jardin-p.jpg')); door.position.set(-0.1, 1.25, 3.95); door.rotation.y = Math.PI; scene.add(door);
    } else {
      const wm = new THREE.MeshBasicMaterial({ color: o.wallColor || '#e3c8ab' });
      const w1 = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.6), wm); w1.position.set(-3.999, 1.65, 0.1); w1.rotation.y = Math.PI / 2; scene.add(w1);
      const w2 = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 2.5), wm); w2.position.set(-0.1, 1.2, 3.499); w2.rotation.y = Math.PI; scene.add(w2);
    }
    if (!o.noWindows) addBeams();
  });
  // ---------- rayons de soleil par la fenêtre + poussière qui flotte ----------
  const SUN = new THREE.Vector3(0.749, -0.53, -0.398).normalize();
  const beamU = { uT: { value: 0 }, uCam: { value: new THREE.Vector3() } };
  function addBeams() {
    const geo = new THREE.BufferGeometry(), P = [], UV = [], I = [];
    const panes = [[-1.4, -0.4], [-0.4, 0.6], [0.6, 1.6]];
    panes.forEach(([z0, z1], k) => {
      const q = [[0.98, z0 + 0.04], [0.98, z1 - 0.04], [2.32, z1 - 0.04], [2.32, z0 + 0.04]];
      const b = P.length / 3;
      q.forEach(([y, z]) => { P.push(-4.02, y, z); UV.push(0, y); });
      q.forEach(([y, z]) => { const t = y / -SUN.y; P.push(-4.02 + SUN.x * t, 0.005, z + SUN.z * t); UV.push(1, y); });
      const f = [[0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]];
      f.forEach(([a, bq, c, d]) => I.push(b + a, b + bq, b + c, b + a, b + c, b + d));
    });
    geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2)); geo.setIndex(I);
    const bm = new THREE.ShaderMaterial({ uniforms: beamU, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
      vertexShader: 'varying vec2 vU; varying vec3 vP; void main(){ vU = uv; vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `varying vec2 vU; varying vec3 vP; uniform float uT;
        uniform vec3 uCam;
        float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
        float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
        void main(){ float a = (1.0 - vU.x) * smoothstep(0.0, 0.12, vU.x) ; float s = 0.65 + 0.35 * n(vec2(vP.z * 3.0 + uT * 0.05, vP.y * 2.0));
          float dc = smoothstep(0.4, 2.2, distance(vP, uCam)); gl_FragColor = vec4(vec3(1.0, 0.9, 0.74) * a * s * 0.016 * dc, 1.0); }` });
    const beams = new THREE.Mesh(geo, bm); beams.renderOrder = 5; scene.add(beams);
    // poussière dans la lumière
    const N = 700, dp = new Float32Array(N * 3), ph = new Float32Array(N);
    for (let i = 0; i < N; i++) { const y = 0.98 + Math.random() * 1.34, t = Math.random() * (y / -SUN.y); dp[i * 3] = -4.02 + SUN.x * t; dp[i * 3 + 1] = y + SUN.y * t; dp[i * 3 + 2] = -1.4 + Math.random() * 3 + SUN.z * t; ph[i] = Math.random() * 6.28; }
    const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(dp, 3)); dg.setAttribute('ph', new THREE.BufferAttribute(ph, 1));
    const dm = new THREE.ShaderMaterial({ uniforms: beamU, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `attribute float ph; uniform float uT; varying float vA; void main(){ vec3 p = position; p.y += sin(uT * 0.3 + ph) * 0.06; p.x += cos(uT * 0.21 + ph * 1.7) * 0.05; p.z += sin(uT * 0.17 + ph * 2.3) * 0.05;
        vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = (3.0 + 2.0 * fract(ph)) * (2.2 / -mv.z) * ${(Math.min(devicePixelRatio || 1, 1.5)).toFixed(2)}; vA = 0.55 + 0.45 * sin(uT * 0.8 + ph * 3.0); }`,
      fragmentShader: 'varying float vA; void main(){ float d = length(gl_PointCoord - 0.5); gl_FragColor = vec4(vec3(1.0, 0.93, 0.8) * smoothstep(0.5, 0.0, d) * vA * 0.9, 1.0); }' });
    const dust = new THREE.Points(dg, dm); dust.renderOrder = 6; scene.add(dust);
  }
  mgr.onLoad = () => {
    // reflets : on photographie la cuisine elle-même depuis l'îlot
    const pm = new THREE.PMREMGenerator(renderer);
    const env = pm.fromScene(scene, 0.01, 0.05, 40, { size: 1024, position: new THREE.Vector3(0, 1.3, -0.1) }).texture;
    const glossy = { armoires: 0.45, noir: 0.8, dosseret: 0.7, electro: 1, inox: 1, sol: 0.3, citron: 0.4, vaisselle: 0.8, plante: 0.3 };
    for (const [k, v] of Object.entries(glossy)) { MAT[k].envMap = env; MAT[k].envMapIntensity = v; MAT[k].needsUpdate = true; }
    scene.userData.env = env;
    [meshA, meshB].forEach(m => { m.material.envMap = env; m.material.envMapIntensity = 1.0; m.material.needsUpdate = true; });
    if (o.prep) {
    // tout préparer d'avance (textures envoyées à la carte graphique, matériaux compilés) : aucune saccade aux changements
    MATS.forEach(m => { MC_[m.k] = { a: counterMat(m.k, false), b: counterMat(m.k, true) }; [MC_[m.k].a, MC_[m.k].b].forEach(x => { x.envMap = env; x.envMapIntensity = 1.0; }); });
    const keepA = meshA.material, keepB = meshB.material, vis = meshB.visible; meshB.visible = true;
    MATS.forEach(m => { const st = stone(m.k); renderer.initTexture(st.map); renderer.initTexture(st.normalMap); meshA.material = MC_[m.k].a; meshB.material = MC_[m.k].b; renderer.compile(scene, cam); });
    meshA.material = MC_[MATS[0].k].a; meshB.material = MC_[MATS[0].k].b; meshB.visible = vis; keepA.dispose(); keepB.dispose();
    }
    ready = true; tStart = performance.now(); lastCh = tStart; o.onReady && o.onReady();
  };
  const MC_ = {};
  const setCounter = (mesh, k, top) => { if (MC_[k]) { mesh.material = top ? MC_[k].b : MC_[k].a; return; } const nm = counterMat(k, top); nm.envMap = scene.userData.env; nm.envMapIntensity = 1.0; mesh.material = nm; };
  // caméra
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  // points de passage : plan large → gros plan rasant sur le comptoir → arrière de l'îlot → gros plan → côté fenêtre → tabourets → plan large
  const KP = [[V(3.3, 2.15, 2.7), V(0, 0.8, 0)], [V(2.45, 1.38, 1.7), V(0.2, 0.9, 0.1)],
    [V(2.2, 1.2, 0.8), V(-0.5, 0.88, 0.05)], [V(2.05, 1.14, 0.4), V(-0.8, 0.88, 0.0)],
    [V(2.35, 1.45, -1.25), V(-0.3, 0.86, 0.1)], [V(0.6, 1.6, -2.2), V(0, 0.88, 0.25)],
    [V(-1.75, 1.22, -1.25), V(-0.1, 0.88, 0.15)], [V(-2.1, 1.16, -0.75), V(0.2, 0.88, 0.15)],
    [V(-2.7, 1.1, 0.4), V(0.1, 0.92, 0.1)], [V(-2.3, 1.35, 2.0), V(0, 0.88, 0)], [V(-0.4, 1.6, 2.9), V(0, 0.85, 0)], [V(1.7, 1.95, 3.05), V(0, 0.8, 0)]];
  const PATH = new THREE.CatmullRomCurve3(KP.map(k => k[0]), false, 'centripetal'), TGT = new THREE.CatmullRomCurve3(KP.map(k => k[1]), false, 'centripetal');
  const FOVK = [2, 0, -8, -10, -2, 1, -8, -10, -3, -1, 0, 2];
  const fovAt = u => { const f = u * (FOVK.length - 1), i = Math.floor(f), t = f - i; const a = FOVK[i], b = FOVK[Math.min(FOVK.length - 1, i + 1)]; return a + (b - a) * t * t * (3 - 2 * t); };
  let pT = 0, pC = 0, intro = 0, t0 = performance.now(), tStart = 0, lastCh = Infinity, nextS = 0;
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  addEventListener('pointermove', e => { mouse.tx = e.clientX / innerWidth - 0.5; mouse.ty = e.clientY / innerHeight - 0.5; }, { passive: true });
  const rt = new THREE.WebGLRenderTarget(2, 2, { type: THREE.HalfFloatType, samples: 4 });
  const composer = new EffectComposer(renderer, rt);
  composer.addPass(new RenderPass(scene, cam));
  const bloom = new UnrealBloomPass(new THREE.Vector2(2, 2), 0.2, 0.35, 2.6); composer.addPass(bloom);
  composer.addPass(new OutputPass());
  const fin = new ShaderPass({ uniforms: { tDiffuse: { value: null }, uT: { value: 0 }, uV: { value: 1 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform sampler2D tDiffuse; uniform float uT, uV; varying vec2 vUv;
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      void main(){ vec2 d = vUv - 0.5; float r = dot(d, d);
        vec3 c = vec3(texture2D(tDiffuse, vUv - d * r * 0.006).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv + d * r * 0.006).b);
        c *= mix(1.0, smoothstep(0.85, 0.15, r * 1.6), 0.32 * uV);
        c += (h(vUv * 1000.0 + uT) - 0.5) * 0.022;
        gl_FragColor = vec4(c, 1.0); }` });
  composer.addPass(fin);
  let baseFov = 48;
  const size = () => { const w = canvas.clientWidth, h = canvas.clientHeight; renderer.setSize(w, h, false); composer.setPixelRatio(renderer.getPixelRatio()); composer.setSize(w, h); cam.aspect = w / h; baseFov = w / h < 1.3 ? 58 : 48; cam.updateProjectionMatrix(); };
  size(); addEventListener('resize', size);
  let visible = true;
  if ('IntersectionObserver' in window) new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(canvas);
  const stateOf = p => p < 0.19 ? 0 : p < 0.56 ? 1 : 2;
  function frame(now) {
    requestAnimationFrame(frame);
    if (!ready || !visible) return;
    const dt = Math.min(0.05, (now - t0) / 1000); t0 = now;
    pC += (pT - pC) * (1 - Math.pow(0.00005, dt));
    mouse.x += (mouse.tx - mouse.x) * 0.05; mouse.y += (mouse.ty - mouse.y) * 0.05;
    intro = Math.min(1, intro + dt / 1.2); const ie = 1 - Math.pow(1 - intro, 3);
    // trajectoire de cinéma autour de l'îlot (gros plans au moment des changements de matériau)
    const u = Math.max(0, Math.min(0.9999, pC));
    let pos, tgt;
    if (o.fixed) {
      const k = (now - tStart) / 1000;
      pos = new THREE.Vector3(2.05 + Math.sin(k * 0.35) * 0.22, 1.26 + Math.sin(k * 0.23) * 0.04, 1.3 + Math.cos(k * 0.35) * 0.12);
      tgt = new THREE.Vector3(-0.35 + Math.sin(k * 0.35) * 0.1, 0.88, -0.05);
    } else if (o.orbit) {
      // orbite continue autour de l'îlot, cadrée sur le comptoir
      const th = -0.35 + (now - tStart) / 1000 * (Math.PI * 2 / o.orbit);
      pos = new THREE.Vector3(2.65 * Math.cos(th), 1.42 + 0.12 * Math.sin(th * 2), -2.05 * Math.sin(th) + 0.05);
      tgt = new THREE.Vector3(0.25 * Math.cos(th + 0.6), 0.86, 0.05);
    } else { pos = PATH.getPoint(u); tgt = TGT.getPoint(u); }
    pos.y += (1 - ie) * 0.35; pos.x += (1 - ie) * 0.4;
    pos.y += Math.sin(now * 0.0005) * 0.012; pos.x += Math.sin(now * 0.00037) * 0.015;
    cam.position.copy(pos);
    tgt.x += mouse.x * 0.22; tgt.y -= mouse.y * 0.12;
    cam.lookAt(tgt);
    cam.fov = o.fixed ? baseFov - 6 : o.orbit ? baseFov - 2 : baseFov + fovAt(u) * (baseFov / 48); cam.updateProjectionMatrix();
    beamU.uT.value = now / 1000; beamU.uCam.value.copy(cam.position); fin.uniforms.uT.value = (now % 1000) / 10;
    // matériaux
    if (o.cycle && o.prep && !sweeping && now - lastCh >= o.cycle) { lastCh = now; nextS = (cur + 1) % MATS.length; }
    const s = o.cycle ? (o.prep ? nextS : Math.floor(Math.max(0, now - tStart) / o.cycle) % MATS.length) : stateOf(pC);
    if (s !== target && !sweeping) {
      target = s; sweeping = true; sweepT = 0;
      setCounter(meshB, MATS[target].k, true); meshB.visible = true; sweepU.uDir.value = o.cycle ? 1 : target > cur ? 1 : -1;
      onState(target);
    }
    if (sweeping) {
      sweepT = Math.min(1, sweepT + dt / (o.sweep || 1.5));
      const e = sweepT < 0.5 ? 4 * sweepT ** 3 : 1 - Math.pow(-2 * sweepT + 2, 3) / 2;
      sweepU.uS.value = e * 1.1;
      if (sweepT >= 1) { setCounter(meshA, MATS[target].k, false); meshB.visible = false; cur = target; sweeping = false; sweepU.uS.value = -1; lastCh = now; }
    }
    composer.render();
  }
  requestAnimationFrame(frame);
  return { setProgress: p => { pT = p; }, renderer };
}
