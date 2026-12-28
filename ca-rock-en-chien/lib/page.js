{K.nav(40);
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t,es=t=>t*t*(3-2*t),de=document.documentElement,mob=()=>innerWidth<901;
let A=null,dirty=true;const cv=$('#cv'),R1=$('.a1'),R2=$('.a2'),sc=$('.sc'),vo=$('.vo'),vol=$('#vol'),lb=$('#lb'),msg=$('#msg');
// ---- volume et poids du poil
const M=['À zéro, il garde tout. Et votre divan aussi.','Tout doux : on commence par l’apprivoiser.','Ça décolle. Le sous-poil sort en premier.','Là, ça revole. Bain, séchoir, brosse : c’est le soin de mue.','Oui, ça monte à 11.'];
let full=false;const say=()=>{const v=+vol.value;$('#vo').textContent=v;vol.style.setProperty('--v',v/11*100+'%');if(!full)msg.textContent=M[v===0?0:v<4?1:v<7?2:v<11?3:4]};
vol.oninput=()=>{say();if(full&&+vol.value>0){A?.empty();full=false;lb.textContent='0,0';say()}};say();
// ---- place du chien
const lay=()=>{const D=Math.min(devicePixelRatio||1,mob()?2:1.5);A?.size(cv.clientWidth,cv.clientHeight,D);dirty=true};let seen=false;
const tick=(t,dt)=>{if(!A)return;const r=sc.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const s=cv.getBoundingClientRect(),a=R1.getBoundingClientRect(),b=R2.getBoundingClientRect(),y=-r.top,end=vo.offsetTop,p=es(cl((y-end*.05)/(end*.85)));
 const x=mix(a.left+a.width/2,b.left+b.width/2,p),f=mix(a.bottom,b.bottom,p)-s.top,h=mix(a.height,b.height,p);
 const inV=p>.86;if(inV&&!seen)seen=true;A.S.vol+=((inV?+vol.value:.6)-A.S.vol)*Math.min(1,dt/160);if(RM&&!inV)A.S.vol=0;
 const T=performance.now()/1000,g=RM?0:1,beat=Math.sin(T*3.1);A.U.jaw.value=A.J.k*(.5+.5*Math.sin(T*6.2+Math.sin(T*1.7)))*g;A.U.tilt.value=(beat*.022+Math.sin(T*1.3)*.012)*g*A.J.k;
 A.S.y=mix(.74,.52+.2*Math.sin(T*.55)*g,p);A.S.x=mix(.03,.12,p);A.place(x,f,h);A.render(Math.min(.04,dt/1000))};
self.K3={info:'…'};const non=e=>{de.classList.add('no3d');self.K3={info:'repli '+e};A=null};
(async()=>{try{if(location.hash==='#sans3d')throw 'demandé';A=await rock(cv,TEX);A.J={k:0};lay();A.place(500,500,400);A.render(0);if(A.bad)throw A.bad;self.K3={info:'rock ok',A};
 A.land=n=>{const k=n/A.MAX*5;lb.textContent=Math.min(5,k).toFixed(1).replace('.',',');if(n>=A.MAX&&!full){full=true;msg.textContent='5 livres. C’est ce qu’Audrey Eve a estimé pour ses deux chiens, en septembre. Bougez le volume pour recommencer.'}};
 if(RM||scrollY>innerHeight*.5){A.U.on.value=1;A.J.k=1}else gsap.timeline().to(A.U.on,{value:.5,duration:.07},.25).to(A.U.on,{value:.05,duration:.09}).to(A.U.on,{value:.8,duration:.08},'+=.12').to(A.U.on,{value:.25,duration:.08}).to(A.U.on,{value:1,duration:.5}).to(A.J,{k:1,duration:.5},1.05).add(()=>{if(scrollY<innerHeight*.5)A.burst(mob()?120:180,1.7)},1.15);
 gsap.ticker.add(tick);
 if(matchMedia('(hover:hover)').matches&&!RM){const q=gsap.quickTo(A.S,'ry',{duration:.8});addEventListener('pointermove',e=>q((e.clientX/innerWidth-.5)*.22),{passive:true})}
 sc.addEventListener('click',e=>{if(e.target.closest('button,a,label,input,.pn'))return;A.burst(60,1.3)});
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();non('contexte perdu')});
}catch(e){non(e)}})();
addEventListener('resize',lay);
// ---- setlist
const pb=$$('.pbs button'),son=$('.son'),aj=$('.aj'),nom=$('#nom'),aff=$('.aff .nom'),f1=$('#f1');let L=[];
const wish=()=>{son.innerHTML=L.map(i=>`<li>${SOINS[i]}<button type="button" data-i="${i}" aria-label="Retirer : ${SOINS[i]}">×</button></li>`).join('')||'<li>Rien pour l’instant</li>';aj.innerHTML=SOINS.map((s,i)=>L.includes(i)?'':`<button type="button" data-i="${i}">+ ${s}</button>`).join('');$('.rs').innerHTML=L.map(i=>`<span>${SOINS[i]}</span>`).join('');$('[name=Setlist]').value=L.map(i=>SOINS[i]).join(', ');dirty=true};
const mk=()=>{L=[...new Set(pb.filter(b=>b.getAttribute('aria-pressed')==='true').flatMap(b=>b.dataset.s.split(',').map(Number)))];wish()};
pb.forEach(b=>b.onclick=()=>{b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');mk();if(!RM)gsap.from('.son li',{x:26,opacity:0,duration:.35,stagger:.04,ease:'power2.out'})});
son.onclick=e=>{const b=e.target.closest('button');if(b){L=L.filter(i=>i!==+b.dataset.i);wish()}};aj.onclick=e=>{const b=e.target.closest('button');if(b){L.push(+b.dataset.i);wish()}};mk();
const fit=()=>{const w=$('.aff').clientWidth-2*parseFloat(getComputedStyle($('.aff')).paddingLeft);aff.style.fontSize='';aff.style.display='inline-block';const k=w/aff.offsetWidth;const f=parseFloat(getComputedStyle(aff).fontSize);aff.style.fontSize=Math.max(30,Math.min(mob()?92:130,f*k*.97))+'px'};
nom.oninput=()=>{aff.textContent=nom.value.trim()||'Votre vedette';f1.value=nom.value.trim();fit();if(!RM)gsap.fromTo(aff,{opacity:.25},{opacity:1,duration:.4,ease:'rough({strength:3,points:8})'in gsap?'none':'steps(4)'})};document.fonts.ready.then(fit);addEventListener('resize',fit);
f1.addEventListener('input',()=>{nom.value=f1.value.slice(0,14);aff.textContent=f1.value.trim()||'Votre vedette';fit()});
$('[data-rs]').addEventListener('click',()=>{nom.value='';aff.textContent='Votre vedette';fit();mk()});
// ---- rail
{const r=$('.rail'),b=$$('.fl button'),st=d=>r.scrollBy({left:d*r.firstElementChild.offsetWidth+16*d,behavior:'smooth'});b[0].onclick=()=>st(-1);b[1].onclick=()=>st(1);r.onkeydown=e=>{if(e.key==='ArrowRight'){e.preventDefault();st(1)}if(e.key==='ArrowLeft'){e.preventDefault();st(-1)}}}
// ---- une entrée par section
const flick=(s,o={})=>gsap.fromTo(s,{opacity:0},{keyframes:{opacity:[0,.9,.1,.7,.2,1]},duration:.75,ease:'none',...o});
if(!RM){flick($$('.hero h1 span')[0],{delay:.15});flick($$('.hero h1 span').slice(1),{delay:.75,stagger:.16});gsap.from('.hero .bas',{y:30,opacity:0,duration:.7,delay:.9,ease:'power3.out'})}
gsap.from('.vo .pn',{xPercent:24,opacity:0,ease:'none',scrollTrigger:{trigger:vo,start:'top 80%',end:'top 25%',scrub:.4}});
K.par('.tas .im img',6);gsap.from('.tas h2',{rotate:-5,yPercent:50,transformOrigin:'0 100%',duration:.8,ease:'back.out(1.8)',scrollTrigger:{trigger:'.tas h2',start:'top 88%'}});
K.rise('.set h2');gsap.from('.aff',{rotate:7,y:120,duration:1,ease:'back.out(1.3)',scrollTrigger:{trigger:'.aff',start:'top 92%'}});
flick('.ava h2',{scrollTrigger:{trigger:'.ava h2',start:'top 85%'}});gsap.from('.rail',{x:260,duration:1.1,ease:'power3.out',clearProps:'transform',scrollTrigger:{trigger:'.rail',start:'top 90%'}});
{const d=$$('.mur>div'),o=()=>innerWidth;gsap.fromTo(d[0],{x:()=>0},{x:()=>-(d[0].scrollWidth-o()),ease:'none',scrollTrigger:{trigger:'.ved',start:'top bottom',end:'bottom top',scrub:.5,invalidateOnRefresh:true}});gsap.fromTo(d[1],{x:()=>-(d[1].scrollWidth-o())},{x:0,ease:'none',scrollTrigger:{trigger:'.ved',start:'top bottom',end:'bottom top',scrub:.5,invalidateOnRefresh:true}})}
K.rise('.ved h2');$$('.avi blockquote').forEach(e=>flick(e,{scrollTrigger:{trigger:e,start:'top 80%'}}));
gsap.from('.der li i',{scale:0,rotate:-120,duration:.7,ease:'back.out(2)',stagger:.12,scrollTrigger:{trigger:'.der ol',start:'top 85%'}});K.cas('.der .w>div:last-child',{y:24});
flick('.cou h2',{scrollTrigger:{trigger:'.cou h2',start:'top 85%'}});gsap.from('.bx',{y:90,duration:.9,ease:'power3.out',scrollTrigger:{trigger:'.bx',start:'top 95%'}})}
