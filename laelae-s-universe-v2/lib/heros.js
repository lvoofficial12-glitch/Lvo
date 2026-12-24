// L'accueil : une femme de profil devant un soleil d'or, ses tresses flottent dans l'espace.
import * as T from './three.slim.js';
import { BRUIT, MECHE } from './cheveu.js';
const TAU = Math.PI * 2, RAD = Math.PI / 180;
const graine = s => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
const VS_PLAT = `varying vec2 vU;void main(){vU=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const FS_SOLEIL = `precision highp float;varying vec2 vU;uniform float uTime,uL;${BRUIT}
void main(){vec2 p=vU*3.2;float d=length(p),a=d>.001?atan(p.y,p.x):0.;float o=max(d-1.,0.);
  float g=exp(-o*2.1)*.50+exp(-o*7.)*.55;float ray=.72+.55*n2(vec2(cos(a),sin(a))*3.4+uTime*.05)*n2(vec2(cos(a),sin(a))*9.+7.-uTime*.03);g*=mix(1.,ray,smoothstep(0.,.5,o));
  g*=smoothstep(3.2,1.9,d);vec3 c=mix(vec3(1.,.40,.07),vec3(1.,.70,.30),smoothstep(.12,1.,g));float al=(1.-exp(-g*1.7));vec3 col=c*al;
  float dk=smoothstep(1.004,.996,d);if(dk>0.){float mu=sqrt(max(0.,1.-d*d));float t=n2(p*3.2+vec2(uTime*.03,0.))*.5+n2(p*7.5-uTime*.04)*.32+n2(p*17.)*.18;vec3 s=mix(vec3(.97,.46,.12),vec3(1.,.82,.45),clamp(.22+.52*mu+(t-.5)*.50+.22*p.y,0.,1.));s+=vec3(1.,.86,.55)*pow(1.-mu,5.)*.45;col=mix(col,s,dk);al=mix(al,1.,dk);}
  gl_FragColor=vec4(col*uL,al*uL);}`;
const FS_IMG = `precision highp float;varying vec2 vU;uniform sampler2D uT;uniform float uL;void main(){vec4 c=texture2D(uT,vU*.5+.5);gl_FragColor=vec4(c.rgb*(.12+.88*uL),c.a*smoothstep(0.,.25,uL));}`;
const VS_BR = `attribute vec4 aU;attribute vec4 aC;varying vec4 vU;varying vec4 vC;void main(){vU=aU;vC=aC;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const FS_BR = `precision highp float;varying vec4 vU;varying vec4 vC;uniform float uNet,uL,uNoir;${BRUIT}${MECHE}
// vU : u, s, graine, t 0→1 le long ; vC : teinte, lumière, bijou, largeur relative
void main(){float g=vU.z,tt=vU.w;vec3 or1=vec3(.78,.49,.20),or2=vec3(.93,.68,.34),br=vec3(.30,.165,.085),no=vec3(.115,.075,.055);
  vec3 col=vC.x<.42?no:(vC.x<.60?br:(vC.x<.84?or1:or2));col=mix(no,col,smoothstep(.0,uNoir,tt));
  float bo=smoothstep(.80,.88,tt);vec4 c=meche(vU.x,vU.y,g,bo,1.,col,normalize(vec3(-.45,.45,.55)),vec3(1.,.64,.26),.55*vC.y,uNet);
  float bs=vC.z;if(bs>0.){float per=30.,k=mod(vU.y+g*30.,per)-per*.5;float id=floor((vU.y+g*30.)/per);if(h1(vec2(id,floor(g*77.)))>.45){vec4 b=bijou(vU.x,k,1.25,normalize(vec3(-.45,.45,.55)),vec3(.95,.66,.24),0.);if(b.a>.5)c=b;}}
  c.rgb*=mix(.45,1.12,vC.y)*(.10+.90*uL);gl_FragColor=vec4(c.rgb,c.a*smoothstep(0.,.02,tt)*vC.w);}`;
// mannequin : de vraies tresses photographiées, posées en rubans souples
const FS_PH = `precision highp float;varying vec4 vU;varying vec4 vC;uniform sampler2D uH;uniform float uL;
void main(){float x=vU.x/1.9,v=vU.y;vec2 q=vec2(vC.z+x*.5*vC.w,1.-clamp(v,0.,1.));vec4 t=texture2D(uH,q);float g=t.r;
  float vol=sqrt(max(0.,1.-x*x*.86));float l=pow(clamp(g*1.35,0.,1.),1.25);
  vec3 fonce=mix(vec3(.030,.016,.011),mix(vec3(.50,.285,.155),vec3(.80,.47,.20),vC.x),l);vec3 c=fonce*(.40+.75*vol)*vC.y;
  c+=vec3(1.,.74,.42)*pow(l,2.6)*.62*vC.y*vol;                       // reflets sur chaque maille
  float bord=smoothstep(.45,1.,x)*(.35+.65*l);c+=vec3(1.,.52,.16)*bord*.42*vC.y;   // contre-jour du soleil, par le haut
  c*=mix(.30,1.,smoothstep(.02,.20,v));float a=t.a*smoothstep(1.,.93,abs(x))*smoothstep(0.,.02,vU.w);
  gl_FragColor=vec4(c*(.10+.90*uL),a);}`;
const VS_PT = `attribute vec4 aP;uniform float uTime,uPx,uL;uniform vec2 uV;varying float vA;varying float vT;void main(){float z=aP.z;vec2 p=aP.xy;p.x=mod(p.x+uTime*(.004+.012*z)+uV.x*z,1.);p.y=mod(p.y+uTime*(.002+.006*z)+uV.y*z,1.);gl_Position=vec4(p*2.-1.,.99,1.);vA=(.22+.78*z)*(.55+.45*sin(uTime*(.6+aP.w)+aP.w*60.))*uL;vT=aP.w;gl_PointSize=uPx*(.9+2.6*z*z*z);}`;
const FS_PT = `precision mediump float;varying float vA;varying float vT;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(mix(vec3(1.,.72,.34),vec3(1.,.95,.82),vT),smoothstep(.5,.05,d)*vA*.8);}`;

// photo : vraie mannequin (détourée), ses tresses partent d'un anneau doré ; sinon, le profil sculpté de la finale
export function creerHeros(canvas, { mobile, calme, profil, photo }) {
  const r = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }), S = { W: 1, H: 1, d: 1, casse: false };
  r.debug.onShaderError = (gl, p, v, f) => { S.casse = true; console.error(gl.getShaderInfoLog(v), gl.getShaderInfoLog(f)); };
  r.outputColorSpace = T.LinearSRGBColorSpace; r.setClearColor(0, 0);
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(6, 1, 1, 400), tout = new T.Group(); scene.add(tout);
  const plat = { transparent: true, depthTest: false, depthWrite: false };
  const uS = { uTime: { value: 0 }, uL: { value: 0 } };
  const soleil = new T.Mesh(new T.PlaneGeometry(6.4, 6.4), new T.ShaderMaterial({ vertexShader: VS_PLAT, fragmentShader: FS_SOLEIL, uniforms: uS, ...plat, premultipliedAlpha: true, blending: T.CustomBlending ?? 5, blendSrc: 201, blendDst: 205, blendEquation: 100 })); soleil.renderOrder = 1; tout.add(soleil);
  const tex = new T.Texture(); tex.colorSpace = T.NoColorSpace; tex.minFilter = T.LinearMipmapLinearFilter; tex.magFilter = T.LinearFilter; tex.anisotropy = 4;
  const uI = { uT: { value: tex }, uL: { value: 0 } }, buste = new T.Mesh(photo ? new T.PlaneGeometry(2, 2.8667) : new T.PlaneGeometry(3.5, 3.15), new T.ShaderMaterial({ vertexShader: VS_PLAT, fragmentShader: FS_IMG, uniforms: uI, ...plat })); buste.position.set(0, photo ? -.585 : -.425, 0); buste.renderOrder = 3; tout.add(buste);
  const texA = new T.Texture(); texA.colorSpace = T.NoColorSpace; texA.minFilter = T.LinearMipmapLinearFilter; texA.magFilter = T.LinearFilter;
  const ATT = [.806, .036], AXE = -11 * RAD; let anneau = null;
  if (photo) { anneau = new T.Mesh(new T.PlaneGeometry(.212, .41), new T.ShaderMaterial({ vertexShader: VS_PLAT, fragmentShader: FS_IMG, uniforms: { uT: { value: texA }, uL: uI.uL }, ...plat })); anneau.position.set(ATT[0] + .012, ATT[1], 0); anneau.rotation.z = AXE; anneau.renderOrder = 5; tout.add(anneau); }
  // — étoiles et poussière —
  const al = graine(31), NP = mobile ? 260 : 620, aP = new Float32Array(NP * 4); for (let i = 0; i < NP * 4; i++) aP[i] = al();
  const gp = new T.BufferGeometry(); gp.setAttribute('position', new T.BufferAttribute(new Float32Array(NP * 3), 3)); gp.setAttribute('aP', new T.BufferAttribute(aP, 4)); const uP = { uTime: uS.uTime, uPx: { value: 1 }, uL: { value: 1 }, uV: { value: new T.Vector2() } };
  const pts = new T.Points(gp, new T.ShaderMaterial({ vertexShader: VS_PT, fragmentShader: FS_PT, uniforms: uP, ...plat, blending: T.AdditiveBlending })); pts.frustumCulled = false; pts.renderOrder = 0; scene.add(pts);
  // — tresses : elles partent du front, suivent le crâne, puis flottent —
  const B = [], NB = mobile ? 34 : 58, cx = .02, cy = .10;
  const crane = (a, k) => [cx + Math.cos(a) * .515 * k, cy + Math.sin(a) * .655 * k]; // a en radians, k<1 vers l'intérieur
  if (photo) { const NQ = mobile ? 30 : 46, c = Math.cos(AXE), z = Math.sin(AXE); for (let i = 0; i < NQ; i++) {
    const seule = i >= NQ * .80, dos = i < NQ * .36, u = seule || dos ? al() : (i - NQ * .36) / (NQ * .44), q = 1 - 2 * u; // q : 1 en haut, -1 en bas
    const tr = q * .125 + (al() - .5) * .02, dir = AXE + .60 + q * (seule ? .55 : .40) + (al() - .5) * .10, pts = [];
    for (let j = 0; j <= 7; j++) { const t = j / 7, d = -.05 + .30 * t, e = tr * (1 + .30 * t * t); pts.push([ATT[0] + c * d - z * e, ATT[1] + z * d + c * e]); }
    const lar = seule ? mix(.022, .030, al()) : mix(.105, .165, al());
    B.push({ pts, e: pts[7], sor: dir, courbe: 0, fin: -1.12 + q * .34 + (al() - .5) * (seule ? .55 : .20), lc: 1.12 + q * .46 + (al() - .5) * .25, L: (seule ? mix(1.7, 3.3, al()) : mix(2.15, 3.35, al())) + q * .35, w: lar * (seule ? .62 : .50), g: al(), tei: al() > .74 ? mix(.6, 1, al()) : al() * .22, bij: lar * .5 + al() * (1 - lar), larg: lar, lum: dos ? mix(.50, .72, al()) : mix(.98, 1.32, al()), f1: mix(1.3, 2.1, al()), ph: q * 1.4 + al() * 1.3, dos, photo: 1 }); } }
  for (let i = 0; i < (photo ? 0 : NB); i++) {
    const q = i / (NB - 1), c = i % 2, dos = i < NB * .36; // d'abord celles de l'arrière-plan
    const u = dos ? al() : (i - NB * .36) / (NB * .64), k = dos ? 1.0 : 1.03 - .86 * Math.pow(u, .92);
    // ligne de cheveux : du haut du front vers la tempe et l'oreille
    const a0 = dos ? mix(120, 60, al()) : mix(143, 118, u), a1 = mix(62, -34, dos ? al() : u) + (al() - .5) * 8;
    const pts = []; for (let j = 0; j <= 7; j++) { const t = j / 7; pts.push(crane((a0 + (a1 - a0) * t) * RAD, mix(k, dos ? 1 : mix(1.0, .92, u), t * t) * (dos ? .98 : 1))); }
    const e = pts[pts.length - 1], sor = mix(50, -58, dos ? al() : u) + (al() - .5) * 16, L = (dos ? mix(1.6, 3.4, al()) : mix(2.5, 3.6, al())) * (mobile ? .82 : 1);
    B.push({ pts, e, sor: sor * RAD, courbe: (al() - .35) * .9, L, w: mix(.030, .046, al()) * (mobile ? 1.12 : 1), g: al(), tei: dos ? al() * .7 : al(), bij: al() > .45 ? 1 : 0, lum: dos ? mix(.40, .65, al()) : mix(.80, 1.05, al()), f1: mix(1.4, 2.6, al()), ph: al() * TAU, dos, ord: dos ? 0 : 1 });
  }
  const NN = mobile ? 7 : 11; for (let i = 0; i < (photo ? 0 : NN); i++) { // derrière l'oreille, jusqu'à la nuque
    const u = i / (NN - 1), d = [mix(.115, .245, u) + (al() - .5) * .02, mix(.215, -.47, u)], f = [mix(.52, .40, u), mix(-.02, -.58, u)], pts = []; for (let j = 0; j <= 7; j++) { const t = j / 7; pts.push([mix(d[0], f[0], t), mix(d[1], f[1], t) + Math.sin(t * 3.14) * .035]); }
    B.push({ pts, e: f, sor: mix(-52, -84, u) * RAD + (al() - .5) * .2, courbe: .25 + al() * .55, L: mix(2.6, 1.9, u) + al() * .5, w: mix(.032, .042, al()), g: al(), tei: al(), bij: al() > .5 ? 1 : 0, lum: mix(.72, .95, al()), f1: mix(1.3, 2.1, al()), ph: al() * TAU, dos: false }); }
  B.sort((a, b) => (b.dos ? 1 : 0) - (a.dos ? 1 : 0));
  const SK = 14, SF = mobile ? 54 : 74, SEG = SK + SF, V = (SEG + 1) * 2, faire = liste => {
    const N = liste.length, pos = new T.BufferAttribute(new Float32Array(N * V * 3), 3), aU = new T.BufferAttribute(new Float32Array(N * V * 4), 4), aC = new Float32Array(N * V * 4), idx = [];
    liste.forEach((b, i) => { for (let s = 0; s <= SEG; s++) for (let c = 0; c < 2; c++) { const q = i * V + s * 2 + c; aC.set([b.tei, b.lum, b.bij, b.larg || 1], q * 4); if (s < SEG && !c) idx.push(q, q + 1, q + 3, q, q + 3, q + 2); } });
    const g = new T.BufferGeometry(); g.setAttribute('position', pos); g.setAttribute('aU', aU); g.setAttribute('aC', new T.BufferAttribute(aC, 4)); g.setIndex(idx); return { g, pos, aU, liste };
  };
  const texH = new T.Texture(); texH.colorSpace = T.NoColorSpace; texH.minFilter = T.LinearMipmapLinearFilter; texH.magFilter = T.LinearFilter; texH.anisotropy = 8;
  const uB = { uNet: { value: 1 }, uL: { value: 0 }, uNoir: { value: .16 }, uH: { value: texH } }, mat = new T.ShaderMaterial({ vertexShader: VS_BR, fragmentShader: photo ? FS_PH : FS_BR, uniforms: uB, ...plat, side: T.DoubleSide });
  const A = faire(B.filter(b => b.dos)), D = faire(B.filter(b => !b.dos)); [[A, 2], [D, 4]].forEach(([o, n]) => { o.m = new T.Mesh(o.g, mat); o.m.frustumCulled = false; o.m.renderOrder = n; tout.add(o.m); });
  const P = new Float32Array((SEG + 1) * 2);
  function poser(o, temps, pousse, vent, sou) {
    const pa = o.pos.array, ua = o.aU.array;
    o.liste.forEach((b, i) => {
      const n = b.pts.length - 1; let k = 0;
      for (let s = 0; s < SK; s++) { const t = s / SK * n, j = Math.min(n - 1, Math.floor(t)), f = t - j, a = b.pts[Math.max(0, j - 1)], p = b.pts[j], q = b.pts[j + 1], z = b.pts[Math.min(n, j + 2)]; for (let c = 0; c < 2; c++) P[k++] = .5 * (2 * p[c] + (q[c] - a[c]) * f + (2 * a[c] - 5 * p[c] + 4 * q[c] - z[c]) * f * f + (3 * p[c] - a[c] - 3 * q[c] + z[c]) * f * f * f); }
      // partie libre : part dans la direction de sortie, puis dérive vers la droite en ondulant
      let x = b.e[0], y = b.e[1]; const a1 = b.pts[n - 1], ta = Math.atan2(b.e[1] - a1[1], b.e[0] - a1[0]), ds = b.L / SF;
      for (let s = 0; s <= SF; s++) {
        P[k++] = x; P[k++] = y; const t = s / SF, l = t * b.L; let an = ta + dang(ta, b.sor) * lisse(Math.min(1, l / (b.photo ? .30 : .75))); if (b.photo) an += (b.fin - b.sor) * lisse(Math.min(1, l / b.lc)); an += b.courbe * t * t * 1.3 + Math.sin(l * b.f1 - temps * .55 + b.ph) * (b.photo ? .04 + .27 * t : .10 + .42 * t) + Math.sin(temps * .23 + b.ph * 1.7) * .12 * t + vent * t;
        if (sou) { const dx = x - sou[0], dy = y - sou[1], d2 = dx * dx + dy * dy, F = Math.exp(-d2 * 5) * .9 * t; an += Math.sin(Math.atan2(dy, dx) - an) * F; }
        x += Math.cos(an) * ds; y += Math.sin(an) * ds;
      }
      const vis = Math.max(.001, Math.min(1, pousse * 1.35 - b.g * .35)), LT = .9 + b.L; let S0 = 0;
      for (let s = 0; s <= SEG; s++) {
        const x0 = P[s * 2], y0 = P[s * 2 + 1], m = Math.min(SEG, s + 1), d = Math.max(0, s - 1), tx = P[m * 2] - P[d * 2], ty = P[m * 2 + 1] - P[d * 2 + 1], ln = Math.hypot(tx, ty) || 1; if (s) S0 += Math.hypot(x0 - P[s * 2 - 2], y0 - P[s * 2 - 1]);
        const t = s / SEG, av = t / vis, w = av > 1 ? 0 : b.photo ? b.w * (.34 + .66 * lisse(Math.min(1, t * 2.6))) * lisse(Math.min(1, (1 - av) * 9)) : b.w * (1 - .62 * lisse(Math.max(0, (t - .72) / .28))) * lisse(Math.min(1, (1 - av) * 9)) * lisse(Math.min(1, .12 + t * 20)) * 1.9;
        for (let c = 0; c < 2; c++) { const q = i * V + s * 2 + c, sg = c * 2 - 1; pa[q * 3] = x0 - ty / ln * w * sg; pa[q * 3 + 1] = y0 + tx / ln * w * sg; ua[q * 4] = sg * 1.9; ua[q * 4 + 1] = b.photo ? S0 / (.3 + b.L) : S0 / b.w; ua[q * 4 + 2] = b.g; ua[q * 4 + 3] = t; }
      }
    });
    o.pos.needsUpdate = o.aU.needsUpdate = true;
  }
  return {
    S, get casse() { return S.casse; },
    charger() { const lire = (t, src) => new Promise((ok, ko) => { const im = new Image(); im.onload = () => { t.image = im; t.needsUpdate = true; ok(); }; im.onerror = ko; im.src = src; }); return Promise.all([lire(tex, profil), photo && lire(texA, photo), photo && lire(texH, mobile ? 'img/cheveux-m.webp' : 'img/cheveux.webp')]); },
    taille(W, H) { S.W = W; S.H = H; S.d = Math.min(window.devicePixelRatio || 1, 2); r.setPixelRatio(S.d); r.setSize(W, H, false); cam.aspect = W / H; cam.position.z = H / 2 / Math.tan(3 * RAD) / 100; cam.far = cam.position.z * 2; cam.updateProjectionMatrix(); },
    // p : 0→1 entrée ; cx, cy, ech en pixels ; sol : décalage du soleil
    rendre(temps, dt, { cx, cy, ech, p, vent = 0, souris, sol = [0, 0], defil = 0 }) {
      const { W, H } = S, e = v => lisse(Math.max(0, Math.min(1, v))); uS.uTime.value = temps; uS.uL.value = e(p * 1.8); uI.uL.value = e(p * 2.2 - .35); uB.uL.value = e(p * 2 - .3); uP.uPx.value = S.d * 1.5; uP.uV.value.set(-vent * .05, defil * .25); uB.uNet.value = Math.min(1, .038 * ech * S.d / 6.5);
      tout.position.set((cx - W / 2) / 100, (H / 2 - cy) / 100, 0); tout.scale.setScalar(ech / 100);
      soleil.position.set((photo ? .30 : -.12) + sol[0], (photo ? .10 : .02) + sol[1] - (1 - e(p * 1.6)) * 1.1, 0); soleil.scale.setScalar(photo ? 1.36 : 1.12);
      const sm = souris ? [(souris[0] - cx) / ech, -(souris[1] - cy) / ech] : null, po = e(p * 1.35 - .28); poser(A, temps, po, vent, sm); poser(D, temps, po, vent, sm);
      r.render(scene, cam);
    }
  };
}
function mix(a, b, t) { return a + (b - a) * t; }
function lisse(t) { return t * t * (3 - 2 * t); }
function dang(a, b) { return Math.atan2(Math.sin(b - a), Math.cos(b - a)); }
