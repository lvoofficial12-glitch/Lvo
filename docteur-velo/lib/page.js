{const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t,es=t=>t*t*(3-2*t),de=document.documentElement,mob=()=>innerWidth<901;
const cv=$('#cv'),sc=$('.sc'),R1=$('.a1'),R2=$('.a2'),di=$('.di'),br=$('#br');const nav=()=>$('.nv').classList.toggle('sf',scrollY>30);addEventListener('scroll',nav,{passive:true});nav();
let A=null,dirty=true;const V={bar:0,scan:true,rot:0,h:.52,f:.52,t:null,lib:true};
const vue0={x:900,y:655,ppu:1,yaw:-.0,pit:0};const cam={...vue0,z:0};let sel=-1,sur=0;const drag={y:0,v:0};
const fit=(r,m)=>Math.min(r.width/1790,r.height/(m?1150:1130));
let mx=0,tx=0,lp=-1,ls=0;
const tick=(t,dt)=>{if(!A)return;const s0=sc.getBoundingClientRect();if(s0.bottom<0)return;const s=cv.getBoundingClientRect(),a=R1.getBoundingClientRect(),b=R2.getBoundingClientRect(),y=-s0.top,p=es(cl((y-di.offsetTop*.05)/(di.offsetTop*.85))),m=mob();
 mx+=((RM?0:tx)-mx)*Math.min(1,dt/260);if(drag.v){drag.y+=drag.v*dt/16;drag.v*=Math.pow(.94,dt/16);if(Math.abs(drag.v)<.0004)drag.v=0;dirty=true}
 const done=V.scan;if(!RM&&done&&p>.02){V.rot-=dt*.00022;dirty=true}A.U.tm.value=RM?.5:t;if(sel>=0&&!RM)dirty=true;
 if(!dirty&&p===lp&&V.f===V.lf&&ls===s.top&&Math.abs(tx-mx)<.003)return;lp=p;ls=s.top;V.lf=V.f;dirty=false;
 const ha=fit(a,m)*(m?1.1:1.04),hb=fit(b,m)*(m?1.02:.96),k=sur,ppuB=mix(1,cam.ppu,k)*mix(hb,Math.min(b.width,b.height)/620,k);
 {const e=cl(y/(innerHeight*.3));V.f+=((V.lib&&V.t!=null?V.t:V.h)-V.f)*(V.lib?Math.min(1,dt/140):1);if(Math.abs(V.f-(V.t??V.h))>.0008)dirty=true;V.l=es(e);V.bar=e>=1?99999:mix(a.left+a.width*V.f,innerWidth+40,e);br.style.opacity=e>=1?0:1;br.style.transform=`translateX(${V.bar}px)`}
 R2.classList.toggle('pr',p>.6);const live=done?1:0,ya=live*(.0+mx*.3)*V.l;
 A.place({x:mix(vue0.x,mix(vue0.x,cam.x,k),p),y:mix(vue0.y,mix(vue0.y,cam.y,k),p),z:0,ppu:mix(ha,ppuB,p),yaw:mix(ya-.42*V.l,mix(-.34+mx*.22,cam.yaw+mx*.12,k)+drag.y,p),pit:mix(.07*V.l,mix(.12,cam.pit,k),p),cx:mix(a.left+a.width/2,b.left+b.width/2,p),cy:mix(a.top+a.height/2,b.top+b.height/2,p)-s.top});
 A.tourne(V.rot);A.U.bar.value=V.bar;A.render();
 if(p>.55&&k<.5){const o=b;$$('.pz').forEach((e,i)=>{const q=A.ou(...ZO[i].p),g=e.classList.contains('ga'),w=e.offsetWidth;e.style.transform=`translate(${(q.x-o.left+(g?-w+15:-15)).toFixed(1)}px,${(q.y+s.top-o.top-22).toFixed(1)}px)`})}
 R2.style.setProperty('--v',p)};V.l=0;
self.K3={info:'…'};const non=e=>{de.classList.add('no3d');self.K3={info:'repli '+e};A=null};
const bh=()=>{const m=mob();br.style.top=m?R1.offsetTop-6+'px':0;br.style.bottom='auto';br.style.height=(m?R1.offsetHeight+12:innerHeight)+'px'};const lay=()=>{bh();A?.size(cv.clientWidth,cv.clientHeight,Math.min(devicePixelRatio||1,mob()?2:1.6));dirty=true};addEventListener('resize',lay);
const scanner=()=>{V.lib=false;V.h=V.f=-.75;const m=()=>dirty=true;gsap.timeline({delay:.55,onComplete(){V.lib=true}}).to(V,{h:1.04,duration:1.9,ease:'power1.inOut',onUpdate:m}).to(V,{h:.52,duration:1.1,ease:'power2.inOut',onUpdate:m},'+=.25')};
(async()=>{try{if(location.hash==='#sans3d')throw 'demandé';A=await rayon(cv,TEX);lay();A.render();if(A.bad)throw A.bad;self.K3={info:'radiographie ok',A,V,cam};
 bh();if(!RM&&scrollY<innerHeight*.3)scanner()
 gsap.ticker.add(tick);dirty=true;
 if(matchMedia('(hover:hover)').matches)addEventListener('pointermove',e=>{tx=e.clientX/innerWidth*2-1;const r=R1.getBoundingClientRect(),f=(e.clientX-r.left)/r.width;V.t=f>0?cl(f,.03,.97):null;if(scrollY<innerHeight*.35)dirty=true},{passive:true});
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();non('contexte perdu')});
}catch(e){non(e)}})();
// tourner le vélo au doigt ou à la souris (le défilement vertical reste libre)
{let x0=null,xl=0;R2.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;x0=xl=e.clientX;drag.v=0;R2.setPointerCapture(e.pointerId)});R2.addEventListener('pointermove',e=>{if(x0===null)return;const d=(e.clientX-xl)*-.0065;xl=e.clientX;drag.y+=d;drag.v=d*.8;dirty=true});const f=()=>x0=null;R2.addEventListener('pointerup',f);R2.addEventListener('pointercancel',f);R2.addEventListener('lostpointercapture',f)}
// ---- le diagnostic
const L=[];const rx=$('.rx'),syb=$('.sy'),rg=$('#rg');
const ordo=()=>{rx.innerHTML='';if(!L.length)rx.innerHTML='<li>Rien pour l’instant.</li>';L.forEach((o,i)=>{const li=document.createElement('li'),s=document.createElement('span'),b=document.createElement('button');s.textContent=`${o.z} : ${o.s.toLowerCase()}`;b.type='button';b.textContent='Retirer';b.setAttribute('aria-label',`Retirer ${o.s}`);b.onclick=()=>{L.splice(i,1);ordo();symp()};li.append(s,b);rx.append(li)});
 $('#pr').textContent=L.length?'Envoyer cette ordonnance':'Prendre rendez-vous';$('[name=Ordonnance]').value=L.map(o=>`${o.z} (${o.s.toLowerCase()})`).join(', ');$('.rs').innerHTML='';L.forEach(o=>{const s=document.createElement('span');s.textContent=`${o.z} : ${o.s.toLowerCase()}`;$('.rs').append(s)})};
