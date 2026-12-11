/* LVO — gabarit v6 « Haute tension » : animations, curseur, interactions */
(function(){
var d=document,root=d.documentElement,W=window,G=W.gsap,ST=W.ScrollTrigger;
var calme=/[?&]calme/.test(location.search);
var fine=W.matchMedia('(hover:hover) and (pointer:fine)').matches;
var anim=!!(G&&ST)&&!calme;
var small=innerWidth<760;
if(G&&ST){G.registerPlugin(ST);ST.config({ignoreMobileResize:true})}
var cfg=W.LVO||{};

/* scène 3D (module) */
var cv=d.querySelector('.hero-3d');
if(cv){
  import(cfg.scenePath||'../m40/scene.min.js').then(function(m){m.mount(cv,{scene:cfg.scene,ac:cfg.ac,ac2:cfg.ac2,bg:cfg.bgd,shift:cfg.shift})}).catch(function(){cv.classList.add('no-gl')});
}

/* défilement doux */
var lenis=null;
if(anim&&W.Lenis){
  lenis=new Lenis({duration:1.15,smoothWheel:true,touchMultiplier:1.3,easing:function(t){return Math.min(1,1.001-Math.pow(2,-10*t))}});
  lenis.on('scroll',ST.update);G.ticker.add(function(t){lenis.raf(t*1000)});G.ticker.lagSmoothing(0);
}
d.querySelectorAll('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){var id=a.getAttribute('href');var t=id.length>1&&d.querySelector(id);if(!t)return;e.preventDefault();if(root.classList.contains('menu-open'))closeMenu();if(lenis)lenis.scrollTo(t,{offset:-70});else t.scrollIntoView({behavior:'smooth'})})});

/* pastille maquette */
var dm=d.querySelector('.demo');
if(dm){var db=dm.querySelector('button');db.addEventListener('click',function(e){e.stopPropagation();dm.classList.add('min')});
  setTimeout(function(){dm.classList.add('min')},6500);
  dm.addEventListener('click',function(){if(dm.classList.contains('min')){dm.classList.remove('min');clearTimeout(dm._t);dm._t=setTimeout(function(){dm.classList.add('min')},5000)}})}

/* menu */
var burger=d.querySelector('.burger');
function closeMenu(){root.classList.remove('menu-open');if(burger)burger.setAttribute('aria-expanded','false');if(lenis)lenis.start()}
if(burger){burger.addEventListener('click',function(){var o=root.classList.toggle('menu-open');burger.setAttribute('aria-expanded',o?'true':'false');if(lenis){o?lenis.stop():lenis.start()}});
  d.querySelectorAll('.nav a').forEach(function(a){a.addEventListener('click',closeMenu)})}

/* interrupteur : lumières allumées / éteintes */
var sw=d.querySelector('.sw');
if(sw)sw.addEventListener('click',function(){
  var on=!root.classList.contains('lit');
  d.body.classList.remove('flicker');void d.body.offsetWidth;d.body.classList.add('flicker');
  setTimeout(function(){root.classList.toggle('lit',on);sw.setAttribute('aria-pressed',on?'true':'false')},on?120:0);
});

/* en-tête + barre mobile */
var hdr=d.querySelector('.hdr'),bar=d.querySelector('.mbar'),lastY=0;
function onScroll(){var y=W.pageYOffset||0;hdr.classList.toggle('on',y>40);hdr.classList.toggle('hide',y>700&&y>lastY+2&&!root.classList.contains('menu-open'));if(y<lastY-2)hdr.classList.remove('hide');if(bar)bar.classList.toggle('show',y>500);lastY=y}
W.addEventListener('scroll',onScroll,{passive:true});onScroll();

/* curseur : point, anneau, traînée électrique */
var cur=d.querySelector('.cur'),ring=d.querySelector('.cur-r'),tc=d.querySelector('.trail');
if(cur&&fine){
  d.body.classList.add('has-cur');
  var x=innerWidth/2,y=innerHeight/2,rx=x,ry=y,lbl=ring.querySelector('span'),pts=[],ctx=tc.getContext('2d'),dpr=Math.min(2,devicePixelRatio||1),acc=getComputedStyle(root).getPropertyValue('--ac').trim();
  function rs(){tc.width=innerWidth*dpr;tc.height=innerHeight*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)}rs();addEventListener('resize',rs);
  addEventListener('pointermove',function(e){x=e.clientX;y=e.clientY;pts.push({x:x,y:y,t:performance.now()})},{passive:true});
  (function loop(){
    rx+=(x-rx)*.18;ry+=(y-ry)*.18;
    cur.style.transform='translate3d('+x+'px,'+y+'px,0)';ring.style.transform='translate3d('+rx+'px,'+ry+'px,0)';
    var now=performance.now();pts=pts.filter(function(p){return now-p.t<260});
    ctx.clearRect(0,0,innerWidth,innerHeight);
    if(pts.length>2){ctx.lineCap='round';ctx.lineJoin='round';
      for(var pass=0;pass<2;pass++){ctx.beginPath();
        for(var i=0;i<pts.length;i++){var p=pts[i],j=pass?0:(Math.random()-.5)*6;i?ctx.lineTo(p.x+j,p.y+j):ctx.moveTo(p.x,p.y)}
        ctx.strokeStyle=acc;ctx.globalAlpha=pass?.9:.35;ctx.lineWidth=pass?1.2:3;ctx.shadowColor=acc;ctx.shadowBlur=pass?6:14;ctx.stroke()}
      ctx.globalAlpha=1}
    requestAnimationFrame(loop)})();
  d.querySelectorAll('a,button,input,select,textarea,.brkr').forEach(function(el){
    el.addEventListener('mouseenter',function(){if(!el.closest('.gcard'))ring.classList.add('link')});
    el.addEventListener('mouseleave',function(){ring.classList.remove('link')})});
  d.querySelectorAll('.gcard').forEach(function(el){
    el.addEventListener('mouseenter',function(){ring.classList.add('big');lbl.textContent='Voir'});
    el.addEventListener('mouseleave',function(){ring.classList.remove('big')})});
  d.querySelectorAll('.btn').forEach(function(b){
    b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();b.style.transform='translate('+(e.clientX-r.left-r.width/2)*.22+'px,'+(e.clientY-r.top-r.height/2)*.32+'px)'});
    b.addEventListener('mouseleave',function(){b.style.transform=''})});
}

