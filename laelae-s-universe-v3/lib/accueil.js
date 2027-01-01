// L'accueil : une mannequin de profil, sa vraie tresse dans le dos, devant un soleil d'or. Deux toiles : le soleil derrière le titre, elle devant.
import * as T from './three.slim.js';
import { source } from './image.js';
import { VS_PLAT, FS_SOLEIL, VS_PT, FS_PT } from './heros.js?v=20';
const FS_ELLE = `precision highp float;varying vec2 vU;uniform sampler2D uT,uM;uniform float uTime,uL,uV; uniform vec2 uS;
void main(){vec2 q=vU*.5+.5;vec3 m=texture2D(uM,vec2(q.x,.5+q.y*.4985+.0008)).rgb;float y=1.-q.y;
  // la tresse se balance doucement, depuis l'attache ; elle, elle reste immobile
  float o=sin(uTime*.80-y*2.2)*.70+sin(uTime*1.31-y*4.6)*.30;
  vec2 d=vec2(o*.011+uV*.060,0.)*m.r;
  d+=uS*(m.g-.35)*vec2(.012,.008);                                             // relief : elle se tourne un peu vers la souris
  vec4 c=texture2D(uT,q-d);vec2 w=clamp(q-d,0.,1.);float r=texture2D(uM,vec2(w.x,.5+w.y*.4985+.0008)).b,lu=dot(c.rgb,vec3(.4,.4,.2));
  float vis=smoothstep(0.,1.,uL*1.9-.55-.30*q.x),bo=smoothstep(0.,.55,uL);       // d'abord la silhouette à contre-jour, puis le visage
  vec3 k=c.rgb*mix(.045,1.,vis);
  float cheveu=texture2D(uM,vec2(w.x,w.y*.4985)).r;
  float b=fract(uTime*.085)*2.6-.8,on=exp(-pow((y+q.x*.35-b)*7.,2.));          // un reflet d'or descend le long des tresses
  k+=vec3(1.,.66,.28)*on*cheveu*pow(lu,1.1)*1.5*vis;
  k+=vec3(1.,.80,.50)*r*(.62+.10*sin(uTime*.6)+.30*clamp(uS.x*(q.x-.5)*4.,-1.,1.))*bo;
  float a=c.a*smoothstep(0.,.015,uL);gl_FragColor=vec4(k*a,a);}`;
const lisse = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
const moteur = (canvas, S) => { const r = new T.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'high-performance' }); r.debug.onShaderError = (gl, p, v, f) => { S.casse = true; console.error(gl.getShaderInfoLog(v), gl.getShaderInfoLog(f)); }; r.outputColorSpace = T.LinearSRGBColorSpace; r.setClearColor(0, 0); return r; };
const PRE = { transparent: true, depthTest: false, depthWrite: false, premultipliedAlpha: true, blending: T.CustomBlending ?? 5, blendSrc: 201, blendDst: 205, blendEquation: 100 };
export const RATIO = 780 / 1010; // la photo, en unités : 780 de large, 1010 de haut

export function creerAccueil(fond, devant, { mobile, image }) {
  const S = { W: 1, H: 1, d: 1, casse: false }, r1 = moteur(fond, S), r2 = moteur(devant, S), s1 = new T.Scene(), s2 = new T.Scene(), cam = new T.PerspectiveCamera(6, 1, 1, 400);
  const uS = { uTime: { value: 0 }, uL: { value: 0 } }, soleil = new T.Mesh(new T.PlaneGeometry(6.4, 6.4), new T.ShaderMaterial({ vertexShader: VS_PLAT, fragmentShader: FS_SOLEIL, uniforms: uS, ...PRE })); soleil.renderOrder = 1; soleil.frustumCulled = false; s1.add(soleil);
  const poudre = (n, sc, L) => { let g = 31 + n; const al = () => { g = (g * 16807) % 2147483647; return g / 2147483647; }, a = new Float32Array(n * 4); for (let i = 0; i < a.length; i++) a[i] = al(); const q = new T.BufferGeometry(); q.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 3), 3)); q.setAttribute('aP', new T.BufferAttribute(a, 4)); const u = { uTime: uS.uTime, uPx: { value: 1 }, uL: { value: L }, uV: { value: new T.Vector2() } }, m = new T.Points(q, new T.ShaderMaterial({ vertexShader: VS_PT, fragmentShader: FS_PT, uniforms: u, transparent: true, depthTest: false, depthWrite: false })); m.frustumCulled = false; m.renderOrder = 5; sc.add(m); return u; };
  const uP = poudre(mobile ? 240 : 560, s1, 1);
  const tx = () => { const t = new T.Texture(); t.colorSpace = T.NoColorSpace; t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.anisotropy = 4; return t; }, tT = tx(), tM = tx(); tM.minFilter = T.LinearFilter; tM.generateMipmaps = false;
  const u = { uT: { value: tT }, uM: { value: tM }, uTime: uS.uTime, uL: { value: 0 }, uV: { value: 0 }, uS: { value: new T.Vector2() } }, elle = new T.Mesh(new T.PlaneGeometry(1, 1), new T.ShaderMaterial({ vertexShader: VS_PLAT, fragmentShader: FS_ELLE, uniforms: u, ...PRE })); elle.frustumCulled = false; s2.add(elle);
  return {
    S, get casse() { return S.casse; },
    charger() { const lire = (t, src) => new Promise((ok, ko) => { const im = new Image(); im.onload = () => { t.image = im; t.needsUpdate = true; ok(); }; im.onerror = ko; source(src).then(x => { im.src = x; }); }); return Promise.all([lire(tT, image), lire(tM, 'img/mannequin-c.webp?v=20')]); },
    taille(W, H) { S.W = W; S.H = H; S.d = Math.min(window.devicePixelRatio || 1, 2); r1.setPixelRatio(Math.min(S.d, 1.5)); r2.setPixelRatio(S.d); r1.setSize(W, H, false); r2.setSize(W, H, false); cam.projectionMatrix.set(2 / W, 0, 0, -1, 0, 2 / H, 0, 1, 0, 0, -.01, 0, 0, 0, 0, 1); cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); },
    // x, y : coin haut gauche de la photo ; h : sa hauteur ; sx, sy, sr : le soleil (pixels) ; p : 0→1 entrée
    rendre(temps, { x, y, h, sx, sy, sr, p, vent = 0, s = [0, 0], defil = 0 }) {
      uS.uTime.value = temps; uS.uL.value = lisse(p * 1.8); u.uL.value = lisse(p); u.uV.value = vent; u.uS.value.set(s[0], s[1]);
      uP.uPx.value = r1.getPixelRatio() * 1.5; uP.uV.value.set(-vent * .05, defil * .25);
      soleil.position.set(sx, -sy - (1 - lisse(p * 1.5)) * sr * 1.1, 0); soleil.scale.setScalar(sr); elle.position.set(x + h * RATIO / 2, -y - h / 2, 0); elle.scale.set(h * RATIO, h, 1);
      r1.render(s1, cam); r2.render(s2, cam);
    }
  };
}
