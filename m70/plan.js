/* LVO m70 · « Du plan à la lumière » — plan électrique qui se dessine, se lève en 3D, se câble puis s'allume (three r128) */
(function(){
'use strict';
var host=document.querySelector('[data-plan]');
if(!host||typeof THREE==='undefined')return;
var cfg=window.LVO||{};
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var mobile=matchMedia('(max-width: 820px)').matches;

/* ---------- hasard reproductible ---------- */
var seed=(cfg.seed||7)>>>0;
function rnd(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}
function rr(a,b){return a+(b-a)*rnd()}
function lin(c){return new THREE.Color(c).convertSRGBToLinear()}
function clamp(x,a,b){return Math.max(a,Math.min(b,x))}
function seg(p,a,b){return clamp((p-a)/(b-a),0,1)}
function ease(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
function easeOut(t){return 1-Math.pow(1-t,3)}

/* ---------- plan : découpage BSP ---------- */
var W=cfg.w||13,D=cfg.d||9.4;
var rooms=[],splits=[];
function bsp(x,z,w,d,depth){
  var canV=w>6.2,canH=d>6.2;
  if(depth>3||(!canV&&!canH)||(depth>1&&rnd()<.22)){rooms.push({x:x,z:z,w:w,d:d});return}
  var vert=canV&&(!canH||w/d>rr(.85,1.25));
  if(vert){var s=rr(.38,.62)*w;s=Math.round(s*2)/2;splits.push([x+s,z,x+s,z+d]);bsp(x,z,s,d,depth+1);bsp(x+s,z,w-s,d,depth+1)}
  else{var t=rr(.38,.62)*d;t=Math.round(t*2)/2;splits.push([x,z+t,x+w,z+t]);bsp(x,z,w,t,depth+1);bsp(x,z+t,w,d-t,depth+1)}
}
bsp(-W/2,-D/2,W,D,0);
rooms.sort(function(a,b){return b.w*b.d-a.w*a.d});
var names=['SALON','CUISINE','CHAMBRE','BUREAU','CHAMBRE 2','S. DE BAIN','ENTRÉE','RANGEMENT'];
rooms.forEach(function(r,i){r.name=names[i]||'PIÈCE';r.cx=r.x+r.w/2;r.cz=r.z+r.d/2;r.order=0});
/* ordre d'allumage : du panneau vers le plus loin */
var small=rooms[rooms.length-1];
var panel={x:small.x+.35,z:small.z+.35};
rooms.forEach(function(r){r.dist=Math.hypot(r.cx-panel.x,r.cz-panel.z)});
var lit=rooms.slice().sort(function(a,b){return a.dist-b.dist});
lit.forEach(function(r,i){r.order=i});

/* ---------- scène ---------- */
var renderer;
try{renderer=new THREE.WebGLRenderer({antialias:!mobile||devicePixelRatio<2,alpha:true,powerPreference:'high-performance'})}catch(e){renderer=null}
if(!renderer||!renderer.getContext()){host.classList.add('no-gl');var stg=host.closest('.stage');if(stg)stg.classList.add('no-gl-s');return}
renderer.setPixelRatio(Math.min(devicePixelRatio,mobile?1.5:1.75));
renderer.outputEncoding=THREE.sRGBEncoding;
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1;
renderer.domElement.setAttribute('aria-hidden','true');
host.appendChild(renderer.domElement);
var scene=new THREE.Scene();
var cam=new THREE.PerspectiveCamera(32,1,.1,200);
var root=new THREE.Group();scene.add(root);

var AC=lin(cfg.ac||'#1f5eff'),INK=lin(cfg.ink||'#0d1b2a');
var PAPER=lin(cfg.paper||'#f2efe8'),NIGHT=lin(cfg.night||'#0b1220');
var WARM=lin('#ffcf8a');

var hemi=new THREE.HemisphereLight(0xffffff,0xd9d4c8,1.05);scene.add(hemi);
var sun=new THREE.DirectionalLight(0xffffff,.9);sun.position.set(8,16,6);scene.add(sun);

/* sol */
var floorMat=new THREE.MeshStandardMaterial({color:PAPER.clone(),roughness:.95});
var floor=new THREE.Mesh(new THREE.PlaneGeometry(W+3.2,D+3.2),floorMat);
floor.rotation.x=-Math.PI/2;floor.position.y=-.01;root.add(floor);
/* grille de bleu */
var gridPts=[];var gs=.5,gx=(W+3)/2,gz=(D+3)/2;
for(var gxi=-gx;gxi<=gx+.001;gxi+=gs){gridPts.push(gxi,0,-gz,gxi,0,gz)}
for(var gzi=-gz;gzi<=gz+.001;gzi+=gs){gridPts.push(-gx,0,gzi,gx,0,gzi)}
var gridGeo=new THREE.BufferGeometry();gridGeo.setAttribute('position',new THREE.Float32BufferAttribute(gridPts,3));
var gridMat=new THREE.LineBasicMaterial({color:AC.clone(),transparent:true,opacity:.11});
var grid=new THREE.LineSegments(gridGeo,gridMat);grid.position.y=.002;root.add(grid);

/* murs : extérieurs + lignes de découpe, avec ouvertures */
var walls=[];
function wallLines(){
  var L=[[-W/2,-D/2,W/2,-D/2,1],[W/2,-D/2,W/2,D/2,1],[W/2,D/2,-W/2,D/2,1],[-W/2,D/2,-W/2,-D/2,1]];
  splits.forEach(function(s){L.push([s[0],s[1],s[2],s[3],0])});return L}
var H=2.55,T=.16;
var wallMat=new THREE.MeshStandardMaterial({color:lin('#fbfaf7'),roughness:.82});
var extMat=new THREE.MeshStandardMaterial({color:lin('#f6f3ec'),roughness:.85});
var glassMat=new THREE.MeshStandardMaterial({color:lin('#bcd3e6'),roughness:.15,metalness:.1,emissive:WARM.clone(),emissiveIntensity:0,transparent:true,opacity:.55});
var planPts=[],glass=[];
wallLines().forEach(function(l,li){
  var x1=l[0],z1=l[1],x2=l[2],z2=l[3],ext=l[4];
  var len=Math.hypot(x2-x1,z2-z1),dx=(x2-x1)/len,dz=(z2-z1)/len,ang=Math.atan2(dz,dx);
  /* ouvertures : porte (intérieur) ou fenêtres (extérieur) */
  var gaps=[];
  if(!ext&&len>2.2){var g0=rr(.6,len-1.6);gaps.push([g0,g0+.9,0])}
  if(ext){var n=Math.floor(len/4.2);for(var k=0;k<n;k++){var c=(k+.5)*len/n+rr(-.4,.4);gaps.push([c-.7,c+.7,1])}}
  gaps.sort(function(a,b){return a[0]-b[0]});
  var cur=0,pieces=[];
  gaps.forEach(function(g){if(g[0]>cur)pieces.push([cur,g[0],0]);pieces.push([g[0],g[1],g[2]?2:1]);cur=g[1]});
  if(cur<len)pieces.push([cur,len,0]);
  pieces.forEach(function(p){
    var a=p[0],b=p[1],mid=(a+b)/2,pl=b-a;
    var px=x1+dx*mid,pz=z1+dz*mid;
    if(p[2]===1)return; /* porte : rien */
    if(p[2]===2){ /* fenêtre : allège + linteau + vitre */
      [[0,.9],[2.05,H]].forEach(function(h){
        var m=new THREE.Mesh(new THREE.BoxGeometry(pl,h[1]-h[0],T),ext?extMat:wallMat);
        m.position.set(px,(h[0]+h[1])/2,pz);m.rotation.y=-ang;m.userData={h0:h[0],h1:h[1],li:li,mid:mid};walls.push(m);root.add(m)});
      var gl=new THREE.Mesh(new THREE.BoxGeometry(pl,1.15,.03),glassMat);gl.position.set(px,1.475,pz);gl.rotation.y=-ang;gl.userData={glass:1,li:li};glass.push(gl);root.add(gl);
      return}
    var m=new THREE.Mesh(new THREE.BoxGeometry(pl+(p[0]===0||p[1]===len?T:0),H,T),ext?extMat:wallMat);
    m.position.set(px,H/2,pz);m.rotation.y=-ang;m.userData={h0:0,h1:H,li:li,mid:mid};walls.push(m);root.add(m);
  });
  /* tracé du plan (deux traits, épaisseur du mur) */
  var nx=-dz*T/2,nz=dx*T/2;
  planPts.push(x1+nx,0,z1+nz,x2+nx,0,z2+nz,x1-nx,0,z1-nz,x2-nx,0,z2-nz);
});
walls.forEach(function(m){m.scale.y=.0001;m.visible=false});
glass.forEach(function(g){g.visible=false});

/* symboles électriques (au sol, vue de plan) */
var symPts=[];
function circle(cx,cz,r,n){for(var i=0;i<n;i++){var a=i/n*Math.PI*2,b=(i+1)/n*Math.PI*2;symPts.push(cx+Math.cos(a)*r,0,cz+Math.sin(a)*r,cx+Math.cos(b)*r,0,cz+Math.sin(b)*r)}}
rooms.forEach(function(r){
  /* luminaire au plafond : cercle + croix */
  circle(r.cx,r.cz,.28,20);var q=.2;symPts.push(r.cx-q,0,r.cz-q,r.cx+q,0,r.cz+q,r.cx-q,0,r.cz+q,r.cx+q,0,r.cz-q);
  /* prises : deux par pièce */
  [[r.x+.35,r.z+r.d*rr(.3,.7)],[r.x+r.w*rr(.3,.7),r.z+r.d-.35]].forEach(function(o){circle(o[0],o[1],.12,12);symPts.push(o[0]-.08,0,o[1]-.04,o[0]+.08,0,o[1]-.04,o[0]-.08,0,o[1]+.04,o[0]+.08,0,o[1]+.04)});
  /* interrupteur */
  var sx=r.x+r.w-.4,sz=r.z+.4;circle(sx,sz,.07,10);symPts.push(sx,0,sz,sx+.22,0,sz-.16);
});
/* panneau : rectangle hachuré */
var P=panel;symPts.push(P.x-.2,0,P.z-.12,P.x+.2,0,P.z-.12,P.x+.2,0,P.z-.12,P.x+.2,0,P.z+.12,P.x+.2,0,P.z+.12,P.x-.2,0,P.z+.12,P.x-.2,0,P.z+.12,P.x-.2,0,P.z-.12);
for(var h=-.16;h<=.16;h+=.08)symPts.push(P.x+h-.04,0,P.z-.12,P.x+h+.04,0,P.z+.12);

function lineObj(arr,mat,y){var g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(arr,3));var o=new THREE.LineSegments(g,mat);o.position.y=y;o.userData.n=arr.length/3;g.setDrawRange(0,0);root.add(o);return o}
var planMat=new THREE.LineBasicMaterial({color:INK.clone(),transparent:true,opacity:.9});
var planLines=lineObj(planPts,planMat,.004);
var symMat=new THREE.LineBasicMaterial({color:AC.clone(),transparent:true,opacity:.95});
var symLines=lineObj(symPts,symMat,.006);

/* cotes et noms des pièces (texture canvas) */
var labels=[];
rooms.forEach(function(r){
  var c=document.createElement('canvas');c.width=512;c.height=128;var x=c.getContext('2d');
  x.fillStyle=cfg.ink||'#0d1b2a';x.font='600 46px "JetBrains Mono", monospace';x.textAlign='center';x.fillText(r.name,256,58);
  x.globalAlpha=.6;x.font='500 34px "JetBrains Mono", monospace';x.fillText((r.w.toFixed(1)+' × '+r.d.toFixed(1)+' m').replace(/\./g,','),256,104);
  var t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;
  var s=Math.min(r.w*.62,2.3);
  var m=new THREE.Mesh(new THREE.PlaneGeometry(s,s/4),new THREE.MeshBasicMaterial({map:t,transparent:true,opacity:0,depthWrite:false}));
  m.rotation.x=-Math.PI/2;m.position.set(r.cx,.012,r.cz+.62);root.add(m);labels.push(m)});

/* câblage : tube qui pousse du panneau vers chaque luminaire */
var wireMat=new THREE.MeshStandardMaterial({color:AC.clone(),emissive:AC.clone(),emissiveIntensity:.35,roughness:.4});
var wires=[];
lit.forEach(function(r,i){
  var y=.06,off=(i%3-1)*.09;
  var pts=[new THREE.Vector3(P.x,y,P.z),new THREE.Vector3(P.x+off,y,r.cz+off),new THREE.Vector3(r.cx,y,r.cz+off),new THREE.Vector3(r.cx,y,r.cz),new THREE.Vector3(r.cx,H-.05,r.cz)];
  var path=new THREE.CurvePath();for(var k=0;k<pts.length-1;k++)path.add(new THREE.LineCurve3(pts[k],pts[k+1]));
  var g=new THREE.TubeGeometry(path,90,.035,6,false);var m=new THREE.Mesh(g,wireMat);m.userData={n:g.index.count,path:path};g.setDrawRange(0,0);root.add(m);wires.push(m)});

/* luminaires + lumières */
var lamps=[],lights=[];
var lampGeo=new THREE.CylinderGeometry(.34,.34,.06,28);
lit.forEach(function(r,i){
  var mat=new THREE.MeshStandardMaterial({color:lin('#ffffff'),emissive:WARM.clone(),emissiveIntensity:0,roughness:.3});
  var m=new THREE.Mesh(lampGeo,mat);m.position.set(r.cx,H-.03,r.cz);m.visible=false;root.add(m);lamps.push(m);
  if(i<(mobile?5:7)){var L=new THREE.PointLight(0xffd29a,0,Math.max(r.w,r.d)*1.5,1.6);L.position.set(r.cx,H-.4,r.cz);root.add(L);lights.push(L)}
});
/* halo (sprite additif) */
var gc=document.createElement('canvas');gc.width=gc.height=128;var gx2=gc.getContext('2d');var gr=gx2.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(255,226,170,1)');gr.addColorStop(.25,'rgba(255,200,120,.55)');gr.addColorStop(1,'rgba(255,180,90,0)');gx2.fillStyle=gr;gx2.fillRect(0,0,128,128);
var glowTex=new THREE.CanvasTexture(gc);var halos=lamps.map(function(m){var s=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,opacity:0}));s.position.copy(m.position);s.position.y-=.05;s.scale.set(2.6,2.6,1);root.add(s);return s});
/* impulsions de courant */
var pulseGeo=new THREE.SphereGeometry(.07,10,10);
var pulseMat=new THREE.MeshBasicMaterial({color:lin('#ffffff')});
var pulses=wires.map(function(w){var s=new THREE.Mesh(pulseGeo,pulseMat);s.visible=false;root.add(s);return s});

