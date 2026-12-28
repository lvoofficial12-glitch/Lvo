
{K.nav(40);const P=PRIX,N=P.map(()=>0),fx=(n)=>n.toLocaleString('fr-CA')+' $';
// ---- étincelles : physique simple, traits additifs, éclats en étoile comme l'acier au carbone
const Spark=(cv)=>{const c=cv.getContext('2d'),L=[];let W=0,H=0,d=1;const S={L,floor:null,size(){d=Math.min(devicePixelRatio||1,1.5);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d},
 burst(x,y,n,a=-1.57,sp=1.2,v=620){for(let i=0;i<n&&L.length<420;i++){const t=a+(Math.random()-.5)*sp*2,s=v*(.25+Math.random()**1.6);L.push({x,y,px:x,py:y,vx:Math.cos(t)*s,vy:Math.sin(t)*s,l:0,m:.35+Math.random()*.9,w:.8+Math.random()*1.8,k:Math.random()<.22})}},
 step(dt){c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,W,H);if(!L.length)return;c.globalCompositeOperation='lighter';c.lineCap='round';for(let i=L.length-1;i>=0;i--){const p=L[i];p.l+=dt;const q=p.l/p.m;if(q>=1){if(p.k){p.k=0;const n=5+Math.random()*4|0;for(let j=0;j<n;j++){const t=Math.random()*6.28,s=60+Math.random()*150;L.push({x:p.x,y:p.y,px:p.x,py:p.y,vx:p.vx*.25+Math.cos(t)*s,vy:p.vy*.25+Math.sin(t)*s,l:0,m:.12+Math.random()*.2,w:1,k:0})}}L.splice(i,1);continue}
  p.vy+=1150*dt;p.vx*=1-1.1*dt;p.px=p.x;p.py=p.y;p.x+=p.vx*dt;p.y+=p.vy*dt;const f=S.floor;if(f&&p.vy>0&&p.y>f.y&&p.y<f.y+40&&p.x>f.a&&p.x<f.b){p.y=f.y;p.vy*=-.42;p.vx*=.8;f.hit?.(p.x)}
  const e=1-q,x2=p.x-p.vx*.022,y2=p.y-p.vy*.022;c.strokeStyle=`rgba(255,${120+120*e|0},${30+150*e*e|0},${.95*e})`;c.lineWidth=p.w*(.5+e);c.beginPath();c.moveTo(x2,y2);c.lineTo(p.x,p.y);c.stroke();if(q<.25){c.fillStyle=`rgba(255,245,215,${.7*(1-q*4)})`;c.beginPath();c.arc(p.x,p.y,p.w*1.3,0,7);c.fill()}}c.globalCompositeOperation='source-over'}};return S};
// ---- accueil
const he=$('#h0'),im=$('.hero .im'),big=$('.big'),A=Spark($('#ec'));const lay=()=>{A.size();const r=big.getBoundingClientRect(),q=he.getBoundingClientRect();A.floor={y:r.top-q.top+r.height*.2,a:r.left+r.width*.04,b:r.right-r.width*.04}};lay();
const pt=()=>{const r=im.getBoundingClientRect(),q=he.getBoundingClientRect();return[r.left-q.left+r.width*.507,r.top-q.top+r.height*.585]};let next=1.2;
LOOP(he,(t,dt)=>{if(!RM){next-=dt;if(next<0){const[x,y]=pt();A.burst(x,y,26+Math.random()*30|0,-1.9+Math.random()*.8,1.1,560);gsap.fromTo('.hero .im img',{filter:'brightness(1.5)'},{filter:'brightness(1)',duration:.5});next=1.1+Math.random()*2}}A.step(dt)});
let hx=0;he.addEventListener('pointermove',e=>{const q=he.getBoundingClientRect(),v=Math.abs(e.clientX-hx);hx=e.clientX;if(e.pointerType==='mouse'&&v>5)A.burst(e.clientX-q.left,e.clientY-q.top,2,-1.57,1.4,260)});he.addEventListener('pointerdown',e=>{const q=he.getBoundingClientRect();A.burst(e.clientX-q.left,e.clientY-q.top,50,-1.57,3.1,520)});
if(!RM){gsap.set(im,{opacity:0});gsap.set('.hero .r',{opacity:0,y:24});const T=new SplitText(big,{type:'chars'});gsap.set(big,{webkitTextFillColor:'currentColor',background:'none'});T.chars.forEach(c=>gsap.set(c,{display:'inline-block',backgroundImage:'linear-gradient(180deg,#fff 8%,#aeb4ba 46%,#5c6167 54%,#e7eaec 82%)',webkitBackgroundClip:'text',webkitTextFillColor:'transparent',padding:'.12em .03em .16em',margin:'-.12em -.03em -.16em'}));
 const tl=gsap.timeline({onComplete:()=>{T.revert();gsap.set(big,{clearProps:'all'})}});const strike=(at,n)=>tl.call(()=>{const[x,y]=pt();A.burst(x,y,n,-1.7,1.5,760)},null,at);
 strike(.25,60);tl.to(im,{opacity:.55,duration:.06},.25).to(im,{opacity:.08,duration:.3},.33);strike(.8,150);tl.to(im,{opacity:1,duration:.1},.8).fromTo(T.chars,{yPercent:46,opacity:0,filter:'brightness(3)'},{yPercent:0,opacity:1,filter:'brightness(1)',duration:.7,stagger:.05,ease:'power4.out'},.95).to('.hero .r',{opacity:1,y:0,duration:.6,ease:'power3.out',clearProps:'all'},1.7)}
