// Le vrai gâteau brodé de Rose Cacao : la peau vient de la photo, déroulée puis remontée sur un volume tourné.
import * as T from './lib/three.min.js';
const PR=[[1.285,.01],[1.305,.05],[1.27,.105],[1.236,.128],[1.232,.19],[1.2,.25],[1.182,.268],[1.165,.345],[1.08,.4],[1,.375],[1,1.37],[1.014,1.395],[1.022,1.44],[.99,1.495],[.952,1.515],[.925,1.59],[.87,1.625],[.8,1.618],[.75,1.6],[.7,1.575],[.65,1.5],[.62,1.455],[.52,1.45]];
export function gateau(cv,{images,calme=false,dpr=2}){
  const R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'});R.outputColorSpace=T.SRGBColorSpace;R.shadowMap.enabled=true;
  const S=new T.Scene(),cam=new T.PerspectiveCamera(42.6,1,.1,60);
  const tex=(im,srgb)=>{const t=new T.Texture(im);t.wrapS=T.RepeatWrapping;t.repeat.set(3,1);t.colorSpace=srgb?T.SRGBColorSpace:T.NoColorSpace;t.anisotropy=8;t.needsUpdate=true;return t};
  const peau=tex(images.peau,true),relief=tex(images.relief,false);
  // profil lissé, abscisse = longueur le long du profil (comme la photo déroulée)
  const seg=[0];for(let i=1;i<PR.length;i++)seg.push(seg[i-1]+Math.hypot(PR[i][0]-PR[i-1][0],PR[i][1]-PR[i-1][1]));const L=seg.at(-1);
  const pt=v=>{let i=1;while(i<seg.length-1&&seg[i]<v)i++;const k=(v-seg[i-1])/(seg[i]-seg[i-1]);return [PR[i-1][0]+(PR[i][0]-PR[i-1][0])*k,PR[i-1][1]+(PR[i][1]-PR[i-1][1])*k]};
  const NU=innerWidth<820?420:660,NV=innerWidth<820?260:380,P=[],N=[],U=[],I=[];
  for(let j=0;j<=NV;j++){const v=j/NV*L,[r,y]=pt(v),a=pt(Math.max(0,v-.03)),b=pt(Math.min(L,v+.03)),tx=b[0]-a[0],ty=b[1]-a[1],l=Math.hypot(tx,ty)||1,nr=ty/l,ny=-tx/l;
    for(let i=0;i<=NU;i++){const u=i/NU,th=u*Math.PI*2-62.4*Math.PI/180,s=Math.sin(th),c=Math.cos(th);P.push(r*s,y,r*c);N.push(nr*s,ny,nr*c);U.push(u,j/NV);if(i<NU&&j<NV){const q=j*(NU+1)+i;I.push(q,q+1,q+NU+1,q+1,q+NU+2,q+NU+1)}}}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('normal',new T.Float32BufferAttribute(N,3));G.setAttribute('uv',new T.Float32BufferAttribute(U,2));G.setIndex(I);
  const teinte={value:new T.Color('#fff')},force={value:0};
  const M=new T.MeshStandardMaterial({map:peau,bumpMap:relief,bumpScale:2.2,displacementMap:relief,displacementScale:.052,displacementBias:-.016,roughness:.62,metalness:0});
  M.onBeforeCompile=s=>{s.uniforms.uT=teinte;s.uniforms.uF=force;s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec3 uT;uniform float uF;').replace('#include <map_fragment>',`#include <map_fragment>
    {float m=smoothstep(.35,.8,texture2D(bumpMap,vBumpMapUv).b)*uF;float l=dot(diffuseColor.rgb,vec3(.3,.59,.11));diffuseColor.rgb=mix(diffuseColor.rgb,uT*clamp(l/.72,.55,1.12),m);}`)};
  const creme=new T.MeshStandardMaterial({color:'#efe6c4',roughness:.6}),blanc=new T.MeshStandardMaterial({color:'#e9e9ea',roughness:.45});
  const etage=()=>{const g=new T.Group(),m=new T.Mesh(G,M);m.castShadow=m.receiveShadow=true;g.add(m);const d=new T.Mesh(new T.CircleGeometry(.66,64),creme);d.rotation.x=-Math.PI/2;d.position.y=1.452;d.receiveShadow=true;g.add(d);return g};
  const tour=new T.Group();S.add(tour);const E=[etage(),etage(),etage()];E.forEach(e=>tour.add(e));
  const pl=new T.Mesh(new T.CylinderGeometry(1.395,1.395,.11,128),blanc);pl.position.y=-.056;pl.castShadow=pl.receiveShadow=true;tour.add(pl);
  const sol=new T.Mesh(new T.PlaneGeometry(14,14),new T.ShadowMaterial({opacity:.34}));sol.rotation.x=-Math.PI/2;sol.position.y=-.115;sol.receiveShadow=true;S.add(sol);
  S.add(new T.HemisphereLight('#fff6ea','#d9b7a6',2.05));const d=new T.DirectionalLight('#fff3e0',2.1);d.position.set(-3.2,5.2,3.6);d.castShadow=true;d.shadow.mapSize.set(2048,2048);Object.assign(d.shadow.camera,{left:-4,right:4,top:5,bottom:-4,near:1,far:16});d.shadow.radius=9;d.shadow.bias=-.0012;d.shadow.normalBias=.03;S.add(d);
  const st={rot:0,n:1,h:[1,0,0],zoom:1,x:0,y:0,haut:0};
  const K=[1,.66,.44];let W_=1,H_=1;
  function taille(w,h){const q=Math.min(devicePixelRatio||1,dpr);R.setPixelRatio(q);R.setSize(w,h,false);W_=w;H_=h;cam.aspect=w/h;cam.updateProjectionMatrix()}
  function dessine(){let y=0;E.forEach((e,i)=>{const s=st.h[i];e.visible=s>.01;const k=K[i]*(.75+.25*Math.min(1,s));e.scale.setScalar(k);e.position.y=y+(1-s)*2.6*(i>0);e.rotation.y=i*.9;y+=1.452*K[i]*(i<2?1:1)});
    tour.rotation.y=st.rot;const hh=1.45*(1+K[1]*st.h[1]+K[2]*st.h[2]),z=st.zoom*(1+.34*st.h[1]+.2*st.h[2]);cam.position.set(0,2.05+.5*(hh-1.45)+st.haut,5.238*z);cam.lookAt(0,.80+(hh-1.45)*.46,0);cam.setViewOffset(W_,H_,-st.x*W_,-st.y*H_,W_,H_);R.render(S,cam)}
  return {st,taille,dessine,teinte,force,R,M,seg,L,T}
}
