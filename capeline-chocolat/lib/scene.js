// Scene signature : une capeline (vraie photo du client, mise en relief) qu'on trempe dans un bain de chocolat.
import * as T from './three.module.min.js';
import {NUE,CHOC} from './textures.js';

const N=128, ND=14;
const lerp=(a,b,t)=>a+(b-a)*t, clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)), seg=(p,a,b)=>clamp((p-a)/(b-a)), ease=t=>t*t*(3-2*t);

const loadTex=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>{const t=new T.Texture(i);t.colorSpace=T.NoColorSpace;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.anisotropy=4;t.needsUpdate=true;t.ratio=i.height/i.width;ok(t)};i.onerror=no;i.src=src});

export async function creerScene({canvas,pin,reduit,gsap}){
  const r=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'});
  r.autoClear=false; r.setClearColor(0,0);
  let casse=false; r.debug.onShaderError=()=>{casse=true};
  const [tn,tc]=await Promise.all([loadTex(NUE),loadTex(CHOC)]);

  // --- capeline : la photo est posée sur un dôme, pour qu'elle tourne en vrai relief
  const geo=new T.PlaneGeometry(1,1,44,36);
  const capMat=(map,spec)=>new T.ShaderMaterial({transparent:true,depthTest:false,premultipliedAlpha:true,
    uniforms:{map:{value:map},uS:{value:spec},uL:{value:new T.Vector3(-.4,.8,.6)},uA:{value:1}},
    vertexShader:`varying vec2 vU;varying vec3 vN;void main(){vU=uv;vec2 q=(uv-.5)*2.05;float d2=max(0.,1.-dot(q,q)),h=d2*(1.35-.35*d2);vN=normalize(mat3(modelMatrix)*normalize(vec3(q*.9,sqrt(d2)+.25)));gl_Position=projectionMatrix*modelViewMatrix*vec4(position.xy,h*.34,1.);}`,
    fragmentShader:`uniform sampler2D map;uniform float uS,uA;uniform vec3 uL;varying vec2 vU;varying vec3 vN;void main(){vec4 c=texture2D(map,vU);vec3 n=normalize(vN),h=normalize(normalize(uL)+vec3(0,0,1));float s=pow(max(dot(n,h),0.),48.)*uS+pow(max(dot(n,h),0.),9.)*uS*.22;c.rgb=c.rgb*(.93+.1*n.y)+s;gl_FragColor=vec4(c.rgb*c.a,c.a)*uA;}`});
  const mN=capMat(tn,.05), mC=capMat(tc,.42);
  const nue=new T.Mesh(geo,mN), choc=new T.Mesh(geo,mC); nue.renderOrder=0; choc.renderOrder=1;
  const sc=new T.Scene(); sc.add(nue,choc);
  const cam=new T.PerspectiveCamera(30,1,10,6000);

  // --- bain de chocolat
  const hs=new Float32Array(N), vs=new Float32Array(N);
  const hTex=new T.DataTexture(hs,N,1,T.RedFormat,T.FloatType); hTex.minFilter=hTex.magFilter=T.NearestFilter; hTex.needsUpdate=true;
  const gouttes=Array.from({length:ND},()=>({x:0,y:-999,vx:0,vy:0,r:0}));
  const u={uR:{value:new T.Vector2()},uPx:{value:1},uT:{value:0},uL:{value:0},uH:{value:hTex},uD:{value:gouttes.map(()=>new T.Vector3())},uBg:{value:new T.Vector3(.9,0,.49)},uM:{value:new T.Vector2(.5,.5)}};
  const bain=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({transparent:true,depthTest:false,premultipliedAlpha:true,uniforms:u,
    vertexShader:`void main(){gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader:`precision highp float;
uniform vec2 uR,uM;uniform float uPx,uT,uL;uniform sampler2D uH;uniform vec3 uD[${ND}];uniform vec3 uBg;
float g(int i){return texelFetch(uH,ivec2(clamp(i,0,${N-1}),0),0).r;}
float H(float x){float f=x/uR.x*${N-1}.;int i=int(floor(f));float t=fract(f),t2=t*t,t3=t2*t;
 return (g(i-1)*(1.-3.*t+3.*t2-t3)+g(i)*(4.-6.*t2+3.*t3)+g(i+1)*(1.+3.*t+3.*t2-3.*t3)+g(i+2)*t3)/6.;}
float S(float x){return uL+H(x)+sin(x*.0065+uT*.8)*5.5+sin(x*.017-uT*1.15)*2.6;}
float smx(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return max(a,b)+h*h*k*.25;}
float F(vec2 p){float d=S(p.x)-p.y;for(int i=0;i<${ND};i++){vec3 q=uD[i];if(q.z>0.)d=smx(d,q.z-length((p-q.xy)*vec2(1.,.84)),24.);}return d;}
float satin(vec2 p){p*=.0046;float t=uT*.055;vec2 q=p;for(int i=1;i<6;i++){float f=float(i);q+=vec2(sin(q.y*1.55+t*3.+f*1.3),cos(q.x*1.35-t*2.+f*2.1))*.62/(f*.62);}return sin(q.x*1.7+q.y*1.2);}
void main(){vec2 p=gl_FragCoord.xy/uPx;float D=F(p);if(D<-1.5)discard;
 vec2 G=vec2(F(p+vec2(1.,0.))-D,F(p+vec2(0.,1.))-D);
 float t=clamp(D/40.,0.,1.),k=1.-t,sl=k/sqrt(1.-k*k+.03);
 float a=satin(p),b=satin(p+vec2(2.,0.)),c=satin(p+vec2(0.,2.));float deep=smoothstep(10.,150.,D);
 vec2 sg=vec2(b-a,c-a)*15.*deep;
 vec3 n=normalize(vec3(-G*sl-sg,1.));
 vec3 L=normalize(vec3(-.35+(uM.x-.5)*.5,.8,.62)),h=normalize(L+vec3(0.,0.,1.));
 float df=max(dot(n,L),0.),sp=pow(max(dot(n,h),0.),90.),so=pow(max(dot(n,h),0.),14.);
 vec3 col=mix(vec3(.125,.047,.026),vec3(.32,.145,.078),df*df*.95);
 float br=1.-deep*.78;col+=vec3(1.,.82,.7)*(sp*.62*br+so*.13*(1.-deep*.45));
 col+=uBg*pow(1.-n.z,1.6)*.38*(1.-deep*.6);
 col*=mix(1.,.86,smoothstep(120.,700.,D));
 float al=smoothstep(-1.,.8,D);gl_FragColor=vec4(col*al,al);}`}));
  bain.frustumCulled=false; const sb=new T.Scene(); sb.add(bain); const cb=new T.OrthographicCamera(-1,1,1,-1,0,1);

  // --- état
  let W=1,Ht=1,dpr=1,mob=false,capW=400;
  const E={lvl:reduit?1:0, dy:reduit?0:1.25, rot:reduit?-.06:.5, enduit:0, libre:1}; // dy : écart vertical avec la position de repos
  let P=0,Pc=0,mx=0,my=0,mxs=0,mys=0,vis=true,prevY=null,prevTop=0,t0=performance.now(),occupe=false;
  function taille(){W=pin.clientWidth;Ht=pin.clientHeight;mob=W<800;dpr=Math.min(devicePixelRatio||1,mob?1.75:1.6);r.setPixelRatio(dpr);r.setSize(W,Ht,false);
    cam.aspect=W/Ht;const d=1500;cam.fov=2*Math.atan(Ht/2/d)*180/Math.PI;cam.position.set(0,0,d);cam.updateProjectionMatrix();
    capW=mob?Math.min(W*.6,Ht*.3):Math.min(W*.285,Ht*.48);u.uR.value.set(W,Ht);u.uPx.value=dpr;}
  taille(); addEventListener('resize',taille);
  addEventListener('pointermove',e=>{const b=pin.getBoundingClientRect();const x=e.clientX-b.left,y=Ht-(e.clientY-b.top);const vy=y-my;mx=x;my=y;
    if(vis&&Math.abs(y-u.uL.value)<70){const i=Math.round(x/W*(N-1));for(let k=-4;k<=4;k++)if(vs[i+k]!==undefined)vs[i+k]+=clamp(vy,-30,30)*.03*(1-Math.abs(k)/5)}},{passive:true});
  new IntersectionObserver(e=>{vis=e[0].isIntersecting}).observe(pin);

  let ng=0;const goutte=(x,y,vx,vy,rr)=>{const g=gouttes[ng++%ND];Object.assign(g,{x,y,vx,vy,r:rr})};
  const plouf=f=>{const c=(N-1)/2;for(let i=0;i<N;i++){const d=(i-c)/(capW/W*(N-1)*.5);vs[i]+=-f*Math.exp(-d*d*1.4)+f*.75*Math.exp(-Math.pow(Math.abs(d)-1.35,2)*7)}};
  const surf=()=>u.uL.value+hs[N>>1];

  function tremper(depart){ // l'animation d'accueil : elle tombe, plonge, remonte enrobée
    if(occupe||Pc>.05)return; occupe=true; const tl=gsap.timeline({onComplete(){occupe=false}});
    if(depart)tl.to(E,{lvl:1,duration:.9,ease:'power3.out'},0).to(E,{dy:0.02,rot:-.12,duration:.62,ease:'power2.in'},.45);
    else tl.to(E,{dy:.42,rot:.16,duration:.42,ease:'power2.out'},0).to(E,{dy:0,rot:-.1,duration:.3,ease:'power2.in'},.42);
    const q=depart?1.07:.72;
    tl.add(()=>{plouf(17);for(let i=0;i<10;i++){const s=i%2?1:-1;goutte(W/2+s*capW*(.38+Math.random()*.2),surf()+10,s*(40+Math.random()*190),420+Math.random()*380,5+Math.random()*9)}},q)
      .to(E,{dy:-1.25,rot:.1,duration:.42,ease:'power2.out'},q)
      .set(E,{enduit:1},q+.5)
      .to(E,{dy:.2,rot:-.05,duration:.62,ease:'power2.out'},q+.62)
      .add(()=>{plouf(-13);for(let i=0;i<4;i++)goutte(W/2+(i-1.5)*capW*.3,surf()+30,(i-1.5)*50,260+Math.random()*160,6+Math.random()*6)},q+.78);
    for(let i=0;i<6;i++)tl.add(()=>goutte(W/2+(Math.random()-.5)*capW*.6,bas()+6,0,-30,5+Math.random()*5),q+1.02+i*.11);
    tl.to(E,{dy:0,rot:-.045,duration:1.25,ease:'elastic.out(1,.55)'},q+1.3);
  }
  let capB=0;const bas=()=>capB;

  function dessine(t,dt){
    Pc+=(P-Pc)*(1-Math.exp(-dt*11)); if(Math.abs(P-Pc)<.0004)Pc=P;
    mxs+=((mx/W-.5)-mxs)*.07; mys+=((my/Ht-.5)-mys)*.07;
    const base=Ht*(mob?.27:.235)*E.lvl-(1-E.lvl)*40;
    const monte=ease(seg(Pc,.02,.27)), vide=ease(seg(Pc,.47,.64));
    const L=lerp(lerp(base,Ht*1.12,monte),-Ht*.14,vide);
    const dl=L-prevTop; prevTop=L; u.uL.value=L;
    // la capeline
    const aC=tc.ratio,aN=tn.ratio, scene2=Pc>.38;
    const hC=capW*aC;
    let x=0,y,s=1,rz=E.rot,sh=0;
    const flot=(hs[N>>1]+(reduit?0:Math.sin(t*1.1)*5));
    if(!scene2){ y=base+hC*.27+flot*.8+E.dy*(Ht*.62)*(E.dy>0?1:hC*1.05/(Ht*.62)); y-=monte*hC*.35; rz+=(hs[(N>>1)+6]-hs[(N>>1)-6])*.004; }
    else { s=mob?1.05:1.1; x=mob?0:W*.2; y=Ht*(mob?.36:.44); const f=1-ease(seg(Pc,.5,.68)); y-=f*40; sh=ease(seg(Pc,.7,.9)); rz=-.05-f*.1; if(Pc<.49)E.enduit=1; }
    capB=y-hC*.5;
    const w=capW*s, tilt=[-(mys*.32)+(scene2?.04:0), mxs*.55];
    const en=E.enduit>.5||scene2;
    nue.visible=!en||sh>.001; choc.visible=en;
    nue.scale.set(w*.985,w*aN*.985,w); choc.scale.set(w,w*aC,w);
    const yc=y-Ht/2;
    nue.position.set(x,yc-sh*w*.2-(en?w*(aC-aN)*.35:0),0); nue.rotation.set(tilt[0],tilt[1],rz*(en?.3:1));
    choc.position.set(x-sh*w*.05,yc+sh*w*(mob?.44:.4),0); choc.rotation.set(tilt[0]-sh*.12,tilt[1],rz-sh*.2);
    const lx=-.4+mxs*1.6; mC.uniforms.uL.value.set(lx,.8,.6); mN.uniforms.uL.value.set(lx,.8,.6);
    u.uM.value.set(mxs+.5,mys+.5);
    // vagues
    const cap=clamp(dl,-30,30); if(Math.abs(cap)>.4)for(let i=0;i<N;i++)vs[i]+=Math.sin(i*.19+t*2.2)*cap*.012;
    for(let k=0;k<2;k++){for(let i=0;i<N;i++){const a=hs[i?i-1:0],b=hs[i<N-1?i+1:i];vs[i]=(vs[i]+(a+b-2*hs[i])*.3-hs[i]*.005)*.978}for(let i=0;i<N;i++)hs[i]=clamp(hs[i]+vs[i],-130,130)}
    hTex.needsUpdate=true;
    let haut=L+140;
    gouttes.forEach((g,i)=>{const v=u.uD.value[i];if(g.r>0){g.vy-=1500*dt;g.x+=g.vx*dt;g.y+=g.vy*dt;if(g.vy<0&&g.y<surf()-14){const j=Math.round(g.x/W*(N-1));for(let k=-3;k<=3;k++)if(vs[j+k]!==undefined)vs[j+k]-=g.r*.16*(1-Math.abs(k)/4);g.r=0}haut=Math.max(haut,g.y+40)}v.set(g.x,g.y,g.r)});
    u.uT.value=reduit?0:t; const rose=clamp(seg(Pc,.36,.4)); u.uBg.value.set(lerp(.9,1,rose),lerp(0,.7,rose),lerp(.49,.84,rose));
    r.setScissorTest(false); r.clear(); r.render(sc,cam);
    if(L>-60){r.setScissor(0,0,W,Math.ceil(clamp(haut,1,Ht)));r.setScissorTest(true);r.render(sb,cb);r.setScissorTest(false)}
    return Pc;
  }
  let last=performance.now(); const suivis=[];
  function boucle(n){requestAnimationFrame(boucle);const dt=Math.min(.033,(n-last)/1000);last=n;if(!vis||document.hidden)return;dessine((n-t0)/1000,dt);suivis.forEach(f=>f(Pc))}
  dessine(0,.016); if(casse)throw new Error('shader'); requestAnimationFrame(boucle);
  return {tremper,progres:p=>{P=p},suivre:f=>suivis.push(f),fige:p=>{P=Pc=p},etat:()=>({W,Ht,dpr,Pc,...E})};
}
