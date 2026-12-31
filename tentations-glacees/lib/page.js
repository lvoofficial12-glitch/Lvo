{const de=document.documentElement,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t,es=t=>t*t*(3-2*t),mob=()=>innerWidth<901;
const cv=$('#cv'),sc=$('.sc');K.nav(40);
let A=null,E,C,M,pret=false;const vise={x:innerWidth/2,y:innerHeight*.35},dv={...vise};let ptr=false,secousse=0,ly=scrollY,saut={e:0,c:0,m:0},intro={v:RM?1:0};
// la petite tentation composée par le visiteur
const F={base:'choco',y:2,p:['sourire']},NOM={sourire:'sourire en chocolat blanc',ailes:'moustaches surettes',puffs:'barbe à papa',oreilles:'oreilles de licorne',houppe:'houppe rose',langue:'langue arc-en-ciel'},PART={sourire:['sourire'],ailes:['aileG','aileD'],puffs:['puffG','puffD'],oreilles:['orG','orD'],houppe:['houppe'],langue:['langue']};
const forme=()=>E.forme({y:F.y,p:F.p.flatMap(k=>PART[k])},F.base);
const bond=(o,h=.5,d=.62)=>{if(RM||!A)return;const O=o.o;gsap.killTweensOf(O,'h,sq');gsap.timeline().to(O,{sq:.84,duration:.1,ease:'power2.out'}).to(O,{sq:1.1,duration:.12}).to(O,{h:O.s*h,duration:d*.45,ease:'power2.out'},'<').to(O,{h:0,duration:d*.42,ease:'power2.in'}).to(O,{sq:.86,duration:.08}).to(O,{sq:1,duration:.5,ease:'elastic.out(1.1,.4)'})};
const cligne=o=>gsap.to(o.bl,{v:1,duration:.07,yoyo:true,repeat:1,ease:'power1.in'});
const tick=(t,dt)=>{if(!A)return;const r=sc.getBoundingClientRect();if(r.bottom<0||document.hidden)return;const W=cv.clientWidth,H=cv.clientHeight,m=mob(),top=cv.getBoundingClientRect().top,p=es(cl(-r.top/(innerHeight*.8)));
 const dy=scrollY-ly;ly=scrollY;secousse=secousse*.8+cl(dy*.02,-.8,.8)*.2;
 if(!ptr){vise.x=W*(.5+.42*Math.sin(t*.7));vise.y=H*(.32+.22*Math.sin(t*1.1+1))}
 if(RM&&!ptr){vise.x=W*.5;vise.y=H*(.15+p*.4)}
 dv.x+=(vise.x-dv.x)*Math.min(1,dt/70);dv.y+=(vise.y-top-dv.y)*Math.min(1,dt/70);
 const nx=cl((dv.x/W-.5)*2,-1,1),ny=cl((dv.y/H-.5)*2,-1,1);
 const hb=$('.hero .rowb').getBoundingClientRect().bottom-r.top,dispo=H-Math.min(hb,H*.7)-(m?86:44);const sH=Math.min(dispo/2.92,m?W/4.1:W*(W<1120?.145:.17));const sB=m?Math.min(H*.33/2.8,W*.36):Math.min(H*.74/2.85,W*.16);const i=intro.v,b=(k,a)=>RM?0:Math.sin(t*1.6+k)*a;
 const e=E.o,c=C.o,mo=M.o;const pied=H-(m?84:26);
 e.s=mix(sH*1.06,sB,p);e.x=mix(W*.5,m?W*.5:W*.755,p);e.y=mix(pied,m?Math.min(H*.42,$('.pa').getBoundingClientRect().top-top-4):H*.93,p);e.rx=ny*.13;e.ry=nx*.38+(m?0:-.12*p);e.rz=b(0,.018);
 const ec=m?W*.3:Math.min(sH*2.45,W*.335);c.s=sH*1.02;c.x=mix(W*.5-ec,-W*.3,p);c.y=pied-(m?6:0);c.rx=ny*.12;c.ry=nx*.34+.12;c.rz=b(2,.02)-p*.3;
 mo.s=sH*.98;mo.x=mix(W*.5+ec,W*1.35,p);mo.y=pied-(m?6:0);mo.rx=ny*.12;mo.ry=nx*.34-.12;mo.rz=b(4,.02)+p*.3;
 const n=dt||16,sx=RM?0:secousse;C.maj(n,dv,W,H,sx);M.maj(n,dv,W,H,sx);E.maj(n,dv,W,H,sx);C.g.visible=M.g.visible=p<.995;
 A.lu.value.set(-.35+nx*.6,.55-ny*.5,.7);A.render();if(t>4){lent=lent*.94+dt*.06;if(lent>42&&q0>.6){q0*=.75;lent=20;lay()}}};
let lent=16,q0=1;// appareil lent : image un peu moins fine
const lay=()=>A?.size(cv.clientWidth,cv.clientHeight,Math.min(devicePixelRatio||1,mob()?2:1.75)*q0);addEventListener('resize',lay);
addEventListener('pointermove',e=>{ptr=true;vise.x=e.clientX;vise.y=e.clientY},{passive:true});addEventListener('pointerdown',e=>{ptr=true;vise.x=e.clientX;vise.y=e.clientY;if(e.pointerType!=='mouse')setTimeout(()=>ptr=false,2200)},{passive:true});
const non=e=>{de.classList.add('no3d');self.K3={info:'repli '+e};A=null};
(async()=>{try{if(location.hash==='#sans3d')throw'demandé';A=await MO.monstres(cv,TEX);const N=A.Monstre;C=new N();M=new N();E=new N();C.forme({y:2,p:['aileG','aileD']},'vanille');M.forme({y:1,p:[]},'entier');forme();self.K3={info:'monstres ok',A,E,C,M,F};lay();gsap.ticker.add(tick);
 if(!RM&&scrollY<innerHeight*.4){[C,E,M].forEach((o,i)=>{o.o.h=innerHeight*1.1;gsap.to(o.o,{h:0,duration:.62,delay:.35+[.18,0,.36][i],ease:'power2.in',onComplete(){gsap.timeline().to(o.o,{sq:.74,duration:.09}).to(o.o,{sq:1,duration:.9,ease:'elastic.out(1.2,.35)'});for(const e of o.y)e.v.y=.9}})});setTimeout(()=>[C,E,M].forEach((o,i)=>setTimeout(()=>cligne(o),i*160)),2100)}
 if(!RM)[C,E,M].forEach((o,i)=>{const f=()=>{cligne(o);if(Math.random()<.25)setTimeout(()=>cligne(o),230);setTimeout(f,2600+Math.random()*3800)};setTimeout(f,4200+i*700)});
 setTimeout(()=>{if(A?.bad())non(A.bad())},900);cv.addEventListener('webglcontextlost',e=>{e.preventDefault();non('contexte perdu')})}catch(e){non(e)}})();
sc.addEventListener('click',e=>{if(!A||e.target.closest('button,a'))return;const r=cv.getBoundingClientRect();let b=null,d=1e9;for(const o of[E,C,M]){const x=o.o.x-e.clientX,y=(o.o.y-o.o.s*1.4+r.top)-e.clientY,q=Math.hypot(x,y*.6);if(q<o.o.s*.9&&q<d){d=q;b=o}}if(b){bond(b,.55);cligne(b)}});
if(!RM&&scrollY<innerHeight*.4)gsap.from('.hero h1,.hero small,.hero p,.hero .rowb',{y:26,opacity:0,duration:.6,stagger:.08,ease:'power3.out'});
// ---- composer
const phr=()=>{const l=F.p.map(k=>NOM[k]);return`${F.base==='choco'?'Trempé dans le chocolat':'Vanille'}, ${F.y===1?'un œil':F.y+' yeux'}${l.length?', '+l.join(', '):''}`};let gr0='';
const maj=()=>{$('#nm').textContent=phr();$('.rs').textContent=(gr0?gr0+'. ':'')+phr()+'.';$('[name="Petite tentation"]').value=(gr0?gr0+'. ':'')+phr()};
$$('[data-b]').forEach(b=>b.onclick=()=>{F.base=b.dataset.b;$$('[data-b]').forEach(x=>x.setAttribute('aria-pressed',x===b));if(A){forme();bond(E)}maj()});
$$('[data-y]').forEach(b=>b.onclick=()=>{F.y=+b.dataset.y;$$('[data-y]').forEach(x=>x.setAttribute('aria-pressed',x===b));if(A){forme();cligne(E);bond(E,.22,.45)}maj()});
$$('[data-p]').forEach(b=>b.onclick=()=>{const k=b.dataset.p,i=F.p.indexOf(k);if(i<0){if(k==='langue')F.p=F.p.filter(x=>x!=='sourire');if(k==='sourire')F.p=F.p.filter(x=>x!=='langue');F.p.push(k)}else F.p.splice(i,1);$$('[data-p]').forEach(x=>x.setAttribute('aria-pressed',F.p.includes(x.dataset.p)));if(A){forme();bond(E,.3,.5)}maj()});
$('#ha').onclick=()=>{const a=Object.keys(PART);F.base=Math.random()<.5?'choco':'vanille';F.y=1+(Math.random()*3|0);F.p=a.filter(()=>Math.random()<.45);if(F.p.includes('langue')&&F.p.includes('sourire'))F.p=F.p.filter(x=>x!=='sourire');$$('[data-b]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.b===F.base));$$('[data-y]').forEach(x=>x.setAttribute('aria-pressed',+x.dataset.y===F.y));$$('[data-p]').forEach(x=>x.setAttribute('aria-pressed',F.p.includes(x.dataset.p)));if(A){forme();bond(E,.6)}maj()};
// ---- grandeur
$$('.qt button').forEach(b=>b.onclick=()=>{$$('.qt button').forEach(x=>x.setAttribute('aria-pressed',x===b));gr0='Cornet '+b.dataset.g;$('#gt').textContent=b.dataset.d;maj()});
if(!RM)gsap.from('.qt button',{yPercent:112,duration:.8,stagger:.11,ease:'back.out(1.3)',scrollTrigger:{trigger:'.qt',start:'top 72%'}});
// ---- la parfaite tentation se remplit
{const f=$('.ve .f1'),L=$$('.et li').sort((a,b)=>a.dataset.o-b.dataset.o);const u=p=>{const y=100-p*100;const n=26;let s='';for(let i=0;i<=n;i++){const x=i/n*100;s+=`${x.toFixed(1)}% ${(y+(p>0&&p<1?Math.sin(i*.62+p*16)*1.5:0)).toFixed(2)}%,`}f.style.clipPath=`polygon(${s}100% 100%,0% 100%)`;L.forEach((l,i)=>l.classList.toggle('on',p>(i+.55)/(L.length+.4)))};u(0);
 ScrollTrigger.create({trigger:'.pf',start:'top 45%',end:'bottom 88%',scrub:true,onUpdate:s=>u(s.progress),onRefresh:s=>u(s.progress)})}
// ---- gâteaux
$$('.g3 button').forEach(b=>b.onclick=()=>{$$('.g3 button').forEach(x=>x.setAttribute('aria-pressed',x===b));K.pick('Un gâteau à la crème glacée');$('#f6').value='Gâteau comme sur la photo : '+b.dataset.g.toLowerCase();if(!RM)gsap.fromTo($('img',b),{rotate:-7,scale:.93},{rotate:0,scale:1,duration:.9,ease:'elastic.out(1.1,.4)'})});
gsap.from('.g3 img',{rotate:-70,xPercent:-55,ease:'none',stagger:.04,scrollTrigger:{trigger:'.g3',start:'top bottom',end:'top 32%',scrub:.5}});
K.par('.na .im img',5);
// ---- colonnes à vitesses différentes
$$('.cl>div').forEach((c,i)=>{if(mob())return;gsap.fromTo(c,{y:[60,-30,110][i]},{y:[-60,50,-70][i],ease:'none',scrollTrigger:{trigger:'.cl',start:'top bottom',end:'bottom top',scrub:.5}})});
if(!RM){K.rise('.pt h2,.gx h2,.sv h2,.re h2,.an h2,.gd h2',{y:80,r:8});gsap.from('.eqn b,.eqn i',{scale:0,duration:.6,stagger:.09,ease:'back.out(2)',scrollTrigger:{trigger:'.eqn',start:'top 78%'}});gsap.from('.mz figure',{y:80,opacity:0,duration:.7,stagger:.08,ease:'power3.out',scrollTrigger:{trigger:'.mz',start:'top 82%'}});gsap.from('.an li',{x:-70,opacity:0,duration:.7,stagger:.09,ease:'power3.out',scrollTrigger:{trigger:'.an ol',start:'top 80%'}})}
// ---- compte à rebours et mois courant
{const p=new Date(new Date().toLocaleString('en-US',{timeZone:'America/Toronto'})),o=new Date(2027,1,1),j=Math.ceil((o-new Date(p.getFullYear(),p.getMonth(),p.getDate()))/864e5);$('#cr').textContent=j>1?`On rouvre le 1er février, dans ${j} jours.`:j===1?'On rouvre demain !':'C’est ouvert.';const m=p.getMonth()+1;const l=[...$$('.an li')],x=l.find(e=>e.dataset.m.split(',').includes(String(m)))||l[0];x.classList.add('no')}
maj();$$('[data-st]').forEach(e=>e.textContent=e.textContent.replace('le 1 ','le 1er '))}
