(function(){
'use strict';
if('scrollRestoration' in history) history.scrollRestoration='manual';
var MK = window.MK = window.MK || {};
MK.reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
var dbg = location.hash === '#debug';
MK.log = function(m){ if(!dbg) return; var d=document.getElementById('dbg'); d.style.display='block'; d.textContent += m+'\n'; };
window.addEventListener('error', function(e){ MK.log('ERR '+e.message); });
gsap.registerPlugin(ScrollTrigger, SplitText);
var hover = matchMedia('(hover:hover)').matches;

/* ---------- Lenis ---------- */
var lenis = null;
if(!MK.reduced && window.Lenis){
  lenis = new Lenis({lerp:0.1});
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(function(t){ lenis.raf(t*1000); });
  gsap.ticker.lagSmoothing(0);
}
MK.lenis = lenis;
document.querySelectorAll('a[href^="#"]').forEach(function(a){
  a.addEventListener('click', function(e){
    var id=a.getAttribute('href'); if(id.length<2 || a.hasAttribute('data-modal')) return;
    var t=document.querySelector(id); if(!t) return; e.preventDefault();
    if(lenis) lenis.scrollTo(t,{offset:0,duration:1.4}); else t.scrollIntoView();
  });
});

/* ---------- Accueil : intro 3 s ---------- */
var first = true;
try{ first = !sessionStorage.getItem('mk-seen'); sessionStorage.setItem('mk-seen','1'); }catch(e){}
var mkS = new SplitText('#mkWord',{type:'chars'}), nbS = new SplitText('#nbWord',{type:'chars'});
if(!MK.reduced){
  var d = first ? 0.25 : 0, k = first ? 1 : .7;
  gsap.timeline({delay:d})
    .from('.arch',{clipPath:'inset(100% 0% 0% 0% round 999px 999px 34px 34px)',duration:1.3*k,ease:'power4.inOut'},0)
    .from('.arch img',{scale:1.35,duration:1.8*k,ease:'power3.out'},0)
    .from(mkS.chars,{yPercent:110,duration:1.1*k,stagger:.12,ease:'power4.out'},.25*k)
    .from(nbS.chars,{yPercent:110,duration:.9*k,stagger:.025,ease:'power4.out'},.45*k)
    .from('.hero-kick,.hero .lead,.hero-btns,.proof',{y:26,opacity:0,duration:.8*k,stagger:.08,ease:'power3.out'},.6*k)
    .from('.t1',{y:160,x:-60,rotation:-25,opacity:0,duration:1.1*k,ease:'back.out(1.4)'},.9*k)
    .from('.t2',{y:-140,x:60,rotation:25,opacity:0,duration:1.1*k,ease:'back.out(1.4)'},1.0*k)
    .from('.sticker',{scale:0,rotation:-120,duration:.9*k,ease:'back.out(2)'},1.3*k)
    .from('.nav',{y:-30,opacity:0,duration:.7,ease:'power3.out'},.4*k);
}
if(hover && !MK.reduced){
  var q1x=gsap.quickTo('.t1','x',{duration:.8,ease:'power3'}), q1y=gsap.quickTo('.t1','y',{duration:.8,ease:'power3'});
  var q2x=gsap.quickTo('.t2','x',{duration:.8,ease:'power3'}), q2y=gsap.quickTo('.t2','y',{duration:.8,ease:'power3'});
  var qs=gsap.quickTo('.sticker','x',{duration:1,ease:'power3'});
  document.querySelector('.hero').addEventListener('pointermove',function(e){
    var nx=e.clientX/innerWidth-.5, ny=e.clientY/innerHeight-.5;
    q1x(nx*-40); q1y(ny*-30); q2x(nx*36); q2y(ny*30); qs(nx*20);
  });
}
gsap.to('.arch img',{yPercent:-8,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});

/* ---------- Nav + barre cellulaire ---------- */
var nav=document.getElementById('nav'), mbar=document.getElementById('mbar'), lastY=0;
function onScrollY(y){
  if(y>lastY+4 && y>300) nav.classList.add('hide'); else if(y<lastY-4) nav.classList.remove('hide');
  var nearEnd = y + innerHeight > document.documentElement.scrollHeight - 520;
  mbar.classList.toggle('hide', y < innerHeight*0.6 || nearEnd);
  lastY=y;
}
if(lenis) lenis.on('scroll', function(e){ onScrollY(e.scroll); });
else addEventListener('scroll', function(){ onScrollY(scrollY); }, {passive:true});
onScrollY(0);

/* ---------- Bande de grosses lettres ---------- */
var b1=document.getElementById('b1');
gsap.fromTo(b1,{x:0},{x:function(){ return -(b1.scrollWidth-innerWidth)*0.6; },ease:'none',
  scrollTrigger:{trigger:'.band',start:'top bottom',end:'bottom top',scrub:true,invalidateOnRefresh:true}});
var skewTo = gsap.quickTo('#b1','skewX',{duration:.5,ease:'power3'});
ScrollTrigger.create({trigger:'.band',start:'top bottom',end:'bottom top',onUpdate:function(self){
  skewTo(gsap.utils.clamp(-10,10,self.getVelocity()/-260));
}});

/* ---------- Manifeste ---------- */
var split = new SplitText('#manifTxt',{type:'words', wordsClass:'w'});
gsap.to(split.words,{opacity:1,stagger:.08,ease:'none',
  scrollTrigger:{trigger:'.manif',start:'top 65%',end:'center 45%',scrub:true}});
gsap.fromTo('#mp1',{y:140,rotation:-6},{y:-60,rotation:0,ease:'none',scrollTrigger:{trigger:'.manif',start:'top bottom',end:'bottom top',scrub:true}});
gsap.fromTo('#mp2',{y:-40,rotation:6},{y:60,rotation:0,ease:'none',scrollTrigger:{trigger:'.manif',start:'top bottom',end:'bottom top',scrub:true}});

/* ---------- Compteurs ---------- */
document.querySelectorAll('[data-count]').forEach(function(el){
  var n=+el.dataset.count, o={v:0};
  ScrollTrigger.create({trigger:el,start:'top 95%',once:true,onEnter:function(){
    gsap.to(o,{v:n,duration:1.6,delay:el.closest('.hero')&&!MK.reduced?1.2:0,ease:'power2.out',onUpdate:function(){ el.textContent=Math.round(o.v); }});
  }});
});

/* ---------- Services ---------- */
gsap.from('.card',{y:110,rotation:function(i){return [-5,4,-3,5][i];},opacity:0,duration:1,stagger:.12,ease:'back.out(1.2)',
  scrollTrigger:{trigger:'.cards',start:'top 82%'}});

/* ---------- Bar à styles ---------- */
var S=[
 {img:'french-amande',tag:'French amande',q:'« J\u2019aime la French sous toutes ses formes. »',t:'Le classique qui va avec tout : base nude, bout blanc net, forme amande allongée.',alt:'French amande blanche sur ongles longs'},
 {img:'dore',tag:'Touche dorée',q:'« Elle ne crie pas. Elle chuchote le luxe. »',t:'Base nude, French blanche et lignes dorées en relief, avec de petites perles.',alt:'Ongles amande nude avec lignes dorées et perles'},
 {img:'fleurs-rose',tag:'Fleurs et airbrush',q:'« Beautiful full set. »',t:'Carré long, airbrush rose, pointes vertes et fleurs blanches en relief.',alt:'Set carré long rose et vert avec fleurs blanches'},
 {img:'pedicure-french',tag:'French pédicure',q:'« Rien de mieux pour sublimer ses pieds. »',t:'French pédicure blanche, avec une fine ligne dorée sur les gros orteils.',alt:'Pédicure French blanche avec ligne dorée'},
 {img:'polygel-carre',tag:'Carré polygel',q:'« Viens passer une journée avec moi. »',t:'Pose de polygel carré, French naturelle, en plein travail.',alt:'Pose de polygel carré à la lampe'}
];
var stage=document.getElementById('stage'), tabs=document.querySelectorAll('.tab'), cur=0;
var q=document.getElementById('stQuote'), tx=document.getElementById('stTxt'), tag=document.getElementById('stageTag');
S.forEach(function(s){ var i=new Image(); i.src='img/'+s.img+'.webp'; });
function setTab(i){
  if(i===cur) return; cur=i; var s=S[i];
  tabs.forEach(function(t,k){ t.classList.toggle('on',k===i); t.setAttribute('aria-selected',k===i); });
  var im=new Image(); im.src='img/'+s.img+'.webp'; im.alt=s.alt; im.width=1022; im.height=1022;
  stage.insertBefore(im, stage.querySelector('.by'));
  gsap.fromTo(im,{clipPath:'inset(100% 0% 0% 0% round 40px)',scale:1.15},{clipPath:'inset(0% 0% 0% 0% round 40px)',scale:1,duration:.8,ease:'power3.inOut',
    onComplete:function(){ stage.querySelectorAll('img').forEach(function(o){ if(o!==im) o.remove(); }); }});
  tag.textContent=s.tag; q.textContent=s.q; tx.textContent=s.t;
  gsap.fromTo([q,tx],{y:18,opacity:0},{y:0,opacity:1,duration:.5,stagger:.06,ease:'power2.out'});
}
tabs.forEach(function(t){
  var i=+t.dataset.i;
  t.addEventListener('click',function(){ setTab(i); });
  t.addEventListener('mouseenter',function(){ if(hover) setTab(i); });
});
gsap.from('.stage',{clipPath:'inset(18% 18% 18% 18% round 200px)',duration:1.3,ease:'power3.out',scrollTrigger:{trigger:'.bar-grid',start:'top 75%'}});
gsap.from('.tab',{x:-40,opacity:0,duration:.7,stagger:.07,ease:'power3.out',scrollTrigger:{trigger:'.bar-grid',start:'top 75%'}});

/* ---------- Tresses : éventail ---------- */
gsap.from('#fan figure',{y:200,rotation:function(i){return [-40,-15,15,40][i];},opacity:0,duration:1.1,stagger:.1,ease:'back.out(1.4)',scrollTrigger:{trigger:'.braids',start:'top 65%'}});

/* ---------- Étapes ---------- */
gsap.from('.step',{y:80,rotation:function(i){return [-4,3,-2][i];},opacity:0,duration:.9,stagger:.12,ease:'back.out(1.3)',scrollTrigger:{trigger:'.step-list',start:'top 80%'}});
gsap.from('.step .n',{yPercent:60,scale:.6,duration:1,stagger:.12,ease:'back.out(1.6)',scrollTrigger:{trigger:'.step-list',start:'top 80%'}});

/* ---------- À propos ---------- */
gsap.from('#aboutCard',{y:120,rotation:-18,opacity:0,duration:1.2,ease:'back.out(1.3)',scrollTrigger:{trigger:'.about',start:'top 70%'}});
gsap.from('.stat',{y:40,opacity:0,stagger:.1,duration:.7,ease:'power3.out',scrollTrigger:{trigger:'.stats',start:'top 92%'}});

/* ---------- FAQ ---------- */
document.querySelectorAll('.qa button').forEach(function(b){
  b.addEventListener('click',function(){
    var p=b.parentNode, o=!p.classList.contains('open');
    document.querySelectorAll('.qa').forEach(function(x){ x.classList.remove('open'); x.querySelector('button').setAttribute('aria-expanded','false'); });
    if(o){ p.classList.add('open'); b.setAttribute('aria-expanded','true'); }
    setTimeout(function(){ ScrollTrigger.refresh(); },350);
  });
});
gsap.from('.qa,.form',{y:50,opacity:0,duration:.8,stagger:.08,ease:'power3.out',scrollTrigger:{trigger:'.book',start:'top 75%'}});

/* ---------- Formulaire -> message Instagram ---------- */
var form=document.getElementById('form'), done=document.getElementById('done');
form.addEventListener('submit',function(e){
  e.preventDefault();
  var nom=form.nom.value.trim();
  if(!nom){ form.nom.focus(); form.nom.style.borderColor='#FF2E88'; return; }
  form.nom.style.borderColor='';
  var svc=[].map.call(form.querySelectorAll('input[name=svc]:checked'),function(i){return i.value;});
  var date=form.date.value, idee=form.idee.value.trim();
  var msg='Bonjour MK! Ici '+nom+'. J\u2019aimerais réserver'+(svc.length?' : '+svc.join(', '):'')+
    (date?'. Date souhaitée : '+new Date(date+'T12:00').toLocaleDateString('fr-CA',{weekday:'long',day:'numeric',month:'long'}):'')+
    (idee?'. Mon idée : '+idee:'')+'. Merci!';
  var link='https://ig.me/m/mk_nails_and_braids';
  function show(copied){
    done.innerHTML=(copied?'<b>Message copié.</b> Colle-le dans ta conversation avec MK :':'<b>Ton message :</b>')+
      '<br><em></em><br><a href="'+link+'" target="_blank" rel="noopener" style="text-decoration:underline;font-weight:700">Ouvrir Instagram</a>';
    done.querySelector('em').textContent=msg;
    done.classList.add('show');
  }
  if(navigator.clipboard){ navigator.clipboard.writeText(msg).then(function(){show(true);},function(){show(false);}); } else show(false);
});

/* ---------- Final ---------- */
gsap.from('#finalPhotos .tirage',{y:180,opacity:0,rotation:function(i){return [-30,0,30][i];},duration:1.1,stagger:.1,ease:'back.out(1.3)',scrollTrigger:{trigger:'.final',start:'top 70%'}});
var fsplit = new SplitText('#finalWord',{type:'chars'});
gsap.from(fsplit.chars,{yPercent:105,stagger:.06,duration:1,ease:'power4.out',scrollTrigger:{trigger:'.final',start:'top 60%'}});

/* ---------- Modal ---------- */
var modal=document.getElementById('modal');
document.querySelectorAll('[data-modal]').forEach(function(a){ a.addEventListener('click',function(e){ e.preventDefault(); modal.classList.add('show'); if(lenis) lenis.stop(); }); });
function closeM(){ modal.classList.remove('show'); if(lenis) lenis.start(); }
modal.addEventListener('click',function(e){ if(e.target===modal || e.target.classList.contains('modal-x')) closeM(); });
addEventListener('keydown',function(e){ if(e.key==='Escape') closeM(); });

addEventListener('load',function(){ ScrollTrigger.refresh(); });
})();
