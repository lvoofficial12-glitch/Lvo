{K.nav(30);
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t,es=t=>t*t*(3-2*t),de=document.documentElement,mob=()=>innerWidth<901;
let A=null,dirty=true,sel=0,ouvert=0;const cv=$('#cv'),R1=$('.a1'),R2=$('.a2'),sc=$('.sc'),bo=$('.bo');const Z=SAV.map(()=>({z:0}));const J={x:0,w:0,v:0};
const lay=()=>{const D=Math.min(devicePixelRatio||1,mob()?2:1.6);A?.size(cv.clientWidth,cv.clientHeight,D);dirty=true};
let suite=0,mx=0,mxT=0,lp=-1;
const tick=(t,dt)=>{if(!A)return;const r=sc.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const s=cv.getBoundingClientRect(),a=R1.getBoundingClientRect(),b=R2.getBoundingClientRect(),y=-r.top,end=bo.offsetTop,p=es(cl((y-end*.04)/(end*.82)));
 mx+=(mxT-mx)*Math.min(1,dt/180);const mv=Math.abs(mxT-mx)>.002;
 // ressort du chariot
 if(Math.abs(J.w)+Math.abs(J.v)>.0008){J.v+=(-J.w*90-J.v*5.5)*Math.min(.03,dt/1000);J.w+=J.v*Math.min(.03,dt/1000);dirty=true}
 const o=p>.5?1:0;if(o!==ouvert){ouvert=o;tire()}
 if(!dirty&&!mv&&p===lp&&lp>=0&&A.last===s.top)return;lp=p;A.last=s.top;if(dirty)suite=3;dirty=suite-->0;
 const P=A.P[sel],pw=Math.min(b.width/(A.W+.35),b.height/2.55),hz=A.HT+1.7,h1=Math.min(a.height/hz,a.width/(A.W+.75));
 const e=p;A.g.position.x=J.x;A.enseigne(1-cl(p*2.2));A.st.wob=J.w;
 A.place({x:0,y:mix(hz/2-.12,P.y+.28,e),z:mix(0,P.G.position.z+.1,e),ppu:h1*Math.pow(pw/h1,e),pit:mix(.2,.52,e),yaw:mix(-.3+mx*.1,-.07+mx*.05,e),cx:mix(a.left+a.width/2,b.left+b.width/2,e),cy:mix(a.top+a.height/2,b.top+b.height/2+(mob()?0:6),e)-s.top});
 A.P.forEach((q,k)=>q.z=Z[k].z);A.render();
 const u=es(cl((p-.62)/.36));cv.style.clipPath=u<=0?'none':`inset(${mix(0,b.top-s.top,u)}px ${mix(0,innerWidth-b.right,u)}px ${mix(0,s.bottom-b.bottom,u)}px ${mix(0,b.left,u)}px round ${26*u}px)`};
const tire=()=>{Z.forEach((z,k)=>gsap.to(z,{z:ouvert&&k===sel?1:0,duration:RM?.01:.55,ease:ouvert&&k===sel?'back.out(1.25)':'power2.out',onUpdate:()=>dirty=true}))};
self.K3={info:'…'};const non=e=>{de.classList.add('no3d');self.K3={info:'repli '+e};A=null};
(async()=>{try{if(location.hash==='#sans3d')throw 'demandé';A=await rack(cv,TEX,SAV.map(s=>s.k));lay();A.place({x:0,y:4,z:0,ppu:60,pit:.2,yaw:0,cx:500,cy:400});A.render();if(A.bad)throw A.bad;self.K3={info:'échelle ok',A,J};
 if(!RM&&scrollY<innerHeight*.4){J.x=mob()?9:15;gsap.to(J,{x:0,duration:1.9,delay:.25,ease:'power3.out',onUpdate(){A.roues(J.x);dirty=true},onComplete(){J.v=1.1}});gsap.delayedCall(1.15,()=>{J.v+=1.6;dirty=true})}
 gsap.ticker.add(tick);
 if(matchMedia('(hover:hover)').matches)addEventListener('pointermove',e=>mxT=e.clientX/innerWidth*2-1,{passive:true});
 sc.addEventListener('click',e=>{if(e.target.closest('button,a,label,.ct'))return;const s=cv.getBoundingClientRect(),k=A.vise(e.clientX-s.left,e.clientY-s.top);if(k<0)return;if(ouvert){if(k===sel)ajoute();else choisir(k)}else{choisir(k);(K.lenis?K.lenis.scrollTo('#boite'):$('#boite').scrollIntoView())}});
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();non('contexte perdu')});
}catch(e){non(e)}})();
addEventListener('resize',lay);
// ---- la boîte
const bt=$('.bt'),bs=$$('.sv button'),av=$('#av');let F=6,B=[];const PRX={6:10.5,12:19.5},di=n=>n.toFixed(2).replace('.',',')+'\u00a0$';
const choisir=k=>{sel=k;bs.forEach((b,i)=>b.setAttribute('aria-pressed',i===k));$('#bn').textContent=SAV[k].n;$('#bd').textContent=SAV[k].d;tire();if(mob())bs[k].scrollIntoView({block:'nearest',inline:'center',behavior:RM?'auto':'smooth'})};
const dess=(neuf=-1)=>{bt.classList.toggle('g',F===12);bt.innerHTML=Array.from({length:F},(_,i)=>B[i]==null?`<button type="button" disabled aria-label="Place vide"></button>`:`<button type="button" data-i="${i}" aria-label="Retirer : ${SAV[B[i]].n}"><img src="img/b-${SAV[B[i]].k}.webp" alt=""></button>`).join('');
 const r=F-B.length,a=$('#aj');a.textContent=r?'Ajouter ce biscuit':'Réserver cette boîte';av.textContent=r?`${B.length} sur ${F}`:'Ta boîte est pleine';$('#bp').textContent=di(PRX[F]);
 const N={};B.forEach(k=>N[SAV[k].n]=(N[SAV[k].n]||0)+1);const L=Object.entries(N).map(([n,q])=>`${q} ${n}`);$('[name="Boîte"]').value=B.length?`${F} biscuits (${di(PRX[F])}) : ${L.join(', ')}${r?`, ${r} au choix de l’équipe`:''}`:'';puces()};
