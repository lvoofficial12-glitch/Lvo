
{K.nav(40);const de=document.documentElement,he=$('#h0'),cv=$('#cv'),FL=[["framboise", ["Framboise"], "Le tofu glacé framboise : sans lait et sans sucre raffiné.", "Sans lait", "#86cf3c", "#3b1c10", "Tofu glacé framboise"], ["chocolat", ["Chocolat", "belge"], "La molle trempée dans le chocolat belge, jusqu’à la gaufrette.", "Chocolat belge", "#ffd9a0", "#3b1c10", "Enrobage chocolat belge"], ["mure", ["Mûre"], "L’ultra swirl à la mûre : sans sucre ajouté.", "Sans sucre ajouté", "#d4f0a8", "#3b1c10", "Ultra swirl mûre"], ["pistache", ["Pistache"], "Faite avec de vraies pistaches, sans colorant. D’où ce vert doux.", "Vraies pistaches", "#3b1c10", "#fff8e6", "Pistache"], ["troislaits", ["Trois laits"], "Trois laits à l’Équateur : la boule qui a fait le voyage.", "Un goût d’Équateur", "#17603a", "#fff8e6", "Trois laits à l’Équateur"]],OR=["framboise", "mure", "chocolat", "pistache", "troislaits"],HT={"framboise": 4.606, "mure": 3.38, "chocolat": 4.506, "pistache": 1.847, "troislaits": 1.692};let G=null,cur=0,busy=false;const o={ph:0,a:0,b:0,w:1,dr:0},mob=()=>innerWidth<901;
// Cornet en relief : la photo de la crème est déroulée, puis enroulée autour d'un axe. On peut donc le faire tourner.
const frag=`const float PI=3.14159265;
vec2 prof(float y,float f){vec2 p=textureLod(pf,vec2((f*8.+4.)/40.,1.-clamp(y,.002,.998)),0.).rg;return p*2.55;}
float rad(float y,float f,float s){vec2 p=prof(y,f);return mix(p.x,p.y,.5+.5*s);}
vec3 skin(float th,float y,float f){float u=fract(th/(2.*PI));u=(u*478.+1.)/480.;float du=fwidth(v.x)*1.;vec2 q=vec2((u+f)/5.,1.-clamp(y,.004,.996));return textureLod(rl,q,0.).rgb;}
float hh(float f){return f<.5?h0.x:f<1.5?h0.y:f<2.5?h0.z:f<3.5?h1_.x:h1_.y;}
void main(){vec2 p=(v-c0)*vec2(R.x/R.y,1.)/sc;float ti=tl;p=mat2(cos(ti),-sin(ti),sin(ti),cos(ti))*p;float px=1./(R.y*sc);
 vec3 bg=mix(ca,cb,w);bg*=1.+gz*smoothstep(1.5,0.,length(v-vec2(.7,.55))*1.6);
 float H=mix(hh(fa),hh(fb_),smoothstep(0.,1.,w));
 // ombre portée
 vec2 q=p-vec2(.45,-.55);float sr=mix(.92*(1.+min(q.y,0.)/3.7),1.05*smoothstep(H*1.05,H*.4,q.y),smoothstep(-.5,.4,q.y));float sd=smoothstep(1.,-.55,abs(q.x)-sr)*smoothstep(-4.2,-1.,q.y)*smoothstep(H+.7,H-.6,q.y);vec3 c=bg*(1.-.34*sd*sd);
 // gaufrette
 float cy=p.y;float jr=.93;if(cy<.16&&cy>-3.7){float r=jr*(1.+min(cy,.0)/3.75)+.05*smoothstep(-.2,.02,cy);float s=p.x/r;if(abs(s)<1.){float th=asin(s);float t2=th+ph;float k=11.;float dd=cy*5.2;float A=t2*k/(2.*PI),B=dd*.5;float g1=abs(fract(A+B)-.5)*2.,g2=abs(fract(A-B)-.5)*2.;float aw=.22;float rg=max(smoothstep(1.-aw*1.6,1.-aw*.2,g1),smoothstep(1.-aw*1.6,1.-aw*.2,g2));float n=fb(vec2(cos(t2)*3.+cy*2.,sin(t2)*3.+cy*3.));
   vec3 b=mix(vec3(.74,.45,.17),vec3(.9,.66,.33),n*1.1);b=mix(b*.82,b*1.12+.03,rg);b+=ns(vec2(t2*60.,cy*70.))*.05-.02;vec3 N=normalize(vec3(sin(th),.12,cos(th)));float d=max(dot(N,normalize(vec3(-.5,.45,.75))),0.);b*=.42+.8*d;b+=vec3(1.,.8,.5)*pow(1.-cos(th),3.)*.18*step(0.,-s);b*=1.-.55*smoothstep(-.55,.05,cy);float e=smoothstep(0.,2.5*px,r-abs(p.x));c=mix(c,b,e*smoothstep(-3.7,-3.7+3.*px,cy));}}
 // crème glacée
 float wob=.05*sin(asin(clamp(p.x/1.,-1.,1.))*3.+ph*3.)+.03*sin(ph*5.+p.x*7.);float yy=p.y+wob*smoothstep(.6,0.,p.y);
 if(yy>-.03&&p.y<H+.1){float yn=clamp(1.-yy/H,0.,1.);float g=smoothstep(0.,1.,clamp((w*1.5-(1.-yn)*.5)/1.,0.,1.));
  float sR=sin(PI*.5+ph),sL=sin(-PI*.5+ph);float rR=mix(rad(yn,fa,sR),rad(yn,fb_,sR),g),rL=mix(rad(yn,fa,sL),rad(yn,fb_,sL),g);float cx=(rR-rL)*.5*.6,r=max((rR+rL)*.5,.001);float capt=smoothstep(H,H-.12,p.y);r*=mix(sqrt(max(1.-pow(1.-min((H-p.y)/.12,1.),2.),0.)),1.,step(.12,H-p.y));
  float s=(p.x-cx)/r;if(abs(s)<1.){float th=asin(s);float t2=th+ph;float hx=(1.-yn)*1.6+fract((t2)/(2.*PI));float pr=w*2.75;float mk=smoothstep(-.02,.02,pr-hx);mk=w>=.999?1.:w<=.001?0.:mk;
   vec3 A=skin(t2,yn,fa),B=skin(t2,yn,fb_);vec3 k=mix(A,B,mk);float ed=(w>.001&&w<.999)?exp(-pow((pr-hx)*26.,2.)):0.;vec3 N=normalize(vec3(sin(th),mix(.55,.05,yn),cos(th)));vec3 L=normalize(vec3(-.55,.6,.7));float d=max(dot(N,L),0.);k*=.5+.72*d;k+=k*pow(1.-cos(th),2.5)*.35;k+=pow(max(dot(reflect(-L,N),vec3(0,0,1)),0.),24.)*.1;k+=ed*.35;k*=1.-.25*smoothstep(.25,0.,p.y);
   float e=smoothstep(0.,2.5*px,r-abs(p.x-cx))*smoothstep(-.03,-.03+3.*px,yy);c=mix(c,k,e);}}
 o=vec4(c,1);}`;
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
const place=()=>{if(!G)return;const m=mob();G.u.c0=m?[.5,.13]:[.79,.3];G.u.gz=m?0:.05;const r=cv.clientWidth/cv.clientHeight;G.u.sc=m?Math.min(.104,.104*r/.62):Math.min(.128,.128*(innerWidth/innerHeight)/1.55)};
const px=()=>{if(!G)return;G.u.ph=o.ph;G.u.w=o.w;G.u.tl=(m2.x*.05)+Math.sin(o.ph*.5)*.02};const m2={x:0};
const go=$('.go'),txt=$('.de'),bb=$$('.be button');
const say=(f,an)=>{he.style.setProperty('--hb',f[4]);he.style.setProperty('--hi',f[5]);const put=()=>{go.innerHTML=f[1].map(x=>`<span>${x}</span>`).join('');txt.textContent=f[2]};bb.forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===f[0]));if(b_)b_.scrollTo({left:$(`.be [data-f="${f[0]}"]`).offsetLeft-20,behavior:RM?'auto':'smooth'});const s=$('[name="Saveur"]');s.value=an?f[6]:'';put();if(an&&!RM){const t=new SplitText($$('span',go),{type:'chars'});gsap.from(t.chars,{yPercent:110,rotate:14,opacity:0,duration:.6,stagger:.028,ease:'back.out(1.6)'})}};const b_=$('.be');
let tw=null;const turn=(i,dir=1,d=1.25)=>{i=(i+FL.length)%FL.length;if(i===cur&&o.w>=1)return;const f=FL[i],p=FL[cur];if(tw){tw.kill();}
 o.a=OR.indexOf(p[0]);o.b=OR.indexOf(f[0]);if(G){G.u.fa=o.a;G.u.fb_=o.b;G.u.ca=hex(p[4]);G.u.cb=hex(f[4])}cur=i;say(f,1);if(RM){o.w=1;px();return}o.w=0;px();tw=gsap.timeline().to(o,{w:1,duration:d,ease:'power2.inOut',onUpdate:px},0).to(o,{ph:o.ph-dir*Math.PI*2.5,duration:d+.5,ease:'power3.out',onUpdate:px},0)};
