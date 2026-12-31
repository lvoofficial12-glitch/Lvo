// Aveline : la mousse 3 chocos s'ouvre en étages, et chaque étage mène à une partie de la pâtisserie.
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),es=x=>x*x*(3-2*x),mix=(a,b,t)=>a+(b-a)*t,de=document.documentElement;
K.nav(40);
// ---- titres en trois tranches qui se glissent l'une sur l'autre
const tranches=(el,now,d=0)=>{if(RM)return;const t=el.innerHTML;el.classList.add('lh');el.innerHTML=`<i class="b0">${t}</i>`+[0,1,2].map(i=>`<i class="k" aria-hidden="true">${t}</i>`).join('');const b=el.firstChild,k=$$('.k',el),c=['inset(-20% -30% 62% -30%)','inset(37.9% -30% 33% -30%)','inset(66.9% -30% -30% -30%)'];
 k.forEach((e,i)=>e.style.clipPath=c[i]);gsap.set(b,{opacity:0});gsap.fromTo(k,{x:i=>[-90,110,-140][i],opacity:0},{x:0,opacity:1,duration:.85,ease:'power4.out',stagger:{each:.1,from:'end'},delay:d,scrollTrigger:now?null:{trigger:el,start:'top 86%',once:true},onComplete(){gsap.set(b,{opacity:1});k.forEach(e=>e.remove())}})};
// ---- 3D
const cv=$('#cv'),sc=$('.sc'),et=$('#etages'),rows=$$('.et a');let A=null,sel=-1,px=.5,py=.5,ptr=false;const mob=()=>innerWidth<901,ch=[0,0,0,0,0];
const choisir=i=>{sel=i;rows.forEach((r,j)=>r.classList.toggle('on',j===i))};
rows.forEach((r,i)=>{r.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')choisir(i)});r.addEventListener('focus',()=>choisir(i))});$('.et .t').addEventListener('pointerleave',()=>choisir(-1));
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){ptr=true;px=e.clientX/innerWidth;py=e.clientY/innerHeight}},{passive:true});
let rx=0,ry=0,lt=0;const tick=(t,dt)=>{if(!A)return;const r=sc.getBoundingClientRect();if(r.bottom<0||document.hidden)return;
 if(mob()&&t-lt<.03)return;lt=t;
 const W=cv.clientWidth,H=cv.clientHeight,m=mob(),top=cv.getBoundingClientRect().top,p=es(cl(-r.top/(innerHeight*.85))),O=A.O,k=Math.min(1,dt/140);
 rx+=((ptr?px-.5:RM||calme||(mob()&&t>9)?0:Math.sin(t*.5)*.22)-rx)*k;ry+=((ptr?py-.5:0)-ry)*k;
 const g=p*.34,tot=1.16+4*g;O.ouv=g;O.mid=mix(.72,tot/2+.1,p);O.rot=rx*.55+p*.5;O.incl=ry*.1-p*.03;
 if(m){const hb=$('.hero .rowb').getBoundingClientRect().bottom-r.top,di=H-Math.min(hb,H*.62)-78;const s0=Math.min(W*.385,di/2.65),s1=Math.min((H*.46-74)/3.95,W*.34);O.s=mix(s0,s1,p);O.x=W*.5;const haut=62,b1=Math.min(H*.46,$('.et .t').getBoundingClientRect().top-top);O.y=mix(H-78-di/2,6+haut+(b1-haut)/2+(b1<H*.46?(b1-H*.46)/2:0),p)}
 else{O.s=mix(Math.min(H*.35,W*.198),Math.min(H*.81/3.72,W*.15),p);O.x=mix(W*.745,W*.765,p);O.y=mix(H*.53,H*.545,p)}
 for(let i=0;i<5;i++){ch[i]+=((i===sel&&p>.5?1:0)-ch[i])*Math.min(1,dt/110);const q=O.k[i];q.x=-ch[i]*(m?.25:.55);q.r=ch[i]*.5}
 if(A.rendre()&&t>3){lent=lent*.94+dt*.06;if(lent>42&&q0>.6){q0*=.75;lent=20;calme=true;lay()}}};
let lent=16,q0=1,calme=false;// appareil lent : image un peu moins fine, gâteau au repos
const lay=()=>A?.taille(cv.clientWidth,cv.clientHeight,Math.min(devicePixelRatio||1,mob()?1.6:1.75)*q0);addEventListener('resize',lay);
const non=e=>{de.classList.add('no3d');self.K3={info:'repli '+e};A=null};
const h1=$$('.hero h1 span');
(async()=>{try{if(location.hash==='#sans3d')throw'demandé';const a=await GA.gateau(cv,TEX,mob());A=a;self.K3={info:'gâteau ok',A};lay();gsap.ticker.add(tick);
 if(!RM&&scrollY<innerHeight*.4){for(let i=4;i>=0;i--){const q=a.O.k[i],d=.15+(4-i)*.19;q.y=5;gsap.to(q,{y:0,duration:.5,delay:d,ease:'power2.in',onComplete(){for(let j=i;j<5;j++)gsap.fromTo(a.O.k[j],{sq:1-.13/(1+(j-i)*1.4)},{sq:1,duration:.75,ease:'elastic.out(1.1,.38)',overwrite:'auto'})}})}}
 setTimeout(()=>{if(A?.bad())non(A.bad())},900);cv.addEventListener('webglcontextlost',e=>{e.preventDefault();non('contexte perdu')})}catch(e){non(e)}})();