const symp=()=>{syb.innerHTML='';if(sel<0)return;ZO[sel].s.forEach(t=>{const b=document.createElement('button'),i=()=>L.findIndex(o=>o.s===t&&o.z===ZO[sel].n);b.type='button';b.textContent=t;b.setAttribute('aria-pressed',i()>=0);b.onclick=()=>{const j=i();j>=0?L.splice(j,1):L.push({z:ZO[sel].n,s:t});b.setAttribute('aria-pressed',j<0);ordo()};syb.append(b)})};
const S={k:0};const zone=i=>{const z=ZO[i],av=sel;sel=i;$$('.zs button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));if(i<0){R2.classList.remove('zo');rg.textContent='Touchez la partie qui fait mal, sur le vélo ou dans la liste.';symp();gsap.to(S,{k:0,duration:RM?.01:.9,ease:'power2.inOut',onUpdate(){sur=S.k;dirty=true}});if(A)gsap.to(A.U.hot,{value:0,duration:RM?.01:.5,onUpdate:()=>dirty=true,onComplete:()=>{A.U.zo.value=0;dirty=true}});return}
 rg.textContent='Ce qu’on regarde : '+z.r.charAt(0).toLowerCase()+z.r.slice(1);symp();const im=$('.mac img');R2.classList.remove('zo');setTimeout(()=>{if(sel!==i)return;im.src=`img/${z.i}.webp`;im.alt=z.n;R2.classList.add('zo')},av<0?60:RM?0:260);
 const[x,y,ppu,yaw,pit]=z.c,D=RM?.01:1.15;gsap.to(cam,{x,y,ppu,yaw,pit,duration:av<0?.01:D,ease:'power2.inOut',overwrite:true,onUpdate:()=>dirty=true});gsap.to(drag,{y:0,duration:D,ease:'power2.out'});drag.v=0;gsap.to(S,{k:1,duration:D,ease:'power2.inOut',overwrite:true,onUpdate(){sur=S.k;dirty=true}});if(A){gsap.killTweensOf(A.U.hot);A.U.zo.value=z.z;A.U.hot.value=0;gsap.to(A.U.hot,{value:1,duration:RM?.01:.7,delay:RM?0:.35,onUpdate:()=>dirty=true})}
 if(mob()&&R2.getBoundingClientRect().top<-60)(K.lenis?K.lenis.scrollTo('#diagnostic'):$('#diagnostic').scrollIntoView())};
$$('[data-z]').forEach(b=>b.onclick=()=>zone(sel===+b.dataset.z?-1:+b.dataset.z));$('.rt0').onclick=()=>zone(-1);
$('#pr').onclick=()=>{K.pick(L.length?'Une réparation':'Une mise au point');K.lenis?K.lenis.scrollTo('#rendezvous'):$('#rendezvous').scrollIntoView()};
$$('[data-pick]').forEach(a=>a.addEventListener('click',()=>K.pick(a.dataset.pick)));
$('[data-rs]').addEventListener('click',()=>{L.length=0;ordo();symp()});
// ---- entrées, une par section
if(!RM){gsap.from('.hero h1 span',{clipPath:'inset(0 100% 0 0)',duration:.6,stagger:.16,ease:'power2.inOut',delay:.15});gsap.from('.hero h1 small,.hero .bs>*',{opacity:0,y:16,duration:.5,stagger:.09,delay:.6})}
if(mob())gsap.to('.hero h1,.hero .bs',{autoAlpha:0,ease:'none',scrollTrigger:{trigger:'.hero',start:'8% top',end:'32% top',scrub:true}});
gsap.from('.od',{y:120,rotate:3,ease:'none',scrollTrigger:{trigger:'.di',start:'top 80%',end:'top 15%',scrub:.4}});
// les films : du négatif à la vraie photo
$$('.fil li').forEach((l,i)=>{const c=$('.cv',l);gsap.fromTo(c,{clipPath:'inset(0 100% 0 0)'},mob()?{clipPath:'inset(0 0% 0 0)',duration:1,delay:i*.12,ease:'power2.inOut',scrollTrigger:{trigger:'.fil',start:'top 55%'}}:{clipPath:'inset(0 0% 0 0)',ease:'none',scrollTrigger:{trigger:l,start:`top ${62-(i%3)*12}%`,end:`top ${30-(i%3)*12}%`,scrub:.3}})});
K.rise('.av1 h2',{y:60});K.cas('.jl',{x:60,y:0});K.par('.pk img',5);
gsap.from('.gal button',{x:300,duration:1.1,stagger:.06,ease:'power3.out',scrollTrigger:{trigger:'.gal',start:'top 85%'}});$$('.fle button').forEach(b=>b.onclick=()=>$('.gal').scrollBy({left:b.dataset.g*innerWidth*.6,behavior:RM?'auto':'smooth'}));K.words('.mq',.2);
{const u={v:1};ScrollTrigger.create({trigger:'.fa .n',start:'top 80%',once:true,onEnter:()=>{if(!RM)gsap.to(u,{v:44,duration:1.6,ease:'power3.out',onUpdate:()=>$('#n44').textContent=Math.round(u.v)})}})}gsap.from('.fa .im',{clipPath:'inset(50% 50% 50% 50%)',duration:1,ease:'power3.inOut',scrollTrigger:{trigger:'.fa .im',start:'top 78%'}});
gsap.fromTo('.hv .im img',{xPercent:-14,scale:1.25},{xPercent:0,scale:1,ease:'none',scrollTrigger:{trigger:'.hv',start:'top bottom',end:'top 10%',scrub:.4}});gsap.from('.hv h2',{x:120,opacity:0,duration:.8,ease:'power3.out',scrollTrigger:{trigger:'.hv h2',start:'top 85%'}});
K.par('.sh>img',5);gsap.from('.sh h2',{yPercent:60,opacity:0,skewX:-10,duration:.8,ease:'power3.out',scrollTrigger:{trigger:'.sh',start:'top 45%'}});
$$('.rv figure').forEach(f=>gsap.from(f,{x:90,opacity:0,duration:.7,ease:'power3.out',scrollTrigger:{trigger:f,start:'top 88%'}}));gsap.from('.rv .n',{scale:.4,transformOrigin:'0 100%',duration:.7,ease:'back.out(1.5)',scrollTrigger:{trigger:'.rv .n',start:'top 85%'}});
gsap.from('.cm .bx',{y:110,rotate:-2,duration:.9,ease:'power3.out',scrollTrigger:{trigger:'.cm .bx',start:'top 92%'}});ordo()}
