(function(){
var d=document,root=d.documentElement,W=window;
var G=W.gsap,ST=W.ScrollTrigger;
var reduce=W.matchMedia('(prefers-reduced-motion: reduce)').matches;
var fine=W.matchMedia('(hover:hover) and (pointer:fine)').matches;
var anim=!!(G&&ST)&&!reduce;
if(!anim)root.classList.add('no-anim');
if(G&&ST)G.registerPlugin(ST);

/* vidéos : version cellulaire ou ordinateur */
var small=W.innerWidth<700;
d.querySelectorAll('video[data-d]').forEach(function(v){
  v.src=small?v.dataset.m:v.dataset.d;
  v.muted=true;v.setAttribute('muted','');
  if(v.dataset.lazy){v.preload='none'}else{var p=v.play();if(p&&p.catch)p.catch(function(){})}
});
if('IntersectionObserver' in W){
  var vio=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(e.isIntersecting){var p=v.play();if(p&&p.catch)p.catch(function(){})}else v.pause()})},{threshold:.05});
  d.querySelectorAll('video[data-d]').forEach(function(v){vio.observe(v)});
}

/* défilement doux */
var lenis=null;
if(anim&&fine&&W.Lenis){
  lenis=new Lenis({duration:1.15,smoothWheel:true});
  lenis.on('scroll',ST.update);
  G.ticker.add(function(t){lenis.raf(t*1000)});G.ticker.lagSmoothing(0);
  d.querySelectorAll('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){var id=a.getAttribute('href');if(id.length>1&&d.querySelector(id)){e.preventDefault();lenis.scrollTo(id,{offset:-70})}})});
}

/* bandeau maquette */
var demo=d.querySelector('.demo button');if(demo)demo.addEventListener('click',function(){demo.parentNode.remove()});

/* menu */
var burger=d.querySelector('.burger');
if(burger){
  burger.addEventListener('click',function(){var o=root.classList.toggle('menu-open');burger.setAttribute('aria-expanded',o?'true':'false');if(lenis){o?lenis.stop():lenis.start()}});
  d.querySelectorAll('.nav a').forEach(function(a){a.addEventListener('click',function(){root.classList.remove('menu-open');burger.setAttribute('aria-expanded','false');if(lenis)lenis.start()})});
}

/* en-tête */
var hdr=d.querySelector('.hdr'),bar=d.querySelector('.mbar'),lastY=0;
function onScroll(){
  var y=W.pageYOffset||0;
  hdr.classList.toggle('on',y>40);
  hdr.classList.toggle('hide',y>600&&y>lastY&&!root.classList.contains('menu-open'));
  if(bar)bar.classList.toggle('show',y>500);
  lastY=y;
}
W.addEventListener('scroll',onScroll,{passive:true});onScroll();

/* curseur */
var cur=d.querySelector('.cur');
if(cur&&fine){
  var cx=innerWidth/2,cy=innerHeight/2,tx=cx,ty=cy,lbl=cur.querySelector('span');
  W.addEventListener('mousemove',function(e){tx=e.clientX;ty=e.clientY},{passive:true});
  (function loop(){cx+=(tx-cx)*.2;cy+=(ty-cy)*.2;cur.style.transform='translate3d('+cx+'px,'+cy+'px,0)';requestAnimationFrame(loop)})();
  d.querySelectorAll('a,button,input,select,textarea').forEach(function(el){
    el.addEventListener('mouseenter',function(){if(!el.closest('.gal'))cur.classList.add('link')});
    el.addEventListener('mouseleave',function(){cur.classList.remove('link')});
  });
  d.querySelectorAll('.gal button').forEach(function(el){
    el.addEventListener('mouseenter',function(){cur.classList.add('big');lbl.textContent='Voir'});
    el.addEventListener('mouseleave',function(){cur.classList.remove('big')});
  });
  /* boutons magnétiques */
  d.querySelectorAll('.btn').forEach(function(b){
    b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();var x=(e.clientX-r.left-r.width/2)*.25,y=(e.clientY-r.top-r.height/2)*.35;b.style.transform='translate('+x+'px,'+y+'px)'});
    b.addEventListener('mouseleave',function(){b.style.transform=''});
  });
}

/* préchargement + entrée du héros */
var pre=d.querySelector('.pre'),n=d.querySelector('.pre-n'),pb=d.querySelector('.pre-bar i');
function intro(){
  if(!anim){if(pre)pre.remove();return}
  var tl=G.timeline();
  tl.to(pre,{yPercent:-100,duration:.9,ease:'expo.inOut'})
    .from('.hero-media',{scale:1.25,duration:1.8,ease:'expo.out'},'-=.6')
    .from('.hero .ln>span',{yPercent:110,duration:1.1,stagger:.09,ease:'expo.out'},'-=1.5')
    .from('.hero .eyebrow,.hero .lead,.hero .cta-row,.hero-card',{y:30,opacity:0,duration:.9,stagger:.08,ease:'power3.out'},'-=.9')
    .from('.hdr',{yPercent:-100,opacity:0,duration:.8,ease:'power3.out',clearProps:'transform,opacity'},'-=.9')
    .add(function(){if(pre)pre.remove()});
}
if(pre&&anim){
  var o={v:0};
  G.to(o,{v:100,duration:1,ease:'power2.inOut',onUpdate:function(){n.textContent=Math.round(o.v)+' %';pb.style.width=o.v+'%'},onComplete:intro});
}else intro();
setTimeout(function(){if(pre&&pre.parentNode){pre.remove()}},4000);