/* disjoncteurs de services */
var brk=[].slice.call(d.querySelectorAll('.brkr'));
brk.forEach(function(b){
  function tog(){var on=!b.classList.contains('on');b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false')}
  b.addEventListener('click',tog);
  b.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();tog()}});
  if(fine){b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();b.style.transform='perspective(900px) rotateY('+((e.clientX-r.left)/r.width-.5)*8+'deg) rotateX('+(-((e.clientY-r.top)/r.height-.5)*8)+'deg)'});
    b.addEventListener('mouseleave',function(){b.style.transform=''})}
});

/* FAQ */
d.querySelectorAll('.qa button').forEach(function(b){b.addEventListener('click',function(){var q=b.parentNode,o=!q.classList.contains('open');
  d.querySelectorAll('.qa.open').forEach(function(x){if(x!==q){x.classList.remove('open');x.querySelector('button').setAttribute('aria-expanded','false')}});
  q.classList.toggle('open',o);b.setAttribute('aria-expanded',o?'true':'false');setTimeout(function(){if(ST)ST.refresh()},600)})});

/* pastilles du formulaire */
var sel=d.querySelector('#p');
d.querySelectorAll('.pills button').forEach(function(b){b.addEventListener('click',function(){d.querySelectorAll('.pills button').forEach(function(x){x.classList.remove('sel')});b.classList.add('sel');if(sel)sel.value=b.textContent})});

/* pied de page : lettres qui s'allument */
d.querySelectorAll('.ftr-big .c').forEach(function(c){c.addEventListener('mouseenter',function(){c.classList.add('hot');setTimeout(function(){c.classList.remove('hot')},700)})});

/* préchargement */
var pre=d.querySelector('.pre'),flash=d.querySelector('.flash');
function intro(){
  if(!anim){if(pre)pre.remove();return}
  var tl=G.timeline();
  tl.add(function(){pre.classList.add('on')})
    .to(flash,{opacity:.55,duration:.06},'+=.42').to(flash,{opacity:0,duration:.5})
    .to(pre,{opacity:0,duration:.5,ease:'power2.out'},'-=.5')
    .from('.hero h1 .ln>span',{yPercent:110,duration:1.2,stagger:.09,ease:'expo.out'},'-=.35')
    .from('.hero-meta>*,.hero .lead,.hero .cta-row,.volt',{y:26,opacity:0,duration:.9,stagger:.06,ease:'power3.out'},'-=.9')
    .from('.hdr',{yPercent:-100,opacity:0,duration:.8,ease:'power3.out',clearProps:'transform,opacity'},'-=.9')
    .add(function(){if(pre)pre.remove()});
}
if(pre&&anim)setTimeout(intro,380);else intro();
setTimeout(function(){if(pre&&pre.parentNode)pre.remove()},4500);

