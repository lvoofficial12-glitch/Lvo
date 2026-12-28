{K.nav(40);
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t,es=t=>t*t*(3-2*t),de=document.documentElement,mob=()=>innerWidth<901,N=Object.keys(SAV);
let C=null,dirty=true,cur={a:'Framboise',b:'Mangue'};const cv=$('#cv'),R1=$('.a1'),R2=$('.a2'),sc=$('.sc'),du=$('.du'),ls=$$('.ls2 button'),wA=$('.a .wd span'),wB=$('.b .wd span');
const ink=h=>{const n=parseInt(h.slice(1),16),l=.299*(n>>16)+.587*(n>>8&255)+.114*(n&255);return l<158?'#ffffff':'#5a1230'};
// le mot remplit sa moitié d'écran
const fit=()=>{for(const s of[wA,wB]){const p=s.parentElement,W=p.clientWidth,H=p.clientHeight,v=mob();s.style.fontSize='100px';s.style.width='max-content';s.style.maxWidth='none';s.style.whiteSpace='nowrap';const t=s.textContent;let best=0,html='';
  const opts=v||!/[ -]/.test(t)?[t]:[t,t.replace(/(.*)( |-)(\S+)$/,(m,a,b,c)=>a+(b==='-'?'-':'')+'<br>'+c),t.replace(/ /g,'<br>')];
  for(const o of opts){s.innerHTML=o;const k=Math.min(W/s.offsetWidth,H/s.offsetHeight);if(k>best){best=k;html=o}}s.innerHTML=html;s.style.fontSize=Math.min(v?88:210,best*100*.98)+'px'}};
const same=(x,y)=>(x[0]===cur.a&&x[1]===cur.b)||(x[1]===cur.a&&x[0]===cur.b);
const paint=()=>{const r=de.style;r.setProperty('--A',SAV[cur.a]);r.setProperty('--B',SAV[cur.b]);r.setProperty('--iA',ink(SAV[cur.a]));r.setProperty('--iB',ink(SAV[cur.b]));
  const d=DUOS.some(same);const m=d?'Déjà au menu à l’été 2026.':'Pas vu à l’été 2026. Proposez-le !'.replace(' !','\u00a0!');$('.vuu').textContent=m;$('.vm').textContent=m;ls.forEach(b=>b.setAttribute('aria-pressed',same([b.dataset.a,b.dataset.b])));
  const n=cur.a+' et '+cur.b.toLowerCase();$('[data-duo]').textContent=n;$('[name=Duo]').value=$('#f1').value==='Proposer un duo'?n:''};
const words=()=>{wA.textContent=cur.a;wB.textContent=cur.b;fit()};
const set=(a,b)=>{const ca=a!==cur.a,cb=b!==cur.b;if(!ca&&!cb)return;cur={a,b};paint();words();if(!RM){if(ca)gsap.fromTo(wA,{x:-50,opacity:0},{x:0,opacity:1,duration:.5,ease:'back.out(1.6)'});if(cb)gsap.fromTo(wB,{x:50,opacity:0},{x:0,opacity:1,duration:.5,ease:'back.out(1.6)'})}
  if(C){if(C.U.up.value>=.55)C.hold();C.flavors(SAV[a],SAV[b]);gsap.killTweensOf(C.U.up);gsap.fromTo(C.U.up,{value:0},{value:1,duration:.85,ease:'power1.inOut',onComplete:()=>C.hold()});if(!RM){gsap.killTweensOf(C.S,'sp');gsap.fromTo(C.S,{sp:.42*(ca?-1:1)},{sp:0,duration:1.1,ease:'elastic.out(1,.55)'})}}};
const step=(k,d)=>{const o=k==='a'?cur.b:cur.a;let i=N.indexOf(cur[k]);do i=(i+d+N.length)%N.length;while(N[i]===o);k==='a'?set(N[i],cur.b):set(cur.a,N[i])};
$$('[data-n]').forEach(b=>b.onclick=()=>step(b.dataset.n,1));$$('[data-p]').forEach(b=>b.onclick=()=>step(b.dataset.p,-1));
$('[data-hz]').onclick=()=>{let a,b;do{a=N[Math.random()*N.length|0];b=N[Math.random()*N.length|0]}while(a===b||a===cur.a||b===cur.b);set(a,b)};
ls.forEach(b=>{b.onclick=()=>set(b.dataset.a,b.dataset.b);b.onpointerenter=e=>{if(e.pointerType==='mouse')set(b.dataset.a,b.dataset.b)}});
$('#f1').onchange=paint;$$('[data-sj]').forEach(a=>a.addEventListener('click',()=>{$('#f1').value=a.dataset.sj;paint()}));$('[data-rs]').addEventListener('click',paint);
paint();fit();document.fonts.load('100px Bf','Framboise').then(fit);document.fonts.ready.then(fit);
// ---- le cornet reste ancré au bas de l'écran et se déplace d'une section à l'autre
const lay=()=>{const D=Math.min(devicePixelRatio||1,mob()?2:1.6);C?.size(cv.clientWidth,cv.clientHeight,D);fit();dirty=true};let last='';
const tick=(t,dt)=>{if(!C)return;const r=sc.getBoundingClientRect();if(r.bottom<0)return;const s=cv.getBoundingClientRect(),a=R1.getBoundingClientRect(),b=R2.getBoundingClientRect(),y=-r.top,end=du.offsetTop,p=es(cl((y-end*.03)/(end*.52)));
 const m=mob(),x=mix(a.left,b.left,p),h=mix(R1.offsetHeight,R2.offsetHeight,p),f=Math.min(r.bottom,innerHeight-(m?mix(150,0,p):0))-s.top+(m?h*mix(.06,.02,p):0);
 const T=performance.now()/1000,ry=(C.S.mx||0)+(C.S.sp||0)+(RM?0:Math.sin(T*.8)*.13)+(p*(1-p))*1.2;C.S.ry=cl(ry,-.5,.5);
 const k=[x,h,f,C.S.ry,C.U.up.value,C.U.k.value,C.U.st.value].map(v=>v.toFixed(3)).join();if(k===last&&!dirty)return;last=k;dirty=false;C.place(x,f,h);C.render(Math.min(.04,dt/1000))};
self.K3={info:'…'};const non=e=>{de.classList.add('no3d');self.K3={info:'repli '+e};C=null};
(async()=>{try{if(location.hash==='#sans3d')throw 'demandé';C=await duo(cv,TEX);C.S.sp=0;C.S.mx=0;C.flavors(SAV[cur.a],SAV[cur.b]);C.hold();lay();C.place(500,700,600);C.render(0);if(C.bad)throw C.bad;self.K3={info:'duo ok',C};
 if(!RM&&scrollY<innerHeight*.5){C.U.k.value=0;gsap.timeline().to(C.U.st,{value:1,duration:.15},.35).fromTo(C.U.k,{value:0},{value:1,duration:2.1,ease:'sine.inOut'},.45).to(C.S,{sp:-.4,duration:1.9,ease:'sine.inOut'},.5).to(C.S,{sp:0,duration:1.2,ease:'elastic.out(1,.5)'},2.45).to(C.U.st,{value:0,duration:.2},2.35)}
 gsap.ticker.add(tick);
 if(matchMedia('(hover:hover)').matches&&!RM){const q=gsap.quickTo(C.S,'mx',{duration:.7});addEventListener('pointermove',e=>q((e.clientX/innerWidth-.5)*.6),{passive:true})}
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();non('contexte perdu')});
}catch(e){non(e)}})();
addEventListener('resize',lay);
// ---- le mois
{const L=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'],b=$$('.ms button'),im=$('.mm .im img'),h=$('.mm h3'),p=$('.mm p'),now=new Date().getMonth();b[now].classList.add('now');
 const go=(i,an)=>{b.forEach((x,k)=>x.setAttribute('aria-pressed',k===i));const m=MOIS[i];im.src=`img/${m[1]}.webp`;im.alt=m[2]+' au Flamant Rose';h.textContent=m[2];p.innerHTML=m[3];$('[data-mn]').textContent=L[i];if(an&&!RM){gsap.fromTo(im,{scale:1.18},{scale:1,duration:.7,ease:'power3.out'});gsap.fromTo([h,p],{y:24,opacity:0},{y:0,opacity:1,duration:.4,stagger:.06,ease:'power2.out'})}};b.forEach((x,i)=>x.onclick=()=>go(i,1));go(now)}
