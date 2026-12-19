/* LVO m70 · interactions de page */
(function(){
'use strict';
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var D=document,root=D.documentElement;
function $(s,c){return (c||D).querySelector(s)}
function $$(s,c){return Array.prototype.slice.call((c||D).querySelectorAll(s))}

/* défilement doux */
var lenis=null;
if(!reduce&&window.Lenis&&!matchMedia('(pointer:coarse)').matches){
  lenis=new Lenis({duration:1.1,smoothWheel:true,easing:function(t){return Math.min(1,1.001-Math.pow(2,-10*t))}});
  (function raf(t){lenis.raf(t);requestAnimationFrame(raf)})(0);
}
function go(sel){var el=$(sel);if(!el)return;if(lenis)lenis.scrollTo(el,{offset:-70});else el.scrollIntoView({behavior:reduce?'auto':'smooth'})}
$$('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){var h=a.getAttribute('href');if(h.length>1&&$(h)){e.preventDefault();D.body.classList.remove('menu-open');go(h)}})});

/* titre : lettres qui montent (mots insécables) */
$$('.hero h1 .ln').forEach(function(ln,li){
  var words=ln.textContent.trim().split(/\s+/);var em=ln.dataset.em;ln.textContent='';
  var k=0;words.forEach(function(w,wi){
    var s=D.createElement('span');s.className='w';
    if(em&&em.split(',').indexOf(String(wi))>-1){var e=D.createElement('em');s.appendChild(e);var tgt=e}else tgt=s;
    w.split('').forEach(function(ch){var l=D.createElement('span');l.className='l';l.textContent=ch;l.style.animationDelay=(.25+li*.12+k*.025)+'s';k++;tgt.appendChild(l)});
    ln.appendChild(s);if(wi<words.length-1)ln.appendChild(D.createTextNode(' '));
  });
});
/* ajuste la taille du titre si un mot déborde */
function fitTitle(){var h=$('.hero h1');if(!h)return;h.style.fontSize='';var k=1;$$('.ln',h).forEach(function(ln){if(ln.scrollWidth>ln.clientWidth+1)k=Math.min(k,ln.clientWidth/ln.scrollWidth)});if(k<1){var fs=parseFloat(getComputedStyle(h).fontSize);h.style.fontSize=(fs*k*.97)+'px'}}
addEventListener('load',fitTitle);addEventListener('resize',fitTitle);

/* en-tête */
var hdr=$('.hdr'),lastY=0;
function onScroll(){
  var y=scrollY;hdr.classList.toggle('solid',y>40&&!hdr.classList.contains('on-night'));
  hdr.classList.toggle('hide',y>lastY+4&&y>500&&!D.body.classList.contains('menu-open'));
  if(y<lastY-4)hdr.classList.remove('hide');lastY=y;
  stage();manif();
}
addEventListener('scroll',onScroll,{passive:true});
$('.burger').addEventListener('click',function(){D.body.classList.toggle('menu-open');this.setAttribute('aria-expanded',D.body.classList.contains('menu-open'))});

/* scène 3D pilotée par le défilement */
var st=$('.stage'),rails=$$('.rail i b');
function stage(){
  if(!st)return;var r=st.getBoundingClientRect();var tot=r.height-innerHeight;var p=Math.min(1,Math.max(0,-r.top/tot));
  if(window.LVOPlan)LVOPlan.set(p);
  var s=p<.1?0:p<.3?1:p<.5?2:p<.66?3:4;
  if(st.dataset.s!=s)st.dataset.s=s;
  var nightOn=p>.7&&p<.95&&r.bottom>60;
  st.classList.toggle('night-ui',p>.7&&p<.95);
  hdr.classList.toggle('on-night',nightOn&&r.top<10);
  var bands=[[.1,.3],[.3,.5],[.5,.66],[.66,.9]];
  rails.forEach(function(b,i){var k=Math.min(1,Math.max(0,(p-bands[i][0])/(bands[i][1]-bands[i][0])));b.style.setProperty('--k',k)});
}

/* manifeste : les mots s'allument */
var mp=$('.manif p'),wds=[];
if(mp){var html=[];mp.innerHTML.split(/(\s+|<[^>]+>)/).forEach(function(t){});
  var hot=(mp.dataset.hot||'').toLowerCase().split(',');
  var txt=mp.textContent.trim().split(/\s+/);mp.textContent='';
  txt.forEach(function(w,i){var s=D.createElement('span');s.className='wd'+(hot.indexOf(w.toLowerCase().replace(/[.,!?:;]/g,''))>-1?' hot':'');s.textContent=w;mp.appendChild(s);mp.appendChild(D.createTextNode(' '));wds.push(s)});
}
function manif(){if(!mp)return;var r=mp.getBoundingClientRect();var p=(innerHeight*.85-r.top)/(r.height+innerHeight*.35);p=Math.max(0,Math.min(1,p));var n=Math.round(p*wds.length);wds.forEach(function(w,i){w.classList.toggle('on',i<n)})}

/* apparitions */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.18,rootMargin:'0px 0px -6% 0px'});
$$('.rv,.lg,.fig,.uni').forEach(function(el){io.observe(el)});
/* longueur des tracés SVG */
$$('.lg svg *,.uni .dr').forEach(function(p){try{var l=Math.ceil(p.getTotalLength())+2;p.style.setProperty('--len',l)}catch(e){}});

/* aperçu photo qui suit la souris */
var peek=$('.peek');
if(peek&&matchMedia('(hover:hover)').matches){
  var px=0,py=0,tx=0,ty=0,on=false;
  $$('.lg').forEach(function(row,i){
    row.addEventListener('mouseenter',function(){on=true;peek.classList.add('on');$$('img',peek).forEach(function(im,j){im.classList.toggle('on',j===i)})});
    row.addEventListener('mouseleave',function(){on=false;peek.classList.remove('on')});
  });
  addEventListener('mousemove',function(e){tx=e.clientX+180;ty=e.clientY},{passive:true});
  (function mv(){px+=(tx-px)*.14;py+=(ty-py)*.14;peek.style.left=px+'px';peek.style.top=py+'px';requestAnimationFrame(mv)})();
}

/* configurateur de projet */
var data=window.LVO_CFG||[],out=$('.plan-out');
function show(i){
  var d=data[i];if(!d||!out)return;
  $$('.chip').forEach(function(c,j){c.setAttribute('aria-pressed',j===i)});
  out.innerHTML='<span class="mono">Projet · '+d.t+'</span><h3>'+d.h+'</h3><div class="incl">'+d.inc.map(function(x){return '<span>'+x+'</span>'}).join('')+'</div><ol class="tl">'+d.steps.map(function(s){return '<li><b>'+s[0]+'</b><span>'+s[1]+'</span></li>'}).join('')+'</ol><a class="btn btn-ac" href="#contact" data-proj="'+d.t+'">Demander une soumission pour ce projet <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 8h11M9 4l4 4-4 4"/></svg></a>';
  var tl=$('.tl',out),lis=$$('li',tl);
  requestAnimationFrame(function(){tl.style.setProperty('--tk',1);lis.forEach(function(li,k){setTimeout(function(){li.classList.add('in')},120+k*220)})});
  $('[data-proj]',out).addEventListener('click',function(e){e.preventDefault();var ta=$('#msg');if(ta)ta.value='Projet : '+d.t+'. ';go('#contact')});
}
$$('.chip').forEach(function(c,i){c.addEventListener('click',function(){show(i)})});
var cfgSec=$('.cfg');if(cfgSec){var shown=false;new IntersectionObserver(function(e){if(e[0].isIntersecting&&!shown){shown=true;show(0)}},{threshold:.25}).observe(cfgSec)}

/* FAQ : une seule ouverte */
$$('.faq details').forEach(function(d){d.addEventListener('toggle',function(){if(d.open)$$('.faq details').forEach(function(o){if(o!==d)o.open=false})})});

/* soirée : tirer le cordon */
var night=$('.night'),cord=$('.cord');
if(night&&cord){
  function lightUp(){cord.classList.add('pull');setTimeout(function(){cord.classList.remove('pull');night.classList.toggle('lit')},180)}
  cord.addEventListener('click',lightUp);
  cord.setAttribute('role','button');cord.setAttribute('tabindex','0');cord.setAttribute('aria-label','Tirer le cordon pour allumer');
  cord.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();lightUp()}});
  night.addEventListener('pointermove',function(e){var r=night.getBoundingClientRect();night.style.setProperty('--lx',(e.clientX-r.left)+'px');night.style.setProperty('--ly',(e.clientY-r.top)+'px')});
  new IntersectionObserver(function(e){if(e[0].isIntersecting&&e[0].intersectionRatio>.5&&!night.classList.contains('lit'))setTimeout(lightUp,900)},{threshold:[.5]}).observe(night);
}
/* formulaire (démo) */
var f=$('.form');if(f)f.addEventListener('submit',function(e){e.preventDefault();f.classList.add('sent');$('.ok',f).textContent='Merci! Dans le vrai site, votre demande serait envoyée directement à '+(window.LVO&&LVO.name||'l’entreprise')+'.'});

/* pied : lettres du grand nom */
$$('.ftr .big').forEach(function(b){var t=b.textContent;b.textContent='';t.split('').forEach(function(c){var s=D.createElement('span');s.textContent=c===' '?'\u00a0':c;b.appendChild(s)})});
function fitBig(){$$('.ftr .big').forEach(function(b){b.style.fontSize='';var box=b.clientWidth;var w=0;$$('span',b).forEach(function(sp){w+=sp.getBoundingClientRect().width});if(w>box*.98){b.style.fontSize=(parseFloat(getComputedStyle(b).fontSize)*box*.96/w)+'px'}})}
if(D.fonts&&D.fonts.ready)D.fonts.ready.then(function(){fitBig();fitTitle()});
addEventListener('load',fitBig);addEventListener('resize',fitBig);

onScroll();
})();
