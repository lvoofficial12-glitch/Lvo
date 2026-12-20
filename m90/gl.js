/* LVO m90 · WebGL : photo vivante du héros (reflet qui glisse sur les tresses) + tresse 3D qui se fait au défilement */
(function(){
'use strict';
if(typeof THREE==='undefined')return;
var cfg=window.LVO||{};
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var mobile=matchMedia('(max-width: 760px)').matches||matchMedia('(pointer:coarse)').matches;
function lin(c){return new THREE.Color(c).convertSRGBToLinear()}
function clamp(x,a,b){return Math.max(a,Math.min(b,x))}
function seg(p,a,b){return clamp((p-a)/(b-a),0,1)}
function eio(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
function mkR(host,alpha){var r;try{r=new THREE.WebGLRenderer({antialias:true,alpha:alpha,powerPreference:'high-performance'})}catch(e){return null}
  r.setPixelRatio(Math.min(devicePixelRatio,mobile?1.5:1.75));r.outputEncoding=THREE.sRGBEncoding;host.appendChild(r.domElement);r.domElement.setAttribute('aria-hidden','true');return r}
function watch(el,cb){if(!('IntersectionObserver'in window)){cb(true);return}new IntersectionObserver(function(e){cb(e[0].isIntersecting)},{rootMargin:'120px'}).observe(el)}

/* ================= 1. Photo vivante ================= */
(function(){
  var host=document.querySelector('.hero-gl');if(!host)return;
  var img=host.querySelector('img.fb');var src=(mobile&&host.dataset.srcm)||host.dataset.src;
  var r=mkR(host,false);if(!r)return;
  var scene=new THREE.Scene(),cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
  var u={uTex:{value:null},uRes:{value:new THREE.Vector2(1,1)},uImg:{value:new THREE.Vector2(1,1)},uMouse:{value:new THREE.Vector2(.5,.5)},uVel:{value:0},uTime:{value:0},uScroll:{value:0},uFocus:{value:new THREE.Vector2(cfg.fx||.5,cfg.fy||.3)},uAc:{value:new THREE.Color(cfg.ac||'#d9a25a')},uIn:{value:0}};
  var mat=new THREE.ShaderMaterial({uniforms:u,vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:[
  'uniform sampler2D uTex;uniform vec2 uRes,uImg,uMouse,uFocus;uniform float uVel,uTime,uScroll,uIn;uniform vec3 uAc;varying vec2 vUv;',
  'vec2 cover(vec2 uv){float rs=uRes.x/uRes.y,ri=uImg.x/uImg.y;vec2 s=rs>ri?vec2(1.,ri/rs):vec2(rs/ri,1.);return (uv-uFocus)*s+uFocus;}',
  'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}',
  'void main(){',
  ' vec2 uv=vUv;',
  ' float z=1.06+uScroll*.12-(1.-uIn)*-.08;',
  ' uv=(uv-.5)/z+.5;',
  ' vec2 asp=vec2(uRes.x/uRes.y,1.);',
  ' vec2 d=(uv-uMouse)*asp;float m=smoothstep(.32,0.,length(d));',
  ' uv-=normalize(d+1e-4)*m*(.012+uVel*.05)/asp;', /* la photo « respire » sous la souris */
  ' uv.y+=sin(uv.x*6.+uTime*.6)*.0016;',
  ' vec2 c=cover(uv);',
  ' float ca=.0015+uVel*.006+m*.003;',
  ' vec3 col=vec3(texture2D(uTex,c+vec2(ca,0.)).r,texture2D(uTex,c).g,texture2D(uTex,c-vec2(ca,0.)).b);',
  ' float l=dot(col,vec3(.299,.587,.114));',
  /* reflet satiné : une bande de lumière chaude qui glisse le long des tresses, guidée par la souris */
  ' float band=uv.x*.55+uv.y*.9-(mod(uTime*.07,1.6)-.3)-(uMouse.x-.5)*.25;',
  ' float sh=exp(-pow(band/.07,2.))*smoothstep(.12,.5,l)*(1.-smoothstep(.75,1.,l));',
  ' col+=uAc*sh*.55+vec3(1.)*sh*.12;',
  ' col+=uAc*m*.06;',
  ' vec2 v=vUv-.5;col*=1.-dot(v,v)*.9;',
  ' col+=(h(vUv*uRes+uTime)-.5)*.035;',
  ' col*=mix(.0,1.,smoothstep(0.,1.,uIn));',
  ' gl_FragColor=vec4(col,1.);}'].join('\n')});
  scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),mat));
  function size(){var w=host.clientWidth,hh=host.clientHeight;if(!w)return;r.setSize(w,hh,false);u.uRes.value.set(w,hh)}
  var lastW=0;addEventListener('resize',function(){if(mobile&&Math.abs(innerWidth-lastW)<2)return;lastW=innerWidth;size()});size();lastW=innerWidth;
  new THREE.TextureLoader().load(src,function(t){t.encoding=THREE.sRGBEncoding;t.minFilter=THREE.LinearFilter;u.uTex.value=t;u.uImg.value.set(t.image.width,t.image.height);host.classList.add('on');t0=performance.now()});
  var tm=new THREE.Vector2(.5,.5),pm=new THREE.Vector2(.5,.5),vel=0,t0=0,vis=true;
  host.parentNode.addEventListener('pointermove',function(e){var b=host.getBoundingClientRect();tm.set((e.clientX-b.left)/b.width,1.-(e.clientY-b.top)/b.height)});
  watch(host,function(v){vis=v});
  (function loop(t){requestAnimationFrame(loop);if(!vis||!u.uTex.value)return;
    if(mobile){tm.set(.5+Math.sin(t*.0004)*.25,.45+Math.cos(t*.0003)*.15)}
    var dx=tm.x-pm.x,dy=tm.y-pm.y;pm.x+=dx*.08;pm.y+=dy*.08;vel+=(Math.min(Math.hypot(dx,dy)*4,1)-vel)*.08;
    u.uMouse.value.copy(pm);u.uVel.value=reduce?0:vel;u.uTime.value=reduce?0:t*.001;
    u.uIn.value=Math.min(1,(t-t0)/1400);
    var b=host.getBoundingClientRect();u.uScroll.value=clamp(-b.top/b.height,0,1);
    r.render(scene,cam)})(0);
})();

