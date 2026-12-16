(function(){
var d=document,root=d.documentElement;root.classList.add('js');
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var hasG=typeof gsap!=='undefined';
if(hasG&&typeof ScrollTrigger!=='undefined')gsap.registerPlugin(ScrollTrigger);
// smooth scroll
var lenis=null;
if(!reduce&&typeof Lenis!=='undefined'){lenis=new Lenis({lerp:.1});if(hasG){lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(function(t){lenis.raf(t*1000)});gsap.ticker.lagSmoothing(0)}else{(function r(t){lenis.raf(t);requestAnimationFrame(r)})(0)}}
d.querySelectorAll('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){var id=a.getAttribute('href');if(id.length<2)return;var t=d.querySelector(id);if(!t)return;e.preventDefault();root.classList.remove('menu-open');lenis?lenis.scrollTo(t,{offset:-70}):t.scrollIntoView({behavior:'smooth'})})});
// header
var hdr=d.querySelector('.hdr'),last=0;
addEventListener('scroll',function(){var y=scrollY;hdr.classList.toggle('solid',y>40);hdr.classList.toggle('hide',y>last&&y>500&&!root.classList.contains('menu-open'));last=y},{passive:true});
var bg=d.querySelector('.burger');if(bg)bg.addEventListener('click',function(){root.classList.toggle('menu-open')});
// demo badge
var demo=d.querySelector('.demo');if(demo){demo.querySelector('button').addEventListener('click',function(){demo.classList.add('gone')})}
// faq
d.querySelectorAll('.qa button').forEach(function(b){b.addEventListener('click',function(){var q=b.parentNode,o=q.classList.contains('open');d.querySelectorAll('.qa.open').forEach(function(x){x.classList.remove('open');x.querySelector('button').setAttribute('aria-expanded','false')});if(!o){q.classList.add('open');b.setAttribute('aria-expanded','true')}})});
// split intro words
var ip=d.querySelector('.intro p');if(ip){ip.innerHTML=ip.textContent.trim().split(/\s+/).map(function(w){return '<span class="w">'+w+'</span>'}).join(' ')}
// svg stroke prep
var paths=[].slice.call(d.querySelectorAll('.ill .s,.ill .t'));
paths.forEach(function(p){try{var L=p.getTotalLength();p.style.strokeDasharray=L;p.style.strokeDashoffset=reduce?0:L}catch(e){}});
function intro(){
 var pre=d.querySelector('.pre');if(pre){pre.classList.add('out');setTimeout(function(){pre.remove()},1200)}
 if(!hasG||reduce){d.querySelectorAll('.hero h1 .ln>span').forEach(function(s){s.style.transform='none'});paths.forEach(function(p){p.style.strokeDashoffset=0});d.querySelectorAll('.ill .f').forEach(function(f){f.style.opacity=1});return}
 var tl=gsap.timeline({delay:.25});
 tl.to('.hero h1 .ln>span',{y:0,duration:1.2,ease:'expo.out',stagger:.09})
   .from('.hero .eyebrow,.lead,.cta-row,.hero-meta',{opacity:0,y:24,duration:.9,ease:'power3.out',stagger:.08},'-=.85')
   .from('.art',{clipPath:'inset(100% 0 0 0 round 999px 999px 22px 22px)',duration:1.3,ease:'expo.inOut'},0)
   .to('.ill .s',{strokeDashoffset:0,duration:2.2,ease:'power2.inOut',stagger:.05},.6)
   .to('.ill .t',{strokeDashoffset:0,duration:1.4,ease:'power2.out',stagger:.03},1.2)
   .to('.ill .f',{opacity:1,duration:.8,stagger:.06},2)
   .from('.art-tag',{y:20,opacity:0,duration:.8,ease:'back.out(1.6)'},2.1);
}
if(d.readyState==='complete')setTimeout(intro,900);else addEventListener('load',function(){setTimeout(intro,700)});
setTimeout(function(){var p=d.querySelector('.pre');if(p)intro()},3500);
if(!hasG||reduce){d.querySelectorAll('.rv').forEach(function(e){e.style.opacity=1;e.style.transform='none'});d.querySelectorAll('.intro .w').forEach(function(w){w.style.opacity=1});return}
// reveals
gsap.utils.toArray('.rv').forEach(function(el){gsap.to(el,{opacity:1,y:0,duration:1.1,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 88%'}})});
// intro words scrub
var ws=d.querySelectorAll('.intro .w');if(ws.length)gsap.to(ws,{opacity:1,stagger:.05,ease:'none',scrollTrigger:{trigger:'.intro p',start:'top 80%',end:'bottom 45%',scrub:true}});
// parallax blobs + art
gsap.to('.blobs',{yPercent:18,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
gsap.to('.art',{yPercent:-8,rotate:-2,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
// signature image unmask
var sp=d.querySelector('.sig-pic');if(sp){gsap.to(sp,{clipPath:'inset(0% 0% 0% 0% round 22px)',ease:'none',scrollTrigger:{trigger:sp,start:'top 90%',end:'center 55%',scrub:true}});gsap.to('.sig-pic img',{yPercent:-10,ease:'none',scrollTrigger:{trigger:sp,start:'top bottom',end:'bottom top',scrub:true}})}
// rows stagger
gsap.from('.row',{opacity:0,y:30,duration:.9,ease:'expo.out',stagger:.08,scrollTrigger:{trigger:'.rows',start:'top 85%'}});
gsap.from('.card',{opacity:0,y:60,rotate:2,duration:1,ease:'expo.out',stagger:.12,scrollTrigger:{trigger:'.cards',start:'top 85%'}});
gsap.from('.tile',{opacity:0,scale:.9,duration:1,ease:'expo.out',stagger:.07,scrollTrigger:{trigger:'.gal',start:'top 88%'}});
// marquee speed with scroll velocity
var mq=d.querySelector('.mq-in');if(mq&&lenis){lenis.on('scroll',function(e){mq.style.animationDuration=Math.max(10,34-Math.abs(e.velocity)*2)+'s'})}
// service peek follow
var peek=d.querySelector('.peek');
if(peek&&matchMedia('(hover:hover)').matches){var img=peek.querySelector('img'),px=gsap.quickTo(peek,'left',{duration:.5,ease:'power3'}),py=gsap.quickTo(peek,'top',{duration:.5,ease:'power3'});
 d.querySelectorAll('.row').forEach(function(r){r.addEventListener('mouseenter',function(){img.src=r.dataset.img;peek.classList.add('on')});r.addEventListener('mouseleave',function(){peek.classList.remove('on')})});
 addEventListener('mousemove',function(e){px(e.clientX+24);py(e.clientY-150)})}
// magnetic
d.querySelectorAll('.bigbtn,.btn-ac').forEach(function(b){if(!matchMedia('(hover:hover)').matches)return;var qx=gsap.quickTo(b,'x',{duration:.6,ease:'elastic.out(1,.4)'}),qy=gsap.quickTo(b,'y',{duration:.6,ease:'elastic.out(1,.4)'});
 b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();qx((e.clientX-r.left-r.width/2)*.3);qy((e.clientY-r.top-r.height/2)*.3)});b.addEventListener('mouseleave',function(){qx(0);qy(0)})});
// art tilt on mouse
var art=d.querySelector('.art');if(art&&matchMedia('(hover:hover)').matches){addEventListener('mousemove',function(e){var x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;gsap.to('.ill',{x:x*14,y:y*14,duration:1.2,ease:'power3'})})}
})();
