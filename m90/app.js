/* LVO m90 · interactions (GSAP + ScrollTrigger + Lenis) */
(function(){
'use strict';
var D=document,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var mobile=matchMedia('(max-width: 760px)').matches;
function $(s,c){return (c||D).querySelector(s)}
function $$(s,c){return Array.prototype.slice.call((c||D).querySelectorAll(s))}

/* chargement */
function done(){D.documentElement.classList.add('loaded')}
addEventListener('load',function(){setTimeout(done,reduce?0:1250)});setTimeout(done,4500);

var hasG=window.gsap&&window.ScrollTrigger;if(hasG)gsap.registerPlugin(ScrollTrigger);
var lenis=null;
if(!reduce&&window.Lenis){lenis=new Lenis({duration:1.15,easing:function(t){return Math.min(1,1.001-Math.pow(2,-10*t))},smoothWheel:true,touchMultiplier:1.2});
  if(hasG){lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(function(t){lenis.raf(t*1000)});gsap.ticker.lagSmoothing(0)}
  else (function raf(t){lenis.raf(t);requestAnimationFrame(raf)})(0)}
if(hasG)ScrollTrigger.config({ignoreMobileResize:true});
function go(h){var el=$(h);if(!el)return;if(lenis)lenis.scrollTo(el,{offset:-60,duration:1.4});else el.scrollIntoView({behavior:'smooth'})}
$$('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){var h=a.getAttribute('href');if(h.length>1&&$(h)){e.preventDefault();D.body.classList.remove('menu-open');go(h)}})});
$('.burger').addEventListener('click',function(){D.body.classList.toggle('menu-open');this.setAttribute('aria-expanded',D.body.classList.contains('menu-open'))});

/* en-tête */
var hdr=$('.hdr'),ly=0;
addEventListener('scroll',function(){var y=scrollY;hdr.classList.toggle('solid',y>60);hdr.classList.toggle('hide',y>ly+3&&y>600&&!D.body.classList.contains('menu-open'));if(y<ly-3)hdr.classList.remove('hide');ly=y},{passive:true});

/* titre : chaque ligne enveloppée */
$$('.hero h1 .ln').forEach(function(l){l.innerHTML='<span>'+l.innerHTML+'</span>'});
function fit(){var h=$('.hero h1');if(!h)return;h.style.fontSize='';var k=1;$$('.ln',h).forEach(function(l){var s=l.firstChild;if(s.scrollWidth>l.clientWidth+1)k=Math.min(k,l.clientWidth/s.scrollWidth)});if(k<1)h.style.fontSize=parseFloat(getComputedStyle(h).fontSize)*k*.97+'px'}
if(D.fonts&&D.fonts.ready)D.fonts.ready.then(fit);addEventListener('resize',fit);

/* apparitions simples */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
$$('.rv,.tile,.manif').forEach(function(el){io.observe(el)});

if(!hasG)return;

/* bande : avance seule, accélère et change de sens avec le défilement */
var band=$('.band-in');
if(band){band.innerHTML+=band.innerHTML;var bx=0,dir=-1,v=0;
  ScrollTrigger.create({onUpdate:function(s){v=s.getVelocity()/400;dir=s.direction>0?-1:1}});
  gsap.ticker.add(function(){var w=band.scrollWidth/2;bx+=(dir*(1+Math.min(Math.abs(v),12)));v*=.92;if(bx<-w)bx+=w;if(bx>0)bx-=w;band.style.transform='translateX('+bx+'px)'})}

/* manifeste : les mots s'éclairent au défilement */
var mp=$('.manif p');
if(mp){var ws=[];$$('.w',mp).forEach(function(w){ws.push(w)});
  ScrollTrigger.create({trigger:mp,start:'top 80%',end:'bottom 45%',scrub:true,onUpdate:function(s){var n=Math.round(s.progress*ws.length);ws.forEach(function(w,i){w.classList.toggle('on',i<n)})}})}

/* parallaxe du héros */
gsap.to('.hero-in',{yPercent:-30,opacity:0,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
gsap.to('.seal',{y:-140,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});

/* le tressage */
var craft=$('.craft'),steps=$$('.step'),bars=$$('.craft-bar i b');
if(craft)ScrollTrigger.create({trigger:craft,start:'top top',end:'bottom bottom',scrub:true,onUpdate:function(s){var p=s.progress;if(window.LVOBraid)LVOBraid.set(p);
  var k=Math.min(3,Math.floor(p*4.2));steps.forEach(function(el,i){el.classList.toggle('on',i===k)});
  bars.forEach(function(b,i){b.style.setProperty('--k',Math.max(0,Math.min(1,p*4-i)))})}});
gsap.from('.craft-head h2',{y:60,opacity:0,duration:1.2,ease:'power3.out',scrollTrigger:{trigger:'.craft',start:'top 70%'}});

/* styles : défilement horizontal épinglé, cartes qui penchent selon la vitesse */
var track=$('.track'),cnt=$('.styles-h .cnt'),cards=$$('.card');
if(track){
  var dist=function(){return Math.max(0,track.scrollWidth-innerWidth+parseFloat(getComputedStyle(track).paddingLeft))};
  var sk=gsap.quickTo(cards.map(function(c){return c.querySelector('.ph')}).filter(Boolean),'skewX',{duration:.5,ease:'power3'});
  gsap.to(track,{x:function(){return -dist()},ease:'none',scrollTrigger:{trigger:'.styles',pin:'.styles-pin',start:'top top',end:function(){return '+='+dist()},scrub:.6,invalidateOnRefresh:true,
    onUpdate:function(s){var vv=gsap.utils.clamp(-8,8,s.getVelocity()/-220);sk(vv);
      var n=cards.filter(function(c){return !c.classList.contains('end')}).length;var i=Math.min(n,1+Math.floor(s.progress*n));if(cnt)cnt.textContent=String(i).padStart(2,'0')+' / '+String(n).padStart(2,'0');
      cards.forEach(function(c){var b=c.getBoundingClientRect();var img=c.querySelector('img');if(img)img.style.setProperty('--px',((b.left+b.width/2-innerWidth/2)/innerWidth*-6)+'%')})}}});
}

/* galerie : parallaxe interne */
$$('.tile img').forEach(function(im,i){gsap.fromTo(im,{yPercent:-8},{yPercent:-(i%2?2:14),ease:'none',scrollTrigger:{trigger:im.parentNode,start:'top bottom',end:'bottom top',scrub:true}})});

/* réserver : fond qui glisse, titre qui s'ouvre */
gsap.fromTo('.book-bg',{yPercent:-8},{yPercent:8,ease:'none',scrollTrigger:{trigger:'.book',start:'top bottom',end:'bottom top',scrub:true}});
gsap.from('.book h2',{scale:.86,opacity:0,duration:1.4,ease:'power3.out',scrollTrigger:{trigger:'.book',start:'top 65%'}});

/* pied : grand nom qui se resserre */
gsap.from('.ftr .big',{letterSpacing:'.12em',opacity:0,duration:1.6,ease:'power3.out',scrollTrigger:{trigger:'.ftr',start:'top 85%'}});
function fitBig(){var b=$('.ftr .big');if(!b)return;b.style.fontSize='';var w=b.scrollWidth,c=b.clientWidth;if(w>c)b.style.fontSize=parseFloat(getComputedStyle(b).fontSize)*c/w*.97+'px'}
if(D.fonts&&D.fonts.ready)D.fonts.ready.then(function(){fitBig();ScrollTrigger.refresh()});addEventListener('resize',fitBig);
addEventListener('load',function(){ScrollTrigger.refresh()});
})();
