(function(){
  var d=document,root=d.documentElement;
  root.classList.add('js');
  // bandeau maquette
  var demo=d.querySelector('.demo button');
  if(demo)demo.addEventListener('click',function(){demo.parentNode.remove()});
  // menu mobile
  var burger=d.querySelector('.burger');
  if(burger){
    burger.addEventListener('click',function(){
      var o=root.classList.toggle('menu-open');burger.setAttribute('aria-expanded',o?'true':'false');
    });
    d.querySelectorAll('.nav a').forEach(function(a){a.addEventListener('click',function(){root.classList.remove('menu-open');burger.setAttribute('aria-expanded','false')})});
  }
  // en-tête et barre mobile au défilement
  var hdr=d.querySelector('.hdr'),bar=d.querySelector('.mbar');
  function onScroll(){
    var y=window.pageYOffset||0;
    if(hdr)hdr.classList.toggle('on',y>10);
    if(bar)bar.classList.toggle('show',y>420);
  }
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  // apparitions
  var els=[].slice.call(d.querySelectorAll('.rv'));
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.08});
    els.forEach(function(el){io.observe(el)});
    // filet de sécurité : tout afficher après 2,5 s si un élément est resté caché
    setTimeout(function(){els.forEach(function(el){var r=el.getBoundingClientRect();if(r.top<innerHeight)el.classList.add('in')})},2500);
  }else{els.forEach(function(el){el.classList.add('in')})}
  // galerie
  var lb=d.querySelector('.lb');
  if(lb){
    var lbi=lb.querySelector('img');
    d.querySelectorAll('.gal button').forEach(function(b){b.addEventListener('click',function(){
      var im=b.querySelector('img');lbi.src=im.currentSrc||im.src;lbi.alt=im.alt;lb.classList.add('open');lb.querySelector('button').focus();
    })});
    function close(){lb.classList.remove('open')}
    lb.addEventListener('click',function(e){if(e.target!==lbi)close()});
    d.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
  }
  // formulaire de démonstration
  var f=d.querySelector('form');
  if(f)f.addEventListener('submit',function(e){
    e.preventDefault();var ok=f.querySelector('.ok');ok.classList.add('show');ok.scrollIntoView({block:'nearest',behavior:'smooth'});
  });
  var y=d.getElementById('yr');if(y)y.textContent=new Date().getFullYear();
})();
