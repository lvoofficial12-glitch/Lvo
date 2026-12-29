(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],D=document,B=D.body;
let md='';try{md=localStorage.getItem('mouvement')||''}catch(e){}
const pref=matchMedia('(prefers-reduced-motion:reduce)').matches,red=/calme/.test(location.search)||(pref&&md==='non'),fine=matchMedia('(hover:hover) and (pointer:fine)').matches,small=innerWidth<=860;
if(red)D.documentElement.classList.add('calme');
/* l'appareil demande moins de mouvement : on laisse le choix, bien visible */
if(pref){const b=D.createElement('button');b.type='button';b.className='mvt';b.innerHTML=red?'&#9654;':'&#10074;&#10074;';b.title=red?'Remettre les animations':'Arrêter les animations';b.setAttribute('aria-label',b.title);b.onclick=()=>{try{localStorage.setItem('mouvement',red?'oui':'non')}catch(e){}location.reload()};B.append(b)}
gsap.registerPlugin(ScrollTrigger,SplitText);ScrollTrigger.config({ignoreMobileResize:true});
let len;if(!red){len=new Lenis({lerp:.11});len.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>len.raf(t*1000));gsap.ticker.lagSmoothing(0)}
const go=e=>{const el=typeof e==='string'?$(e):e;if(!el)return;len?len.scrollTo(el,{offset:-60,duration:1.2}):el.scrollIntoView()};
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const t=$(a.getAttribute('href'));if(t){e.preventDefault();go(t)}}));
const A={$,$$,red,fine,small,gsap,ST:ScrollTrigger,len,go,sel:new Map,boucle:(...a)=>{if(!red&&window.VIE)window.VIE.boucle(...a)},
 /* entrée des titres : une par site */
 titre(el,o={}){const k=o.k||B.dataset.t,s=new SplitText(el,{type:k==='rise'||k==='pose'?'lines,words':'words',wordsClass:'sw',linesClass:'ln'});const w=s.words,d=o.delay||0,tr=o.now?{}:{scrollTrigger:{trigger:el,start:'top 86%',once:true}};
  const F={rise:()=>{s.lines.forEach(l=>{l.style.overflow='clip';l.style.overflowClipMargin='.16em'});gsap.from(w,{yPercent:118,duration:1.1,ease:'expo.out',stagger:.045,delay:d,...tr})},
  pose:()=>gsap.from(w,{y:-46,opacity:0,duration:.75,ease:'power3.in',stagger:.07,delay:d,...tr}),
  wipe:()=>gsap.fromTo(w,{clipPath:'inset(-20% 100% -20% 0)'},{clipPath:'inset(-20% -6% -20% -6%)',duration:.95,ease:'power3.inOut',stagger:.06,delay:d,...tr}),
  blur:()=>gsap.from(w,{filter:'blur(16px)',opacity:0,duration:1.15,ease:'power2.out',stagger:.055,delay:d,...tr}),
  slide:()=>gsap.from(w,{x:(i)=>i%2?70:-70,opacity:0,duration:1,ease:'expo.out',stagger:.04,delay:d,...tr}),
  bend:()=>gsap.from(w,{rotate:7,y:60,opacity:0,transformOrigin:'0 100%',duration:1.1,ease:'expo.out',stagger:.05,delay:d,...tr}),
  push:()=>gsap.from(w,{scale:1.45,opacity:0,duration:.8,ease:'power4.out',stagger:.05,delay:d,...tr}),
  fade:()=>gsap.from(w,{opacity:0,duration:1.5,ease:'sine.out',stagger:.09,delay:d,...tr}),
  drop:()=>gsap.from(w,{yPercent:-70,opacity:0,duration:1,ease:'bounce.out',stagger:.06,delay:d,...tr}),
  ink:()=>gsap.from(w,{opacity:.08,duration:.6,stagger:.09,ease:'none',delay:d,...tr})};
  (F[k]||F.rise)()},
 /* choix qui suivent jusqu'au formulaire */
 choix(k,v){v?A.sel.set(k,v):A.sel.delete(k);const t=[...A.sel.values()].join(' · ');$$('.ch').forEach(c=>{c.textContent=t?'Votre sélection : '+t:'';c.classList.toggle('on',!!t)});const n=A.sel.size;$$('[data-ac]').forEach(b=>b.textContent=n?b.dataset.ac+' ('+n+')':b.dataset.ac)},
 pin(t,o){return ScrollTrigger.create({trigger:t,start:'top top',end:'+='+(o.l||120)+'%',pin:o.pin||t,scrub:true,anticipatePin:1,invalidateOnRefresh:true,onUpdate:s=>o.f(s.progress)})},
 mouse(el,f){let x=.5,y=.5,X=.5,Y=.5,on=0;const m=e=>{const r=el.getBoundingClientRect();X=(e.clientX-r.left)/r.width;Y=(e.clientY-r.top)/r.height;on=1};el.addEventListener('pointermove',m);el.addEventListener('pointerdown',m);gsap.ticker.add(()=>{if(!on)return;x+=(X-x)*.1;y+=(Y-y)*.1;f(x,y);if(Math.abs(X-x)+Math.abs(Y-y)<.0004)on=0})}
};window.A=A;
/* photo passée dans un shader */
A.gl=(cv,src,frag,U={})=>{const g=cv.getContext('webgl',{alpha:false,antialias:false});if(!g||red&&!U.force)return null;const im=new Image;let ok=0,vis=1;const mk=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw g.getShaderInfoLog(o);return o};
 const P=g.createProgram();g.attachShader(P,mk(g.VERTEX_SHADER,'attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}'));g.attachShader(P,mk(g.FRAGMENT_SHADER,'precision highp float;varying vec2 v;uniform sampler2D t;uniform vec2 r,s,m;uniform float T,p,f;vec2 cov(vec2 u){float a=r.x/r.y,b=s.x/s.y;vec2 q=a>b?vec2(1.,b/a):vec2(a/b,1.);return (u-vec2(f,.5))*q+vec2(f,.5);}vec4 ph(vec2 u){vec2 c=cov(u);return texture2D(t,vec2(c.x,c.y));}'+frag));g.linkProgram(P);g.useProgram(P);
 const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const l=g.getAttribLocation(P,'a');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);const u=n=>g.getUniformLocation(P,n),q={r:u('r'),s:u('s'),m:u('m'),T:u('T'),p:u('p'),f:u('f')};
 const o={p:U.p??0,m:[.5,.5],f:U.f??.5};im.onload=()=>{g.bindTexture(g.TEXTURE_2D,g.createTexture());g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,true);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,im);for(const[k,w]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,k,w);ok=1;o.on&&o.on()};im.src=src;
 new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(cv);const sz=()=>{const d=Math.min(devicePixelRatio,small?1.5:1.25);cv.width=cv.clientWidth*d;cv.height=cv.clientHeight*d;g.viewport(0,0,cv.width,cv.height)};sz();addEventListener('resize',sz);let sh=0;
 gsap.ticker.add(t=>{if(!ok||!vis)return;g.uniform2f(q.r,cv.width,cv.height);g.uniform2f(q.s,im.width,im.height);g.uniform2f(q.m,o.m[0],1-o.m[1]);g.uniform1f(q.T,t);g.uniform1f(q.p,o.p);g.uniform1f(q.f,o.f);g.drawArrays(g.TRIANGLES,0,3);if(!sh){sh=1;cv.style.opacity=1}});return o};
