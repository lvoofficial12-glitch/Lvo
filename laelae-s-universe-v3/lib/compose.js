// Compose ta coiffure : des tresses dessinées brin par brin, qui bougent, changent de taille, de longueur et de couleur.
import * as T from './three.slim.js';
import { source } from './image.js';
import { BRUIT, MECHE } from './cheveu.js';
const TAU = Math.PI * 2, RAD = Math.PI / 180;
const graine = s => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
const PAL = `uniform vec3 uA[3],uB[3];uniform vec2 uCa,uCb;uniform float uBal;
vec3 choix(vec3 p[3],vec2 c,float g){return g<c.x?p[0]:(g<c.y?p[1]:p[2]);}`;
const VS = `
attribute vec4 aR;attribute vec2 aB;uniform float uL,uGrow,uYaw,uW,uCurl,uT;varying vec2 vU;varying float vS,vG,vRow,vCz,vC,vY,vT,vF;varying vec2 vTan;
vec2 chemin(float t,out float C){
  float a=aR.x+uYaw,sx=sin(a),yr=1.12*sin(aR.y),fin=uL*(1.+(aR.w-.5)*.09)-abs(sx)*.10*uL*-.35;
  float y=mix(yr,fin,t),R=1.02+.10*aR.z;
  float x=y>0.?sx*sqrt(max(0.,1.-y*y/1.2544))*R:sx*R;
  float bas=max(0.,-y);x+=sx*(.30*smoothstep(.5,2.2,bas)+.10*smoothstep(2.2,6.,bas));
  x+=(fract(aR.w*7.3)-.5)*.16*smoothstep(0.,1.6,bas)+.028*sin(y*1.5+aR.w*40.)*smoothstep(0.,1.,bas);
  float ch=clamp((bas+.25)/5.5,0.,1.);x+=aB.x*ch*ch*1.6+aB.y*sin(ch*3.3)*.6;y+=abs(aB.x)*ch*ch*.25;
  float deb=mix(yr,fin,.50+.07*(fract(aR.w*3.1)-.5));C=uCurl*smoothstep(deb,deb-.55,y);
  x+=C*(.055+.045*fract(aR.w*17.))*sin((deb-y)*(9.5+3.*fract(aR.w*11.))+aR.w*30.);
  return vec2(x,y);}
void main(){
  float C,c2;float t=position.y;t=mix(t,t*t*.35+t*.65,.4)*uGrow;vec2 p=chemin(t,C),q=chemin(min(1.05,t+.004),c2),d=normalize(q-p+vec2(0.,-1e-5));vec2 n=vec2(-d.y,d.x);
  float cz=cos(aR.x+uYaw);float w=uW*mix(.80,1.,clamp(cz*1.6,0.,1.))*smoothstep(.0,.16,cz);
  float yr=1.12*sin(aR.y);float dep=yr-p.y;w*=smoothstep(-.01,.10,dep)*mix(.66,1.,smoothstep(0.,.40,dep));w*=mix(1.,min(1.,.052/uW),C);
  float bout=1.-position.y;w*=mix(.30,1.,smoothstep(0.,mix(.035,.16,uCurl),bout));
  p+=n*position.x*1.9*w;
  vU=vec2(position.x*1.9,dep/uW);vS=dep/uW;vF=(1.-position.y)*(yr-uL)/uW*uGrow;vG=aR.w;vRow=aR.z;vCz=cz;vC=C;vY=dep;vT=position.y;vTan=d;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,0.,1.);}`;
