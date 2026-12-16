/* LVO m60 · scènes 3D (three r128) — beauté : bijoux flottants ; construction : maison qui s'assemble au défilement */
(function(){
if(typeof THREE==='undefined')return;
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var css=getComputedStyle(document.documentElement);
function col(v,f){var c=(css.getPropertyValue(v)||'').trim();try{return new THREE.Color(c||f).convertSRGBToLinear()}catch(e){return new THREE.Color(f).convertSRGBToLinear()}}
function makeRenderer(host){
  var r=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});
  r.setPixelRatio(Math.min(devicePixelRatio,1.6));r.outputEncoding=THREE.sRGBEncoding;
  r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=.92;
  host.appendChild(r.domElement);r.domElement.className='fx3d-c';return r}
function studioEnv(r,a,b){ // fausse lumière de studio pour les reflets
  var pm=new THREE.PMREMGenerator(r),s=new THREE.Scene();
  s.background=new THREE.Color(0xbdb3ae);
  var g=new THREE.BoxGeometry(1,1,1);
  [[a,[0,6,-6],[14,2,6]],[0xffffff,[0,8,4],[10,1,10]],[b,[-7,1,0],[1,8,8]],[0xffffff,[7,2,2],[1,6,6]]].forEach(function(p){
    var m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:p[0]}));m.position.set.apply(m.position,p[1]);m.scale.set.apply(m.scale,p[2]);s.add(m)});
  var t=pm.fromScene(s,.04).texture;pm.dispose();return t}
function visible(el,cb){if(!('IntersectionObserver'in window)){cb(true);return}new IntersectionObserver(function(e){cb(e[0].isIntersecting)}).observe(el)}
function scrollP(el){var r=el.getBoundingClientRect(),h=innerHeight;return Math.min(1,Math.max(0,(h-r.top)/(h+r.height)))}
var mouse={x:0,y:0};addEventListener('pointermove',function(e){mouse.x=e.clientX/innerWidth-.5;mouse.y=e.clientY/innerHeight-.5},{passive:true});

