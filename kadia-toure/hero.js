/* La photo se tresse : deux familles de rubans à 45 degrés passent l'une par-dessus l'autre,
   puis s'aplatissent pour former l'image. Même geste pour changer de coiffure. */
import * as T from './lib/three.module.min.js';
const boite = document.getElementById('heroD'), toile = document.getElementById('toile');
const foyer = { envol: [.42, .3], velours: [.5, .2], cornrows: [.55, .45], rouge: [.5, .12], boheme: [.45, .2] };
const charge = src => new Promise((ok, non) => { const i = new Image(); i.onload = () => ok(i); i.onerror = non; i.src = src; });
try {
  const vues = (await import('./vues.js')).default, cle = Object.keys(vues);
  const rendu = new T.WebGLRenderer({ canvas: toile, antialias: true, alpha: true, powerPreference: 'high-performance' });
  rendu.setPixelRatio(Math.min(devicePixelRatio, 2)); let casse = false; rendu.debug.onShaderError = () => { casse = true; toile.remove(); };
  const tex = {}; const prete = async k => tex[k] ||= await charge(vues[k]).then(i => { const t = new T.Texture(i); t.minFilter = T.LinearMipmapLinearFilter; t.anisotropy = 4; t.colorSpace = T.NoColorSpace; t.needsUpdate = true; t.userData = { a: i.width / i.height, f: foyer[k] }; return t; });
  await prete('envol');
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, 1, 9000);
  const u = { uT: { value: tex.envol }, uF: { value: tex.envol }, uC: { value: new T.Vector4(1, 1, 0, 0) }, uD: { value: new T.Vector4(1, 1, 0, 0) }, uS: { value: new T.Vector2(1, 1) }, uW: { value: 100 }, uL: { value: 1000 }, uP: { value: 0 }, uH: { value: 1 }, uM: { value: new T.Vector3(0, 0, 0) }, uFond: { value: 0 } };
  const VS = `attribute vec4 r; attribute float g; uniform float uW,uL,uP,uH; uniform vec2 uS; uniform vec3 uM; varying vec2 vP; varying float vZ,vB,vA,vK,vS;
    void main(){ float fam=r.x,i=r.y,a=r.z*uL,b=r.w; vec2 d=fam<.5?vec2(.7071,.7071):vec2(-.7071,.7071), n=fam<.5?vec2(-.7071,.7071):vec2(.7071,.7071);
      float e=clamp(uP*1.75-g*.75,0.,1.); e=1.-pow(1.-e,3.4); float sens=mod(i,2.)<.5?1.:-1.; float aa=a+(1.-e)*uL*1.12*sens;
      vec2 lib=d*aa+n*(i*uW); float m=uM.z*exp(-dot(lib-uM.xy,lib-uM.xy)/(uW*uW*3.2)); float h=max(uH,m*.55);
      float si=mod(abs(i),2.)<.5?1.:-1.; float ph=3.14159*aa/uW; float z=si*(fam<.5?1.:-1.)*cos(ph);
      float larg=uW*mix(1.012,.86,h); vec2 mat=d*a+n*(i*uW+b*larg); vec2 pos=d*aa+n*(i*uW+b*larg);
      vP=mat/uS+.5; vZ=z; vB=b*2.; vA=aa/uW; vK=h; vS=-si*(fam<.5?1.:-1.)*sin(ph)*(fam<.5?1.:-.6);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,z*h*uW*.34,1.); }`;
  const FS = `precision highp float; uniform sampler2D uT; uniform vec4 uC; varying vec2 vP; varying float vZ,vB,vA,vK,vS;
    void main(){ vec2 p=vec2(vP.x,1.-vP.y)*uC.xy+uC.zw; if(p.x<-.02||p.x>1.02||p.y<-.02||p.y>1.02) discard; vec3 c=texture2D(uT,vec2(p.x,1.-p.y)).rgb;
      float om=mix(1.,.38,smoothstep(.25,-.9,vZ)); float bord=1.-.5*pow(abs(vB),3.); float lum=1.+.32*vS; float fil=1.+.09*sin(vB*46.)+.05*sin(vB*97.+vA);
      vec3 o=c*om*bord*lum*fil; o+=.10*pow(max(vZ,0.),6.)*(1.-abs(vB)); gl_FragColor=vec4(mix(c,o,smoothstep(0.,.5,vK)),1.); }`;
  const N = 6, SEG = 90, pos = [], r = [], g = [], ix = []; let v = 0;
  for (let f = 0; f < 2; f++) for (let i = -N; i <= N; i++) { const gr = Math.abs(i) / N * .75 + (f ? .18 : 0) + ((i * 7 + 21) % 5) * .015; for (let s = 0; s <= SEG; s++) for (let b = 0; b <= 4; b++) { pos.push(0, 0, 0); r.push(f, i, s / SEG - .5, b / 4 - .5); g.push(gr); if (s < SEG && b < 4) { const q = v; ix.push(q, q + 1, q + 5, q + 1, q + 6, q + 5); } v++; } }
  const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(new Float32Array(pos), 3)); geo.setAttribute('r', new T.BufferAttribute(new Float32Array(r), 4)); geo.setAttribute('g', new T.BufferAttribute(new Float32Array(g), 1)); geo.setIndex(ix);
  const rubans = new T.Mesh(geo, new T.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: FS, side: T.DoubleSide })); rubans.frustumCulled = false;
  const fond = new T.Mesh(new T.PlaneGeometry(1, 1), new T.ShaderMaterial({ uniforms: u, depthTest: false, depthWrite: false, vertexShader: 'uniform vec2 uS;varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position.xy*uS,0.,1.);}', fragmentShader: 'precision highp float;varying vec2 v;uniform sampler2D uF;uniform vec4 uD;uniform float uFond;void main(){vec2 p=vec2(v.x,1.-v.y)*uD.xy+uD.zw;gl_FragColor=vec4(texture2D(uF,vec2(p.x,1.-p.y)).rgb,1.)*uFond;}', transparent: true }));
  fond.renderOrder = -1; scene.add(fond, rubans);
  const cadre = (t, val, a) => { const ai = t.userData.a, f = t.userData.f; if (a > ai) { const s = ai / a; val.set(1, s, 0, (1 - s) * f[1]); } else { const s = a / ai; val.set(s, 1, (1 - s) * f[0], 0); } };
  let w = 1, h = 1;
  const dessine = () => { if (!casse) rendu.render(scene, cam); };
  function mesurer() { w = boite.clientWidth; h = boite.clientHeight; rendu.setSize(w, h, false); cam.aspect = w / h; cam.position.z = h / 2 / Math.tan(15 * Math.PI / 180); cam.updateProjectionMatrix(); u.uS.value.set(w, h); const diag = Math.hypot(w, h); u.uW.value = diag / (N * 2 - 2.2); u.uL.value = diag * 1.12; cadre(u.uT.value, u.uC.value, w / h); cadre(u.uF.value, u.uD.value, w / h); dessine(); }
  new ResizeObserver(mesurer).observe(boite); mesurer();
  let actuel = 'envol', tl;
  function tresse(k, d = 2.6) {
    tl?.progress(1); const t = tex[k]; u.uT.value = t; cadre(t, u.uC.value, w / h); rubans.visible = true; actuel = k;
    return new Promise(ok => { tl = gsap.timeline({ onUpdate: dessine, onComplete: () => { u.uF.value = t; u.uD.value.copy(u.uC.value); u.uFond.value = 1; dessine(); ok(); } }).fromTo(u.uP, { value: 0 }, { value: 1, duration: d, ease: 'power1.inOut' }, 0).fromTo(u.uH, { value: 1 }, { value: 0, duration: d * .42, ease: 'power2.inOut' }, d * .72); });
  }
  let vu = true, but = 0; new IntersectionObserver(e => vu = e[0].isIntersecting).observe(boite);
  boite.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const b = boite.getBoundingClientRect(); u.uM.value.x = e.clientX - b.left - w / 2; u.uM.value.y = h / 2 - (e.clientY - b.top); but = 1; clearTimeout(boite._t); boite._t = setTimeout(() => but = 0, 260); });
  boite.addEventListener('pointerleave', () => but = 0);
  gsap.ticker.add(() => { if (!vu || casse) return; const z = u.uM.value.z, n = z + (but - z) * .07; if (Math.abs(n - z) > .0004 || n > .004) { u.uM.value.z = n; dessine(); } });
  boite.classList.add('pret');
  window.HERO = { voir: async k => { if (k === actuel) return; await prete(k); return tresse(k, 2); }, u, dessine };
  await tresse('envol', LVO.reduit ? 1.4 : 3); cle.forEach((k, i) => setTimeout(() => prete(k), 400 * i));
  if (location.hash === '#debug') console.log(rendu.info.render);
} catch (e) { toile.remove(); boite.classList.add('pret'); console.warn('Photo fixe utilisée', e); }