/* polices trop larges */
const fit=()=>$$('h1,h2,h3').forEach(h=>{h.style.fontSize='';const m=Math.max(0,...$$('.sw',h).map(w=>w.offsetWidth));if(h.clientWidth&&m>h.clientWidth)h.style.fontSize=parseFloat(getComputedStyle(h).fontSize)*h.clientWidth/m*.98+'px'});
A.init=()=>{
 $$('h2:not([data-n]),.m1 p').forEach(h=>{if(!red)A.titre(h,h.closest('.m1')&&h.tagName==='P'?{k:'ink'}:{})});
 const h1=$('h1');if(h1&&!red&&!h1.dataset.n)A.titre(h1,{now:1,delay:.15});
 if(!red){gsap.from('.h .en',{y:24,opacity:0,duration:.9,stagger:.09,delay:.45,ease:'power3.out',clearProps:'transform,opacity'});
  $$('.s3 .ph img,.g3 .ph img').forEach(i=>gsap.fromTo(i,{yPercent:-13},{yPercent:0,ease:'none',scrollTrigger:{trigger:i.parentNode,start:'top bottom',end:'bottom top',scrub:true}}));
  $$('.m2 .bg').forEach(i=>gsap.fromTo(i,{yPercent:-7},{yPercent:7,ease:'none',scrollTrigger:{trigger:i.parentNode,start:'top bottom',end:'bottom top',scrub:true}}));
  const V={up:{clipPath:'inset(100% 0 0 0)'},left:{clipPath:'inset(0 100% 0 0)'},iris:{clipPath:'inset(18% 18% 18% 18%)'},down:{clipPath:'inset(0 0 100% 0)'}}[B.dataset.v]||{clipPath:'inset(100% 0 0 0)'};
  $$(B.dataset.vie?'.p4 .ph':'.s3 .ph,.s4 .ph,.m3 .ph,.p3 .ph,.g1 .ph,.p4 .ph').forEach(p=>gsap.fromTo(p,V,{clipPath:'inset(0% 0% 0% 0%)',duration:1.25,ease:'power3.inOut',clearProps:'clipPath',scrollTrigger:{trigger:p.parentNode,start:'top 82%',once:true}}));
  $$('.g1 .ph').forEach((p,i)=>gsap.fromTo(p,{y:i%2?70:20},{y:i%2?-70:-20,ease:'none',scrollTrigger:{trigger:p,start:'top bottom',end:'bottom top',scrub:true}}));
  $$('.p1').forEach(p=>gsap.to($('.f',p),{scaleY:1,ease:'none',scrollTrigger:{trigger:p,start:'top 65%',end:'bottom 60%',scrub:true}}));
  $$('.p2 li').forEach((l,i,a)=>{if(i<a.length-1)gsap.to(l,{scale:.93,ease:'none',scrollTrigger:{trigger:a[i+1],start:'top bottom',end:'top 20%',scrub:true}})});
 }else $$('.p1 .f').forEach(f=>f.style.transform='none');
 if(!small&&!red)$$('.s5').forEach(s=>{const r=$('.rl',s),d=()=>Math.max(0,r.scrollWidth-innerWidth);gsap.to(r,{x:()=>-d(),ease:'none',scrollTrigger:{trigger:s,start:'center center',end:()=>'+='+d(),pin:true,scrub:.6,invalidateOnRefresh:true,anticipatePin:1}})});
 else if(red)$$('.s5 .rl').forEach(r=>{r.style.cssText='width:auto;overflow-x:auto'});
 if(fine)$$('.s1').forEach(u=>u.addEventListener('pointermove',e=>$$('.pk',u).forEach(p=>{p.style.transform=`translate(${Math.min(e.clientX+26,innerWidth-p.offsetWidth-20)}px,${Math.min(Math.max(e.clientY-p.offsetHeight/2,90),innerHeight-p.offsetHeight-20)}px)`})));
 $$('.s2').forEach(s=>{const it=$$('.it',s),im=$$('.ph img',s),on=i=>{it.forEach((x,j)=>x.classList.toggle('on',i===j));im.forEach((x,j)=>x.classList.toggle('on',j<=i))};on(0);it.forEach((x,i)=>ScrollTrigger.create({trigger:x,start:'top 55%',end:'bottom 55%',onToggle:t=>t.isActive&&on(i)}))});
 $$('.p4').forEach(s=>{const b=$$('button',s),im=$$('.ph img',s);b.forEach((x,i)=>x.addEventListener('click',()=>{b.forEach((y,j)=>y.setAttribute('aria-expanded',i===j));im.forEach((y,j)=>y.classList.toggle('on',i===j))}))});
 $$('.g4').forEach(s=>{const b=$$('button',s);b.forEach(x=>{const f=()=>b.forEach(y=>y.setAttribute('aria-pressed',x===y));x.addEventListener('click',f);if(fine)x.addEventListener('pointerenter',f)})});
 $$('.g2').forEach(s=>{let d=0,x,l;if(!fine)return;s.addEventListener('pointerdown',e=>{d=1;x=e.clientX;l=s.scrollLeft;s.classList.add('dr')});addEventListener('pointermove',e=>{if(d)s.scrollLeft=l-(e.clientX-x)*1.2});addEventListener('pointerup',()=>{d=0;s.classList.remove('dr')});if(!red)gsap.fromTo(s,{x:60},{x:0,ease:'none',scrollTrigger:{trigger:s,start:'top bottom',end:'top 30%',scrub:true}})});
 $$('.ad').forEach(b=>{b.setAttribute('aria-pressed','false');b.addEventListener('click',()=>{const o=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',o);b.textContent=o?'Ajouté':'Ajouter';A.choix('s'+b.dataset.s,o?b.dataset.s:'')})});
 /* outil à questions */
 $$('.ot[data-o]').forEach(o=>{const im=$$('.ph img',o),R=$('.res',o),st={};const up=()=>{let t=o.dataset.o;$$('.q',o).forEach(q=>{const v=st[q.dataset.q]||'';t=t.replace('{'+q.dataset.q+'}',v)});R.textContent=t;A.choix('outil',t.replace(/\.$/,''))};
  $$('.q',o).forEach((q,qi)=>{const b=$$('button',q),r=$('input',q);if(b.length){st[q.dataset.q]=b[0].dataset.v||b[0].textContent;b.forEach((x,i)=>{x.setAttribute('aria-pressed',i===0);x.addEventListener('click',()=>{b.forEach(y=>y.setAttribute('aria-pressed',x===y));st[q.dataset.q]=x.dataset.v||x.textContent;if(x.dataset.i!=null)im.forEach((y,j)=>y.classList.toggle('on',j==x.dataset.i));up()})})}});
  let t=o.dataset.o;$$('.q',o).forEach(q=>t=t.replace('{'+q.dataset.q+'}',st[q.dataset.q]));R.textContent=t});
 /* formulaire */
 const f=$('form');if(f){const er=$('.er',f),ok=$('.ok'),fs=$$('fieldset',f);let k=0;const ph=v=>v.replace(/\D/g,'').length>=10||/^\S+@\S+\.\S+$/.test(v);
  const show=()=>{const v=n=>(f.elements[n]?.value||'').trim();if(!v('nom')){er.textContent='Il manque votre nom.';f.elements.nom.focus();return}if(!ph(v('tel'))){er.textContent='Entrez un numéro à 10 chiffres ou un courriel complet.';f.elements.tel.focus();return}er.textContent='';
   const L=['De : '+v('nom'),'Pour me joindre : '+v('tel')];if(v('sujet'))L.push('Sujet : '+v('sujet'));if(A.sel.size)L.push('Sélection : '+[...A.sel.values()].join(' · '));if(v('msg'))L.push('Message : '+v('msg'));$('pre',ok).textContent=L.join('\n');f.style.display='none';ok.classList.add('on');ok.focus();ScrollTrigger.refresh()};
  f.addEventListener('submit',e=>{e.preventDefault();if(fs.length&&k<fs.length-1){next();return}show()});
  const next=()=>{const i=$('input,textarea',fs[k]);if(k===0&&!i.value.trim()){er.textContent='Il manque votre nom.';i.focus();return}er.textContent='';fs[k].classList.remove('on');k++;fs[k].classList.add('on');$('.pg i',f).style.width=(k+1)/fs.length*100+'%';if(!red)gsap.from(fs[k],{y:30,opacity:0,duration:.5});$('input,textarea',fs[k])?.focus({preventScroll:true});$('.nx',f).textContent=k===fs.length-1?f.dataset.b:'Continuer'};
  $('.rs')?.addEventListener('click',()=>{ok.classList.remove('on');f.style.display='';f.elements.nom?.focus()})}
 const hr=$('.h'),top=$('.top'),bar=$('.bar'),dm=$('#demande');const sc=()=>{const hb=hr.getBoundingClientRect().bottom;top.classList.toggle('on',hb<90);top.classList.toggle('ov',hb>=90&&scrollY>40);const r=dm.getBoundingClientRect();bar.classList.toggle('off',r.top<innerHeight*.7&&r.bottom>0)};addEventListener('scroll',sc,{passive:true});sc();
 $$('.tm').forEach(t=>{const u=()=>t.textContent=new Intl.DateTimeFormat('fr-CA',{timeZone:'America/Toronto',hour:'2-digit',minute:'2-digit',second:t.dataset.s?'2-digit':undefined,hourCycle:'h23'}).format(new Date);u();setInterval(u,1000)});
};
let done=0;const start=()=>{if(done)return;done=1;fit();try{window.page&&window.page(A)}catch(e){console.error(e)}A.init();if(B.dataset.vie&&window.VIE)try{VIE.init(A)}catch(e){console.error(e)}fit();let w=innerWidth;addEventListener('resize',()=>{if(w!==innerWidth){w=innerWidth;fit()}});setTimeout(()=>{fit();ScrollTrigger.refresh()},400)};
Promise.race([D.fonts.ready,new Promise(r=>setTimeout(r,2500))]).then(start);
addEventListener('load',()=>ScrollTrigger.refresh());
})();