let PLT=[];const puces=()=>{const L=[];if(B.length)L.push(`Boîte de ${F}, ${di(PRX[F])}`);$('.rs').innerHTML=[...L,...PLT].map(x=>`<span>${x}</span>`).join('');$('[name=Plats]').value=PLT.join(', ')};
const vole=(k,i,de0)=>{const c=$$('.bt button')[i],im=c?.firstElementChild;if(!im)return;const q=im.getBoundingClientRect();if(RM||!de0){return}
 im.style.opacity=0;const f=im.cloneNode();f.className='fly';f.style.cssText=`width:${de0.w}px;opacity:1`;document.body.append(f);const h=de0.w*.72;
 gsap.fromTo(f,{x:de0.x-de0.w/2,y:de0.y-h*.6,rotate:0},{x:q.left+q.width/2-de0.w/2,duration:.62,ease:'power1.inOut'});gsap.to(f,{keyframes:{y:[de0.y-h*.6,Math.min(de0.y,q.top)-120,q.top+q.height/2-h*.5]},duration:.62,ease:'sine.inOut'});gsap.to(f,{scale:q.width/de0.w,rotate:18,duration:.62,ease:'power2.in',onComplete(){f.remove();im.style.opacity=1;gsap.fromTo(c,{scale:.9},{scale:1,duration:.3,ease:'back.out(3)'})}})};