gsap.to('.hero .im img',{yPercent:14,ease:'none',scrollTrigger:{trigger:he,start:'top top',end:'bottom top',scrub:true}});
// ---- la lame à aiguiser
const st=$('.lam .lz'),B=Spark($('#le')),C=new Float32Array(64);let G=null,cur=0,auto=false,mx=.5,my=.5,tx=.5;
const frag=`vec4 cv(sampler2D s,vec2 u){return texture(s,u);}
void main(){vec2 u=v;float a=R.x/R.y,b=4./3.;if(a>b){u.y=(u.y-.5)*b/a+mix(cy,.31,ch);}else{u.x=u.x*a/b+mix(.02,.3,ch);u.y-=mix(.06,.25,ch);}u.y=abs(u.y);
 float cx=v.x*63.;int i=int(cx);vec4 q=C[i/4];float c0=q[i%4];int j=min(i+1,63);float c1=C[j/4][j%4];float k=mix(c0,c1,fract(cx));
 float n=ns(vec2(v.x*90.,v.y*14.))*.5+ns(v*vec2(30.,60.))*.5;k=smoothstep(.0,.42,k*1.5-n*.5);
 vec3 A=mix(cv(a1,u).rgb,cv(a2,u).rgb,ch),Z=mix(cv(b1,u).rgb,cv(b2,u).rgb,ch);vec3 c=mix(A,Z,k);
 float l=dot(c,vec3(.33));float sp=exp(-pow((v.x-mo.x)*3.2+(v.y-mo.y)*.7,2.)*3.)*smoothstep(.34,.8,l);c+=c*sp*.3*(.35+k);c=mix(c,1.-exp(-c*1.5),.55);
 float hot=exp(-pow((v.x-hx)*R.x/R.y*6.,2.)-pow((v.y-hy)*9.,2.))*hp;c+=vec3(1.,.55,.16)*hot*(.35+l*1.4);
 o=vec4(c*(.96-.3*pow(length(v-.5),2.)),1);}`;