if(anim){
  G.to('.hero-in',{y:-90,opacity:0,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  G.to('.prog',{scaleX:1,ease:'none',scrollTrigger:{start:0,end:'max',scrub:.3}});
  /* bande : défilement continu qui accélère avec le scroll */
  var mq=d.querySelector('.mq-in'),mqx=0,vel=0;
  if(mq){G.ticker.add(function(){mqx-=.6+Math.min(Math.abs(vel)/120,14);var w=mq.scrollWidth/2;if(-mqx>w)mqx+=w;G.set(mq,{x:mqx});vel*=.92});
    ST.create({start:0,end:'max',onUpdate:function(s){vel=s.getVelocity()}})}
  /* manifeste */
  var ws=d.querySelectorAll('.man .w');
  G.to(ws,{opacity:1,stagger:.08,ease:'none',scrollTrigger:{trigger:'.man p.big',start:'top 80%',end:'bottom 50%',scrub:true}});
  /* titres ligne par ligne */
  G.utils.toArray('.rv-l').forEach(function(el){G.from(el.querySelectorAll('.ln>span'),{yPercent:110,duration:1.1,stagger:.08,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 86%'}})});
  G.utils.toArray('.rv').forEach(function(el){G.from(el,{y:46,opacity:0,duration:1.1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%'}})});
  /* disjoncteurs : se ferment en cascade à l'arrivée */
  if(brk.length){G.from(brk,{y:60,opacity:0,duration:1,stagger:.07,ease:'power3.out',scrollTrigger:{trigger:'.panel',start:'top 78%'}});
    ST.create({trigger:'.panel',start:'top 55%',once:true,onEnter:function(){var first=brk[0];setTimeout(function(){first.classList.add('on');first.setAttribute('aria-pressed','true')},700)}})}
  /* photo qui se dévoile */
  var rv=d.querySelector('.reveal');
  if(rv&&!small){var tl2=G.timeline({scrollTrigger:{trigger:rv,start:'top top',end:'bottom bottom',scrub:true}});
    tl2.to('.reveal-img',{clipPath:'inset(0% 0% 0% 0% round 0px)',ease:'none'},0).to('.reveal-img img',{scale:1,ease:'none'},0).from('.reveal-cap',{y:80,opacity:0,ease:'none'},0)}
  /* fil du processus */
  var fg=d.querySelector('.wire .fg');
  if(fg){var L=fg.getTotalLength();fg.style.strokeDasharray=L;fg.style.strokeDashoffset=L;
    G.to(fg,{strokeDashoffset:0,ease:'none',scrollTrigger:{trigger:'.steps',start:'top 70%',end:'bottom 70%',scrub:true}});
    G.utils.toArray('.step').forEach(function(s){ST.create({trigger:s,start:'top 70%',onEnter:function(){s.classList.add('on')},onLeaveBack:function(){s.classList.remove('on')}});
      G.from(s.querySelectorAll('h3,p'),{y:30,opacity:0,duration:.9,stagger:.06,ease:'power3.out',scrollTrigger:{trigger:s,start:'top 82%'}})})}
  G.to('.proc-pic img',{yPercent:-14,ease:'none',scrollTrigger:{trigger:'.proc-pic',start:'top bottom',end:'bottom top',scrub:true}});
  /* galerie horizontale épinglée */
  var gt=d.querySelector('.gal-track');
  if(gt){
    var mm=G.matchMedia();
    mm.add('(min-width: 861px)',function(){
      function dist(){return Math.max(0,gt.scrollWidth-innerWidth)}
      G.to(gt,{x:function(){return -dist()},ease:'none',scrollTrigger:{trigger:'.gal-s',start:'top top',end:function(){return '+='+dist()},pin:true,scrub:.8,invalidateOnRefresh:true,anticipatePin:1}});
    });
    mm.add('(max-width: 860px)',function(){gt.parentElement.style.overflowX='auto';gt.parentElement.style.scrollSnapType='x mandatory';gt.querySelectorAll('.gcard').forEach(function(c){c.style.scrollSnapAlign='center'})});
    G.utils.toArray('.gcard').forEach(function(c,i){G.from(c,{y:90,rotate:i%2?2.5:-2.5,opacity:0,duration:1.2,ease:'power3.out',delay:Math.min(i,4)*.06,scrollTrigger:{trigger:'.gal-s',start:'top 75%'}})});
  }
  /* secteur */
  G.fromTo('.zone-big',{xPercent:4},{xPercent:-22,ease:'none',scrollTrigger:{trigger:'.zone',start:'top bottom',end:'bottom top',scrub:true}});
  G.from('.towns span',{y:18,opacity:0,stagger:.05,duration:.6,ease:'back.out(2)',scrollTrigger:{trigger:'.towns',start:'top 90%'}});
  G.from('.qa',{y:36,opacity:0,duration:.9,stagger:.07,ease:'power3.out',scrollTrigger:{trigger:'.faq-list',start:'top 85%'}});
  G.from('.cta h2',{scale:.86,opacity:.2,ease:'none',transformOrigin:'0 50%',scrollTrigger:{trigger:'.cta',start:'top bottom',end:'top 35%',scrub:true}});
  G.from('.ftr-big .c',{yPercent:60,opacity:0,stagger:.025,duration:1,ease:'expo.out',scrollTrigger:{trigger:'.ftr',start:'top 80%'}});
  W.addEventListener('load',function(){ST.refresh()});
}

/* lightbox */
var lb=d.querySelector('.lb');
if(lb){var lbi=lb.querySelector('img');
  d.querySelectorAll('.gcard').forEach(function(b){b.addEventListener('click',function(){var im=b.querySelector('img');lbi.src=im.dataset.full||im.currentSrc||im.src;lbi.alt=im.alt;lb.classList.add('open');if(lenis)lenis.stop();lb.querySelector('button').focus()})});
  function close(){lb.classList.remove('open');if(lenis)lenis.start()}
  lb.addEventListener('click',function(e){if(e.target!==lbi)close()});d.addEventListener('keydown',function(e){if(e.key==='Escape'){close();closeMenu()}})}
/* formulaire de démonstration */
var f=d.querySelector('form');if(f)f.addEventListener('submit',function(e){e.preventDefault();f.querySelector('.ok').classList.add('show')});
var yr=d.getElementById('yr');if(yr)yr.textContent=new Date().getFullYear();
})();
/* ajuste le grand nom du pied de page à la largeur */
(function(){var d=document;function over(el){if(el.classList.contains('ftr-big'))return el.scrollWidth>el.clientWidth+1;var o=false;el.querySelectorAll('.ln>span').forEach(function(s){if(s.scrollWidth>s.parentNode.clientWidth+1)o=true});return o}
function fit(){d.querySelectorAll('.ftr-big,.hero h1,.sec-head h2,.cta h2,.proc-side h2,.faq h2,.dim h2').forEach(function(el){el.style.fontSize='';var fs=parseFloat(getComputedStyle(el).fontSize),n=0;while(over(el)&&n<40){fs*=.95;el.style.fontSize=fs+'px';n++}})}
if(d.fonts&&d.fonts.ready)d.fonts.ready.then(fit);else fit();addEventListener('resize',fit)})();
/* gradateur */
(function(){var d=document,box=d.querySelector('.dim');if(!box)return;var r=box.querySelector('input'),pic=box.querySelector('.dim-pic'),pct=box.querySelector('.pct'),touched=false;
function set(v){box.style.setProperty('--b',v);pic.style.setProperty('--b',v);pct.textContent=Math.round(v*100)+' %';r.value=Math.round(v*100)}
r.addEventListener('input',function(){touched=true;set(r.value/100)});set(.12);
if(window.gsap&&window.ScrollTrigger&&!/[?&]calme/.test(location.search)){var o={v:.12};ScrollTrigger.create({trigger:box,start:'top 60%',once:true,onEnter:function(){gsap.to(o,{v:.85,duration:2.2,ease:'power2.inOut',delay:.3,onUpdate:function(){if(!touched)set(o.v)}})}})}else set(.85)})();
/* secteur : le réseau s'active à l'arrivée */
(function(){var z=document.querySelector('.zone');if(!z)return;if(!('IntersectionObserver' in window)){z.classList.add('on');return}
new IntersectionObserver(function(es,o){if(es[0].isIntersecting){z.classList.add('on');o.disconnect()}},{threshold:.25}).observe(z);
if(window.gsap&&!/[?&]calme/.test(location.search)){gsap.utils.toArray('.net .nl').forEach(function(p,i){var L=p.getTotalLength();p.style.strokeDasharray=L;p.style.strokeDashoffset=L;gsap.to(p,{strokeDashoffset:0,duration:1.2,delay:i*.08,ease:'power2.out',scrollTrigger:{trigger:'.net',start:'top 80%'}})})}})();
