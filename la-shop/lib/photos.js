// Le ruban de photos : un grand mur courbe en 3D, à faire glisser
import * as T from './three.bundle.min.js';
import tex from './textures.js';
export async function ruban({canvas,zone,gsap,reduit,ouvrir}){
  const R=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'});let ok=true;R.debug.onShaderError=()=>{ok=false};
  R.outputColorSpace=T.SRGBColorSpace;R.toneMapping=T.NoToneMapping;
  const S=new T.Scene(),cam=new T.PerspectiveCamera(14,1,.1,200),noms=Object.keys(tex),n=noms.length*2,w=2,h=2.5,pas=w+.13,Ray=n*pas/(Math.PI*2),L=new T.TextureLoader();
  const geo=new T.PlaneGeometry(w,h,24,1),p=geo.attributes.position;
  for(let i=0;i<p.count;i++){const a=p.getX(i)/Ray;p.setXYZ(i,Math.sin(a)*Ray,p.getY(i),Ray-Math.cos(a)*Ray)}
  const ts=await Promise.all(noms.map(k=>L.loadAsync(tex[k])));ts.forEach(t=>{t.anisotropy=8});
  const VS='varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
  const FS='uniform sampler2D m;uniform float a,z;varying vec2 u;void main(){vec2 q=(u-.5)*vec2(2.,2.5),d=abs(q)-vec2(1.,1.25)+.16;float s=length(max(d,0.))+min(max(d.x,d.y),0.)-.16;float e=fwidth(s);vec4 c=texture2D(m,(u-.5)/z+.5);gl_FragColor=vec4(c.rgb,a*(1.-smoothstep(-e,e,s)));}';
  const M=[...Array(n)].map((_,i)=>{const k=i%noms.length,x=new T.Mesh(geo,new T.ShaderMaterial({uniforms:{m:{value:ts[k]},a:{value:0},z:{value:1.12}},vertexShader:VS,fragmentShader:FS,transparent:true})),g=new T.Group();g.add(x);S.add(g);x.userData={k,i,nom:noms[k],e:0,s:0};return x});
  let W=1,H=1,D=30;
  function taille(){const r=zone.getBoundingClientRect();W=r.width;H=r.height;R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.setSize(W,H,false);cam.aspect=W/H;D=(h*1.23)/(2*Math.tan(cam.fov*Math.PI/360));cam.position.set(0,0,D);cam.updateProjectionMatrix()}
  taille();new ResizeObserver(taille).observe(zone);
  let rot=reduit?0:-.42,vit=0,prise=null,bouge=0,sous=null,prog=0,dp=0,vis=true,arret=false;
  gsap.to({v:rot},{v:0,duration:2.4,ease:'power3.out',onUpdate(){const v=this.targets()[0].v;rot+=v-(this.d??v);this.d=v}});
  M.forEach(m=>{let j=m.userData.i;if(j>n/2)j-=n;const d=reduit?0:.15+Math.abs(j)*.13;gsap.to(m.userData,{e:1,duration:reduit?.3:1.3,delay:d,ease:'power3.out'})});
  const ray=new T.Raycaster(),v=new T.Vector2(),vise=e=>{const r=zone.getBoundingClientRect();v.set((e.clientX-r.left)/W*2-1,1-(e.clientY-r.top)/H*2);ray.setFromCamera(v,cam);return ray.intersectObjects(M.filter(m=>m.parent.visible))[0]?.object||null};
  const uni=()=>2*Math.tan(cam.fov*Math.PI/360)*D/H/Ray;
  zone.addEventListener('pointerdown',e=>{prise=e.clientX;bouge=0;vit=0});
  addEventListener('pointermove',e=>{if(prise!==null){const d=e.clientX-prise;prise=e.clientX;bouge+=Math.abs(d);rot+=d*uni();vit=d*uni();if(bouge>6&&e.pointerType==='mouse')zone.style.cursor='grabbing'}});
  zone.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&prise===null){sous=vise(e);zone.style.cursor=sous?'pointer':'grab'}});zone.addEventListener('pointerleave',()=>sous=null);
  const lache=()=>{prise=null;zone.style.cursor='grab'};addEventListener('pointerup',lache);addEventListener('pointercancel',lache);
  zone.addEventListener('click',e=>{if(bouge<7){const m=vise(e);if(m)ouvrir(m.userData.nom)}});
  new IntersectionObserver(([e])=>vis=e.isIntersecting).observe(zone);
  function dessin(dt=16){if(prise===null){rot+=vit;vit*=.94;if(!reduit&&!sous)rot-=.000045*Math.min(dt,50)}rot-=(prog-dp)*.55;dp=prog;
    M.forEach(m=>{const d=m.userData;let a=d.i*Math.PI*2/n+rot;a=Math.atan2(Math.sin(a),Math.cos(a));const g=m.parent;g.visible=Math.abs(a)<1.15;if(!g.visible)return;d.s+=((m===sous?1:0)-d.s)*.12;
      g.position.set(Math.sin(a)*Ray,(1-d.e)*-1.6,Ray-Math.cos(a)*Ray+d.s*.35);g.rotation.y=-a;g.rotation.z=(1-d.e)*.16;m.material.uniforms.a.value=d.e;m.material.uniforms.z.value=1.12-.1*d.e+.05*d.s});
    R.render(S,cam)}
  gsap.ticker.add((t,dt)=>{if(vis&&!arret)dessin(dt)});
  return{ok:()=>ok,progres:x=>{prog=x},stop:()=>{arret=true},infos:()=>({calls:R.info.render.calls,W,H})}}
