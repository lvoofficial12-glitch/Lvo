/* LVO · passages et animations des sites de démonstration. Chaque passage entre deux sections a la forme du métier (data-m), la page défile normalement. */
/* se charge avant a.js : il attend que le moteur soit prêt, puis s'ajoute */
{const M=document.currentScript.dataset.m||'vague';let a;Object.defineProperty(self,'A',{configurable:true,get:()=>a,set:v=>{a=v;let i;Object.defineProperty(v,'init',{get:()=>()=>{i();try{if(!v.red)PLUS(v,M)}catch(e){console.error(e)}},set:f=>{i=f}})}})}
const PLUS=(A,M)=>{'use strict';const {$,$$,gsap,ST,small,fine}=A,D=document,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ez=t=>t*t*(3-2*t),out=t=>1-Math.pow(1-t,3),h1=n=>{const x=Math.sin(n*127.1+11.3)*43758.5453;return x-Math.floor(x)},f=n=>n.toFixed(1);
const st=D.createElement('style');st.textContent=`.tz{position:relative;height:0;z-index:6;pointer-events:none}.tz svg{position:absolute;left:0;bottom:-1px;width:100%;overflow:visible;display:block}.tz>i{position:absolute;left:0;top:0;width:100%;height:70vh;z-index:0}
.ouvre{z-index:1}.ot .ph img{opacity:1!important;scale:1.16;clip-path:inset(0 0 0 100%);z-index:1;transition:clip-path 0s .85s,scale 0s .85s}.ot .ph img.on{scale:1;clip-path:inset(0 0 0 0);z-index:2;transition:clip-path .85s cubic-bezier(.7,0,.2,1),scale 1.4s cubic-bezier(.2,.8,.2,1)}
.ft .gr{overflow:clip;overflow-clip-margin:.12em}.lui{position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity .5s;background:radial-gradient(560px circle at var(--px,50%) var(--py,50%),color-mix(in srgb,var(--al) 13%,transparent),transparent 72%)}.s:hover>.lui{opacity:1}.s>.w{position:relative}`;D.head.append(st);
/* une forme par métier : tracé de la section qui arrive, p = 0 à 1, e = hauteur du moment */
const col=(n,W,H,y,r=0)=>{let d='';const w=W/n;for(let i=0;i<n;i++){const v=y(i/(n-1||1),i);if(v<=.2)continue;const x=i*w,R=Math.min(r,w/2,v);d+=`M${f(x-.4)} ${f(H+2)}V${f(H-v+R)}`+(R?`Q${f(x)} ${f(H-v)} ${f(x+R)} ${f(H-v)}H${f(x+w-R)}Q${f(x+w)} ${f(H-v)} ${f(x+w)} ${f(H-v+R)}`:`H${f(x+w+.4)}`)+`V${f(H+2)}Z`}return d},
ligne=(W,H,y,n=48)=>{let d=`M0 ${H+2}`;for(let i=0;i<=n;i++)d+=`L${f(W*i/n)} ${f(H-Math.max(0,y(i/n)))}`;return d+`L${W} ${H+2}Z`},
grille=(W,H,k,cw,ch,p,dec,j)=>{let d='';const R=Math.round(H*k/ch),C=Math.ceil(W/cw)+1;for(let r=0;r<R;r++)for(let c=0;c<C;c++){const o=(r+h1(c*3.7+r*9.1)*1.5+(dec?c/C:0))/(R+2.2),t=cl((p-o*.62)/.2);if(t<=0)continue;const g=j*(1-cl((p-.72)/.2)),s=out(t),x=c*cw-(dec&&r%2?cw/2:0),y=H-(r+1)*ch-(1-s)*46;d+=`M${f(x+g)} ${f(y+g)}h${f(cw-2*g+.5)}v${f(ch-2*g+.5)}h${f(-(cw-2*g+.5))}Z`}return d};
const F={
 vague:(p,e,t,W,H)=>ligne(W,H,x=>e*H*(.46+.24*Math.sin(x*7+t*1.5)+.13*Math.sin(x*15-t*2.1)+.09*Math.sin(x*27+t*2.8))),
 vapeur:(p,e,t,W,H)=>ligne(W,H,x=>e*H*(.4+.34*Math.sin(x*4.2+t*.7)*Math.sin(x*2.1-t*.4)+.12*Math.sin(x*11+t*.9))),
 pate:(p,e,t,W,H)=>{let d='';const n=small?5:9;for(let i=-1;i<=n;i++){const r=W/n*(.62+.42*h1(i+4)),x=(i+.5)*W/n,q=e*(.5+.5*h1(i*2.3+1))*(1+.03*Math.sin(t*2+i));d+=`M${f(x-r)} ${H+2}C${f(x-r)} ${f(H-r*1.15*q)} ${f(x+r)} ${f(H-r*1.15*q)} ${f(x+r)} ${H+2}Z`}return d+`M0 ${H+2}V${f(H-e*H*.12)}H${W}V${H+2}Z`},
 planches:(p,e,t,W,H)=>col(small?7:14,W,H,(u,i)=>e*H*(.35+.6*h1(i*5.1))),
 marches:(p,e,t,W,H)=>col(small?6:11,W,H,u=>e*H*.95*(1-u)),
 tole:(p,e,t,W,H)=>{let d='';const n=small?9:18,w=W/n;for(let i=0;i<n;i++){const v=e*H*(.42+.4*Math.abs(((i/n*2+.25)%1)*2-1));d+=`M${f(i*w-.4)} ${H+2}V${f(H-v+w*.34)}L${f((i+.5)*w)} ${f(H-v)}L${f((i+1)*w+.4)} ${f(H-v+w*.34)}V${H+2}Z`}return d},
 briques:(p,e,t,W,H)=>p<=0?'':grille(W,H,.86,small?74:128,small?30:44,p,1,2.5),
 paves:(p,e,t,W,H)=>p<=0?'':grille(W,H,.84,small?46:70,small?46:70,p,0,2),
 pixels:(p,e,t,W,H)=>p<=0?'':grille(W,H,.8,small?22:30,small?22:30,p,0,1),
 porte:(p,e,t,W,H)=>{let d='';const n=6,h=H*.84/n;for(let i=0;i<n;i++){const q=out(cl((p-i*.085)/.3)),g=(1-cl((p-.66)/.24))*h*.42;if(q<=0)continue;const y=H-(i+1)*h*q;d+=`M0 ${f(y+g)}H${W}V${f(y+h+1)}H0Z`}return d},
 herbe:(p,e,t,W,H)=>{let d=`M0 ${H+2}V${f(H-e*H*.16)}H${W}V${H+2}Z`;const n=small?46:110,w=W/n;for(let i=0;i<=n;i++){const v=e*H*(.2+.72*Math.pow(h1(i*1.7),1.7)),x=i*w,c=(Math.sin(t*1.4+i*.35)*.1+h1(i)*.34-.17)*v;d+=`M${f(x-w*.8)} ${H+2}Q${f(x-w*.3+c*.3)} ${f(H-v*.6)} ${f(x+c)} ${f(H-v)}Q${f(x+w*.6+c*.3)} ${f(H-v*.55)} ${f(x+w*.9)} ${H+2}Z`}return d},
 neige:(p,e,t,W,H)=>ligne(W,H,x=>e*H*(.42+.2*Math.sin(x*5.2+1)+.16*Math.sin(x*11+2.4)+.07*Math.sin(x*23))),
 terre:(p,e,t,W,H)=>ligne(W,H,x=>{const i=x*(small?16:34);return e*H*(.34+.3*Math.sin(x*4.1+.6)+.24*(h1(Math.floor(i))*(1-i%1)+h1(Math.floor(i)+1)*(i%1)))},small?48:102),
 meches:(p,e,t,W,H)=>col(small?34:84,W,H,(u,i)=>e*H*(.5+.24*Math.sin(u*6+t*.8)+.2*h1(i*3.3)),99),
 coupe:(p,e,t,W,H)=>{const q=ez(cl(p/.86)),a=e*H*.95;return`M0 ${H+2}V${f(H-a)}L${W} ${f(H-a*(1-q)*.1-a*q*.0)}V${H+2}Z`},
 iris:(p,e,t,W,H)=>{const r=W*(.2+.9*ez(p)),v=e*H*.98;return`M${f(W/2-r)} ${H+2}C${f(W/2-r*.7)} ${f(H-v*1.33)} ${f(W/2+r*.7)} ${f(H-v*1.33)} ${f(W/2+r)} ${H+2}Z`},
 rideau:(p,e,t,W,H)=>ligne(W,H,x=>e*H*(.42+.36*Math.pow(Math.abs(x-.5)*2,1.6)+.13*Math.abs(Math.sin(x*(small?14:30)+Math.sin(t)*.2))),120),
 route:(p,e,t,W,H)=>{let d='';const n=5,h=H*.8/n;for(let i=0;i<n;i++){const q=out(cl((p-i*.09)/.42));if(q<=0)continue;const x=(W+h*3)*q-h*2,y=H-(i+1)*h;d+=i%2?`M${W} ${f(y-.5)}H${f(W-x)}L${f(W-x-h*1.2)} ${f(y+h+.5)}H${W}Z`:`M0 ${f(y-.5)}H${f(x+h*1.2)}L${f(x)} ${f(y+h+.5)}H0Z`}return d},
 zigzag:(p,e,t,W,H)=>{let d=`M0 ${H+2}`;const n=small?14:32;for(let i=0;i<=n;i++)d+=`L${f(W*i/n)} ${f(H-e*H*(i%2?.62:.36)*(.8+.2*Math.sin(i*.5)))}`;return d+`L${W} ${H+2}Z`},
 bulles:(p,e,t,W,H)=>{let d=`M0 ${H+2}V${f(H-e*H*.2)}H${W}V${H+2}Z`;const n=small?30:78;for(let i=0;i<n;i++){const r=(small?11:17)*(.5+1.3*h1(i*7.7))*Math.min(1,e*1.5),x=W*(i+.5)/n+Math.sin(t*.9+i)*8,y=H-e*H*(.14+.52*h1(i*2.9))-Math.sin(t*1.3+i*2)*5*e;d+=`M${f(x-r)} ${f(y)}a${f(r)} ${f(r)} 0 1 1 ${f(2*r)} 0a${f(r)} ${f(r)} 0 1 1 ${f(-2*r)} 0Z`}return d}
};
const forme=F[M]||F.vague,FIXE=/briques|paves|pixels|porte|route/.test(M),L=[];
const fond=s=>getComputedStyle(s).backgroundColor;
const plus=()=>{
 const S=$$('main section').filter(s=>!s.closest('section section'));
 S.forEach((b,i)=>{if(!i)return;const a=S[i-1],hote=b.parentNode.classList.contains('pin-spacer')?b.parentNode:b,z=D.createElement('div');z.className='tz';hote.before(z);const o={z,b:hote,p:-1,t0:0};
  if(b.matches('.m2,.f2')&&$('.bg',b)){/* photo pleine page : elle s'ouvre depuis une carte */const u=D.createElement('i');u.style.background=i===1&&a.matches('.h')?'var(--bg)':fond(a);z.style.zIndex=0;z.append(u);b.classList.add('ouvre');o.photo=b;o.u=u}
  else{const c=fond(b),k=D.createElementNS('http://www.w3.org/2000/svg','svg');const ac=getComputedStyle(b).getPropertyValue('--al').trim()||'#888';k.innerHTML=`<path style="fill:${ac}"/><path style="fill:${c}"/>`;z.append(k);o.svg=k;[o.p1,o.p2]=k.children}
  L.push(o)});
 let W=0,H=0;const taille=()=>{W=innerWidth;H=Math.min(innerHeight*.3,small?135:240);L.forEach(o=>{if(o.svg){o.svg.setAttribute('viewBox',`0 0 ${W} ${f(H)}`);o.svg.style.height=H+'px';o.p=-1}})};taille();addEventListener('resize',()=>{if(innerWidth!==W)taille()});
 gsap.ticker.add(t=>{const vh=innerHeight;for(const o of L){const y=o.z.getBoundingClientRect().top;if(y>vh+4||y<-vh*.35){if(o.p!==-1){o.p=-1;if(o.svg){o.p1.setAttribute('d','');o.p2.setAttribute('d','')}else o.photo.style.clipPath=''}continue}
  if(o.photo){const p=cl((vh-y)/(vh*.86)),q=1-ez(p);if(p===o.p)continue;o.p=p;o.photo.style.clipPath=p>=1?'':`inset(${f(q*9)}% ${f(q*(small?9:17))}% 0 round ${f(q*46)}px)`;o.u.style.display=p>=1?'none':'';continue}
  const p=cl((vh-y)/(vh*.88));if(FIXE&&p===o.p)continue;const e=x=>{x=cl(x);return x<.5?ez(x/.5):1-ez(cl((x-.5)/.5))};o.p=p;const fin=p>=1&&!FIXE;o.p2.setAttribute('d',fin?'':forme(FIXE?p:p,e(p),t,W,H));const p0=cl(p*1.02+.09*(1-p)*(p>0));o.p1.setAttribute('d',fin?'':FIXE?p<=0?'':forme(cl(p+.07*Math.min(1,p*9)),0,t,W,H):forme(p0,e(p)*1.13,t+.5,W,H))}});
 /* accueil : le texte et l'image se quittent à deux vitesses */
 const h=$('.h');if(h&&!h.closest('.pin-spacer')){const c=$('.c',h);if(c)gsap.to(c,{y:()=>innerHeight*.16,opacity:.0,ease:'none',scrollTrigger:{trigger:h,start:'top top',end:'bottom 24%',scrub:true}})}
 /* cartes qui se lèvent en relief, une après l'autre */
 [['.s4','article'],['.s6','article'],['.p3','li'],['.g1','.ph']].forEach(([s,q])=>$$(s).forEach(b=>{const E=$$(q,b);gsap.from(E,{y:small?60:120,rotationX:30,z:-120,opacity:0,transformPerspective:1100,transformOrigin:'50% 100%',duration:1.25,ease:'expo.out',stagger:small?0:.12,clearProps:'transform,opacity',scrollTrigger:{trigger:b,start:'top 84%',once:true}})}));
 $$('.s3 article').forEach((a,i)=>{const t=$$('.tx>*',a);gsap.from(t,{x:small?0:(i%2?-70:70),y:small?34:0,opacity:0,duration:1,ease:'expo.out',stagger:.08,delay:.15,clearProps:'transform,opacity',scrollTrigger:{trigger:a,start:'top 72%',once:true}});const m=$('.ph img',a);if(m)gsap.fromTo(m,{scale:1.3},{scale:1,ease:'none',scrollTrigger:{trigger:a,start:'top bottom',end:'center 45%',scrub:true}})});
 $$('.s1 li,.p1 li').forEach((l,i)=>gsap.from([...l.children].filter(e=>!e.matches('.pk')),{y:54,opacity:0,duration:.95,ease:'expo.out',stagger:.07,clearProps:'transform,opacity',scrollTrigger:{trigger:l,start:'top 90%',once:true}}));
 $$('.ot').forEach(o=>{gsap.from($$('.op button',o),{scale:.6,y:24,opacity:0,duration:.7,ease:'back.out(1.8)',stagger:.045,clearProps:'transform,opacity',scrollTrigger:{trigger:o,start:'top 74%',once:true}});const g=$('.ph',o);if(g)gsap.fromTo(g,{rotationY:small?0:-22,rotationX:8,scale:.86,transformPerspective:1200},{rotationY:0,rotationX:0,scale:1,ease:'none',scrollTrigger:{trigger:o,start:'top 95%',end:'top 30%',scrub:true}})});
 $$('.fq details').forEach((d,i)=>gsap.from(d,{y:40,opacity:0,duration:.8,ease:'expo.out',delay:i*.07,clearProps:'transform,opacity',scrollTrigger:{trigger:d.parentNode,start:'top 85%',once:true}}));
 $$('.fi,.f2 .cd').forEach(c=>gsap.from(c,{y:130,rotationX:-20,rotationZ:1.6,transformPerspective:1300,transformOrigin:'50% 100%',duration:1.35,ease:'expo.out',clearProps:'transform',scrollTrigger:{trigger:c.closest('section'),start:'top 62%',once:true}}));
 $$('.f1 form>input,.f1 form>select').forEach(e=>gsap.from(e,{backgroundSize:'0% 100%',scaleX:0,transformOrigin:'0 50%',duration:.9,ease:'expo.out',clearProps:'transform',scrollTrigger:{trigger:e,start:'top 88%',once:true}}));
 $$('.m2 .w>*,.m3 .tx p').forEach(e=>{if(e.matches('h2'))return;gsap.from(e,{y:40,opacity:0,duration:1,ease:'expo.out',delay:.2,clearProps:'transform,opacity',scrollTrigger:{trigger:e.closest('section'),start:'top 40%',once:true}})});
 const gr=$('.ft .gr');if(gr){const s=new SplitText(gr,{type:'chars'});gsap.from(s.chars,{yPercent:120,rotation:7,ease:'expo.out',duration:1.2,stagger:.022,scrollTrigger:{trigger:gr,start:'top 96%',once:true}})}
 /* la phrase-réponse se réécrit à chaque choix */
 $$('.res').forEach(r=>{let der=r.textContent;new MutationObserver(()=>{if(r.textContent===der)return;der=r.textContent;gsap.fromTo(r,{y:16,opacity:.0},{y:0,opacity:1,duration:.55,ease:'expo.out',overwrite:true})}).observe(r,{childList:true,characterData:true,subtree:true})});
 if(fine){/* lumière qui suit la souris, cartes et boutons qui penchent */
  $$('.s.alt:not(.m2,.f2)').filter(s=>{const c=(fond(s).match(/[\d.]+/g)||[]).map(Number);return c.length&&c[0]*.3+c[1]*.59+c[2]*.11<(/srgb/.test(fond(s))?.4:100)}).forEach(s=>{const i=D.createElement('span');i.className='lui';s.prepend(i);s.addEventListener('pointermove',e=>{const r=s.getBoundingClientRect();i.style.setProperty('--px',f(e.clientX-r.left)+'px');i.style.setProperty('--py',f(e.clientY-r.top)+'px')},{passive:true})});
  $$('.s6 article,.s4 .ph,.m3 .ph,.s3 .ph').forEach(c=>{const x=gsap.quickTo(c,'rotationY',{duration:.6,ease:'power3'}),y=gsap.quickTo(c,'rotationX',{duration:.6,ease:'power3'});c.addEventListener('pointerenter',()=>gsap.set(c,{transformPerspective:1000}));c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();x((e.clientX-r.left)/r.width*12-6);y(6-(e.clientY-r.top)/r.height*12)});c.addEventListener('pointerleave',()=>{x(0);y(0)})})}
};
plus();
};
