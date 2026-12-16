/* LVO m60 · effets de défilement (GSAP) */
(function(){
if(typeof gsap==='undefined'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
gsap.registerPlugin(ScrollTrigger);
var d=document;
// 1. défilement horizontal épinglé
d.querySelectorAll('.hs').forEach(function(sec){
  var tr=sec.querySelector('.hs-track'),bar=sec.querySelector('.hs-prog i');
  var dist=function(){return Math.max(0,tr.scrollWidth-innerWidth)};
  gsap.to(tr,{x:function(){return -dist()},ease:'none',scrollTrigger:{trigger:sec,start:'top top',end:function(){return '+='+dist()},pin:true,scrub:1,invalidateOnRefresh:true,
    onUpdate:function(s){if(bar)bar.style.transform='scaleX('+s.progress+')';var v=gsap.utils.clamp(-14,14,s.getVelocity()/-260);gsap.to(sec.querySelectorAll('.hs-card'),{rotateY:v,skewX:v*.25,duration:.5,overwrite:true})}}});
  sec.querySelectorAll('.hs-card img').forEach(function(im){gsap.fromTo(im,{xPercent:-6},{xPercent:6,ease:'none',scrollTrigger:{trigger:sec,start:'top top',end:function(){return '+='+dist()},scrub:true}})});
});
// 2. zoom à travers un mot
d.querySelectorAll('.zoom').forEach(function(z){
  var tl=gsap.timeline({scrollTrigger:{trigger:z,start:'top top',end:'bottom bottom',scrub:1}});
  tl.fromTo(z.querySelector('.zoom-w'),{scale:1},{scale:28,ease:'power2.in',duration:1})
    .to(z.querySelector('.zoom-img'),{opacity:1,duration:.35},.55)
    .fromTo(z.querySelector('.zoom-img img'),{scale:1.25},{scale:1,duration:.45},.55)
    .to(z.querySelector('.zoom-w'),{opacity:0,duration:.15},.72)
    .to(z.querySelector('.zoom-cap'),{opacity:1,y:-10,duration:.2},.85);
});
// 3. cartes empilées
var sc=d.querySelectorAll('.stack .card');
sc.forEach(function(c,i){c.style.setProperty('--i',i);if(i===sc.length-1)return;
  gsap.to(c,{scale:.9-.02*(sc.length-i),opacity:.85,ease:'none',scrollTrigger:{trigger:sc[i+1],start:'top 85%',end:'top '+(110+(i+1)*22)+'px',scrub:true}})});
// 4. curseur blob
var b=d.querySelector('.blobcur');
if(b&&matchMedia('(hover:hover)').matches){var qx=gsap.quickTo(b,'x',{duration:.35,ease:'power3'}),qy=gsap.quickTo(b,'y',{duration:.35,ease:'power3'});
  addEventListener('mousemove',function(e){b.classList.add('on');qx(e.clientX);qy(e.clientY)});
  d.querySelectorAll('a,button,.hs-card,.row').forEach(function(el){el.addEventListener('mouseenter',function(){b.classList.add('big')});el.addEventListener('mouseleave',function(){b.classList.remove('big')})})}
addEventListener('load',function(){ScrollTrigger.refresh()});
})();