/* ================= 2. La tresse qui se fait ================= */
(function(){
  var host=document.querySelector('.craft-gl');if(!host)return;
  var r=mkR(host,true);if(!r)return;
  r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.1;
  var scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,1,.1,100);
  /* environnement studio pour des reflets satinés */
  var pm=new THREE.PMREMGenerator(r),es=new THREE.Scene();es.background=new THREE.Color(0x1a1410);
  var bx=new THREE.BoxGeometry(1,1,1);
  [[0xffe2bb,[0,6,-4],[10,1.5,4]],[0xffffff,[6,2,3],[1,6,6]],[cfg.ac||0xd9a25a,[-7,1,0],[1,8,8]],[0x99887a,[0,-6,0],[12,1,12]]].forEach(function(p){var m=new THREE.Mesh(bx,new THREE.MeshBasicMaterial({color:p[0]}));m.position.set.apply(m.position,p[1]);m.scale.set.apply(m.scale,p[2]);es.add(m)});
  scene.environment=pm.fromScene(es,.04).texture;pm.dispose();
  var key=new THREE.DirectionalLight(0xfff0dc,2.2);key.position.set(4,6,6);scene.add(key);
  var rim=new THREE.DirectionalLight(lin(cfg.ac||'#d9a25a'),3);rim.position.set(-6,2,-4);scene.add(rim);

  /* texture « fibres de cheveux » : lignes fines dans le sens de la mèche */
  var cv=document.createElement('canvas');cv.width=16;cv.height=512;var x=cv.getContext('2d');
  for(var i=0;i<512;i++){var g=110+Math.random()*145|0;x.fillStyle='rgb('+g+','+g+','+g+')';x.fillRect(0,i,16,1)}
  var fib=new THREE.CanvasTexture(cv);fib.wrapS=fib.wrapT=THREE.RepeatWrapping;fib.repeat.set(1,3);

  var cols=(cfg.strands||['#2a1a12','#3b2418','#1c120c']);
  var TURNS=mobile?5.6:7,LEN=mobile?7.6:9.4,SEGS=mobile?360:560,RAD=mobile?.24:.21;
  var group=new THREE.Group();scene.add(group);
  var strands=[];
  for(var k=0;k<3;k++){(function(k){
    var ph=k*Math.PI*2/3;
    class Curve extends THREE.Curve{getPoint(t,o){o=o||new THREE.Vector3();var a=t*TURNS*Math.PI*2;var taper=1-.35*t;
      return o.set(Math.sin(a+ph)*1.05*taper,LEN/2-t*LEN,Math.sin(2*(a+ph))*.3*taper)}}
    var geo=new THREE.TubeGeometry(new Curve(),SEGS,RAD,mobile?10:14,false);
    var mat=new THREE.MeshPhysicalMaterial({color:lin(cols[k]).multiplyScalar(.7),roughness:.5,metalness:0,clearcoat:.35,clearcoatRoughness:.5,bumpMap:fib,bumpScale:.025,roughnessMap:fib,envMapIntensity:1.2});
    var m=new THREE.Mesh(geo,mat);m.userData.n=geo.index.count;geo.setDrawRange(0,0);group.add(m);strands.push(m);
  })(k)}
  /* mèches libres au-dessus (avant le tressage) : trois bandes séparées */
  var loose=[],looseG=new THREE.Group();group.add(looseG);
  for(var j=0;j<3;j++){(function(j){var ox=(j-1);
    class LC extends THREE.Curve{getPoint(t,o){o=o||new THREE.Vector3();return o.set(ox*(.25+t*.75)+Math.sin(t*3+j)*.12,-t*2.8,Math.sin(t*2.4+j*2)*.18)}}
    var lm=new THREE.Mesh(new THREE.TubeGeometry(new LC(),40,RAD*.92,12,false),strands[j].material);looseG.add(lm);loose.push(lm)})(j)}
  /* bague dorée finale */
  var cuff=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.46,40,1,true),new THREE.MeshPhysicalMaterial({color:lin(cfg.cuff||'#d9b26a'),metalness:1,roughness:.22,clearcoat:1,side:THREE.DoubleSide}));
  var ring=new THREE.Mesh(new THREE.TorusGeometry(.42,.05,12,48),cuff.material);ring.rotation.x=Math.PI/2;
  var cuffG=new THREE.Group();cuffG.add(cuff);var r2=ring.clone();ring.position.y=.23;r2.position.y=-.23;cuffG.add(ring,r2);
  cuffG.position.y=-LEN/2-.3;cuffG.scale.setScalar(.001);group.add(cuffG);
  var topC=cuffG.clone();topC.scale.setScalar(1.05);topC.position.y=LEN/2+.15;group.add(topC);
  var tail=new THREE.Mesh(new THREE.ConeGeometry(.24,1.1,14,1,true),strands[1].material);tail.rotation.x=Math.PI;tail.position.y=-LEN/2-1.0;tail.scale.setScalar(.001);group.add(tail);

  function size(){var w=host.clientWidth,h=host.clientHeight;if(!w)return;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
  var lw=0;addEventListener('resize',function(){if(mobile&&Math.abs(innerWidth-lw)<2)return;lw=innerWidth;size()});size();lw=innerWidth;
  var P=0,Pv=0,vis=false,mx=0,tx=0;
  addEventListener('pointermove',function(e){tx=e.clientX/innerWidth-.5},{passive:true});
  window.LVOBraid={set:function(p){P=p}};
  watch(host,function(v){vis=v});
  var last=performance.now();
  (function loop(t){requestAnimationFrame(loop);if(!vis)return;var dt=Math.min(.05,(t-last)/1000);last=t;
    Pv+=(P-Pv)*(reduce?1:1-Math.exp(-dt*7));mx+=(tx-mx)*(1-Math.exp(-dt*4));
    var b=eio(seg(Pv,.08,.82));
    strands.forEach(function(s){s.geometry.setDrawRange(0,Math.floor(s.userData.n*b/3)*3)});
    var tip0=LEN/2-b*LEN,kk=1-b;looseG.position.y=tip0;looseG.scale.set(1,Math.max(.001,kk),1);looseG.visible=kk>.02;
    var c=eio(seg(Pv,.82,.96));cuffG.scale.setScalar(Math.max(.001,c));cuffG.position.y=-LEN/2-.3+(1-c)*1.2;tail.scale.setScalar(Math.max(.001,c));
    /* caméra : suit la pointe de la tresse, puis recule pour la voir en entier */
    var tipY=LEN/2-b*LEN;var pull=eio(seg(Pv,.84,1));
    var dist=(mobile?19:11.5)+pull*(mobile?10:7);
    var a=(Pv*1.6+mx*.4)*Math.PI;
    var sway=Math.sin(Pv*Math.PI*1.4)*.35+mx*.3;
    cam.position.set(Math.sin(sway)*dist+(mobile?0:-2.4*(1-pull*.4)),THREE.MathUtils.lerp(tipY+(mobile?-1.2:1.6),mobile?-1.5:0,pull),Math.cos(sway)*dist);
    cam.lookAt(mobile?0:-.7,THREE.MathUtils.lerp(tipY+(mobile?-1.6:.6),mobile?-1.8:0,pull),0);
    group.rotation.y=Math.sin(t*.0004)*.12;
    r.render(scene,cam)})(last);
})();
})();
