{const de=document.documentElement,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t,mob=()=>innerWidth<901;
const cv=$('#cv'),sc=$('.sc'),ta=$('.ta');let A=null;
const S={lvl:0,fire:0,h:0,m:0,nuit:0,ready:false};let n=6,repas=0;
K.nav(40);
const TAU=Math.PI*2,hhmm=(h,m)=>({h:-((h%12)+m/60)/12*TAU,m:-m/60*TAU});
// état voulu selon l'endroit où l'on est : accueil = plein feu, tablée = selon le nombre
const cible=()=>{const p=cl(-sc.getBoundingClientRect().top/(innerHeight*.55));const f=n>=8?1.05+Math.min(.35,(n-8)*.012):.1+n*.045,l=n>=8?.92:.16+n*.03;return{fire:mix(1,f,p),lvl:mix(.86,l,p),nuit:mix(0,repas?1:0,p),p}};
let mx=0,my=0,tx=0,ty=0,last=0;
const tick=(t,dt)=>{if(!A)return;const r=sc.getBoundingClientRect();if(r.bottom<0||document.hidden)return;const m=mob(),W=cv.clientWidth,H=cv.clientHeight;
 if(S.ready){const c=cible(),k=1-Math.exp(-dt/260);S.fire+=(c.fire-S.fire)*k;S.lvl+=(c.lvl-S.lvl)*k;S.nuit+=(c.nuit-S.nuit)*k}
 mx+=(tx-mx)*Math.min(1,dt/300);my+=(ty-my)*Math.min(1,dt/300);
 const U=A.U;U.lvl.value=S.lvl;U.fire.value=S.fire;U.nuit.value=S.nuit;U.hh.value=S.h;U.mm.value=S.m;U.tt.value=RM?3+scrollY*.002:t;U.fl.value=1;
 const p=cl(-r.top/(innerHeight*.9));
 if(m){const l0=Math.max(W*1.12,(H*.41-54)/.9*4/3),l1=Math.min(W/.6,H*.43*4/3*1.02);const l=mix(l0,l1,p);A.place(l,W/2-l*mix(.61,.625,p),mix(54,58,p)-(1-p)*0,mx*.05+.02,my*.03)}
 else{const y0=62,l=Math.max((H-y0)*4/3*1.04,W*.68)*mix(1,1.025,p);A.place(l,W-l+Math.max(0,(l-W*.8))*.62+W*.015,Math.min(y0,H-l*.75+l*.03+10),mx*.06-.02,my*.035)}
 A.render();if(t>4){lent=lent*.94+dt*.06;if(lent>42&&q0>.6){q0*=.75;lent=20;lay()}}};
let lent=16,q0=1;// appareil lent : image un peu moins fine
const lay=()=>{A?.size(cv.clientWidth,cv.clientHeight,Math.min(devicePixelRatio||1,mob()?2:1.5)*q0)};addEventListener('resize',lay);
if(matchMedia('(hover:hover)').matches)addEventListener('pointermove',e=>{tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1},{passive:true});
const heure=(d=1.1)=>{const o=repas?hhmm(18,30):hhmm(12,0);gsap.to(S,{h:o.h-(repas?0:0),m:o.m-(repas?0:TAU),duration:RM?.01:d,ease:'power2.inOut',overwrite:'auto',onComplete(){if(!repas)S.m=0}})};
const non=e=>{de.classList.add('no3d');self.K3={info:'repli '+e};A=null;gsap.set('.hero .t>*,.hero h1 span',{clearProps:'all'})};
(async()=>{try{if(location.hash==='#sans3d')throw'demandé';A=await PO.poele(cv,TEX);self.K3={info:'poêle ok',A,S};lay();gsap.ticker.add(tick);
 if(RM||scrollY>innerHeight*.4){S.ready=true;const c=cible();Object.assign(S,{lvl:c.lvl,fire:c.fire});setTimeout(()=>{if(A?.bad())non(A.bad())},400)}
 else{const o=hhmm(7,20);S.h=o.h;S.m=o.m;gsap.timeline({delay:.15,onComplete(){S.ready=true;if(A?.bad())non(A.bad())}}).to(S,{fire:.35,duration:.25,ease:'steps(3)'}).to(S,{fire:.12,duration:.2}).to(S,{fire:1.25,duration:1.1,ease:'power2.out'}).to(S,{lvl:.86,duration:1.6,ease:'power2.inOut'},'-=.75').to(S,{h:-TAU,duration:1.9,ease:'power3.inOut'},.9).to(S,{m:-TAU*4,duration:1.9,ease:'power3.inOut',onComplete(){S.h=0;S.m=0}},.9)}
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();non('contexte perdu')})}catch(e){non(e)}})();
if(!RM&&scrollY<innerHeight*.4){gsap.from('.hero h1 span',{opacity:0,y:46,duration:.8,stagger:.16,delay:.75,ease:'power3.out'});gsap.from('.hero small,.hero p,.hero .rowb,.hero .n',{opacity:0,y:18,duration:.7,stagger:.09,delay:.35,ease:'power3.out'})}
// ---- la tablée
const out=$('#nb'),rg=$('#rg'),ms=$('#ms'),go=$('#go');let jour=null,mois=0;
const MO=['mars','avril'],JO=['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'];
const dit=()=>jour?`${JO[new Date(Date.UTC(2027,2+mois0(),jour.d)).getUTCDay()]} ${jour.d===1?'1er':jour.d} ${MO[jour.m]}`:'';const mois0=()=>jour.m;
const maj=()=>{out.textContent=n;rg.value=n;ms.textContent=n>=8?(n>=20?'Grosse tablée. On sort les bancs et on vous garde un coin.':'Le poêle est parti. On vous garde une table.'):`Encore ${8-n===1?'une personne':(8-n)+' personnes'} et on chauffe : les réservations se prennent à partir de 8.`;
 go.textContent=n>=8?'Réserver ma tablée':'Voir les tables de dernière minute';go.href=n>=8?'#reserver':'#dernieres';
 const s=[`${n} personnes`,repas?'souper, 18 h 30':'dîner, 12 h',jour?dit():null].filter(Boolean).join(', ');$('.rs').textContent=s.charAt(0).toUpperCase()+s.slice(1);$('[name=Tablée]').value=s};