/* ---------- BEAUTÉ : bijoux ---------- */
function beauty(host){
  var kind=host.dataset.kind||'cils';
  var r=makeRenderer(host),scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(32,1,.1,100);cam.position.set(0,0,11);
  var ac=col('--ac','#c47f73'),ac2=col('--ac2','#ebc2b6'),deep=col('--deep','#3d2522');
  scene.environment=studioEnv(r,ac2,ac);
  scene.add(new THREE.AmbientLight(0xffffff,.35));
  var key=new THREE.DirectionalLight(0xffffff,1.1);key.position.set(3,5,6);scene.add(key);
  var glossy=function(c,o){return new THREE.MeshPhysicalMaterial(Object.assign({color:(c&&c.isColor)?c:new THREE.Color(c).convertSRGBToLinear(),roughness:.16,metalness:.05,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.3},o||{}))};
  var pearl=glossy(0xfff6f0,{roughness:.28,clearcoatRoughness:.15}),gold=new THREE.MeshStandardMaterial({color:0xc79a55,metalness:1,roughness:.28,envMapIntensity:1.2});
  var group=new THREE.Group();scene.add(group);var items=[];
  function add(m,x,y,z,s){m.position.set(x,y,z);m.scale.setScalar(s||1);m.userData={b:m.position.clone(),sp:.3+Math.random()*.6,ph:Math.random()*6.28,rx:(Math.random()-.5)*.01,ry:(Math.random()-.5)*.012};group.add(m);items.push(m);return m}
  if(kind==='ongles'){ // capsules d'ongles brillants
    var nail=new THREE.SphereGeometry(1,48,32);
    var cols=[ac,deep,ac,ac2.clone().lerp(ac,.5),deep];
    [[-2.2,1.2,0,-.5],[-.8,1.9,.6,-.2],[.7,1.6,-.2,.15],[2.1,.9,.4,.45],[0,-.6,1,.0]].forEach(function(p,i){
      var m=add(new THREE.Mesh(nail,glossy(cols[i])),p[0],p[1],p[2]);m.scale.set(.55,.9,.22);m.rotation.set(.3,p[3],p[3]*.6);m.userData.keep=true});
    for(var i=0;i<14;i++)add(new THREE.Mesh(new THREE.SphereGeometry(.12,24,16),i%3?pearl:gold),(Math.random()-.5)*7,(Math.random()-.5)*5,(Math.random()-.5)*3);
  }else if(kind==='maquillage'){
    var body=new THREE.CylinderGeometry(.42,.42,1.6,48),tip=new THREE.CylinderGeometry(.34,.34,.9,48,1,false);
    [[-1.9,.5,0,.45],[1.8,-.4,.4,-.55]].forEach(function(p){var g=new THREE.Group();g.scale.setScalar(.72);var b=new THREE.Mesh(body,gold);var t=new THREE.Mesh(tip,glossy(ac));t.position.y=1.2;t.scale.set(1,1,1);g.add(b,t);add(g,p[0],p[1],p[2],.72);g.rotation.z=p[3];g.userData.keep=true});
    add(new THREE.Mesh(new THREE.TorusGeometry(1.6,.05,16,120),gold),0,0,-1).rotation.x=1.2;
    for(var j=0;j<16;j++)add(new THREE.Mesh(new THREE.SphereGeometry(.14,24,16),j%2?pearl:glossy(ac2)),(Math.random()-.5)*7,(Math.random()-.5)*5,(Math.random()-.5)*3);
  }else{ // cils / sourcils / visage : perles + anneaux
    add(new THREE.Mesh(new THREE.SphereGeometry(1.15,64,48),glossy(ac2.clone().lerp(ac,.35),{roughness:.2})),0,.2,0);
    var ring=add(new THREE.Mesh(new THREE.TorusGeometry(1.9,.045,16,160),gold),0,.2,0);ring.rotation.x=1.25;ring.userData.keep=true;
    var ring2=add(new THREE.Mesh(new THREE.TorusGeometry(2.5,.02,12,160),glossy(ac)),0,.2,0);ring2.rotation.set(1.6,.4,0);ring2.userData.keep=true;
    for(var k=0;k<18;k++){var a=k/18*6.28;add(new THREE.Mesh(new THREE.SphereGeometry(.09+Math.random()*.12,24,16),k%3?pearl:glossy(ac2)),Math.cos(a)*(2.6+Math.random()*1.2),Math.sin(a)*1.9+.2,(Math.random()-.5)*2)}
  }
  function size(){var w=host.clientWidth,h=host.clientHeight;r.setSize(w,h,false);cam.aspect=w/h;cam.position.z=w/h<.9?13:11;cam.updateProjectionMatrix()}
  size();addEventListener('resize',size);
  var on=true,t0=performance.now(),intro=0;visible(host,function(v){on=v});
  (function loop(now){requestAnimationFrame(loop);if(!on)return;var t=(now-t0)/1000;intro=Math.min(1,t/1.8);
    var p=scrollP(host),e=1-Math.pow(1-intro,3);
    group.rotation.y+=(mouse.x*.5-group.rotation.y)*.05;group.rotation.x+=(mouse.y*.3+p*.6-group.rotation.x)*.05;
    items.forEach(function(m){var u=m.userData;var spread=1+p*.9;
      m.position.x=u.b.x*spread*e;m.position.y=u.b.y*spread*e+Math.sin(t*u.sp+u.ph)*.12-p*1.2;m.position.z=u.b.z+p*2;
      if(!u.keep){m.rotation.x+=u.rx;m.rotation.y+=u.ry}else{m.rotation.z+=.0015}});
    r.render(scene,cam)})(t0);
}

