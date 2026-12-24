/* LVO m100 : moteur commun. La scène de chaque entreprise est dans son propre dossier (scene.js). */
(()=>{
const W=window;Object.assign(W,{TAU:Math.PI*2,PI:Math.PI,mix:(a,b,t)=>a+(b-a)*t,seg:(p,a,b)=>Math.min(1,Math.max(0,(p-a)/(b-a))),eo:t=>1-Math.pow(1-t,3),io:t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,rnd:i=>{const s=Math.sin((i+1)*127.1)*43758.5453;return s-Math.floor(s)}});
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calme=/[?&]calme/.test(location.search),fine=matchMedia('(hover:hover) and (pointer:fine)').matches,mob=innerWidth<800;
gsap.registerPlugin(ScrollTrigger,SplitText);
let lenis;if(!calme&&fine){lenis=new Lenis({lerp:.11});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const t=$(a.getAttribute('href'));if(!t)return;e.preventDefault();document.documentElement.classList.remove('open');lenis?lenis.scrollTo(t,{offset:-60}):t.scrollIntoView({behavior:'smooth'})}));
const mb=$('.burger');mb&&mb.addEventListener('click',()=>{const o=document.documentElement.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
addEventListener('keydown',e=>e.key=='Escape'&&document.documentElement.classList.remove('open'));

/* ---------- scène signature ---------- */
W.LVO={scene(draw){
 const sec=$('.sig'),cv=$('.sig canvas'),c=cv.getContext('2d'),cs=getComputedStyle(document.documentElement),v=n=>cs.getPropertyValue(n).trim();
 const k={c,acc:v('--acc'),acc2:v('--acc2'),bg:v('--bg'),ink:v('--ink'),df:v('--df'),bf:v('--bf'),mx:.5,my:.5,p:0,t:0};
 const im={},cache={};let vis=false,tp=0,tmx=.5,tmy=.5,ready=0,last=-1;
 const mk=(w,h)=>{const o=document.createElement('canvas');o.width=w;o.height=h;return o};
 const cover=(img,w,h)=>{const o=mk(w,h),x=o.getContext('2d'),s=Math.max(w/img.naturalWidth,h/img.naturalHeight),a=img.naturalWidth*s,b=img.naturalHeight*s;x.drawImage(img,(w-a)/2,(h-b)/2,a,b);return o};
 function size(){const r=cv.parentElement.getBoundingClientRect();if(!r.width)return;k.d=Math.min(devicePixelRatio||1,mob?1.5:1.35,1900/r.width*1.0||1);k.w=r.width;k.h=r.height;cv.width=Math.round(k.w*k.d);cv.height=Math.round(k.h*k.d);if(ready<2)return;
  ['A','B'].forEach(n=>cache[n]=cover(im[n],cv.width,cv.height));
  const x=cache.A.getContext('2d'),g=+sec.dataset.gris;if(g){x.globalCompositeOperation='saturation';x.fillStyle='rgba(128,128,128,'+g+')';x.fillRect(0,0,cv.width,cv.height);x.globalCompositeOperation='source-over'}
  cache.tone=cache.dots=null;last=-1}
 k.sub=(n,x,y,w,h,X,Y,Q,R)=>{if(w<=0||h<=0||Q<=0||R<=0)return;const d=k.d,s=cache[n];let a=x*d,b=y*d,e=w*d,f=h*d;
  if(a<0){const u=-a/e;X+=Q*u;Q*=1-u;e+=a;a=0}if(b<0){const u=-b/f;Y+=R*u;R*=1-u;f+=b;b=0}
  if(a+e>s.width){const u=(s.width-a)/e;Q*=u;e=s.width-a}if(b+f>s.height){const u=(s.height-b)/f;R*=u;f=s.height-b}
  if(e<=.1||f<=.1||Q<=0||R<=0)return;c.drawImage(s,a,b,e,f,X,Y,Q,R)};
 const full=(n,a)=>{if(a===0)return;const g=c.globalAlpha;if(a!==undefined)c.globalAlpha=g*a;c.drawImage(cache[n],0,0,k.w,k.h);c.globalAlpha=g};
 k.A=a=>full('A',a);k.B=a=>full('B',a);
 k.clip=(f,g)=>{c.save();c.beginPath();f();c.clip();g();c.restore()};
 k.glow=(x,y,r,col,a)=>{if(a<=0||r<=0)return;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');const m=c.globalCompositeOperation,al=c.globalAlpha;c.globalCompositeOperation='lighter';c.globalAlpha=al*Math.min(1,a);c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.globalCompositeOperation=m;c.globalAlpha=al};
 let offc;k.off=(path,lw,n,cap='round')=>{if(!offc||offc.width!=cv.width||offc.height!=cv.height)offc=mk(cv.width,cv.height);const x=offc.getContext('2d');x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.clearRect(0,0,offc.width,offc.height);x.setTransform(k.d,0,0,k.d,0,0);x.lineWidth=lw;x.lineCap=cap;x.lineJoin='round';x.strokeStyle='#000';const real=k.c,P={beginPath:()=>x.beginPath(),moveTo:(a,b)=>x.moveTo(a,b),lineTo:(a,b)=>x.lineTo(a,b)};const sv=[c.beginPath,c.moveTo,c.lineTo];c.beginPath=P.beginPath;c.moveTo=P.moveTo;c.lineTo=P.lineTo;path();delete c.beginPath;delete c.moveTo;delete c.lineTo;x.stroke();x.globalCompositeOperation='source-in';x.drawImage(cache[n],0,0,k.w,k.h);c.drawImage(offc,0,0,k.w,k.h)};
 k.pix=(n,a,b)=>{const o=mk(a,b);o.getContext('2d').drawImage(cache[n],0,0,a,b);c.drawImage(o,0,0,k.w,k.h)};
 k.tone=()=>{};k.dots=()=>{if(!cache.dots){const n=2.2,o=mk(Math.round(cv.width/n),Math.round(cv.height/n)),x=o.getContext('2d');x.drawImage(cache.B,0,0,o.width,o.height);const d=x.getImageData(0,0,o.width,o.height),q=d.data,b=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];for(let y=0;y<o.height;y++)for(let i=0;i<o.width;i++){const j=(y*o.width+i)*4,l=(q[j]*.3+q[j+1]*.59+q[j+2]*.11)/255,th=(b[(y%4)*4+i%4]+.5)/16,on=Math.pow(l,.75)<th*.95;q[j]=62;q[j+1]=26;q[j+2]=8;q[j+3]=on?235:0}x.putImageData(d,0,0);cache.dots=o}c.drawImage(cache.dots,0,0,k.w,k.h)};
 const load=(n,s)=>new Promise(r=>{const i=new Image;i.onload=()=>{im[n]=i;ready++;r()};i.onerror=r;i.src=s});
 const st=$$('.sig .cap li'),rgEl=$('.sig input[type=range]');let cur=-1;
 const go=()=>{size();
  const loop=now=>{if(vis&&ready>1&&cache.B){k.p+=(tp-k.p)*(calme?1:.16);k.mx+=(tmx-k.mx)*.08;k.my+=(tmy-k.my)*.08;k.t=calme?0:now/1000;c.setTransform(k.d,0,0,k.d,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.shadowColor='transparent';c.setLineDash([]);c.textAlign='left';c.lineCap='butt';c.lineJoin='miter';c.clearRect(0,0,k.w,k.h);try{draw(k)}catch(e){if(!W.__se){W.__se=e;console.error('scene',e)}}
   const i=Math.min(st.length-1,Math.floor(k.p*st.length*1.001));if(i!=cur){cur=i;st.forEach((l,j)=>l.classList.toggle('on',j==i))}rgEl&&rgEl.style.setProperty('--p',k.p*100+'%')}requestAnimationFrame(loop)};requestAnimationFrame(loop)};
 new IntersectionObserver(e=>vis=e[0].isIntersecting,{rootMargin:'100px'}).observe(sec);
 let once=0;new IntersectionObserver((e,o)=>{if(e[0].isIntersecting&&!once){once=1;o.disconnect();Promise.all([load('A',cv.dataset.a),load('B',cv.dataset.b)]).then(go)}},{rootMargin:'2200px'}).observe(sec);
 ScrollTrigger.create({trigger:sec,start:'top top',end:'bottom bottom',onUpdate:s=>{tp=s.progress;W.__rg&&W.__rg()}});
 let rw=innerWidth;addEventListener('resize',()=>{if(fine||innerWidth!=rw){rw=innerWidth;ready>1&&size()}});
 sec.addEventListener('pointermove',e=>{tmx=e.clientX/innerWidth;tmy=e.clientY/innerHeight});
 W.__sig=k;W.__prep=async()=>{once=1;if(ready<2)await Promise.all([load('A',cv.dataset.a),load('B',cv.dataset.b)]);size()};W.__fr=(p,t=1)=>{k.p=p;k.t=t;c.setTransform(k.d,0,0,k.d,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.shadowColor='transparent';c.setLineDash([]);c.textAlign='left';c.clearRect(0,0,k.w,k.h);draw(k);return cv};
 const rg=$('.sig input[type=range]');let man=0;rg&&rg.addEventListener('input',()=>{man=performance.now();tp=rg.value/100});W.__rg=()=>{if(rg&&performance.now()-man>400)rg.value=tp*100};
}};

/* ---------- ajuster les grands noms à la largeur ---------- */
const fit=()=>$$('[data-fit]').forEach(e=>{const s=e.firstElementChild;e.style.fontSize='100px';const w=s.getBoundingClientRect().width||1;e.style.fontSize=Math.min(+e.dataset.fit||400,100*e.clientWidth/w*(e.closest('.foot')?.95:.985))+'px'});
/* un titre ne déborde jamais : on réduit jusqu'à ce que le mot le plus long tienne */
const tame=()=>$$('h1,h2').forEach(h=>{h.style.fontSize='';let s=parseFloat(getComputedStyle(h).fontSize),n=0;while(h.scrollWidth>h.clientWidth+1&&n++<30){s*=.95;h.style.fontSize=s+'px'}if(h.matches('.hero h1')&&innerWidth>900&&'1 2 5 9 10'.split(' ').includes(document.body.dataset.h)){const c=$('.hero .cta');while(c.getBoundingClientRect().bottom+scrollY>innerHeight-50&&s>34&&n++<40){s*=.95;h.style.fontSize=s+'px'}}});
/* ---------- entrées ---------- */
document.fonts.ready.then(()=>{fit();tame();addEventListener('resize',()=>{fit();if(innerWidth!=W.__iw){W.__iw=innerWidth;tame()}});W.__iw=innerWidth;
 document.documentElement.classList.add('ok');if(calme){document.documentElement.classList.add('calme');return}
 const H=document.body.dataset.h,sp=(e,o)=>e&&SplitText.create(e,{type:'lines,words',mask:'lines',linesClass:'ln',...o});
 const h1=$('.hero h1'),s=sp(h1);const tl=gsap.timeline({defaults:{ease:'expo.out',duration:1.3}});
 const EN={tour:{o:{rotateX:-95,transformOrigin:'50% 100%',transformPerspective:700},st:.05},pose:{o:{yPercent:-120,rotate:()=>gsap.utils.random(-7,7)},e:'bounce.out',st:.09,d:.95},verse:{o:{yPercent:-105,scaleY:2.1,transformOrigin:'50% 0%'},st:.06},plie:{o:{rotateY:88,transformOrigin:'0 50%',transformPerspective:600},st:.07},glisse:{o:{xPercent:-105},st:.07},droite:{o:{xPercent:105},st:.05},monte:{o:{yPercent:110},st:.045},coupe:{o:{yPercent:i=>i%2?110:-110},st:.03},pousse:{o:{yPercent:100,scale:.4,transformOrigin:'50% 100%'},e:'back.out(1.5)',st:.06},souffle:{o:{opacity:0,filter:'blur(14px)',scale:1.12},e:'power2.out',st:.09,d:1.5},vibre:{o:{xPercent:12,yPercent:110},e:'elastic.out(1,.45)',st:.05,d:1.5},frappe:{o:{scale:2.6,opacity:0},e:'power4.in',st:.13,d:.42},roule:{o:{xPercent:-140,rotate:-160},st:.06,d:1.4},tape:{o:{opacity:0},e:'steps(1)',st:.12,d:.01},ouvre:{o:{scaleX:0,transformOrigin:'50% 50%'},st:.07}},en=EN[document.body.dataset.e]||EN.monte;
 s&&tl.from(s.words,{...en.o,stagger:en.st,ease:en.e||'expo.out',duration:en.d||1.25},.15);
 const ph=$$('.hero figure,.hero .ph');
 const clips=['inset(100% 0 0 0)','inset(0 100% 0 0)','inset(50% 50% 50% 50%)','inset(0 0 100% 0)','circle(0% at 50% 50%)','inset(0 50% 0 50%)'];
 if(!['0','9','2'].includes(H))ph.forEach((f,i)=>{const end=clips[(+H+i)%6].startsWith('circle')?'circle(75% at 50% 50%)':'inset(0% 0% 0% 0%)';tl.fromTo(f,{clipPath:clips[(+H+i)%6]},{clipPath:end,duration:1.5,clearProps:'clipPath'},.1+i*.1)});
 $$('.hero figure img,.hero .ph img').forEach(i=>tl.from(i,{scale:1.25,duration:2.2},.05));
 tl.from('.hero [data-in]',{y:26,opacity:0,stagger:.07,duration:1},.55).from('.nav',{yPercent:-100,opacity:0,duration:.9},.2);
 const scr=(t,o)=>({trigger:t,start:'top bottom',end:'bottom top',scrub:true,...o});
 $$('.hero img.px').forEach(i=>gsap.to(i,{yPercent:14,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}}));
 if(H=='7')gsap.fromTo('.h7 figure',{width:mob?'88%':'52%',borderRadius:'28px'},{width:'100%',borderRadius:'0px',ease:'none',scrollTrigger:{trigger:'.h7 figure',start:'top 75%',end:'top 5%',scrub:true}});
 if(H=='5')gsap.to('.h5 .ring',{rotate:360,duration:26,repeat:-1,ease:'none'});
 if(H=='4')$$('.h4 figure').forEach((f,i)=>gsap.to(f,{y:[-70,40,-120][i],ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}}));
 if(H=='2')gsap.to('.h2 .wm span',{yPercent:-26,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
 /* manifeste */
 const M=document.body.dataset.m,mt=$('.man p.big');
 if(mt){if(M=='0'){const w=sp(mt,{type:'words',mask:undefined});gsap.fromTo(w.words,{opacity:.14},{opacity:1,stagger:.05,ease:'none',scrollTrigger:{trigger:mt,start:'top 82%',end:'bottom 45%',scrub:true}})}
 else if(M=='1'){const w=sp(mt,{type:'lines',mask:undefined});w.lines.forEach((l,i)=>gsap.from(l,{xPercent:i%2?18:-18,opacity:.05,ease:'none',scrollTrigger:{trigger:l,start:'top 100%',end:'top 55%',scrub:true}}))}
 else if(M=='2'){const w=sp(mt);gsap.from(w.lines,{yPercent:110,stagger:.09,duration:1.2,ease:'expo.out',scrollTrigger:{trigger:mt,start:'top 78%'}})}
 else if(M=='3'){const w=sp(mt,{type:'words',mask:undefined});gsap.from(w.words,{y:()=>gsap.utils.random(-60,60),rotate:()=>gsap.utils.random(-14,14),opacity:0,stagger:.02,ease:'none',scrollTrigger:{trigger:mt,start:'top 90%',end:'top 35%',scrub:true}})}
 else{const w=sp(mt,{type:'lines',mask:undefined});w.lines.forEach(l=>gsap.fromTo(l,{backgroundSize:'0% 100%'},{backgroundSize:'100% 100%',ease:'none',scrollTrigger:{trigger:l,start:'top 80%',end:'top 48%',scrub:true}}))}}
 $$('.man figure').forEach(f=>{gsap.from(f,{clipPath:'inset(100% 0 0 0)',duration:1.3,ease:'expo.out',scrollTrigger:{trigger:f,start:'top 82%'}});gsap.fromTo($('img',f),{yPercent:-9,scale:1.18},{yPercent:9,scale:1.18,ease:'none',scrollTrigger:scr(f)})});
 /* titres */
 $$('h2.t').forEach(h=>{const w=sp(h);gsap.from(w.words,{yPercent:110,stagger:.035,duration:1.1,ease:'expo.out',scrollTrigger:{trigger:h,start:'top 86%'}})});
 /* services */
 const S=document.body.dataset.s,it=$$('.srv .it');
 if(S=='2'&&!mob){const tr=$('.srv .track');gsap.to(tr,{x:()=>-(tr.scrollWidth-innerWidth+48),ease:'none',scrollTrigger:{trigger:'.srv',start:'top top',end:()=>'+='+(tr.scrollWidth-innerWidth+300),pin:true,scrub:.6,invalidateOnRefresh:true,anticipatePin:1}});const sk=gsap.quickTo(it,'skewX',{duration:.5});ScrollTrigger.create({trigger:'.srv',start:'top top',end:'+=3000',onUpdate:s=>sk(gsap.utils.clamp(-6,6,s.getVelocity()/-320))})}
 else if(S=='5')it.slice(0,-1).forEach((e,i)=>gsap.to(e,{scale:.93,opacity:.5,ease:'none',scrollTrigger:{trigger:it[i+1],start:'top 80%',end:'top 22%',scrub:true}}));
 else if(S=='4')it.forEach((e,i)=>gsap.from(e,{y:90+i*50,opacity:0,ease:'none',scrollTrigger:{trigger:'.srv .list',start:'top 95%',end:'top 45%',scrub:true}}));
 else it.forEach((e,i)=>gsap.from(e,{y:46,opacity:0,duration:1,delay:(i%3)*.07,ease:'power3.out',scrollTrigger:{trigger:e,start:'top 90%'}}));
 /* galerie */
 const G=document.body.dataset.g,gf=$$('.gal figure');
 if(G=='0'||G=='5')gf.forEach((f,i)=>{gsap.from(f,{clipPath:['inset(0 0 100% 0)','inset(0 100% 0 0)','inset(100% 0 0 0)'][i%3],duration:1.3,ease:'expo.out',scrollTrigger:{trigger:f,start:'top 85%'}});gsap.fromTo($('img',f),{yPercent:-8,scale:1.17},{yPercent:8,scale:1.17,ease:'none',scrollTrigger:scr(f)})});
 if(G=='1'){const t=$('.gal .strip');gsap.fromTo(t,{x:mob?0:80},{x:()=>-(t.scrollWidth-innerWidth+40),ease:'none',scrollTrigger:{trigger:'.gal',start:'top 70%',end:'bottom 10%',scrub:.5,invalidateOnRefresh:true}})}
 if(G=='2')$$('.gal .col').forEach((c,i)=>gsap.fromTo(c,{y:i?120:-60},{y:i?-120:60,ease:'none',scrollTrigger:scr('.gal')}));
 if(G=='3')gf.slice(0,-1).forEach((f,i)=>gsap.to(f,{scale:.86,rotateX:-8,ease:'none',scrollTrigger:{trigger:gf[i+1],start:'top 90%',end:'top 12%',scrub:true}}));
 if(G=='4')gf.forEach((f,i)=>gsap.fromTo(f,{rotate:[-14,10,-8,12][i%4],y:140},{rotate:[-3,2.5,-1.5,3][i%4],y:0,ease:'none',scrollTrigger:{trigger:'.gal',start:'top 90%',end:'top 15%',scrub:.6}}));
 if(G=='6'){const r=$('.gal .rot');gsap.fromTo(r,{rotateY:40},{rotateY:-320,ease:'none',scrollTrigger:{trigger:'.gal',start:'top bottom',end:'bottom top',scrub:.7}})}
 /* pied */
 const fw=$('.foot .wm');if(fw){const f=SplitText.create(fw.firstElementChild,{type:'chars'});gsap.from(f.chars,{yPercent:100,stagger:.018,duration:1,ease:'expo.out',scrollTrigger:{trigger:fw,start:'top 97%'}});if(fine)f.chars.forEach(c=>c.addEventListener('pointerenter',()=>gsap.fromTo(c,{yPercent:-12},{yPercent:0,duration:1.1,ease:'elastic.out(1,.35)',overwrite:true})))}
 const scrl=()=>document.documentElement.classList.toggle('scr',scrollY>80);addEventListener('scroll',scrl,{passive:true});scrl();
 /* boutons aimantés */
 if(fine)$$('.btn').forEach(b=>{const x=gsap.quickTo(b,'x',{duration:.5,ease:'power3'}),y=gsap.quickTo(b,'y',{duration:.5,ease:'power3'});b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();x((e.clientX-r.left-r.width/2)*.22);y((e.clientY-r.top-r.height/2)*.3)});b.addEventListener('pointerleave',()=>{x(0);y(0)})});
 addEventListener('load',()=>ScrollTrigger.refresh());ScrollTrigger.refresh()});
/* services interactifs */
(()=>{const S=document.body.dataset.s;
 if(S=='0'&&fine){const f=$('.srv .fly');if(f){const x=gsap.quickTo(f,'x',{duration:.6,ease:'power3'}),y=gsap.quickTo(f,'y',{duration:.6,ease:'power3'}),im=$$('img',f);$$('.srv .it').forEach((e,i)=>{e.addEventListener('pointerenter',()=>{im.forEach((m,j)=>m.classList.toggle('on',j==i%im.length));f.classList.add('on')});e.addEventListener('pointerleave',()=>f.classList.remove('on'));e.addEventListener('pointermove',v=>{x(v.clientX);y(v.clientY)})})}}
 if(S=='3'||S=='7'){const its=$$('.srv .it'),im=$$('.srv .stage img'),set=i=>{its.forEach((e,j)=>{e.classList.toggle('on',i==j);const b=$('button',e);b&&b.setAttribute('aria-expanded',i==j)});im.forEach((m,j)=>m.classList.toggle('on',j==i%im.length))};its.forEach((e,i)=>{$('button',e).addEventListener('click',()=>set(i));if(S=='7'&&fine)e.addEventListener('pointerenter',()=>set(i))});set(0)}
 if(S=='1'&&fine)$$('.srv .it').forEach(e=>e.addEventListener('pointermove',v=>{const r=e.getBoundingClientRect(),a=(Math.atan2(v.clientY-r.top-r.height/2,v.clientX-r.left-r.width/2)*180/PI+450)%360;e.style.setProperty('--a',a+'deg')}))})();
/* formulaire de démonstration : rien n'est envoyé */
const fm=$('form');fm&&fm.addEventListener('submit',e=>{e.preventDefault();if(!fm.reportValidity())return;fm.classList.add('sent');$('.ok-msg').textContent='Merci! Sur le vrai site, votre message partirait maintenant. (Démonstration : rien n\u2019a été envoyé.)'});
/* ma demande : les services choisis arrivent dans le formulaire et sur le bouton */
(()=>{const A=$$('.add'),box=$('.dem'),bt=$('form .btn');if(!A.length||!box)return;const sel=new Set,base=bt.textContent;const nav=$('.nav .btn'),nb=nav.textContent;
 const draw=()=>{A.forEach(a=>{const o=sel.has(a.dataset.v);a.setAttribute('aria-pressed',o);a.textContent=o?'Ajouté':'Ajouter'});box.innerHTML='';if(sel.size)sel.forEach(v=>{const b=document.createElement('button');b.type='button';b.textContent=v;b.setAttribute('aria-label','Retirer '+v);b.onclick=()=>{sel.delete(v);draw()};box.append(b)});else box.innerHTML='<span>Rien pour l’instant. Ajoutez des services plus haut, ou écrivez-nous simplement.</span>';const n=sel.size;bt.textContent=n?`Envoyer ma demande (${n})`:base;nav.textContent=n?`Ma demande (${n})`:nb;const d=$('.dock a:last-child');d&&(d.textContent=n?`Ma demande (${n})`:'Écrire')};
 A.forEach(a=>a.addEventListener('click',e=>{e.stopPropagation();const v=a.dataset.v;sel.has(v)?sel.delete(v):sel.add(v);draw();gsap.fromTo(a,{scale:.86},{scale:1,duration:.7,ease:'elastic.out(1,.5)'})}));draw()})();
/* la barre du bas s'efface devant le formulaire */
(()=>{const d=$('.dock'),f=$('.con');d&&f&&new IntersectionObserver(e=>d.classList.toggle('off',e[0].isIntersecting),{rootMargin:'0px 0px -25% 0px'}).observe(f)})();
})();