const set=v=>{n=cl(v|0,1,60);maj()};$('#pl').onclick=()=>set(n+1);$('#mo1').onclick=()=>set(n-1);rg.oninput=()=>set(+rg.value);
$$('.tg').forEach((b,i)=>b.onclick=()=>{if(repas===i)return;repas=i;$$('.tg').forEach((x,j)=>x.setAttribute('aria-pressed',j===i));heure();maj()});
const gr=$('.gr'),cal=()=>{gr.innerHTML='';'D L M M J V S'.split(' ').forEach(x=>{const b=document.createElement('b');b.textContent=x;gr.append(b)});const d0=new Date(Date.UTC(2027,2+mois,1)).getUTCDay(),nb=mois?30:31;for(let i=0;i<d0;i++)gr.append(document.createElement('i'));
 for(let d=1;d<=nb;d++){const w=(d0+d-1)%7,b=document.createElement('button');b.type='button';b.textContent=d;b.className=w===0||w>4?'we':'';b.setAttribute('aria-label',`${JO[w]} ${d} ${MO[mois]} 2027`);b.setAttribute('aria-pressed',!!jour&&jour.d===d&&jour.m===mois);b.onclick=()=>{jour={d,m:mois};cal();maj()};gr.append(b)}
 $$('.ca header button').forEach((b,i)=>b.setAttribute('aria-pressed',i===mois))};
$$('.ca header button').forEach((b,i)=>b.onclick=()=>{mois=i;cal()});cal();maj();
// ---- l'assiette
{const as=$('.as'),im=$$('.as img').slice(1),bs=$$('.li button');let on=-1;
 if(!RM)gsap.fromTo(im,{opacity:0,y:-70,scale:1.07},{opacity:1,y:0,scale:1,duration:.55,ease:'power3.in',stagger:.26,clearProps:'all',scrollTrigger:{trigger:as,start:'top 62%'}});
 if(!RM)gsap.from(as,{rotate:-14,xPercent:-16,ease:'none',scrollTrigger:{trigger:as,start:'top bottom',end:'top 30%',scrub:.5}});
 const f=i=>{on=i;as.classList.toggle('fo',i>=0);bs.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));im.forEach(x=>x.classList.toggle('on',i>=0&&x.dataset.k===bs[i].dataset.k))};
 bs.forEach((b,i)=>{b.onclick=()=>f(on===i?-1:i);if(matchMedia('(hover:hover)').matches)b.onpointerenter=()=>f(i)});$('.li').onpointerleave=()=>matchMedia('(hover:hover)').matches&&f(-1)}
