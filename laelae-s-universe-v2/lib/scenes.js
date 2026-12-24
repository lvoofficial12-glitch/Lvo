// La femme à la fleur du logo de Laeticia, en poussière d'or, dont la mèche devient une galaxie.
import * as T from './three.slim.js';
const alea = (() => { let s = 11; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; })();
const gauss = () => (alea() + alea() + alea() - 1.5) * 1.4;
const TAU = Math.PI * 2;

function base(canvas) {
  const r = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  const etat = { casse: false };
  r.debug.onShaderError = (gl, p, v, f) => { etat.casse = true; console.error(gl.getShaderInfoLog(v), gl.getShaderInfoLog(f)); };
  r.outputColorSpace = T.LinearSRGBColorSpace; r.setClearColor(0, 0);
  // caméra presque sans perspective : 1 unité = 1 pixel au plan z = 0
  const cam = new T.PerspectiveCamera(8, 1, 100, 60000), scene = new T.Scene();
  const taille = (W, H) => { etat.W = W; etat.H = H; etat.dpr = Math.min(window.devicePixelRatio || 1, 2); r.setPixelRatio(etat.dpr); r.setSize(W, H, false); cam.aspect = W / H; cam.position.z = H / 2 / Math.tan(4 * Math.PI / 180); cam.near = cam.position.z * .3; cam.far = cam.position.z * 2.4; cam.updateProjectionMatrix(); };
  return { r, etat, cam, scene, taille };
}

/* ————————————————— l'emblème ————————————————— */
const VS_EMB = `attribute vec2 aC;attribute vec4 aR;attribute float aQ;uniform float uP,uTime,uPx,uEch,uPort;uniform vec2 uSou;uniform float uSouA;varying float vA;varying vec3 vC;
float e3(float t){return 1.-pow(1.-t,3.);}
void main(){
  float t=clamp(uP*1.75-aR.x*.75,0.,1.),e=e3(t);
  // départ : une galaxie spirale
  float br=floor(aR.y*3.),ra=.25+pow(aR.z,.7)*3.1,an=br*2.0944+ra*1.55+aR.w*1.1+uTime*.10/(ra*.6+.3);
  vec3 G=vec3(cos(an)*ra,sin(an)*ra*.42+(aR.w-.5)*.16,sin(an)*ra*.5);
  // arrivée : le logo ; la mèche ondule et continue de filer
  vec2 C=aC;float queue=smoothstep(.15,1.15,aC.x)*smoothstep(.35,.75,-aC.y);
  C.y+=sin(aC.x*3.2-uTime*1.15)*.045*queue;C+=vec2(sin(uTime*.7+aR.x*40.),cos(uTime*.6+aR.y*40.))*.0045;
  float fil=0.;
  if(aQ>.5){ // poussière qui prolonge la mèche
    float s=fract(aR.x+uTime*.035);float x=1.05+s*uPort;float m=floor(aR.y*3.);float w=x*5.2+m*2.0944;float amp=.05+.13*s;
    C=vec2(x,-.93-.10*sin((x-1.05)*1.5)-.07*(x-1.05)+sin(x*2.1-uTime*.7)*.09*s+amp*cos(w)*.75);C+=vec2(aR.z-.5,aR.w-.5)*(.03+.16*s*s);
    fil=(1.-s)*smoothstep(0.,.05,s);t=clamp(uP*2.-1.,0.,1.);e=e3(t);}
  vec3 Q=mix(G,vec3(C,0.),e);Q.y+=sin(e*3.1416)*.25*(aR.y-.5);
  vec2 dv=Q.xy-uSou;float d2=dot(dv,dv);Q.xy+=dv/(sqrt(d2)+.001)*exp(-d2*26.)*.13*uSouA;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(Q*uEch,1.);
  float tw=.72+.28*sin(uTime*(1.+aR.z*2.4)+aR.w*80.);vA=tw*(aQ>.5?fil*.8*t:mix(.45,.95,e))*smoothstep(0.,.12,uP+.02);
  float ecl=step(.965,aR.w);vC=mix(vec3(.93,.68,.28),vec3(1.,.93,.76),.55*aR.z*aR.z+.6*ecl);
  gl_PointSize=uPx*(.98+1.05*aR.z*aR.z+2.*ecl);}`;
const FS_EMB = `precision mediump float;varying float vA;varying vec3 vC;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vC,smoothstep(.5,.12,d)*vA);}`;
export function creerEmbleme(canvas, { mobile }) {
  const { r, etat, cam, scene, taille } = base(canvas);
  const b = atob(window.__EMB), n0 = b.length / 4, NL = mobile ? 12000 : n0, NQ = mobile ? 2600 : 7000, n = NL + NQ, aC = new Float32Array(n * 2), aR = new Float32Array(n * 4), aQ = new Float32Array(n);
  const u16 = i => (b.charCodeAt(i * 2) | b.charCodeAt(i * 2 + 1) << 8) / 65535 * 4 - 2;
  for (let i = 0; i < n; i++) { if (i < NL) { aC[i * 2] = u16(i * 2); aC[i * 2 + 1] = -u16(i * 2 + 1); } else aQ[i] = 1; aR.set([alea(), alea(), alea(), alea()], i * 4); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('aC', new T.BufferAttribute(aC, 2)); g.setAttribute('aR', new T.BufferAttribute(aR, 4)); g.setAttribute('aQ', new T.BufferAttribute(aQ, 1));
  const u = { uP: { value: 0 }, uTime: { value: 0 }, uPx: { value: 1 }, uEch: { value: 100 }, uPort: { value: 3 }, uSou: { value: new T.Vector2(9, 9) }, uSouA: { value: 0 } };
  const pts = new T.Points(g, new T.ShaderMaterial({ vertexShader: VS_EMB, fragmentShader: FS_EMB, uniforms: u, transparent: true, depthWrite: false, depthTest: false, blending: T.AdditiveBlending })); pts.frustumCulled = false; scene.add(pts);
  return {
    etat, taille, get casse() { return etat.casse; },
    rendre(temps, dt, { cx, cy, ech, p, souris }) {
      const { W, H } = etat; u.uTime.value = temps; u.uP.value = p; u.uEch.value = ech; u.uPort.value = Math.max(.6, (W - cx) / ech - .8); u.uPx.value = etat.dpr * (mobile ? 1.25 : 1) * Math.max(.95, Math.min(1.9, ech / 165));
      pts.position.set(cx - W / 2, H / 2 - cy, 0);
      if (souris) u.uSou.value.set((souris[0] - cx) / ech, -(souris[1] - cy) / ech); u.uSouA.value += ((souris ? 1 : 0) - u.uSouA.value) * Math.min(1, dt * 6);
      r.render(scene, cam);
    }
  };
}