const FS = `precision highp float;varying vec2 vU;varying float vS,vG,vRow,vCz,vC,vY,vT,vF;varying vec2 vTan;uniform float uNet,uBij;
${BRUIT}${PAL}${MECHE}
void main(){
  vec3 col=choix(uA,uCa,fract(vG*13.7)),co2=choix(uB,uCb,fract(vG*13.7));
  col=mix(col,co2,smoothstep(0.,.5,uBal*7.6-vY-fract(vG*5.1)*.7));
  col=mix(vec3(.080,.058,.047),col,smoothstep(.05,.36,vY));col*=.93+.14*fract(vG*29.3);
  vec3 L=normalize(vec3(-.50,.58,.62));float cz=smoothstep(-.05,.75,vCz);
  float cou=mix(.40,1.,smoothstep(0.,.75,vRow+.28*vCz))*mix(.52,1.,cz);
  vec4 c=meche(vU.x,vS,vG,vC,1.,col,L,vec3(1.,.80,.55),.10+.22*(1.-cz),uNet);
  if(vC>.02)c.rgb*=mix(1.,.84+.24*sin(vY*11.+vG*9.),vC);
  if(uBij>.5){vec3 or=vec3(.95,.67,.27);
    if(uBij<1.5){float pe=22.,k=mod(vS+vG*60.,pe)-pe*.5,id=floor((vS+vG*60.)/pe);if(vC<.4&&vY>.5&&h1(vec2(id,floor(vG*97.)))>.56){vec4 b=bijou(vU.x,k,1.05,L,or,0.);if(b.a>.5)c=b;}}
    else if(vC<.02&&fract(vG*17.)>.22){float q=vF-2.2,id=floor(q/2.1);if(id>=0.&&id<5.){float k=mod(q,2.1)-1.05;float m=fract(vG*41.);vec3 te=mod(id,2.)<.5?or:(m<.5?vec3(.97,.91,.80):vec3(.52,.27,.13));vec4 b=bijou(vU.x,k,1.03,L,te,1.);if(b.a>.5)c=b;}}}
  c.rgb*=cou*vec3(1.05,.985,.94);gl_FragColor=vec4(c.rgb,c.a*smoothstep(-.12,.02,vCz)*smoothstep(0.,.02,vT));}`;