// ---- le comptoir
{const im=$$('.vi img'),bs=$$('.tb button');let k0='pain',z=1;const f=b=>{bs.forEach(x=>x.setAttribute('aria-pressed',x===b));const k=b.dataset.k;if(k===k0)return;im.forEach(x=>{x.classList.toggle('av',x.dataset.k===k0);if(x.dataset.k===k){x.classList.remove('on');x.style.zIndex=++z;x.offsetWidth;x.classList.add('on')}else if(x.dataset.k!==k0)x.classList.remove('on')});k0=k};
 bs.forEach(b=>{b.onclick=()=>f(b);if(matchMedia('(hover:hover)').matches)b.onpointerenter=()=>f(b)})}
// ---- tables de dernière minute
$$('.tt').forEach(t=>{const p=+t.dataset.p,h=p/2;for(let i=0;i<p;i++){const c=document.createElement('i'),x=(i%h+.5)/h*100;c.style.cssText=`left:calc(${x}% - 21px);${i<h?'top':'bottom'}:8px`;t.append(c)}
 t.onclick=()=>{const s=`${t.dataset.j}, table de ${p}`;$('.rs').textContent=s;$('[name=Tablée]').value=s;K.lenis?K.lenis.scrollTo('#reserver'):$('#reserver').scrollIntoView()}});
if(!RM)$$('.ro').forEach(r=>gsap.from(r.children,{x:-60,opacity:0,duration:.7,stagger:.08,ease:'power3.out',scrollTrigger:{trigger:r,start:'top 88%'}}));
// ---- entrées
if(!RM){K.rise('.mn1 h2,.pr h2,.bo h2,.ga h2,.mk h2,.cr h2',{y:60});gsap.from('.fa b',{yPercent:60,opacity:0,duration:.8,stagger:.12,ease:'power4.out',scrollTrigger:{trigger:'.fa',start:'top 74%'}});K.cas('.li',{y:26,stagger:.05,duration:.5});gsap.from('.av1 figure',{opacity:0,x:50,duration:.8,stagger:.14,ease:'power3.out',scrollTrigger:{trigger:'.av1',start:'top 66%'}})}
{const t=new SplitText('.eq h2',{type:'chars'});gsap.from(t.chars,{yPercent:80,rotate:i=>i%2?9:-9,opacity:0,stagger:.05,ease:'back.out(1.6)',scrollTrigger:{trigger:'.eq',start:'top 85%',end:'top 35%',scrub:.4}})}
gsap.fromTo('.eq img',{scale:1.18,yPercent:6},{scale:1,yPercent:0,ease:'none',transformOrigin:'50% 100%',scrollTrigger:{trigger:'.eq .im',start:'top bottom',end:'bottom bottom',scrub:.4}});
K.par('.mk .im img,.ou .im img',5);
gsap.fromTo('.cr .im:not(.p2) img',{scale:1.16},{scale:1,ease:'none',scrollTrigger:{trigger:'.cr',start:'top bottom',end:'center center',scrub:.4}});
{const f=$('.fil');let x0=null,s0=0,mv=0;f.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;x0=e.clientX;s0=f.scrollLeft;mv=0});addEventListener('pointermove',e=>{if(x0===null)return;mv=Math.abs(e.clientX-x0);if(mv>4){f.style.scrollSnapType='none';f.scrollLeft=s0-(e.clientX-x0)}});addEventListener('pointerup',()=>{x0=null;f.style.scrollSnapType=''});f.addEventListener('click',e=>{if(mv>6){e.stopPropagation();e.preventDefault()}},true);f.addEventListener('dragstart',e=>e.preventDefault());
 gsap.from('.fil>*',{x:180,ease:'none',scrollTrigger:{trigger:f,start:'top bottom',end:'center center',scrub:.5}})}
}
