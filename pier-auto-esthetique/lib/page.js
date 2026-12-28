{K.nav(40);
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t,es=t=>t*t*(3-2*t),de=document.documentElement;
let A=null,ok=0,no=0,lvl=3,volN=0;const cv=$('#cv'),stk=$('.stk'),R1=$('.a1'),R2=$('.a2'),cf=$('.cf'),sc=$('.sc'),bs=$$('.lv button'),ex=$$('.ex input'),so=$$('.rw input'),kd=$('.kd');
const wish=()=>[$(`.lv [aria-pressed=true] b`).textContent,...ex.filter(e=>e.checked).map(e=>e.value),...(tn?['Vitres teintées : '+tn]:[]),...so.filter(e=>e.checked).map(e=>e.value)];let tn='';
const paint=()=>{const w=wish();$('[name=Demande]').value=w.join(', ');$('.rs').innerHTML=w.map(x=>`<span>${x}</span>`).join('')};
const zones=()=>{const z=[0,0,0,0,0,0];z[lvl-1]=1;ex.forEach(e=>{if(e.dataset.e&&e.checked)z[+e.dataset.e]=1});return z};
const go=d=>(a,b,done)=>{gsap.killTweensOf(A.U.p);A.U.p.value=a;gsap.to(A.U.p,{value:b,duration:d,ease:'power2.inOut',onComplete:()=>{done();if(b)gsap.fromTo(A.U.sweep,{value:-.6},{value:1,duration:1,ease:'power1.inOut'})}})};
const cnt=()=>{$('#ok').textContent=ok;$('#no').textContent=no};
const net=()=>{ok=no=0;cnt();A?.clean()};
const lay=(d=1.05)=>{paint();if(!A)return;net();A.lay(zones(),go(d))};
const sel=b=>{bs.forEach(x=>x.setAttribute('aria-pressed',x===b));lvl=+b.dataset.z;kd.textContent=$('span',b).textContent;lay()};bs.forEach(b=>b.onclick=()=>sel(b));kd.textContent=$('.lv [aria-pressed=true] span').textContent;
ex.forEach(e=>e.onchange=()=>{e.dataset.e?lay(.8):paint()});so.forEach(e=>e.onchange=paint);
$('#tir').onclick=()=>{if(!A)return;net();A.volley(innerWidth<901?46:64,null,1.7);const r=R2.getBoundingClientRect();if(r.top<40||r.bottom>innerHeight)(K.lenis?K.lenis.scrollTo(cf,{duration:.6}):cf.scrollIntoView())};
// place de l'auto : elle voyage de l'accueil au choix de la couverture
let last='',dirty=true;const lay3=()=>{const D=Math.min(devicePixelRatio||1,innerWidth<901?2:1.75);A?.size(cv.clientWidth,cv.clientHeight,D);dirty=true};
const tick=(t,dt)=>{if(!A)return;const s=cv.getBoundingClientRect(),sr=sc.getBoundingClientRect();if(sr.bottom<0)return;const a=R1.getBoundingClientRect(),b=R2.getBoundingClientRect(),y=-sr.top,end=cf.offsetTop,p=es(cl((y-end*.06)/(end*.9)));
 const x=mix(a.left+a.width/2,b.left+b.width/2,p),yy=mix(a.top+a.height/2,b.top+b.height/2,p)-s.top,w=mix(a.width,b.width,p);const k=[x,yy,w,A.S.rx,A.S.ry,A.U.p.value,A.U.sweep.value].map(v=>v.toFixed(3)).join();
 if(k===last&&!A.busy()&&!dirty)return;last=k;dirty=false;A.U.show.value=mix(.42,.85,p);$('.sco').style.opacity=cl((p-.8)*5);A.U.dark.value=p*.5;A.place(x,yy,w);A.render(Math.min(.04,dt/1000))};
self.K3={info:'…'};const non=e=>{de.classList.add('no3d');self.K3={info:'repli '+e};A=null};
(async()=>{try{if(location.hash==='#sans3d')throw 'demandé';A=await auto(cv,TEX);lay3();const Z=zones();A.set([0,0,0,0,0,0]);A.place(500,400,600);A.render(0);if(A.bad)throw A.bad;self.K3={info:'auto ok',A};
 A.hit=o=>{o?ok++:no++;cnt()};
 if(RM||scrollY>innerHeight*.5)A.set(Z);else{const e0=A.S;e0.k=0;gsap.from(R1,{xPercent:34,duration:1,ease:'power3.out',onUpdate:()=>dirty=true});gsap.delayedCall(.55,()=>A.lay(zones(),go(1.25)));gsap.delayedCall(1.75,()=>{if(scrollY<innerHeight*.5)A.volley(innerWidth<901?20:30,p=>p[2]<3,1.1)})}
 gsap.ticker.add(tick);
 if(matchMedia('(hover:hover)').matches&&!RM){const qx=gsap.quickTo(A.S,'ry',{duration:.7}),qy=gsap.quickTo(A.S,'rx',{duration:.7});addEventListener('pointermove',e=>{if(scrollY<sc.offsetHeight){qx((e.clientX/innerWidth-.5)*.16);qy((e.clientY/innerHeight-.5)*.08)}},{passive:true})}
 sc.addEventListener('click',e=>{if(e.target.closest('button,a,label,.pn,.tx'))return;const s=cv.getBoundingClientRect();A.at(e.clientX-s.left,e.clientY-s.top)});
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();non('contexte perdu')});
}catch(e){non(e)}})();
addEventListener('resize',lay3);new ResizeObserver(()=>dirty=true).observe(document.body);
// ---- capot qui guérit
{const c=$('#gc'),x=c.getContext('2d'),box=$('.cap');let W,H,L=[],cur=null,run=0,heat=null;const sz=()=>{const d=Math.min(devicePixelRatio||1,2);W=box.clientWidth;H=box.clientHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);draw()};
 const inside=(u,v)=>{let r=false;for(let i=0,j=HP.length-1;i<HP.length;j=i++){const [a,b]=HP[i],[p,q]=HP[j];if((b>v)!==(q>v)&&u<(p-a)*(v-b)/(q-b)+a)r=!r}return r};
 const draw=()=>{x.clearRect(0,0,W,H);x.save();x.beginPath();HP.forEach(([u,v],i)=>x[i?'lineTo':'moveTo'](u*W,v*H));x.clip();x.lineCap='round';x.lineJoin='round';
  if(heat!=null){const hx=mix(-.1,1.15,heat)*W,g=x.createLinearGradient(hx-W*.2,0,hx+W*.06,0);g.addColorStop(0,'rgba(255,90,20,0)');g.addColorStop(.75,'rgba(255,110,30,.5)');g.addColorStop(1,'rgba(255,170,80,0)');x.fillStyle=g;x.fillRect(0,0,W,H)}
  for(const s of L){for(const f of s.f){x.beginPath();s.p.forEach(([u,v],i)=>{const X=u*W+f.dx,Y=v*H+f.dy;i?x.lineTo(X,Y):x.moveTo(X,Y)});let al=f.a;if(heat!=null){const h=mix(-.1,1.15,heat);x.strokeStyle=(()=>{const g=x.createLinearGradient(0,0,W,0),q=cl(h-.05);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(q,'rgba(255,255,255,0)');g.addColorStop(cl(q+.05),`rgba(255,255,255,${al})`);g.addColorStop(1,`rgba(255,255,255,${al})`);return g})()}else x.strokeStyle=`rgba(255,255,255,${al})`;x.lineWidth=f.w;x.stroke()}}x.restore()};
 const fil=()=>Array.from({length:7},(_,i)=>({dx:(Math.random()-.5)*16,dy:(Math.random()-.5)*16,a:.25+Math.random()*.6,w:.6+Math.random()*1.1}));
 const add=p=>{L.push({p,f:fil()});if(L.length>26)L.shift()};
 const demo=()=>{const r=(cx,cy,a,n)=>Array.from({length:n},(_,i)=>{const t=i/(n-1)-.5;return[cx+t*a[0],cy+t*a[1]+Math.sin((t+.5)*3.14)*a[2]]});[[.42,.26,[.3,.03,-.05]],[.55,.3,[.34,-.02,.05]],[.3,.27,[.18,.06,.03]],[.68,.33,[.22,.05,-.04]],[.48,.34,[.24,.03,.04]]].forEach(([u,v,a])=>add(r(u,v,a,22)));draw()};
 const cure=()=>{clearTimeout(run);if(!L.length)demo();gsap.killTweensOf(o);o.h=0;gsap.to(o,{h:1,duration:1.7,ease:'power1.inOut',onUpdate:()=>{heat=o.h;draw()},onComplete:()=>{heat=null;L=[];draw()}})};const o={h:0};
 const pt=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]};
 c.addEventListener('pointerdown',e=>{gsap.killTweensOf(o);heat=null;clearTimeout(run);cur={p:[pt(e)],f:fil()};L.push(cur);c.setPointerCapture?.(e.pointerId)});
 c.addEventListener('pointermove',e=>{if(!cur&&e.pointerType==='mouse'){const p=pt(e);if(inside(...p)&&heat==null){cur={p:[p],f:fil(),h:1};L.push(cur);if(L.length>26)L.shift()}}if(!cur)return;const p=pt(e);if(!inside(...p)){cur=null;wait();return}cur.p.push(p);if(cur.p.length>60){cur={p:[p],f:cur.f};L.push(cur);if(L.length>26)L.shift()}draw();if(e.pointerType==='mouse')wait()});
 const end=()=>{cur=null;wait()},wait=()=>{clearTimeout(run);run=setTimeout(()=>{cur=null;if(L.length)cure()},1100)};for(const k of['pointerup','pointercancel','pointerleave'])c.addEventListener(k,end);
 $('#ch').onclick=cure;sz();new ResizeObserver(sz).observe(box);
 ScrollTrigger.create({trigger:box,start:'top 55%',once:true,onEnter:()=>{if(L.length)return;demo();if(!RM)gsap.delayedCall(1.1,cure)}})}