const VS_TET = `varying vec2 vP;void main(){vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const FS_TET = `precision highp float;varying vec2 vP;uniform float uYaw,uPas,uLarg,uN,uTri;${BRUIT}
void main(){vec2 p=vP/vec2(1.02,1.14);float d=length(p);if(d>1.)discard;float la=asin(clamp(p.y,-1.,1.)),cl=max(.02,cos(la)),a=asin(clamp(p.x/cl,-1.,1.))-uYaw;
  float r=(1.4835-la)/uPas,ri=floor(r),fr=fract(r);float laR=1.4835-(ri+.5)*uPas;float n=max(3.,floor(6.2832*cos(laR)/uLarg+.5));
  float c=(a/6.2832+.5)*n+mod(ri,2.)*.5,fc=fract(c);
  vec2 g=vec2(min(fc,1.-fc)*6.2832/n*cos(laR),min(fr,1.-fr)*uPas);float bo=min(g.x,g.y);float dg=mod(floor(c)+ri,2.)<.5?fc-fr:fc+fr-1.;bo=mix(bo,min(g.y,abs(dg)*.75*uPas),step(.5,uTri));
  vec2 o=vec2((fc-.5),(fr-.62));float an=atan(o.y,o.x),fib=n2(vec2(an*14.+ri*7.+floor(c)*3.,length(o)*3.));
  vec3 n3=vec3(p.x,p.y,sqrt(max(0.,1.-d*d)));float l=.35+.75*max(dot(n3,normalize(vec3(-.55,.55,.62))),0.);
  vec3 peau=vec3(.60,.37,.24),chev=vec3(.085,.062,.050)*(.55+1.1*fib);
  float raie=1.-smoothstep(.010,.030,bo+.012*(fib-.5));vec3 k=mix(chev,peau,raie*.95)*l;
  gl_FragColor=vec4(k,smoothstep(1.,.985,d));}`;

export const TAILLES = { petites: { pas: 13, larg: 14, w: .058 }, moyennes: { pas: 16, larg: 18, w: .080 }, grosses: { pas: 20, larg: 23, w: .108 }, jumbo: { pas: 26, larg: 32, w: .162 } };
export const LONGUEURS = { epaules: -2.15, dos: -3.35, taille: -4.7, tres: -6.1 };

export function creerCompose(canvas, { mobile, bas }) {
  const r = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance', premultipliedAlpha: true }), etat = { casse: false };
  r.debug.onShaderError = (gl, p, v, f) => { etat.casse = true; console.error(gl.getShaderInfoLog(v), gl.getShaderInfoLog(f)); };
  r.outputColorSpace = T.LinearSRGBColorSpace; r.setClearColor(0, 0);
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(6, 1, 1, 400), tout = new T.Group(); scene.add(tout);
  // la cape
  const tex = new T.Texture(); tex.colorSpace = T.NoColorSpace; tex.minFilter = tex.magFilter = T.LinearFilter; tex.generateMipmaps = false;
  const buste = new T.Mesh(new T.PlaneGeometry(6.2, 8.6), new T.ShaderMaterial({ vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 v;uniform sampler2D t;void main(){gl_FragColor=texture2D(t,v);}', uniforms: { t: { value: tex } }, transparent: true, depthTest: false, depthWrite: false })); buste.position.set(0, -2.9, 0); buste.renderOrder = 0; tout.add(buste);
  const uTe = { uYaw: { value: 0 }, uPas: { value: .3 }, uLarg: { value: .35 }, uN: { value: 0 }, uTri: { value: 0 } };
  const tete = new T.Mesh(new T.PlaneGeometry(2.1, 2.34), new T.ShaderMaterial({ vertexShader: VS_TET, fragmentShader: FS_TET, uniforms: uTe, transparent: true, depthTest: false, depthWrite: false })); tete.renderOrder = 1; tout.add(tete);
  const v3 = () => [0, 1, 2].map(() => new T.Vector3());
  const u = { uL: { value: -3.35 }, uGrow: { value: 0 }, uYaw: uTe.uYaw, uW: { value: .083 }, uCurl: { value: 0 }, uT: { value: 0 }, uA: { value: v3() }, uB: { value: v3() }, uCa: { value: new T.Vector2(1, 1) }, uCb: { value: new T.Vector2(1, 1) }, uBal: { value: 0 }, uNet: { value: 1 }, uBij: { value: 0 } };
  const mat = new T.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, uniforms: u, transparent: true, depthTest: false, depthWrite: false, side: T.DoubleSide });
  const SEG = mobile ? 90 : 120; let mesh = null, br = [], aB = null;
  function semer(taille) {
    const k = TAILLES[taille], al = graine(77); br = []; uTe.uPas.value = k.pas * RAD; uTe.uLarg.value = k.larg * RAD; u.uW.value = k.w;
    const nR = Math.floor((85 + 38) / k.pas);
    for (let j = nR - 1; j >= 0; j--) { const la = 85 * RAD - (j + .62) * k.pas * RAD, laR = 85 * RAD - (j + .5) * k.pas * RAD, n = Math.max(3, Math.floor(TAU * Math.cos(laR) / (k.larg * RAD) + .5)), L = [];
      for (let i = 0; i < n; i++) { let a = ((i + .5 - (j % 2) * .5) / n - .5) * TAU; a = Math.atan2(Math.sin(a), Math.cos(a)); L.push([a, la, 1 - j / Math.max(1, nR - 1), al()]); }
      if (la < 12 * RAD) L.slice().forEach(p => { if (Math.abs(p[0]) < 80 * RAD) L.push([p[0] + (al() - .5) * .3 + k.larg * RAD * .5, p[1] - .12, p[2] * .8, al()]); });
      L.sort((p, q) => Math.abs(q[0]) - Math.abs(p[0])); br.push(...L); }
    br = br.map(p => ({ p, b: 0, v: 0, c: 0, w: 0 }));
    if (mesh) { tout.remove(mesh); mesh.geometry.dispose(); }
    const N = br.length, V = (SEG + 1) * 2, pos = new Float32Array(N * V * 3), aR = new Float32Array(N * V * 4), idx = []; aB = new T.BufferAttribute(new Float32Array(N * V * 2), 2);
    br.forEach((o, i) => { for (let s = 0; s <= SEG; s++) for (let c = 0; c < 2; c++) { const q = i * V + s * 2 + c; pos[q * 3] = c * 2 - 1; pos[q * 3 + 1] = s / SEG; aR.set(o.p, q * 4); if (s < SEG && !c) idx.push(q, q + 1, q + 3, q, q + 3, q + 2); } });
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('aR', new T.BufferAttribute(aR, 4)); g.setAttribute('aB', aB); g.setIndex(idx);
    mesh = new T.Mesh(g, mat); mesh.frustumCulled = false; mesh.renderOrder = 2; tout.add(mesh); etat.V = V;
  }
  const hex = (v, h) => v.set(...[1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255));
  const S = { yaw: 0, vyaw: 0, ech: 100, cx: 0, cy: 0 };
  return {
    S, u, uTe, etat, semer, get casse() { return etat.casse; },
    charger() { return new Promise((ok, ko) => { const im = new Image(); im.onload = () => { tex.image = im; tex.needsUpdate = true; ok(); }; im.onerror = ko; source(bas).then(x => { im.src = x; }); }); },
    taille(W, H) { etat.W = W; etat.H = H; const d = Math.min(window.devicePixelRatio || 1, 2); r.setPixelRatio(d); r.setSize(W, H, false); cam.aspect = W / H; cam.position.z = H / 2 / Math.tan(3 * RAD) / 100; cam.far = cam.position.z * 2; cam.updateProjectionMatrix(); etat.d = d; },
    couleur(p, sec) { (sec ? [u.uB] : [u.uA, u.uB]).forEach(d => p.c.forEach((h, i) => hex(d.value[i], h))); (sec ? [u.uCb] : [u.uCa, u.uCb]).forEach(d => d.value.set(p.k[0], p.k[1])); },
    fixerCouleur() { [0, 1, 2].forEach(i => u.uA.value[i].copy(u.uB.value[i])); u.uCa.value.copy(u.uCb.value); u.uBal.value = 0; },
    // souris : [x, y, vx] en pixels
    rendre(temps, dt, { cx, cy, ech, souris, yaw }) {
      const { W, H } = etat; u.uT.value = temps; S.yaw += (yaw - S.yaw) * Math.min(1, dt * 3); const dy = S.yaw - (S.py ?? S.yaw); S.py = S.yaw; uTe.uYaw.value = S.yaw; u.uNet.value = Math.min(1, u.uW.value * ech * etat.d / 7);
      tout.position.set((cx - W / 2) / 100, (H / 2 - cy) / 100, 0); tout.scale.setScalar(ech / 100);
      const mx = souris ? (souris[0] - cx) / ech : 0, my = souris ? -(souris[1] - cy) / ech : 0, a = aB.array, V = etat.V, h = Math.min(dt, .033);
      br.forEach((o, i) => {
        const [al, , row, g] = o.p, x = Math.sin(al + S.yaw) * 1.35; let F = Math.sin(temps * .7 + al * 1.6 + g) * .10 + Math.sin(temps * 1.3 + g * 9) * .05 - dy / Math.max(h, .001) * .5;
        if (souris && my < .6) { const d = x + o.b * .7 - mx; F += (souris[2] * .9 + Math.sign(d) * .55 * Math.exp(-d * d * 26)) * Math.exp(-d * d * 5) * (.5 + .7 * row); }
        o.v += (F * 9 - o.b * 15 - o.v * 2.6) * h; o.b += o.v * h; o.w += ((o.v * .22 - o.c) * 34 - o.w * 5) * h; o.c += o.w * h; o.b = Math.max(-1.1, Math.min(1.1, o.b));
        for (let k = 0, q = i * V * 2; k < V; k++, q += 2) { a[q] = o.b; a[q + 1] = -o.c; }
      });
      aB.needsUpdate = true; r.render(scene, cam);
    }
  };
}
