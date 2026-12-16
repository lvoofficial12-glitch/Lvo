/* LVO m60 · effets lvl 6 à 9 + avant/après */
(function(){
var d=document,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,G=typeof gsap!=='undefined';
// avant / après (fonctionne même sans animation)
d.querySelectorAll('.ba').forEach(function(ba){var r=ba.querySelector('input'),top=ba.querySelector('.ba-top'),h=ba.querySelector('.ba-h');
  function set(v){top.style.clipPath='inset(0 '+(100-v)+'% 0 0)';h.style.left=v+'%'}set(r.value);r.addEventListener('input',function(){set(r.value)});
  if(G&&!reduce&&typeof ScrollTrigger!=='undefined'){var o={v:12};gsap.to(o,{v:50,ease:'power2.out',scrollTrigger:{trigger:ba,start:'top 75%',end:'center 50%',scrub:1},onUpdate:function(){if(!ba._touched){r.value=o.v;set(o.v)}}});r.addEventListener('pointerdown',function(){ba._touched=1})}});
if(!G||reduce)return;
gsap.registerPlugin(ScrollTrigger);
// lvl6 : titre lettre par lettre en 3D
d.querySelectorAll('h1.split3d').forEach(function(h){
  var wrapW=function(t){return t.replace(/\S+/g,function(w){return '<span class="w3">'+w.replace(/./g,function(c){return '<i class="ch">'+c+'</i>'})+'</span>'})};
  h.querySelectorAll('.ln>span').forEach(function(sp){sp.style.transform='none';var out='';sp.childNodes.forEach(function(n){if(n.nodeType===3){out+=wrapW(n.textContent)}else{n.innerHTML=wrapW(n.textContent);out+=n.outerHTML}});sp.innerHTML=out});
  var ch=h.querySelectorAll('.ch');
  gsap.fromTo(ch,{rotateX:-95,yPercent:60,opacity:0},{rotateX:0,yPercent:0,opacity:1,duration:1.1,ease:'expo.out',stagger:.025,delay:1.1});
  gsap.to(ch,{rotateX:function(i){return (i%2?1:-1)*35},yPercent:function(i){return -20-(i%5)*14},opacity:.15,ease:'none',stagger:{each:.01,from:'random'},scrollTrigger:{trigger:h,start:'top 25%',end:'bottom -40%',scrub:true}});
});
// lvl7 : ouverture en cercle + galerie qui se déchire
d.querySelectorAll('.circ').forEach(function(s){gsap.fromTo(s,{clipPath:'circle(8% at 50% 60%)'},{clipPath:'circle(85% at 50% 50%)',ease:'none',scrollTrigger:{trigger:s,start:'top 95%',end:'top 20%',scrub:true}})});
d.querySelectorAll('.gal.rip .tile').forEach(function(t,i){gsap.fromTo(t,{clipPath:i%2?'inset(100% 0 0 0 round 18px)':'inset(0 0 100% 0 round 18px)'},{clipPath:'inset(0% 0 0% 0 round 18px)',duration:1.3,ease:'expo.inOut',scrollTrigger:{trigger:t,start:'top 90%'}})});
// lvl9 : cartes inclinables avec reflet
if(matchMedia('(hover:hover)').matches)d.querySelectorAll('.tilt').forEach(function(c){var gl=d.createElement('span');gl.className='glare';c.appendChild(gl);
  c.addEventListener('pointermove',function(e){var b=c.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;gsap.to(c,{rotateY:x*14,rotateX:-y*14,transformPerspective:900,duration:.5});gl.style.background='radial-gradient(circle at '+(x+.5)*100+'% '+(y+.5)*100+'%,rgba(255,255,255,.45),transparent 55%)';gl.style.opacity=1});
  c.addEventListener('pointerleave',function(){gsap.to(c,{rotateY:0,rotateX:0,duration:.8,ease:'elastic.out(1,.5)'});gl.style.opacity=0})});
})();
