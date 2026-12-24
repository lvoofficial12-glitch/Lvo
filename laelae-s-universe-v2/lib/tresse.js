// La grande tresse : trois mèches libres qui se tressent quand on défile.
import * as T from './three.slim.js';
import { BRUIT, MECHE } from './cheveu.js';
const FS = `precision highp float;varying vec2 vP;uniform vec4 uC;uniform float uFront,uTime,uNet,uAp;uniform vec2 uSou;${BRUIT}${MECHE}
// uC : centre x, demi-largeur, hauteur, décalage
void main(){float y=vP.y,s=y/uC.y,bal=sin(y*.0032+uTime*.5)*uC.y*.16+sin(y*.0071-uTime*.33)*uC.y*.07;float dm=exp(-pow((y-uSou.y)/(uC.y*2.2),2.))*uSou.x*uC.y*.5;
  float u=(vP.x-uC.x-bal-dm)/uC.y;if(abs(u)>1.95){gl_FragColor=vec4(0.);return;}
  float tis=1.-smoothstep(uFront-1.7,uFront+1.1,s);float ouv=(1.-tis);float uu=u/(1.+ouv*.38);
  vec3 col=mix(vec3(.13,.082,.058),vec3(.66,.38,.155),smoothstep(-.5,5.5,s+n2(vec2(u*2.,s))*1.4));col=mix(col,vec3(.80,.55,.27),smoothstep(7.,14.,s)*.75);
  vec4 c=meche(uu,s,.37,0.,tis,col,normalize(vec3(-.55,.35,.62)),vec3(1.,.62,.24),.55,uNet);
  float per=7.4,k=mod(s+1.2,per)-per*.5,id=floor((s+1.2)/per);if(tis>.96&&id>0.){vec4 b=bijou(uu,k,.42,normalize(vec3(-.5,.4,.6)),vec3(.96,.67,.25),0.);if(b.a>.5)c=b;}
  float bas=smoothstep(uC.z,uC.z-uC.y*2.4,y)*smoothstep(0.,uC.y*.7,y);gl_FragColor=vec4(c.rgb,c.a*bas*uAp);}`;
export function creerTresse(canvas) {
  const r = new T.WebGLRenderer({ canvas, antialias: false, alpha: true }), S = { W: 1, H: 1 }; r.debug.onShaderError = (gl, p, v, f) => { S.casse = true; console.error(gl.getShaderInfoLog(f)); };
  r.outputColorSpace = T.LinearSRGBColorSpace; r.setClearColor(0, 0); const scene = new T.Scene(), cam = new T.PerspectiveCamera(50, 1, .1, 10); cam.position.z = 1;
  const u = { uC: { value: [0, 100, 100, 0] }, uFront: { value: 0 }, uTime: { value: 0 }, uNet: { value: 2 }, uAp: { value: 1 }, uSou: { value: new T.Vector2(0, -999) }, uT: { value: new T.Vector2() } };
  const q = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ vertexShader: 'varying vec2 vP;uniform vec2 uT;void main(){vP=vec2(uv.x*uT.x,(1.-uv.y)*uT.y);gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: FS, uniforms: u, transparent: true, depthTest: false, depthWrite: false })); q.frustumCulled = false; scene.add(q);
  return { S, taille(W, H) { S.W = W; S.H = H; r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); r.setSize(W, H, false); u.uT.value.set(W, H); }, rendre(t, { cx, dl, front, sx, sy }) { u.uC.value = [cx, dl, S.H, 0]; u.uFront.value = front; u.uTime.value = t; u.uSou.value.set(sx, sy); r.render(scene, cam); } };
}