let idx=0;const ajoute=()=>{if(B.length>=F){aller();return}const k=sel;let d=null;if(A&&ouvert){const P=A.P[k];const i=[9,10,8,11,5,6,4,7][idx++%8],b=P.B[i];const o=A.ou(k,i),s=cv.getBoundingClientRect();d={x:o.x+s.left,y:o.y+s.top,w:o.w};if(!RM){gsap.killTweensOf(b);b.k=.001;dirty=true;gsap.to(b,{k:1,duration:.45,delay:.75,ease:'back.out(2)',onUpdate:()=>dirty=true})}}B.push(k);dess();vole(k,B.length-1,d)};
const aller=()=>{K.pick('Une boîte de biscuits');K.lenis?K.lenis.scrollTo('#reserver',{offset:-70}):$('#reserver').scrollIntoView()};
$('#aj').onclick=ajoute;bs.forEach((b,i)=>b.onclick=()=>choisir(i));bt.onclick=e=>{const b=e.target.closest('[data-i]');if(b){B.splice(+b.dataset.i,1);dess()}};
$$('.tg button').forEach(b=>b.onclick=()=>{F=+b.dataset.f;$$('.tg button').forEach(x=>x.setAttribute('aria-pressed',x===b));B=B.slice(0,F);dess()});
$('#su').onclick=()=>{if(B.length>=F)B=[];const n=F-B.length;let j=0;const go=()=>{if(j++>=n||B.length>=F)return;let k;do k=Math.random()*SAV.length|0;while(SAV.length>1&&k===B[B.length-1]);choisir(k);ajoute();if(RM)go();else setTimeout(go,170)};go()};
choisir(0);dess();
// ---- micro-ondes
{const I=$$('.hub img'),T=$('.tmr'),nom=$('.pln');let i=0,t=120,vu=false,man=0;const va=d=>{I[i].classList.remove('on');i=(i+d+I.length)%I.length;I[i].classList.add('on');nom.textContent=PLN[i];t=120};$('#sx').onclick=()=>{man=performance.now();va(1)};$('#pv').onclick=()=>{man=performance.now();va(-1)};
 new IntersectionObserver(([e])=>vu=e.isIntersecting,{threshold:.3}).observe($('.four'));
 if(!RM)gsap.ticker.add((_,dt)=>{if(!vu)return;t-=dt/1000*34;if(t<=0){T.textContent='DING';if(t<-26)va(1);return}T.textContent=`${t/60|0}:${String(t%60|0).padStart(2,'0')}`});}
