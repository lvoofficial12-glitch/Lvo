// Scène 3D commune : taille, pause hors écran, lumière de studio, repli photo.
import * as THREE from '../../vendor/three.min.js';
export {THREE};
// photo détourée -> solide avec épaisseur
export function photoSolid(c,map,{h=4,depth=.18,side='#a5522f',bevel=.05,rough=.45,mat=null}={}){const s=new THREE.Shape(c.pts.map(p=>new THREE.Vector2((p[0]-.5)*h*c.ar,(.5-p[1])*h)));const g=new THREE.ExtrudeGeometry(s,{depth,bevelEnabled:bevel>0,bevelSize:bevel,bevelThickness:bevel,bevelSegments:4,curveSegments:1,steps:1});g.translate(0,0,-depth/2);const P=g.attributes.position,U=g.attributes.uv;for(let i=0;i<P.count;i++)U.setXY(i,P.getX(i)/(h*c.ar)+.5,P.getY(i)/h+.5);map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=8;return new THREE.Mesh(g,[mat||new THREE.MeshStandardMaterial({map,roughness:rough,metalness:0}),new THREE.MeshStandardMaterial({color:side,roughness:.75})])}
export const tex=(k,srgb=true)=>{const t=new THREE.TextureLoader().load(self.TEX[k]);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t};
export const RM=/[?&]calme/.test(location.search);
export function stage(cv,{fov=35,z=10,env=null,shadow=false}={}){
  const box=cv.parentElement;let r;
  try{r=new THREE.WebGLRenderer({canvas:cv,context:/ (Electron|Claude)\//.test(navigator.userAgent)?cv.getContext('webgl2',{alpha:true,antialias:true,desynchronized:true})||undefined:undefined,alpha:true,antialias:true,powerPreference:'high-performance'})}catch(e){box.classList.add('no3d');document.documentElement.classList.add('no3d');self.K3={info:'repli photo'};return null}
  r.debug.onShaderError=(gl,p,v,f)=>{console.error('shader',gl.getShaderInfoLog(v),gl.getShaderInfoLog(f));box.classList.add('no3d')};
  r.setPixelRatio(Math.min(devicePixelRatio,2));r.toneMapping=THREE.ACESFilmicToneMapping;r.setClearAlpha(0);
  if(shadow){r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFShadowMap}
  const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(fov,1,.1,100);cam.position.z=z;
  if(env){const s=new THREE.Scene();s.background=new THREE.Color(env.bg??0x222222);for(const [c,i,x,y,Z,w,h] of env.lights){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,.2),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i)}));m.position.set(x,y,Z);m.lookAt(0,0,0);s.add(m)}const g=new THREE.PMREMGenerator(r);scene.environment=g.fromScene(s,.03).texture;g.dispose()}
  const S={THREE,r,scene,cam,cv,box,w:1,h:1,t:0,onsize:null,ontick:null,vis:true,mx:0,my:0};
  const size=()=>{const b=cv.getBoundingClientRect();S.w=Math.max(1,cv.clientWidth);S.h=Math.max(1,cv.clientHeight);r.setSize(S.w,S.h,false);cam.aspect=S.w/S.h;S.onsize?.(S.w/S.h);cam.updateProjectionMatrix();S.draw?.()};
  S.draw=()=>{S.ontick?.(S.t,0);r.render(scene,cam)};
  let last=0;const W=navigator.webdriver;const loop=n=>{if(W&&n-last<180)return;const d=Math.min(W?.4:.05,(n-last)/1000||0);last=n;S.t+=RM?0:d;S.ontick?.(S.t,d);r.render(scene,cam)};
  S.start=()=>{new ResizeObserver(size).observe(cv);size();new IntersectionObserver(([e])=>{S.vis=e.isIntersecting;r.setAnimationLoop(S.vis&&!document.hidden?loop:null)},{rootMargin:'80px'}).observe(cv);
    document.addEventListener('visibilitychange',()=>r.setAnimationLoop(S.vis&&!document.hidden?loop:null))};
  addEventListener('pointermove',e=>{S.mx=e.clientX/innerWidth*2-1;S.my=e.clientY/innerHeight*2-1},{passive:true});
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();box.classList.add('no3d')});
  self.K3={info:(r.getContext().getParameter(r.getContext().VERSION)||'').slice(0,30),S};
  return S}