// ---- entrées
if(!RM){gsap.from(wA,{xPercent:-120,duration:.9,ease:'power4.out',delay:.1});gsap.from(wB,{xPercent:120,duration:.9,ease:'power4.out',delay:.1});gsap.from('.pi',{y:40,opacity:0,duration:.7,delay:.5,ease:'power3.out',clearProps:'all'})}
K.rise('.du h2');gsap.from('.ls2 i',{scale:0,rotate:-200,duration:.7,stagger:.035,ease:'back.out(1.8)',clearProps:'all',scrollTrigger:{trigger:'.ls2',start:'top 88%'}});
K.rise('.gl h2');$$('.gl li').forEach((e,i)=>gsap.from($('span',e),{y:-160,scale:.6,opacity:0,duration:.9,delay:(i%4)*.08,ease:'bounce.out',clearProps:'all',scrollTrigger:{trigger:e,start:'top 95%'}}));
K.rise('.hi h2');gsap.from('.qa button',{clipPath:'inset(100% 0 0 0)',duration:.9,stagger:.1,ease:'power3.inOut',clearProps:'clipPath',scrollTrigger:{trigger:'.qa',start:'top 82%'}});
K.par('.ga .im img',5);gsap.from('.co li',{x:-120,opacity:0,duration:.7,stagger:.14,ease:'back.out(1.5)',scrollTrigger:{trigger:'.co',start:'top 85%'}});
gsap.from('.ms button',{scaleY:0,transformOrigin:'50% 100%',duration:.5,stagger:.035,ease:'back.out(1.7)',clearProps:'all',scrollTrigger:{trigger:'.ms',start:'top 88%'}});
$$('.mo4 figure').forEach((e,i)=>gsap.from($('blockquote',e),{rotate:i%2?4:-4,y:60,opacity:0,duration:.8,ease:'back.out(1.6)',scrollTrigger:{trigger:e,start:'top 78%'}}));
K.par('.ic .im img',5);gsap.from('.bk',{y:120,duration:.9,ease:'power3.out',scrollTrigger:{trigger:'.bk',start:'top 98%'}});K.cas('.pa .w>div:first-child>div',{y:24});gsap.from('.bx',{scale:.9,opacity:0,duration:.8,ease:'back.out(1.4)',scrollTrigger:{trigger:'.bx',start:'top 92%'}})}