$$('.mn2 button').forEach(b=>b.onclick=()=>{const m=b.dataset.m,o=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',o);PLT=o?[...PLT,m]:PLT.filter(x=>x!==m);puces();if(o&&!B.length)K.pick('Du prêt-à-manger')});
// ---- expérience : le biscuit disparaît, bouchée par bouchée
{const c=$('#cx'),x=c.getContext('2d'),W=c.width,H=c.height,im=new Image(),h=$('.exp .h'),et=$('#et');const BI=[[.93,.36,.19],[.86,.62,.19],[.74,.16,.21],[.66,.82,.2],[.58,.44,.24],[.44,.14,.22],[.4,.78,.21],[.3,.5,.2],[.12,.36,.2],[.13,.68,.22]];
 const M=document.createElement('canvas');M.width=W;M.height=H;const g=M.getContext('2d');let q=-1,X,Y,w,hh;const MI=[];let sd=7;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;for(let i=0;i<70;i++)MI.push([rn(),rn(),rn(),rn()]);
 const dent=(G,cx,cy,r)=>{G.beginPath();for(let a=0;a<=64;a++){const t=a/64*Math.PI*2,k=r*(1+.055*Math.abs(Math.sin(t*5.5)));G.lineTo(cx+Math.cos(t)*k,cy+Math.sin(t)*k*.92)}G.closePath()};
 const trace=p=>{const n=p*BI.length;x.clearRect(0,0,W,H);const t=cl(n/BI.length);
  // ombre
  const rest=1-t;x.save();x.translate(W/2,Y+hh*.95);x.scale(1,.2);const sg=x.createRadialGradient(0,0,10,0,0,w*.6);sg.addColorStop(0,`rgba(60,20,20,${.42*rest})`);sg.addColorStop(1,'rgba(60,20,20,0)');x.fillStyle=sg;x.beginPath();x.arc(0,0,w*.62,0,7);x.fill();x.restore();
  // miettes
  MI.forEach(([a,b,cc,d],i)=>{const o=cl(n*7-i);if(!o)return;const s=5+cc*15;x.fillStyle=['#b3202f','#8a1a26','#7d7544','#d8c9a0','#c22a3a'][i%5];x.globalAlpha=o;x.beginPath();const px=X+a*w,py=Y+hh*(.72+b*.32);x.ellipse(px,py,s*.62,s*.42,d*3,0,7);x.fill()});x.globalAlpha=1;
  g.globalCompositeOperation='source-over';g.clearRect(0,0,W,H);g.drawImage(im,X,Y,w,hh);
  for(let i=0;i<BI.length;i++){const o=cl(n-i);if(!o)break;const[bx,by,br]=BI[i],r=br*w*(.55+.45*Math.min(1,o*2.5)),cx=X+bx*w,cy=Y+by*hh;
   g.globalCompositeOperation='source-atop';dent(g,cx,cy,r+15);g.fillStyle='#8f3a34';g.fill();dent(g,cx+3,cy+3,r+8);g.fillStyle='#a8844f';g.fill()}
  for(let i=0;i<BI.length;i++){const o=cl(n-i);if(!o)break;const[bx,by,br]=BI[i],r=br*w*(.55+.45*Math.min(1,o*2.5));g.globalCompositeOperation='destination-out';dent(g,X+bx*w,Y+by*hh,r);g.fill()}
  x.drawImage(M,0,0)};
 const maj=p=>{const u=cl((p-.08)/.8);if(Math.abs(u-q)<.0005)return;q=u;trace(u);const mn=2+Math.min(5,Math.floor(u*5.001));h.textContent=`14\u00a0h\u00a00${mn}`;et.textContent=u>=.995?'À 14 h 07, il n’était plus là. On recommence quand tu veux.':u>.02?'On observe. On prend des notes. On ne touche à rien.':'On a voulu le vérifier. Un biscuit Kooky a été déposé sur une table à 14 h 02.'};
 im.onload=()=>{w=W*.86;hh=w*im.height/im.width;X=(W-w)/2;Y=(H-hh)/2-20;maj(0);ScrollTrigger.create({trigger:'.exp',start:'top top',end:'bottom bottom',onUpdate:s=>maj(s.progress),onRefresh:s=>maj(s.progress)})};im.src='img/b-tokyo.webp'}
// ---- jeu du contrat (vrai chiffre : 1 567 biscuits pour l'École du Phare)
{const s=$('#gs'),o=$('#go'),r=$('#gr'),f=n=>Math.round(n).toLocaleString('fr-CA').replace(/\s/g,'\u00a0');s.oninput=()=>o.textContent=f(+s.value);$('#gv').onclick=()=>{const v=+s.value,V=1567,e=Math.abs(v-V),u={n:v};const fin=()=>r.textContent=(e===0?'Pile dessus. On t’engage. ':e<=100?'Ouf, c’est proche. ':v<V?'Plus que ça ! ':'Un peu moins, quand même. ')+'C’était 1 567 biscuits : 87 boîtes de 18, plus un. Chaque élève d’une école de Sherbrooke en a reçu un pour la rentrée.';if(RM){o.textContent=f(V);s.value=V;fin()}else gsap.to(u,{n:V,duration:1.1,ease:'power3.inOut',onUpdate(){o.textContent=f(u.n);s.value=u.n},onComplete:fin})}}
$$('[data-pick]').forEach(a=>a.addEventListener('click',()=>K.pick(a.dataset.pick)));
// ---- heures des deux comptoirs
{const z=new Date().toLocaleDateString('en-CA',{timeZone:'America/Toronto'}),vac=z>='2027-01-01'&&z<='2027-01-14';const H={est:{1:[10,16.5],2:[10,16.5],3:[10,17.5],4:[10,19],5:[10,19],6:[10,17]},king:{3:[10,17.5],4:[10,19],5:[10,19],6:[10,17]}},X={'2026-12-30':[10,18],'2026-12-31':[10,16],'2027-01-01':null};
 for(const k in H){const e=$(`[data-h=${k}]`);if(vac){e.textContent='En vacances, de retour en janvier';continue}e.dataset.st='';K.hours(H[k],X);e.removeAttribute('data-st')}
 const j=new Date(z+'T12:00').getDay();$$('.hr tr').forEach(t=>t.classList.toggle('now',(t.dataset.d||'').split(',').includes(''+j)))}
$('#f5').min=new Date().toISOString().slice(0,10);
$('[data-rs]').addEventListener('click',()=>{B=[];PLT=[];$$('.mn2 button').forEach(b=>b.setAttribute('aria-pressed',false));dess()});
// ---- une entrée par section
if(!RM){gsap.from('.hero h1 .l',{xPercent:-112,rotate:-6,transformOrigin:'0 100%',duration:.75,ease:'back.out(1.25)',stagger:.12,delay:.1});gsap.from('.hero .bas',{y:34,opacity:0,duration:.6,delay:.75,ease:'power3.out'})}
gsap.from('.ct',{yPercent:36,rotate:5,ease:'none',scrollTrigger:{trigger:bo,start:'top 85%',end:'top 20%',scrub:.4}});
gsap.from('.four',{rotateX:28,y:90,transformPerspective:900,transformOrigin:'50% 100%',duration:.9,ease:'power3.out',scrollTrigger:{trigger:'.four',start:'top 88%'}});gsap.from('.mn2 li',{x:70,opacity:0,duration:.5,stagger:.06,ease:'power3.out',scrollTrigger:{trigger:'.mn2',start:'top 86%'}});
K.par('.kr .im img',6);gsap.from('.kr h2',{scale:1.5,opacity:0,transformOrigin:'0 50%',duration:.55,ease:'power4.in',scrollTrigger:{trigger:'.kr .t',start:'top 65%'}});
gsap.fromTo('.dev .im img',{scale:1.3},{scale:1,ease:'none',scrollTrigger:{trigger:'.dev .im',start:'top bottom',end:'bottom 60%',scrub:.4}});
K.rise('.his h2',{y:100});gsap.from('.his .hh .im',{rotate:8,y:80,duration:1,ease:'back.out(1.4)',scrollTrigger:{trigger:'.his .hh',start:'top 72%'}});gsap.from('.lig li',{clipPath:'inset(0 100% 0 0)',duration:.8,ease:'power2.inOut',stagger:.18,clearProps:'clipPath',scrollTrigger:{trigger:'.lig',start:'top 85%'}});
gsap.from('.bul p',{scale:0,transformOrigin:i=>i%2?'100% 100%':'0 100%',duration:.45,ease:'back.out(1.7)',stagger:.13,scrollTrigger:{trigger:'.bul',start:'top 80%'}});
{const n=$('.avi .n'),u={v:0};ScrollTrigger.create({trigger:n,start:'top 80%',once:true,onEnter:()=>{if(RM)return;gsap.to(u,{v:4.8,duration:1.3,ease:'power2.out',onUpdate:()=>n.textContent=u.v.toFixed(1).replace('.',',')})}});gsap.from('.avi figure',{y:60,opacity:0,duration:.7,stagger:.14,ease:'power3.out',scrollTrigger:{trigger:'.avi figure',start:'top 85%'}})}
gsap.from('.lieu',{y:i=>i?140:80,duration:.9,ease:'power3.out',stagger:.08,scrollTrigger:{trigger:'.lieux',start:'top 88%'}});gsap.from('.bx',{y:90,rotate:-3,duration:.8,ease:'back.out(1.3)',scrollTrigger:{trigger:'.bx',start:'top 92%'}})}