if(anim){
  /* héros : parallaxe à la sortie */
  G.to('.hero-media',{yPercent:18,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  G.to('.hero-in',{y:-80,opacity:.2,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});

  /* bande défilante qui suit le défilement */
  var mq=d.querySelector('.mq-in');
  if(mq){G.fromTo(mq,{xPercent:0},{xPercent:-35,ease:'none',scrollTrigger:{trigger:'.mq',start:'top bottom',end:'bottom top',scrub:.6}})}

  /* manifeste : mots qui s'allument */
  G.to('.man .w',{opacity:1,stagger:.08,ease:'none',scrollTrigger:{trigger:'.man p',start:'top 80%',end:'bottom 45%',scrub:true}});

  /* services horizontaux (ordinateur) */
  var mm=G.matchMedia();
  mm.add('(min-width: 861px)',function(){
    var track=d.querySelector('.track');if(!track)return;
    function dist(){return Math.max(0,track.scrollWidth-innerWidth+48)}
    G.to(track,{x:function(){return -dist()},ease:'none',scrollTrigger:{trigger:'.svc',start:'top top',end:function(){return '+='+dist()},pin:true,scrub:.8,invalidateOnRefresh:true,anticipatePin:1}});
    G.to('.svc-progress i',{scaleX:1,ease:'none',scrollTrigger:{trigger:'.svc',start:'top top',end:function(){return '+='+dist()},scrub:true,invalidateOnRefresh:true}});
  });
  mm.add('(max-width: 860px)',function(){
    G.utils.toArray('.scard').forEach(function(c){G.from(c,{y:60,opacity:0,duration:1,ease:'power3.out',scrollTrigger:{trigger:c,start:'top 88%'}})});
  });

  /* ligne des étapes */
  G.to('.steps .bar',{scaleY:1,ease:'none',scrollTrigger:{trigger:'.steps',start:'top 70%',end:'bottom 60%',scrub:true}});
  G.utils.toArray('.step').forEach(function(s){G.from(s,{x:40,opacity:0,duration:1,ease:'power3.out',scrollTrigger:{trigger:s,start:'top 80%'}})});
  G.to('.proc-pic img',{yPercent:-12,ease:'none',scrollTrigger:{trigger:'.proc-pic',start:'top bottom',end:'bottom top',scrub:true}});

  /* galerie : rideau + parallaxe */
  G.utils.toArray('.gal button').forEach(function(b,i){
    G.fromTo(b,{clipPath:'inset(100% 0% 0% 0% round 20px)'},{clipPath:'inset(0% 0% 0% 0% round 20px)',duration:1.3,ease:'expo.out',delay:(i%3)*.08,scrollTrigger:{trigger:b,start:'top 90%'}});
    G.fromTo(b.querySelector('img'),{yPercent:-6,scale:1.15},{yPercent:6,scale:1,ease:'none',scrollTrigger:{trigger:b,start:'top bottom',end:'bottom top',scrub:true}});
  });

  /* grand nom de ville */
  G.fromTo('.zone-big',{xPercent:8},{xPercent:-12,ease:'none',scrollTrigger:{trigger:'.zone',start:'top bottom',end:'bottom top',scrub:true}});
  G.from('.towns span',{y:20,opacity:0,stagger:.05,duration:.6,ease:'back.out(2)',scrollTrigger:{trigger:'.towns',start:'top 90%'}});

  /* apparitions génériques */
  G.utils.toArray('.rv').forEach(function(el){G.from(el,{y:50,opacity:0,duration:1.1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%'}})});
  G.utils.toArray('.rv-lines').forEach(function(el){G.from(el.querySelectorAll('.ln>span'),{yPercent:110,duration:1.1,stagger:.08,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 85%'}})});

  W.addEventListener('load',function(){ST.refresh()});
}

/* galerie agrandie */
var lb=d.querySelector('.lb');
if(lb){
  var lbi=lb.querySelector('img');
  d.querySelectorAll('.gal button').forEach(function(b){b.addEventListener('click',function(){var im=b.querySelector('img');lbi.src=im.currentSrc||im.src;lbi.alt=im.alt;lb.classList.add('open');if(lenis)lenis.stop();lb.querySelector('button').focus()})});
  function close(){lb.classList.remove('open');if(lenis)lenis.start()}
  lb.addEventListener('click',function(e){if(e.target!==lbi)close()});
  d.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
}
/* formulaire de démonstration */
var f=d.querySelector('form');
if(f)f.addEventListener('submit',function(e){e.preventDefault();f.querySelector('.ok').classList.add('show')});
var y=d.getElementById('yr');if(y)y.textContent=new Date().getFullYear();
})();