(async()=>{try{if(location.hash==='#sans3d')throw 'demandé';G=await GQ($('#lc'),frag,{a1:TEX.a1,b1:TEX.b1,a2:TEX.a2,b2:TEX.b2},{C,ch:0,cy:.47,mo:[.5,.5],hx:.5,hy:.5,hp:0});self.K3={info:'lame ok'};G.draw(0)}catch(e){document.documentElement.classList.add('no3d');self.K3={info:'repli '+e}}})();
// y du tranchant selon x (mesuré sur les photos), en coordonnées écran
const edge=x=>{const W=st.clientWidth,H=st.clientHeight,a=W/H,b=4/3;let u=x,v;if(a<=b)u=x*a/b+(cur?.3:.02);const e=cur?.70+.08*Math.max(0,(u-.34)/.66):.31+.345*Math.pow(Math.max(0,(u-.047)/.953),.72);v=1-e;return a>b?1-((v-(cur?.31:.47))*a/b+.5):1-v-(cur?.25:.06)};
const grind=(x,f=1)=>{for(let i=0;i<64;i++){const d=Math.abs(i/63-x);if(d<.075)C[i]=Math.min(1,C[i]+(1-d/.075)*.55*f)}if(G){G.u.hx=x;G.u.hy=1-edge(x);G.u.hp=1.15}};
let used=false,lx=null;DRAG(st,(e)=>{if(e.target.closest('button'))return;used=true;const r=st.getBoundingClientRect(),x=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));const from=lx??x,n=Math.max(1,Math.ceil(Math.abs(x-from)/.02));for(let i=1;i<=n;i++)grind(from+(x-from)*i/n,.8);const dir=x>=from?0:3.14;if(Math.abs(x-from)>.002)B.burst(x*r.width,edge(x)*r.height,Math.min(22,5+Math.abs(x-from)*300)|0,dir?-2.6:-.5,.7,520);lx=x},()=>lx=null,()=>lx=null);
st.addEventListener('pointermove',e=>{const r=st.getBoundingClientRect();if(G)G.u.mo=[(e.clientX-r.left)/r.width,1-(e.clientY-r.top)/r.height]});
const sweep=(to=1,d=2.3)=>{const o={x:0};let p=0;gsap.to(o,{x:to,duration:d,ease:'sine.inOut',onUpdate(){if(used)return this.kill();const x=o.x;for(let q=p;q<x;q+=.015)grind(q,.9);if(!RM)B.burst(x*st.clientWidth,edge(x)*st.clientHeight,7,-.6,.8,560);p=x}})};
if(!RM)ScrollTrigger.create({trigger:st,start:'top 35%',once:true,onEnter:()=>sweep(.62,2.1)});else for(let i=0;i<40;i++)C[i]=1;
const pick=n=>{cur=n;$$('[data-l]').forEach((b,i)=>b.setAttribute('aria-pressed',i===n));C.fill(0);used=false;if(G){gsap.to(G.u,{ch:n,duration:RM?0:.5,onComplete:()=>RM?grind(.3):sweep(.7,1.8)})}$$('.lam .fb img').forEach((i,k)=>i.src=`img/l${n+1}${k?'b':'a'}.webp`)};
$$('[data-l]').forEach((b,i)=>b.onclick=()=>pick(i));$('[data-re]').onclick=()=>{used=true;C.fill(0)};
LOOP(st,(t,dt)=>{B.step(dt);if(!G)return;G.u.hp*=.9;G.draw(t)});const ls=()=>{B.size();G?.size();lay()};ls();addEventListener('resize',ls);setTimeout(ls,900);
// ---- dents de scie, qui scient au défilement
{let d='M-60 0';for(let x=-60;x<1320;x+=30)d+=`L${x+4} 60L${x+11} 26L${x+18} 60L${x+26} 14`;$('#dn').setAttribute('d',d+'L1320 0Z');gsap.fromTo('.dents',{xPercent:-6},{xPercent:6,ease:'none',scrollTrigger:{trigger:'.pr',start:'top bottom',end:'top top',scrub:.3}})}
// ---- la liste de prix
const upd=()=>{const n=N.reduce((a,b)=>a+b,0),lo=N.reduce((a,b,i)=>a+b*P[i][2],0),hi=N.reduce((a,b,i)=>a+b*P[i][3],0),dv=N.some((b,i)=>b&&!P[i][2]);const tt=n?(lo===hi?fx(lo):`${lo.toLocaleString('fr-CA')} à ${fx(hi)}`)+(dv?' +':''):'0 $';$('[data-tt]').textContent=tt;$('[data-nb]').textContent=n?`${n} outil${n>1?'s':''}, ${dv?'une partie à évaluer':'prix de l’atelier'}`:'Rien dans la boîte à outils';
 const l=N.map((b,i)=>b?`${b} × ${P[i][0]}`:'').filter(Boolean);$('[data-lst]').textContent=l.length?l.join('\n')+`\nEnviron ${tt}`:'Votre liste d’outils apparaîtra ici.';$('[name=Outils]').value=l.length?l.join(', ')+` (environ ${tt})`:'';
 $$('.pr li').forEach((e,i)=>{e.classList.toggle('on',N[i]>0);$('output',e).textContent=N[i]});if(!RM)gsap.fromTo('[data-tt]',{scale:1.18},{scale:1,duration:.4,ease:'back.out(3)'})};
$$('.pr li').forEach((e,i)=>{$('[data-p]',e).onclick=()=>{N[i]=Math.min(50,N[i]+1);upd()};$('[data-m]',e).onclick=()=>{N[i]=Math.max(0,N[i]-1);upd()}});
// ---- le reste
gsap.fromTo('.sc .ph2',{'--k':'96%'},{'--k':'0%',ease:'none',scrollTrigger:{trigger:'.sc',start:'top 62%',end:'bottom 92%',scrub:.3}});K.rise('.pr h2');K.rise('.sc h2');K.par('.rm .im img',6);
gsap.fromTo('.rm h2',{xPercent:26},{xPercent:0,ease:'none',scrollTrigger:{trigger:'.rm .tx',start:'top bottom',end:'top 45%',scrub:.4}});K.cas('.rm .cl');K.words('.gq',.14);K.rise('.gg h2');
gsap.from('.gg .m button',{clipPath:'polygon(0 0,0 0,0 100%,0 100%)',duration:.8,stagger:.09,ease:'power3.inOut',clearProps:'clipPath',scrollTrigger:{trigger:'.gg .m',start:'top 82%'}});gsap.from('.bx',{y:60,opacity:0,duration:.8,ease:'power3.out',scrollTrigger:{trigger:'.bx',start:'top 90%'}})}
