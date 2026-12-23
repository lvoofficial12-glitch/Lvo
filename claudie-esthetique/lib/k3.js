// Scène 3D commune : taille, pause hors écran, lumière de studio, repli photo.
import * as THREE from './three.min.js';
export {THREE};
export const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
export function stage(cv,{fov=35,z=10,env=null,shadow=false}={}){
  const box=cv.parentElement;let r;
  try{r=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true,powerPreference:'high-performance'})}catch(e){box.classList.add('no3d');document.documentElement.classList.add('no3d');self.K3={info:'repli photo'};return null}
  r.debug.onShaderError=(gl,p,v,f)=>{console.error('shader',gl.getShaderInfoLog(v),gl.getShaderInfoLog(f));box.classList.add('no3d')};
  r.setPixelRatio(Math.min(devicePixelRatio,2));r.toneMapping=THREE.ACESFilmicToneMapping;r.setClearAlpha(0);
  if(shadow){r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFShadowMap}
  const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(fov,1,.1,100);cam.position.z=z;
  if(env){const s=new THREE.Scene();s.background=new THREE.Color(env.bg??0x222222);for(const [c,i,x,y,Z,w,h] of env.lights){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,.2),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i)}));m.position.set(x,y,Z);m.lookAt(0,0,0);s.add(m)}const g=new THREE.PMREMGenerator(r);scene.environment=g.fromScene(s,.03).texture;g.dispose()}
  const S={THREE,r,scene,cam,cv,box,w:1,h:1,t:0,onsize:null,ontick:null,vis:true,mx:0,my:0};
  const size=()=>{const b=cv.getBoundingClientRect();S.w=Math.max(1,cv.clientWidth);S.h=Math.max(1,cv.clientHeight);r.setSize(S.w,S.h,false);cam.aspect=S.w/S.h;S.onsize?.(S.w/S.h);cam.updateProjectionMatrix();S.draw?.()};
  S.draw=()=>{S.ontick?.(S.t,0);r.render(scene,cam)};
  let last=0;const loop=n=>{const d=Math.min(.05,(n-last)/1000||0);last=n;S.t+=RM?0:d;S.ontick?.(S.t,d);r.render(scene,cam)};
  S.start=()=>{new ResizeObserver(size).observe(cv);size();new IntersectionObserver(([e])=>{S.vis=e.isIntersecting;r.setAnimationLoop(S.vis&&!document.hidden?loop:null)},{rootMargin:'80px'}).observe(cv);
    document.addEventListener('visibilitychange',()=>r.setAnimationLoop(S.vis&&!document.hidden?loop:null))};
  addEventListener('pointermove',e=>{S.mx=e.clientX/innerWidth*2-1;S.my=e.clientY/innerHeight*2-1},{passive:true});
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();box.classList.add('no3d')});
  self.K3={info:(r.getContext().getParameter(r.getContext().VERSION)||'').slice(0,30),S};
  return S}