/* ---------- CONSTRUCTION : maison qui s'assemble ---------- */
function build(host){
  var stage=host.querySelector('.b3-stage'),steps=host.querySelectorAll('.b3-step');
  var r=makeRenderer(stage),scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,1,.1,200);
  var ac=col('--ac','#e2711d');
  scene.environment=studioEnv(r,0x999999,ac);
  scene.add(new THREE.HemisphereLight(0xffffff,0x202020,.45));
  var sun=new THREE.DirectionalLight(0xfff4e6,1.7);sun.position.set(8,14,6);scene.add(sun);
  var mat=function(c,o){return new THREE.MeshStandardMaterial(Object.assign({color:new THREE.Color(c).convertSRGBToLinear(),roughness:.7,metalness:0,envMapIntensity:.45},o||{}))};
  var edgeM=new THREE.LineBasicMaterial({color:ac,transparent:true,opacity:.9});
  var parts=[];
  function part(geo,m,pos,phase,from){var g=new THREE.Group();var mesh=new THREE.Mesh(geo,m.clone());g.add(mesh);var ed=new THREE.LineSegments(new THREE.EdgesGeometry(geo),edgeM.clone());g.add(ed);
    g.position.set(pos[0],pos[1],pos[2]);g.userData={b:g.position.clone(),ph:phase,from:from||[0,6,0],mesh:mesh,ed:ed};scene.add(g);parts.push(g);return g}
  var W=6,D=4.4,H=2.6,model=host.dataset.model||'house';
  var ground=new THREE.Mesh(new THREE.CircleGeometry(10,64),mat(model==='pays'?0x6f9a5b:0x2a2c31,{roughness:1}));ground.rotation.x=-Math.PI/2;ground.position.y=-.02;scene.add(ground);
  var wood=mat(0xd9b48a),wallM=mat(0xf1ede6,{roughness:.9}),dark=mat(0x3b3f46,{roughness:.55});
  var glass=new THREE.MeshPhysicalMaterial({color:0x9fc3dd,roughness:.05,metalness:.1,clearcoat:1,envMapIntensity:1.6});
  function gable(w,d,h,m,ph,wire){var sh=new THREE.Shape();sh.moveTo(-w/2,0);sh.lineTo(0,h);sh.lineTo(w/2,0);sh.lineTo(-w/2,0);var g=new THREE.ExtrudeGeometry(sh,{depth:d,bevelEnabled:false});g.translate(0,0,-d/2);var pt=part(g,m,[0,.35+H,0],ph,[0,8,0]);if(wire)pt.userData.mesh.visible=false;return pt}
  function house(sc,ph0,span){ // maison complète
    var P=function(x){return ph0+x*span};
    part(new THREE.BoxGeometry(W+.4,.35,D+.4),mat(0xb9b4ac),[0,.17,0],P(0),[0,-2,0]);
    var post=new THREE.BoxGeometry(.16,H,.16);
    [[-W/2,-D/2],[W/2,-D/2],[-W/2,D/2],[W/2,D/2],[0,-D/2],[0,D/2],[-W/2,0],[W/2,0]].forEach(function(q,i){part(post,wood,[q[0],.35+H/2,q[1]],P(.12+i*.015),[0,7,0])});
    if(model!=='timber'){
      part(new THREE.BoxGeometry(W,H,.14),wallM,[0,.35+H/2,-D/2],P(.3),[0,0,-6]);
      part(new THREE.BoxGeometry(.14,H,D),wallM,[-W/2,.35+H/2,0],P(.34),[-6,0,0]);
      part(new THREE.BoxGeometry(.14,H,D),wallM,[W/2,.35+H/2,0],P(.38),[6,0,0]);
      part(new THREE.BoxGeometry(W,H,.14),wallM,[0,.35+H/2,D/2],P(.42),[0,0,6]);
      part(new THREE.BoxGeometry(1.1,.9,.06),glass,[-1.7,.35+1.5,D/2+.09],P(.52),[0,0,3]);
      part(new THREE.BoxGeometry(1.1,.9,.06),glass,[1.7,.35+1.5,D/2+.09],P(.54),[0,0,3]);
      part(new THREE.BoxGeometry(.9,1.7,.06),mat(ac.getHex(),{roughness:.4}),[0,.35+.85,D/2+.09],P(.56),[0,0,3]);
    }else{ // poutres apparentes
      var beam=new THREE.BoxGeometry(W+.3,.26,.26);
      [-D/2,0,D/2].forEach(function(z,i){part(beam,wood,[0,.35+H,z],P(.32+i*.04),[0,5,0])});
      var tie=new THREE.BoxGeometry(.26,.26,D+.3);
      [-W/2,0,W/2].forEach(function(x,i){part(tie,wood,[x,.35+H+.1,0],P(.44+i*.04),[0,5,0])});
      for(var i=0;i<6;i++){var z=-D/2+i*D/5;var r1=new THREE.BoxGeometry(.18,.18,3.6);var a1=part(r1,wood,[-W/4-.05,.35+H+1,z],P(.6+i*.03),[0,6,0]);a1.rotation.set(0,Math.PI/2,0);a1.children.forEach(function(c){c.rotation.x=.56});var a2=part(r1,wood,[W/4+.05,.35+H+1,z],P(.62+i*.03),[0,6,0]);a2.rotation.set(0,Math.PI/2,0);a2.children.forEach(function(c){c.rotation.x=-.56})}
      return}
    if(model==='flat'){
      part(new THREE.BoxGeometry(W+.4,.28,D+.4),dark,[0,.35+H+.14,0],P(.66),[0,7,0]);
      [[0,D/2+.15,W+.4,.3,.1],[0,-D/2-.15,W+.4,.3,.1]].forEach(function(q){part(new THREE.BoxGeometry(q[2],q[3],q[4]),mat(0x9aa0a8),[q[0],.35+H+.4,q[1]],P(.74),[0,5,0])});
      part(new THREE.BoxGeometry(1.2,.6,.9),mat(0xc5c9cf,{metalness:.6,roughness:.35}),[1.4,.35+H+.6,-.6],P(.84),[0,6,0]);
    }else{
      gable(W+.8,D+.6,1.9,dark,P(.66));
      part(new THREE.BoxGeometry(.5,1.2,.5),mat(0x8d5a44),[1.6,.35+H+1.4,-.6],P(.8),[0,6,0]);
      part(new THREE.BoxGeometry(W+.9,.1,.14),mat(0xbfc4ca,{metalness:.7,roughness:.3}),[0,.35+H+.02,D/2+.42],P(.86),[0,0,3]);
    }
  }
  if(model==='pays'){
    house(1,0,.45);
    var pav=new THREE.BoxGeometry(.56,.08,.56),pm=mat(0xa9a29a,{roughness:.8});
    for(var ri=0;ri<9;ri++)for(var ci=0;ci<3;ci++)part(pav,pm,[-.6+ci*.6,.04,D/2+.8+ri*.6],.5+ri*.03+ci*.008,[0,3,0]);
    function tree(x,z,ph){var g=new THREE.Group();var tr=new THREE.Mesh(new THREE.CylinderGeometry(.08,.12,.9,8),mat(0x6b4a33));tr.position.y=.45;var cr=new THREE.Mesh(new THREE.ConeGeometry(.7,1.8,10),mat(0x3f7a45));cr.position.y=1.6;g.add(tr,cr);g.position.set(x,0,z);g.scale.setScalar(.001);scene.add(g);trees.push([g,ph])}
    var trees=[];[[-4.6,2.5,.78],[4.4,3.2,.82],[-4,-2.6,.86],[5,-1.6,.9],[2.6,6,.94]].forEach(function(q){tree(q[0],q[1],q[2])});
    host._trees=trees;
  }else if(model==='beton'){
    part(new THREE.BoxGeometry(9,.3,6.5),mat(0xc9c6c0,{roughness:.5}),[0,.15,0],0,[0,-3,0]);
    var tile=new THREE.BoxGeometry(1.4,.04,1.4),tm=mat(0xb2aea7,{roughness:.35});
    for(var r2=0;r2<4;r2++)for(var c2=0;c2<6;c2++)part(tile,tm,[-3.5+c2*1.4,.33,-2.1+r2*1.4],.2+(r2*6+c2)*.018,[0,2,0]);
    [0,1,2].forEach(function(i){part(new THREE.BoxGeometry(3,.3,.7),mat(0xbdb9b2),[0,.15+i*.3,3.6+i*-.0+(-i*.0)],.7+i*.05,[0,4,0]).position.z=3.6-i*.7});
    part(new THREE.BoxGeometry(.3,1.1,6.5),mat(0xa9a59f),[4.6,.55,0],.86,[4,0,0]);
  }else{ house(1,0,1) }
  if(model==='elec'){ // lumières qui s'allument à la fin
    var lights=[];[[-1.6,1.6,0],[1.6,1.6,0],[0,1.2,-1]].forEach(function(q){var l=new THREE.PointLight(ac.getHex(),0,7);l.position.set(q[0],q[1],q[2]);scene.add(l);var bulb=new THREE.Mesh(new THREE.SphereGeometry(.12,16,12),new THREE.MeshBasicMaterial({color:0xfff1c4}));bulb.position.copy(l.position);bulb.visible=false;scene.add(bulb);lights.push([l,bulb])});
    var curve=new THREE.CatmullRomCurve3([new THREE.Vector3(-W/2-1.5,.1,D/2+1),new THREE.Vector3(-W/2,.4,D/2),new THREE.Vector3(-W/2,2.2,0),new THREE.Vector3(0,2.6,0),new THREE.Vector3(W/2,2.2,0)]);
    var wire=new THREE.Mesh(new THREE.TubeGeometry(curve,80,.035,8,false),new THREE.MeshBasicMaterial({color:ac.getHex()}));wire.geometry.setDrawRange(0,0);scene.add(wire);
    host._elec={lights:lights,wire:wire,count:wire.geometry.index?wire.geometry.index.count:wire.geometry.attributes.position.count};
  }
  var pivot=new THREE.Vector3(0,1.6,0);
  function size(){var w=stage.clientWidth,h=stage.clientHeight;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
  size();addEventListener('resize',size);
  var on=true;visible(stage,function(v){on=v});var cur=0;
  function ease(x){return x<0?0:x>1?1:1-Math.pow(1-x,3)}
  (function loop(){requestAnimationFrame(loop);if(!on)return;
    var rect=host.getBoundingClientRect(),total=host.offsetHeight-innerHeight,p=reduce?1:Math.min(1,Math.max(0,-rect.top/Math.max(1,total)));
    cur+=(p-cur)*.08;
    parts.forEach(function(g){var u=g.userData,k=ease((cur-u.ph)/.16);
      g.position.set(u.b.x+u.from[0]*(1-k),u.b.y+u.from[1]*(1-k),u.b.z+u.from[2]*(1-k));
      g.visible=k>0.001;u.mesh.material.transparent=k<1;u.mesh.material.opacity=k;u.ed.material.opacity=.9*(1-k*.75)});
    if(host._trees)host._trees.forEach(function(q){var k=ease((cur-q[1])/.1);q[0].scale.setScalar(Math.max(.001,k));q[0].rotation.y=k*1.5});
    if(host._elec){var E1=host._elec,k2=ease((cur-.62)/.25);E1.wire.geometry.setDrawRange(0,Math.floor(E1.count*k2));var on2=cur>.86;E1.lights.forEach(function(q,i){var kk=ease((cur-.86-i*.03)/.08);q[0].intensity=kk*4;q[1].visible=kk>.05})}
    var R0=(model==='pays'||model==='beton')?23:17;var a=-.9+cur*2.1+mouse.x*.25,rad=R0-cur*3;
    cam.position.set(Math.sin(a)*rad,6+ (1-cur)*5 - mouse.y*1.5,Math.cos(a)*rad);cam.lookAt(pivot);
    var idx=Math.min(steps.length-1,Math.floor(cur*steps.length*.999));
    steps.forEach(function(s,i){s.classList.toggle('on',i===idx)});
    var bar=host.querySelector('.b3-bar i');if(bar)bar.style.transform='scaleX('+cur+')';
    r.render(scene,cam)})();
}
document.querySelectorAll('[data-fx3d="beauty"]').forEach(beauty);
document.querySelectorAll('[data-fx3d="build"]').forEach(build);
})();
