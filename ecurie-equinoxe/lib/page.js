
{K.nav(40);const de=document.documentElement,he=$('#h0'),L=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'],now=new Date();
// durée du jour à Orford (45,3° N), calculée
const day=d=>{const dc=.4093*Math.sin(2*Math.PI*(284+d)/365),f=45.3*Math.PI/180;return 24/Math.PI*Math.acos((Math.sin(-.0145)-Math.sin(f)*Math.sin(dc))/(Math.cos(f)*Math.cos(dc)))};
const mid=m=>Math.round(m*30.42+20),hm=h=>{const a=Math.round(h*60);return`${a/60|0}\u00a0h\u00a0${String(a%60).padStart(2,'0')}`};const DM=L.map((_,i)=>day(mid(i)));
// le trait jour/nuit : la nuit occupe la vraie part de nuit de ce mois (exagérée ×1,35 autour de l'équinoxe pour qu'on la voie)
const X=m=>.523+(.5-DM[m]/24)*1.35;let G=null,cur=now.getMonth();const o={x:RM?X(cur):1.05};
const fr=()=>{if(!G)return;const m=innerWidth<901&&innerHeight>innerWidth;G.u.hv=m?1.42:1.06;G.u.vb=m?-.5:-.25};
const px=()=>{he.style.setProperty('--x',(o.x*100).toFixed(2)+'%');if(G)G.u.x=o.x};
const say=m=>{const v=(m+12)%12;$('.lu').textContent=`En ${L[v]} : ${hm(DM[v])} de clarté.`+(v===2||v===8?' Jour et nuit à égalité.':'');$('.po button').setAttribute('aria-valuenow',v+1);$('.po button').setAttribute('aria-valuetext',L[v])};
const frag=`void main(){vec2 u=v;float a=R.x/R.y,b=1.204;u.y=v.y*hv+vb;u.x=(v.x-.5)*a/b*hv+.523;vec2 u0=u;float ed=smoothstep(0.,.17,u.x)*smoothstep(1.,.83,u.x)*smoothstep(-.02,.13,u.y)*smoothstep(1.,.86,u.y);
 float mk=texture(mq,u).r;u+=(mo-.5)*vec2(-.012,-.008)*(mk-.3);u=(u-.5)*.975+.5;vec3 c=texture(im,u).rgb;mk=texture(mq,u).r;float l=dot(c,vec3(.3,.55,.15));
 float w=.035+.03*(1.-v.y);float bord=v.x-x+(ns(vec2(v.y*5.,T*.12))-.5)*.035;float d=smoothstep(-w,w,bord);
 vec3 bg=mix(vec3(.012,.03,.075),vec3(.05,.1,.2),pow(1.-v.y,1.5))+l*vec3(.05,.085,.15)*.9;vec2 g=v*vec2(R.x/R.y,1.)*46.;vec2 q=floor(g);float s=h1(q);vec2 f=fract(g)-.5-(h2(q)-.5)*.6;float st=smoothstep(.09,.0,length(f))*step(.86,s)*(.55+.45*sin(T*(1.+s*3.)+s*40.));bg+=st*vec3(.8,.9,1.)*smoothstep(.3,.75,v.y);
 vec3 hs=pow(c,vec3(1.35))*vec3(.42,.5,.72)*1.25+pow(l,3.)*vec3(.1,.16,.26);float e=texture(mq,u+vec2(-.006,.012)).r;hs+=(1.-e)*mk*vec3(.35,.5,.75)*.5;
 vec3 N=mix(bg,hs,mk);vec3 J=c*vec3(1.1,1.04,.95)+vec3(.05,.035,.0)*(1.-mk);J=mix(J,vec3(1.,.93,.8),(1.-mk)*.18*smoothstep(1.,.4,abs(v.x-.9)*2.));
 vec2 fl=v*vec2(R.x/R.y,1.)*46.;N=mix(vec3(.039,.102,.169)*(.8+.35*v.y)+st*vec3(.8,.9,1.)*smoothstep(.35,.8,v.y),N,ed);J=mix(vec3(1.),J,ed);vec3 k=mix(N,J,d);float au=exp(-pow(bord/(w*1.9),2.));k+=vec3(1.,.36,.12)*au*(.5-.32*mk)*on;
 vec2 p=(u0-vec2(.52,.16))*vec2(b,1.);p.x+=sin(T*.35)*.03;float fu=fb(vec2(p.x*4.,p.y*3.-T*.35)+fb(p*5.+T*.1));float pl=smoothstep(.42,.9,fu)*exp(-pow(p.x/(.1+.3*max(p.y,0.)),2.))*smoothstep(-.02,.08,p.y)*smoothstep(.62,.1,p.y);k=mix(k,vec3(.86,.92,1.),pl*.42*on);
 o=vec4(k,1);}`;
(async()=>{try{if(location.hash==='#sans3d')throw 'demandé';G=await GQ($('#cv'),frag,{im:TEX.duo,mq:TEX.mq},{x:o.x,mo:[.5,.5],on:RM?1:0,hv:1.06,vb:-.25});self.K3={info:'jour/nuit ok'};fr();px();G.draw(2)}catch(e){de.classList.add('no3d');self.K3={info:'repli '+e}}})();
const go=(m,d=.9)=>{cur=m;gsap.to(o,{x:X(m),duration:RM?0:d,ease:'power3.inOut',onUpdate:px,overwrite:true});say(m)};px();
if(RM)say(cur);else{say(cur);gsap.timeline().to(o,{x:.523,duration:2.1,ease:'power2.inOut',onUpdate(){px();if(G)G.u.on=Math.min(1,this.progress()*1.6)}},.25).to(o,{x:X(cur),duration:1.1,ease:'power2.inOut',onUpdate:px},2.6);const T=$$('.hero .big').map(b=>new SplitText(b,{type:'chars'}));T.forEach(t=>gsap.from(t.chars,{yPercent:60,opacity:0,duration:.9,stagger:.05,delay:.5,ease:'power4.out'}));gsap.from('.po button',{scale:0,duration:.6,delay:2.3,ease:'back.out(2)',clearProps:'all'})}
// glisser : le trait saute au mois le plus proche au relâcher
let rise=now.getMonth()<6;const near=x=>{let b=0,e=9;for(let i=0;i<12;i++){const up=i<6;const d=Math.abs(X(i)-x)+(up===rise?0:.006);if(d<e){e=d;b=i}}return b};
let act=false;DRAG(he,(e,dx)=>{if(e.target.closest('a'))return;if(!act&&Math.abs(dx)<4)return;act=true;gsap.killTweensOf(o);const r=he.getBoundingClientRect();o.x=Math.max(X(5),Math.min(X(11),(e.clientX-r.left)/r.width));px();const m=near(o.x);if(m!==cur){cur=m;say(m)}},null,()=>{if(act){act=false;go(cur,.5);show(cur)}});
$('.po button').addEventListener('keydown',e=>{const k={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(k){e.preventDefault();const m=(cur+k+12)%12;rise=m<6;go(m);show(m)}});
if(matchMedia('(hover:hover)').matches)he.addEventListener('pointermove',e=>{if(G)gsap.to(G.u.mo,{0:e.clientX/innerWidth,1:1-e.clientY/innerHeight,duration:.8})});
LOOP(he,t=>G?.draw(t));addEventListener('resize',()=>{G?.size();fr()});
// ---- les mois
const ba=$('.ba');ba.innerHTML=MO.map((m,i)=>`<button type="button" aria-label="${m[0]}, ${hm(DM[i])} de clarté"><i style="height:${(DM[i]/24*100).toFixed(1)}%"></i><span>${['J','F','M','A','M','J','J','A','S','O','N','D'][i]}</span></button>`).join('');const bb=$$('button',ba),ri=$('.mo2 .r img');
const show=(m,an=1)=>{bb.forEach((b,i)=>b.setAttribute('aria-pressed',i===m));const q=MO[m];$('.cx h3').textContent=`${q[0]}, ${hm(DM[m])} de jour`;$('.cx p').textContent=q[2];$('#f2').value=q[0];if(!ri.src.includes('/'+q[1]+'.')){const c=ri.cloneNode();c.style.zIndex=0;ri.before(c);ri.src=`img/${q[1]}.webp`;if(an&&!RM)gsap.fromTo(ri,{clipPath:'inset(0 0 0 100%)'},{clipPath:'inset(0 0 0 0%)',duration:.7,ease:'power3.inOut',onComplete:()=>c.remove()});else c.remove()}ri.alt=q[0]+' à l’écurie Équinoxe'};
bb.forEach((b,i)=>b.onclick=()=>{rise=i<6;show(i);go(i)});show(cur,0);
if(!RM)gsap.from('.ba i',{height:0,duration:.9,stagger:.045,ease:'power3.out',scrollTrigger:{trigger:ba,start:'top 88%'}});
// ---- cours
const cb=$$('.br button');cb.forEach(b=>b.onclick=()=>{cb.forEach(x=>x.setAttribute('aria-pressed',x===b));K.pick(b.dataset.c)});$$('[data-sj]').forEach(a=>a.addEventListener('click',()=>K.pick(a.dataset.sj)));
cb.forEach((b,i)=>gsap.from(b,{clipPath:'inset(0 100% 0 0)',duration:.6+i*.22,ease:'power2.inOut',clearProps:'clipPath',scrollTrigger:{trigger:'.br',start:'top 84%'}}));
K.rise('.mo2 h2');K.rise('.ta h2');K.par('.ar1 .im img',5);K.rise('.ar1 h2');K.par('.ch .im img',6);K.rise('.ch h2');gsap.from('.ch .g button',{y:i=>i%2?160:-60,opacity:0,duration:1,ease:'power3.out',clearProps:'transform,opacity',scrollTrigger:{trigger:'.ch .g',start:'top 86%'}});
gsap.fromTo('.re .im img',{clipPath:'inset(0 0 0 60%)',scale:1.15},{clipPath:'inset(0 0 0 0%)',scale:1,ease:'none',scrollTrigger:{trigger:'.re .im',start:'top 95%',end:'top 45%',scrub:.4}});gsap.from('.re li',{x:50,opacity:0,duration:.6,stagger:.09,ease:'power3.out',scrollTrigger:{trigger:'.re ul',start:'top 85%'}});K.rise('.rg h2');gsap.from('.rg li',{scaleX:.4,transformOrigin:'0 0',opacity:0,duration:.8,stagger:.1,ease:'power3.out',scrollTrigger:{trigger:'.rg ol',start:'top 84%'}});K.words('.vx .w>blockquote',.2);K.rise('.pa h2')}