/* ---------- caméra ---------- */
var target=new THREE.Vector3(0,0,0);
var size=Math.max(W,D);
var FT=Math.tan(THREE.MathUtils.degToRad(16));
function fitDist(){var a=cam.aspect;
  if(mobile||a<1.15){var dw=(W*.6)/(FT*a),dd=(D*.62)/FT;return Math.max(dw,dd)*1.04}
  var dw2=(W*.98)/(FT*a),dd2=(D*.6)/FT;return Math.max(dw2,dd2)}
function shiftX(d){if(mobile||cam.aspect<1.15)return 0;return d*FT*cam.aspect*.44}
var mx=0,my=0,tmx=0,tmy=0;
addEventListener('pointermove',function(e){tmx=e.clientX/innerWidth-.5;tmy=e.clientY/innerHeight-.5},{passive:true});
function resize(){var w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
addEventListener('resize',resize);resize();

/* ---------- progression ---------- */
var P_=0,Pv=0,intro=0,t0=performance.now();
window.LVOPlan={set:function(p){P_=p},rooms:rooms.length,stage:function(){return Pv}};
var shift=cfg.shift||0; /* décalage du sujet vers la droite (ordinateur) */
var bgPaper=new THREE.Color(cfg.paper||'#f2efe8'),bgNight=new THREE.Color(cfg.night||'#0b1220'),bg=new THREE.Color();

function apply(p,time){
  var drawP=Math.max(intro,seg(p,0,.12));
  planLines.geometry.setDrawRange(0,Math.floor(planLines.userData.n*ease(clamp(drawP*1.15,0,1))/2)*2);
  symLines.geometry.setDrawRange(0,Math.floor(symLines.userData.n*ease(seg(drawP,.35,1))/2)*2);
  labels.forEach(function(l,i){l.material.opacity=ease(seg(drawP,.55+i*.04,.9+i*.03))*(1-seg(p,.32,.46))*.95});
  /* caméra : vue de plan -> 3/4 */
  var tilt=ease(seg(p,.12,.38));
  var orbit=seg(p,.38,1);
  var d=fitDist()*(1-.08*tilt)+orbit*1.2;
  var el=THREE.MathUtils.lerp(89.5,mobile?44:36,tilt)*Math.PI/180;
  var az=(THREE.MathUtils.lerp(0,cfg.az||38,tilt)+orbit*24+mx*6)*Math.PI/180;
  cam.position.set(Math.sin(az)*Math.cos(el)*d,Math.sin(el)*d+my*1.5,Math.cos(az)*Math.cos(el)*d);
  var sx=shiftX(fitDist())*(1-.45*tilt);
  var up=(mobile||cam.aspect<1.15)?D*(.62-.22*tilt):0;
  target.set(-sx*Math.cos(az)+up*Math.sin(az),0,sx*Math.sin(az)+up*Math.cos(az));
  cam.position.add(target);cam.lookAt(target);
  /* murs */
  var wp=seg(p,.3,.52);
  walls.forEach(function(m){var o=(m.userData.li*.05+m.userData.mid*.012)%.5;var k=easeOut(seg(wp,o,o+.5));m.visible=k>.002;var h0=m.userData.h0,h1=m.userData.h1;m.scale.y=Math.max(.0001,k);m.position.y=h0*k+(h1-h0)*k/2});
  glass.forEach(function(g){g.visible=wp>.7});
  planMat.opacity=.9*(1-.6*seg(p,.45,.6));
  /* câbles */
  var cp=seg(p,.48,.66);
  wires.forEach(function(w,i){var o=i/wires.length*.45;var k=ease(seg(cp,o,o+.55));w.geometry.setDrawRange(0,Math.floor(w.userData.n*k/3)*3);w.visible=k>0});
  /* nuit + lumière */
  var night=ease(seg(p,.62,.8))*(1-ease(seg(p,.94,1)));
  bg.copy(bgPaper).lerp(bgNight,night);
  host.style.setProperty('--plan-bg','#'+bg.getHexString());
  floorMat.color.copy(PAPER).lerp(lin('#151c2b'),night);
  wallMat.color.copy(lin('#fbfaf7')).lerp(lin('#2a3242'),night*.85);
  extMat.color.copy(lin('#f6f3ec')).lerp(lin('#232a38'),night*.85);
  gridMat.opacity=.11+.1*night;planMat.color.copy(INK).lerp(lin('#8fa3c0'),night);
  hemi.intensity=1.05-.92*night;sun.intensity=.9*(1-night);
  wireMat.emissiveIntensity=.35+1.4*night;
  var lp=seg(p,.66,.9);
  lamps.forEach(function(m,i){var o=i/lamps.length*.6;var k=seg(lp,o,o+.25);m.visible=cp>.4;m.material.emissiveIntensity=k*3.2*(1+.04*Math.sin(time*.006+i))});
  halos.forEach(function(s,i){var o=i/lamps.length*.6;s.material.opacity=seg(lp,o,o+.25)*.9});
  lights.forEach(function(L,i){var o=i/lamps.length*.6;L.intensity=seg(lp,o,o+.25)*(mobile?2.4:2.8)});
  glassMat.emissiveIntensity=night*seg(lp,.3,1)*1.6;glassMat.opacity=.55+.3*night;
  /* courant qui circule */
  pulses.forEach(function(s,i){var on=cp>.98&&lp<1.01;s.visible=on&&!reduce;if(!s.visible)return;var u=((time*.00035)+i*.17)%1;s.position.copy(wires[i].userData.path.getPointAt(u))});
  host.dataset.step=p<.12?0:p<.3?1:p<.5?2:p<.66?3:4;
}

var running=true,visible=true;
if('IntersectionObserver'in window)new IntersectionObserver(function(e){visible=e[0].isIntersecting},{rootMargin:'100px'}).observe(host);
var lastT=0,slow=0;
function loop(t){
  requestAnimationFrame(loop);
  if(!visible)return;
  if(reduce){intro=1}else intro=clamp((t-t0-250)/2400,0,1);
  Pv+=(P_-Pv)*(reduce?1:.085);
  mx+=(tmx-mx)*.05;my+=(tmy-my)*.05;
  apply(Pv,t);
  renderer.render(scene,cam);
  /* qualité adaptative */
  if(lastT){var dt=t-lastT;if(dt>40)slow++;else slow=Math.max(0,slow-1);if(slow>40&&renderer.getPixelRatio()>1){renderer.setPixelRatio(1);resize();slow=0}}
  lastT=t;
}
requestAnimationFrame(loop);
host.classList.add('ready');
})();