// ---- vitres
{const T={a:70,r:20},f={a:$('#ga1'),r:$('#gr1')},l=$('.loi');const up=()=>{for(const k in T)f[k].setAttribute('fill-opacity',((1-T[k]/100)*.97).toFixed(2));const bad=T.a<70;l.classList.toggle('non',bad);l.textContent=bad?`À l’avant, ${T.a} % ne passe pas : il faut au moins 70 % de lumière.`:T.a===100&&T.r===100?'Aucune teinte : à vous de jouer.':'Ça passe : 70 % ou plus à l’avant, l’arrière n’est pas visé par la norme.'};
 $$('.seg').forEach(s=>s.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('button',s).forEach(x=>x.setAttribute('aria-pressed',x===b));T[s.dataset.v]=+b.dataset.t;up();const q=[T.a<100&&`avant ${T.a} %`,T.r<100&&`arrière ${T.r} %`].filter(Boolean).join(', ');tn=T.a<70?(T.r<100?`arrière ${T.r} %`:''):q;paint()}));up()}
// ---- réalisations
{const S=$$('.sl'),o=b=>S.forEach(x=>x.setAttribute('aria-expanded',x===b));S.forEach(b=>{b.onclick=()=>o(b);b.onpointerenter=e=>{if(e.pointerType==='mouse')o(b)}})}
paint();$('[data-rs]').addEventListener('click',()=>{ex.concat(so).forEach(e=>e.checked=false);tn='';lay()});
// ---- une entrée par section
if(!RM)gsap.from('.hero h1 span',{yPercent:-30,opacity:0,duration:.7,ease:'power4.out',stagger:.09});
gsap.from('.lv button',{x:-60,opacity:0,duration:.6,ease:'power3.out',stagger:.07,clearProps:'transform,opacity',scrollTrigger:{trigger:'.lv',start:'top 90%'}});
K.rise('.gr h2');gsap.from('.tn h2',{clipPath:'inset(0 100% 0 0)',duration:.9,ease:'power3.inOut',scrollTrigger:{trigger:'.tn h2',start:'top 84%'}});
gsap.from('.fa h2',{xPercent:40,ease:'none',scrollTrigger:{trigger:'.fa',start:'top bottom',end:'top 20%',scrub:.4}});
if(innerWidth>900)gsap.from('.sl',{clipPath:'inset(100% 0 0 0)',duration:.8,ease:'power3.out',stagger:.05,clearProps:'clipPath',scrollTrigger:{trigger:'.sls',start:'top 80%'}});
K.rise('.so h2');$$('.rw').forEach(e=>gsap.from($('.nm',e),{clipPath:'inset(0 0 100% 0)',y:30,duration:.6,ease:'power3.out',clearProps:'all',scrollTrigger:{trigger:e,start:'top 92%'}}));
gsap.from('.av3 .big',{yPercent:60,scale:.7,transformOrigin:'0 100%',ease:'none',scrollTrigger:{trigger:'.av3',start:'top 95%',end:'top 25%',scrub:.4}});K.words('.av3 blockquote',.35);
K.par('.ap .im img',6);K.rise('.ap h2');gsap.from('.et li',{y:70,opacity:0,duration:.7,ease:'back.out(1.5)',stagger:.12,scrollTrigger:{trigger:'.et ol',start:'top 84%'}});
K.rise('.et h2');K.cas('.qf .w>div',{y:26});gsap.from('.ct .ad',{xPercent:-24,ease:'none',scrollTrigger:{trigger:'.ct',start:'top bottom',end:'top 30%',scrub:.4}});gsap.from('.bx',{y:90,duration:.9,ease:'power3.out',scrollTrigger:{trigger:'.bx',start:'top 95%'}})}
