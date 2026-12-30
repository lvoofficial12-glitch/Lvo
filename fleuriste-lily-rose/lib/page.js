{const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t,es=t=>t*t*(3-2*t),de=document.documentElement,mob=()=>innerWidth<901;
const cv=$('#cv'),sc=$('.sc'),R1=$('.a1'),R2=$('.a2'),ca=$('.ca'),ms=$('#ms'),sg=$('#de'),ap=$('#ap');
const nav=()=>{$('.nv').classList.toggle('pl',scrollY>sc.offsetHeight-90);$('.nv').classList.toggle('sf',scrollY>30)};addEventListener('scroll',nav,{passive:true});nav();
let A=null,dirty=true;
// ---- la carte, écrite à la main
const pap=(x,W,H)=>{x.fillStyle='#fffdfb';x.fillRect(0,0,W,H);const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(120,50,80,.07)');x.fillStyle=g;x.fillRect(0,0,W,H);x.fillStyle='#4b0822';x.font='600 25px Is';x.textAlign='center';x.fillText('Fleuriste Déco Lily Rose',W/2,H-42)};
const lignes=(x,t,w)=>{const L=[];t.split('\n').forEach(p=>{let l='';p.split(' ').forEach(m=>{const e=l?l+' '+m:m;if(x.measureText(e).width>w&&l){L.push(l);l=m}else l=e});L.push(l)});return L};
const revele=(x,T,p)=>{const tot=T.reduce((a,t)=>a+t.w,0);let r=p*tot;T.forEach(t=>{const k=cl(r/t.w);r-=t.w;if(k<=0)return;x.save();x.beginPath();x.rect(t.x-60,t.y-t.s*1.6,60+(t.w+70)*k,t.s*2.8);x.clip();x.font=t.f;x.fillStyle=t.c;x.textAlign='left';x.fillText(t.t,t.x,t.y);x.restore()})};
const encre='#a30f49';
const signe=(x,nom,p)=>{const W=1080,H=700;pap(x,W,H);const T=[];x.font='92px Ny';let w=x.measureText('Signé').width;T.push({t:'Signé',x:(W-w)/2-190,y:210,s:92,w,f:'92px Ny',c:'#3a0a1d'});let s=250;x.font=s+'px Ha';w=x.measureText(nom).width;if(w>900){s*=900/w;x.font=s+'px Ha';w=x.measureText(nom).width}T.push({t:nom,x:(W-w)/2,y:455,s,w,f:s+'px Ha',c:encre});revele(x,T,p)};
const mot=(x,m,n,p)=>{const W=1080,H=700;pap(x,W,H);const T=[];if(!m&&!n){m='Votre mot ici'}let s=112,L;do{x.font=s+'px Ny';L=lignes(x,m||' ',900);s-=6}while((L.length*s*1.32>(n?370:470)||L.some(l=>x.measureText(l).width>920))&&s>38);s+=6;const lh=s*1.32,h=L.length*lh;let y=(n?300:340)-h/2+lh*.72;L.forEach(l=>{const w=x.measureText(l).width;T.push({t:l,x:(W-w)/2,y,s,w:Math.max(w,1),f:s+'px Ny',c:ms.value||p<1?'#3a0a1d':'#b79aa6'});y+=lh});
 if(n){let z=104;x.font=z+'px Ny';let w=x.measureText(n).width;if(w>640){z*=640/w;x.font=z+'px Ny';w=x.measureText(n).width}T.push({t:n,x:W-90-w,y:578,s:z,w,f:z+'px Ny',c:encre})}revele(x,T,p)};
let vue='signe',ec={p:0},tE=null;
const dess=()=>{if(A){const x=A.cc.getContext('2d');vue==='signe'?signe(x,'Manon',ec.p):mot(x,ms.value.trim(),sg.value.trim(),ec.p);A.maj();dirty=true}mot(ap.getContext('2d'),ms.value.trim(),sg.value.trim(),1)};
const ecrire=(d=1.5)=>{tE?.kill();if(RM){ec.p=1;dess();return}ec.p=0;tE=gsap.to(ec,{p:1,duration:d,ease:'power1.inOut',onUpdate:dess})};
// ---- la fleur
let kf='pivoine',occ='',next=null,busy=false;const by=k=>FL.find(f=>f.k===k);
const teinte=k=>{const f=by(k);sc.style.setProperty('--f',f.f);sc.style.setProperty('--fi',f.i);$('.nv').style.setProperty('--f',f.f);$('.nv').style.setProperty('--fi',f.i);$$('.fl button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));$('#fn').textContent=f.n;$$('.sc .fbk').forEach(i=>i.src=`img/f-${k}.webp`)};
const joue=async()=>{if(busy||!next||!A)return;const k=next;next=null;busy=true;try{await A.vers(k)}catch{busy=false;return}A.U.t.value=0;gsap.to(A.U.t,{value:1,duration:RM?.01:1.15,ease:'power2.inOut',onUpdate:()=>dirty=true,onComplete(){busy=false;joue()}})};
const fleurir=k=>{if(k===kf)return;kf=k;teinte(k);next=k;joue();champs()};
$$('.fl button').forEach(b=>b.onclick=()=>fleurir(b.dataset.k));teinte(kf);
const champs=()=>{const m=ms.value.trim(),n=sg.value.trim();$('[name=Carte]').value=m||n?`« ${m} »${n?' Signé '+n:''}${occ?` (${occ})`:''}`:'';$('[name=Fleurs]').value=by(kf).n;$('.rs').innerHTML='';const p=document.createElement('span');p.textContent=`Fleurs : ${by(kf).n}`;$('.rs').append(p);if(occ){const q=document.createElement('span');q.textContent=occ;$('.rs').append(q)}};
$$('.oc button').forEach(b=>b.onclick=()=>{occ=b.dataset.o;$$('.oc button').forEach(x=>x.setAttribute('aria-pressed',x===b));const[t,k]=OC[occ];if(!ms.value.trim()||Object.values(OC).some(o=>o[0]===ms.value.trim()))ms.value=t;vue='mot';sortir();fleurir(k);ecrire(1.7);champs()});
[ms,sg].forEach(i=>i.addEventListener('input',()=>{vue='mot';tE?.kill();ec.p=1;sortir();dess();champs()}));
// ---- position de la carte : devant (1) ou glissée entre les pétales (0)
const P={av:0,o:0,y:0,sw:1};let glisse=false;const gl=$('#gl');
const sortir=()=>{if(!glisse)return;glisse=false;gl.textContent='Glisser la carte dans les fleurs';gsap.to(P,{sw:1,duration:RM?.01:.6,ease:'power3.out',onUpdate:()=>dirty=true})};
gl.onclick=()=>{if(glisse){K.pick(occ==='Sympathies'?'Des fleurs de sympathie':'Un bouquet');K.lenis?K.lenis.scrollTo('#commander',{offset:-60}):$('#commander').scrollIntoView();return}
 glisse=true;gl.textContent='Commander avec cette carte';champs();gsap.to(P,{sw:0,duration:RM?.01:1.2,ease:'power2.inOut',onUpdate:()=>dirty=true})};
let mx=0,my=0,tx=0,ty=0,lp=-1,ls=0,vie=0;
const tick=(t,dt)=>{if(!A)return;const s0=sc.getBoundingClientRect();if(s0.bottom<0)return;const s=cv.getBoundingClientRect(),a=R1.getBoundingClientRect(),b=R2.getBoundingClientRect(),y=-s0.top,end=ca.offsetTop,p=es(cl((y-end*.06)/(end*.8)));
 const k=Math.min(1,dt/220);if(!RM&&!matchMedia('(hover:hover)').matches){tx=Math.sin(t*.55)*.55;ty=Math.cos(t*.43)*.4}
 mx+=(tx-mx)*k;my+=(ty-my)*k;const mv=Math.abs(tx-mx)+Math.abs(ty-my)>.004;if(!dirty&&!mv&&p===lp&&ls===s.top)return;lp=p;ls=s.top;dirty=false;
 if(p>.45&&vue==='signe'){vue='mot';ec.p=1;dess()}else if(p<.12&&vue==='mot'&&!ms.value&&!sg.value){vue='signe';ec.p=1;dess()}
 const m=mob(),h1={x:a.left+a.width/2,y:a.top+a.height/2,w:a.width,h:a.height},h2={x:b.left+b.width/2,y:b.top+b.height/2,w:b.width,h:b.height},r={};for(const q in h1)r[q]=mix(h1[q],h2[q],p);r.y-=s.top;
 const w1=m?Math.min(a.width*.62,280):Math.min(a.width*.5,390),w2=m?b.width*.76:Math.min(b.width*.8,520);
 const d=P.sw;const c1={x:m?h1.x-h1.w*.12:h1.x-h1.w*.36,y:h1.y+h1.h*(m?.2:.17)+P.y,w:w1,z:.62,rz:.1},c2={x:h2.x-(m?0:h2.w*mix(.02,.16,d)),y:h2.y+h2.h*mix(-.12,m?.17:.2,d),w:w2*mix(.78,1,d),z:mix(.78,1.35,d),rz:mix(.1,-.045,d)};
 A.place(r,{x:mix(c1.x,c2.x,p),y:mix(c1.y,c2.y,p)-s.top,w:mix(c1.w,c2.w,p),z:mix(c1.z,c2.z,p)+Math.sin(p*Math.PI)*.5,rz:mix(c1.rz,c2.rz,p),ry:Math.sin(p*Math.PI)*.35,rx:mix(.12,mix(.62,0,d),p),o:P.o},mx,my,mix(m?28:0,m?22:28,p));A.render()};
self.K3={info:'…'};const non=e=>{de.classList.add('no3d');self.K3={info:'repli '+e};A=null};
const lay=()=>{A?.size(cv.clientWidth,cv.clientHeight,Math.min(devicePixelRatio||1,mob()?2:1.6));dirty=true};addEventListener('resize',lay);
(async()=>{await Promise.all(['Ny','Ha','Ba'].map(f=>document.fonts.load(`40px ${f}`)).concat(document.fonts.load('600 20px Is'))).catch(()=>{});try{if(location.hash==='#sans3d')throw 'demandé';A=await fleur(cv,TEX,kf);lay();
 A.U.t.value=1;gsap.ticker.add(tick);
 if(RM||scrollY>innerHeight*.5){P.o=1;ec.p=1;dess()}else{A.U.g.value=0;dess();gsap.to(A.U.g,{value:1,duration:1.7,ease:'power3.out',delay:.15,onUpdate:()=>dirty=true});P.y=-innerHeight*.8;P.o=1;gsap.to(P,{y:0,duration:1.1,delay:.75,ease:'back.out(1.1)',onUpdate:()=>dirty=true});gsap.delayedCall(1.6,()=>vue==='signe'?ecrire(1.5):0)}
 dirty=true;requestAnimationFrame(()=>{if(A?.bad)non(A.bad)});self.K3={info:'fleur ok',A,P};
 if(matchMedia('(hover:hover)').matches)addEventListener('pointermove',e=>{tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1},{passive:true});
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();non('contexte perdu')});setTimeout(()=>['rouge','dahlia','rose','lys','tulipe','soleil'].reduce((q,k)=>q.then(()=>A?.charge(k)),Promise.resolve()),3500);
}catch(e){non(e)}dess()})();
// compte à rebours de la Saint-Valentin
{const n=new Date(),v=new Date(n.getFullYear(),1,14);if(v<n)v.setFullYear(v.getFullYear()+1);const j=Math.ceil((v-n)/864e5),b=$('[data-o="Saint-Valentin"]');if(j<75&&b)b.textContent=`Saint-Valentin, dans ${j} jours`}
if(mob())gsap.to('.hero .tx',{autoAlpha:0,ease:'none',scrollTrigger:{trigger:'.hero',start:'8% top',end:'34% top',scrub:true}});
if(!RM){gsap.from('.hero h1 .g',{yPercent:45,opacity:0,duration:.8,stagger:.13,ease:'power3.out',delay:.1});gsap.from('.hero h1 small,.hero p,.hero .rowb,.hero .sv0',{opacity:0,y:18,duration:.6,stagger:.08,delay:.55,ease:'power2.out'})}
// ---- damier du plancher de la boutique qui se retire
$$('[data-dm]').forEach(e=>{const d=$('.dm',e),C=mob()?4:8,L=mob()?7:5;d.innerHTML=Array.from({length:C*L},(_,i)=>`<i class="${((i%C)+(i/C|0))%2?'n':''}"></i>`).join('');gsap.fromTo([...d.children].filter(i=>!i.className),{scale:1.01},{scale:0,stagger:{amount:.6,from:'start'},ease:'power1.in',scrollTrigger:{trigger:e,start:'top 72%',end:'top 18%',scrub:.4}});gsap.fromTo(d.querySelectorAll('.n'),{scale:1.01},{scale:0,stagger:{amount:.6,from:'end'},ease:'power1.in',scrollTrigger:{trigger:e,start:'top 48%',end:'top 0%',scrub:.4}})});
// signatures qui s'écrivent
$$('[data-sg]').forEach(b=>gsap.fromTo(b,{clipPath:'inset(-10% 100% -10% 0)'},{clipPath:'inset(-10% -4% -10% 0)',ease:'none',scrollTrigger:{trigger:b.closest('.sg'),start:'top 30%',end:'top -12%',scrub:.5}}));
gsap.from('.tr .rg button',{rotate:i=>[-9,5,-6][i],y:70,duration:.8,stagger:.1,ease:'back.out(1.5)',scrollTrigger:{trigger:'.tr .rg',start:'top 88%'}});
$$('.li li').forEach(l=>{gsap.from($('.ph2',l),{clipPath:'inset(0 100% 0 0 round 14px)',duration:.8,ease:'power3.inOut',scrollTrigger:{trigger:l,start:'top 90%'}});gsap.from($('h3',l),{x:-40,opacity:0,duration:.6,delay:.15,ease:'power3.out',scrollTrigger:{trigger:l,start:'top 90%'}})});
// ---- l'année en damier
{const c=$('.cal'),IM=['rose','tulipe','dahlia','soleil','pivoine','lys','rouge'];c.innerHTML=Array.from({length:52},(_,i)=>{const k=i<6?'rouge':i<13?'rose':i<21?'tulipe':i<27?'pivoine':i<35?'soleil':i<43?'dahlia':'lys';return`<span><img src="img/t-${k}.webp" alt="" loading="lazy"></span>`}).join('');const S=[...c.children],b=$$('.rt button'),N={1:[52,'Chaque semaine'],2:[26,'Aux deux semaines'],4:[12,'Chaque mois']};let cur=2,vu=false;const pose=()=>{const n=N[cur][0],on=new Set(Array.from({length:n},(_,i)=>Math.floor(i*52/n)));S.forEach((s,i)=>{$('img',s).style.transitionDelay=RM?'0s':(i*14)+'ms';s.classList.toggle('f',vu&&on.has(i))});$('#cn').textContent=`${n} bouquets par année`};
 b.forEach(x=>x.onclick=()=>{cur=+x.dataset.n;vu=true;b.forEach(y=>y.setAttribute('aria-pressed',y===x));pose()});pose();ScrollTrigger.create({trigger:c,start:'top 80%',once:true,onEnter:()=>{vu=true;pose()}});
 $('#abo').onclick=()=>{K.pick('Un abonnement');const t=$('#f6');if(!t.value)t.value=`Abonnement : ${N[cur][1].toLowerCase()}`}}
gsap.from('.gal button',{x:220,duration:1.1,stagger:.07,ease:'power3.out',scrollTrigger:{trigger:'.gal',start:'top 85%'}});$$('.fle button').forEach(b=>b.onclick=()=>$('.gal').scrollBy({left:b.dataset.g*innerWidth*.6,behavior:RM?'auto':'smooth'}));
K.words('.ma h2',.25);
gsap.fromTo('.sy .im img',{scale:1.18},{scale:1,ease:'none',scrollTrigger:{trigger:'.sy',start:'top bottom',end:'bottom bottom',scrub:.6}});
gsap.from('.bq figure',{clipPath:'circle(0% at 50% 50%)',duration:.9,stagger:.09,ease:'power3.inOut',scrollTrigger:{trigger:'.bq .g',start:'top 78%'}});
gsap.from('.hi h2 span',{xPercent:i=>i?14:-14,opacity:.1,ease:'none',scrollTrigger:{trigger:'.hi h2',start:'top 95%',end:'top 45%',scrub:.4}});K.cas('.hi .c');gsap.fromTo('.hi .im img',{yPercent:30,scale:1.1},{yPercent:0,scale:1,ease:'none',scrollTrigger:{trigger:'.hi .im',start:'top bottom',end:'bottom bottom',scrub:.3}});
gsap.from('.car figure',{y:120,rotate:i=>[-7,5,-4,8][i%4],duration:.9,stagger:.08,ease:'back.out(1.3)',scrollTrigger:{trigger:'.car',start:'top 88%'}});gsap.from('.av2 .n b',{yPercent:40,scaleY:.5,transformOrigin:'50% 100%',duration:.8,ease:'back.out(1.6)',scrollTrigger:{trigger:'.av2',start:'top 70%'}});
gsap.from('.ap',{rotate:14,y:60,duration:.9,ease:'back.out(1.4)',scrollTrigger:{trigger:'.ap',start:'top 90%'}});
$$('[data-pick]').forEach(a=>a.addEventListener('click',()=>K.pick(a.dataset.pick)));
K.hours({0:[10,16],1:[9,18],2:[9,18],3:[9,18],4:[9,19],5:[9,19],6:[9.5,17]});
$('#f5').min=new Date().toLocaleDateString('en-CA');champs();
$('[data-rs]').addEventListener('click',()=>{ms.value=sg.value='';occ='';$$('.oc button').forEach(b=>b.setAttribute('aria-pressed',false));dess();champs()})}