if(!RM&&scrollY<innerHeight*.4){gsap.from(h1,{x:i=>[-160,220,-160][i],opacity:0,duration:.9,ease:'power4.out',stagger:{each:.14,from:'end'},delay:.15});gsap.from('.hero small,.hero p,.hero .rowb',{y:20,opacity:0,duration:.6,stagger:.08,delay:.5,ease:'power3.out'})}
$$('[data-lh]').forEach(e=>tranches(e));
if(!RM)gsap.from(rows,{x:-60,opacity:0,duration:.7,stagger:.07,ease:'power3.out',clearProps:'transform,opacity',scrollTrigger:{trigger:et,start:'top 45%'}});
// ---- une photo remplace l'autre, tranche par tranche
const pre={};const charge=u=>pre[u]||(pre[u]=new Promise(ok=>{const i=new Image();i.onload=i.onerror=ok;i.src=u}));
const passe=(st,u,alt,sens=1,C=[0,36,63,100])=>{const im=st.querySelector('img');st._n=(st._n||0)+1;const n=st._n;charge(u).then(()=>{if(n!==st._n)return;const pose=()=>{im.src=u;im.alt=alt};$$('.tr',st).forEach(e=>e.remove());if(RM){pose();return}
 const T=[0,1,2].map(i=>{const e=new Image();e.src=u;e.alt='';e.className='tr';e.draggable=false;e.style.clipPath=`inset(${C[i]-(i?.15:0)}% 0 ${100-C[i+1]}% 0)`;im.after(e);return e});
 gsap.fromTo(T,{xPercent:i=>sens*(i%2?-101:101)},{xPercent:0,duration:.7,ease:'power3.inOut',stagger:{each:.09,from:'end'},onComplete(){if(n===st._n){pose();im.decode().catch(()=>{}).then(()=>T.forEach(e=>e.remove()))}}})})};
// ---- comptoir
const s1=$('#sg1'),B=$$('.pl0 button');let vu=0;const fr=$('.fm select'),rs=$('.rs'),dt0=$('[name="Détails"]');
const montre=i=>{if(i===vu)return;const s=i>vu?1:-1;vu=i;B.forEach((b,j)=>{b.setAttribute('aria-pressed',i===j);b.parentElement.classList.toggle('on',i===j)});passe(s1,`img/${B[i].dataset.v}.webp`,B[i].dataset.alt,s)};
let ti=0;B.forEach((b,i)=>{b.onclick=()=>montre(i);b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){clearTimeout(ti);ti=setTimeout(()=>montre(i),110)}});b.addEventListener('focus',()=>{if(b.matches(':focus-visible'))montre(i)})});
new IntersectionObserver(([e],o)=>{if(e.isIntersecting){o.disconnect();B.forEach(b=>charge(`img/${b.dataset.v}.webp`));GAT.forEach(g=>charge(`img/${g[0]}.webp`))}},{rootMargin:'400px'}).observe(s1);
const prep=(v,txt)=>{K.pick(v);dt0.value=txt||'';rs.textContent=txt||'';rs.hidden=!txt};
$('#bv').addEventListener('click',()=>prep('Des pâtisseries',B[vu].textContent));$$('[data-pr]').forEach(a=>a.addEventListener('click',()=>prep(a.dataset.pr,'')));
// ---- vitrine : les portes coulissent
gsap.timeline({scrollTrigger:{trigger:'.vt',start:'top 62%',end:'top 8%',scrub:.4}}).to('.vp.a',{xPercent:-93,ease:'power1.inOut'},0).to('.vp.b',{xPercent:93,ease:'power1.inOut'},0).to('.vt img',{scale:1,ease:'none'},0);
// ---- gâteaux sur mesure
const s2=$('#sg2'),F={o:'un anniversaire',n:12};let gi=0;const va=d=>{gi=(gi+d+GAT.length)%GAT.length;$('#gn').textContent=GAT[gi][1];passe(s2,`img/${GAT[gi][0]}.webp`,'Gâteau sur mesure : '+GAT[gi][1].toLowerCase(),d)};
$('#ga').onclick=()=>va(-1);$('#gb').onclick=()=>va(1);let x0=null;s2.addEventListener('pointerdown',e=>{if(!e.target.closest('button'))x0=e.clientX});addEventListener('pointerup',e=>{if(x0===null)return;const d=e.clientX-x0;x0=null;if(Math.abs(d)>40)va(d<0?1:-1)});s2.addEventListener('pointercancel',()=>x0=null);
$$('[data-o]').forEach(b=>b.onclick=()=>{F.o=b.dataset.o;$$('[data-o]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
const nb=d=>{F.n=cl(F.n+d,4,150);$('#nb').textContent=F.n;if(!RM)gsap.fromTo('#nb',{y:d>0?14:-14},{y:0,duration:.25,ease:'power2.out'})};$('#mo1').onclick=()=>nb(F.n>30?-5:-2);$('#pl1').onclick=()=>nb(F.n>=30?5:2);
$('#bg').addEventListener('click',()=>{const v=$('#dt').value,j=v?new Date(v+'T12:00').toLocaleDateString('fr-CA',{weekday:'long',day:'numeric',month:'long'}):'';prep('Un gâteau sur mesure',`Pour ${F.o}, ${F.n} personnes${j?', le '+j:''}. Dans l’esprit de « ${GAT[gi][1]} ».`)});
// ---- le reste
K.par('.im img',6);gsap.utils.toArray('.sa .bd').forEach((e,i)=>gsap.fromTo(e,{x:()=>[-.16,.16,-.1][i]*innerWidth},{x:()=>[.12,-.14,.2][i]*innerWidth,ease:'none',scrollTrigger:{trigger:'.sa',start:'top bottom',end:'bottom top',scrub:.5,invalidateOnRefresh:true}}));
if(!RM){const n=$('.no4');const o={v:3};gsap.to(o,{v:4.7,duration:1.1,ease:'power2.out',scrollTrigger:{trigger:n,start:'top 85%'},onUpdate(){n.textContent=o.v.toFixed(1).replace('.',',')}})}