say(FL[0],0);
(async()=>{try{if(location.hash==='#sans3d')throw 'demandé';const g0=hex(FL[0][4]);G=await GQ(cv,frag,{rl:TEX.rl,pf:TEX.pf},{ph:0,w:1,fa:0,fb_:0,ca:g0,cb:g0,c0:[.79,.3],sc:.128,tl:0,gz:.05,h0:[HT[OR[0]],HT[OR[1]],HT[OR[2]]],h1_:[HT[OR[3]],HT[OR[4]]]});place();px();G.draw(1);self.K3={info:'cornet ok'};if(!RM){o.ph=9;gsap.to(o,{ph:0,duration:2.4,ease:'power3.out',onUpdate:px});gsap.from(G.u.c0,{1:-.5,duration:1.3,ease:'back.out(1.1)'});gsap.delayedCall(2.5,()=>{if(cur===0&&!tw&&scrollY<200)turn(1)})}}catch(e){de.classList.add('no3d');self.K3={info:'repli '+e}}})();
if(!RM){const t=new SplitText($$('span',go),{type:'chars'});gsap.from(t.chars,{yPercent:120,opacity:0,duration:.8,stagger:.04,delay:.35,ease:'back.out(1.5)'})}
bb.forEach(b=>b.onclick=()=>{const i=FL.findIndex(f=>f[0]===b.dataset.f);turn(i,i>cur?1:-1)});
let p0=0,acc=0,vx=0,lx=0,drag=false;DRAG(he,(e,dx)=>{if(!drag)return;const d=e.clientX-lx;lx=e.clientX;vx=d;acc+=d;o.ph-=d*.0085;px();const th=mob()?150:230;if(Math.abs(acc)>th){const s=acc>0?-1:1;acc=0;turn(cur+s,s,1)}},e=>{drag=!e.target.closest('a,button');lx=e.clientX;acc=0;vx=0},()=>{if(drag&&!RM&&!(tw&&tw.isActive()))gsap.to(o,{ph:o.ph-vx*.09,duration:1.1,ease:'power3.out',onUpdate:px});drag=false});
if(matchMedia('(hover:hover)').matches)he.addEventListener('pointermove',e=>{gsap.to(m2,{x:e.clientX/innerWidth-.5,duration:.7,onUpdate:px})});
LOOP(he,(t,dt)=>{if(!RM&&!drag&&!(tw&&tw.isActive()))o.ph-=dt*.16;px();G?.draw(t)});addEventListener('resize',()=>{G?.size();place()});
// ---- la carte : chaque plat glisse par-dessus le précédent
$$('.pl article').forEach((a,i)=>{const im=$('.fi img',a),cu=a.querySelector('.cu');gsap.fromTo(im,cu?{rotate:i%2?-24:24,yPercent:30,scale:.7}:{scale:1.35},{rotate:0,yPercent:0,scale:1,ease:'none',scrollTrigger:{trigger:a,start:'top bottom',end:'top top',scrub:.4}});gsap.from($('h3',a),{xPercent:i%2?18:-18,ease:'none',scrollTrigger:{trigger:a,start:'top 95%',end:'top 10%',scrub:.4}})});
// ---- 2019 en compteur mécanique
if(!RM)$$('.ze .n i').forEach((e,i)=>{const n=+e.textContent,k=8+i*4;e.innerHTML=Array.from({length:k+1},(_,j)=>(n+10*9-k+j)%10).join('<br>');gsap.fromTo(e,{y:0},{y:()=>-e.parentElement.offsetHeight*k,duration:1.5+i*.35,ease:'power4.inOut',scrollTrigger:{trigger:'.ze .n',start:'top 82%'}})});
K.rise('.pl>.w h2');K.par('.eq .im img',5);K.rise('.eq h2');
// ---- compte à rebours : jour du printemps 2027 (20 mars)
const J=Math.max(0,Math.ceil((Date.UTC(2027,2,20,5)-Date.now())/864e5)),jb=$('.jr b');jb.textContent=J;if(!J)$('.jr span').textContent='c’est le printemps';if(!RM){const n={v:J+60};gsap.to(n,{v:J,duration:1.6,ease:'power3.out',onUpdate:()=>jb.textContent=Math.round(n.v),scrollTrigger:{trigger:'.jr',start:'top 85%'}});gsap.from('.jr',{scale:.3,rotate:-50,duration:1.2,ease:'back.out(1.4)',scrollTrigger:{trigger:'.pr',start:'top 75%'}})}
K.rise('.pr h2');K.words('.vx .w>blockquote',.18);K.cas('.vx .d');K.rise('.pa h2')}
