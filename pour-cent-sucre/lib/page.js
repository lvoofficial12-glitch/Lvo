
{K.nav(40);const de=document.documentElement,he=$('#h0'),cv=$('#cv'),jg=$('#jg'),q=$('.hero .q'),im=$$('.pr img');const o={p:RM?100:0,lv:RM?1:0,pour:0,spr:1};let G=null,last=-1,cur=-1,W=0,H=0;
// le chiffre est écrit dans une petite toile, puis coulé en sucre par le shader
const tc=document.createElement('canvas'),x2=tc.getContext('2d',{willReadFrequently:true});let box=[0,0,1,1];
const mob=()=>innerWidth<901;
const write=n=>{const r=he.getBoundingClientRect();W=r.width;H=r.height;const s=Math.min(1,900/Math.max(W,H));tc.width=Math.round(W*s);tc.height=Math.round(H*s);x2.fillStyle='#000';x2.fillRect(0,0,tc.width,tc.height);const m=mob(),t=n+'%';const mz=n>99?'100%':'88%';let fs=m?W*.44:Math.min(W*.25,H*.5);x2.font=`400 ${fs*s}px Bw`;x2.letterSpacing=(-.03*fs*s)+'px';let w=x2.measureText(mz).width/s;const maxW=m?W-30:W*.575;if(w>maxW){fs*=maxW/w;x2.font=`400 ${fs*s}px Bw`;x2.letterSpacing=(-.03*fs*s)+'px';w=x2.measureText(mz).width/s}
 const x=m?W/2:Math.max(20,W*.035),cap=fs*.72,base=m?Math.max(78,H*.1)+cap+6:(H-150+72)/2+cap/2;x2.textAlign=m?'center':'left';x2.fillStyle='#fff';x2.fillText(t,x*s,base*s);box=[0,1-base/H,1,cap/H];
 if(G){const g=G.gl;g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,tx);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,true);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,tc);g.generateMipmap(g.TEXTURE_2D);G.u.yb=box[1];G.u.yh=box[3]}};let tx=null;
const frag=`float M(vec2 u,float l){return textureLod(tw,u,l).r;}
float ht(vec2 u){return M(u,1.)*.12+M(u,2.)*.2+M(u,3.)*.36+M(u,4.)*.32;}
vec4 cell(vec2 p){vec2 g=floor(p);float b=9.;vec2 id=g;vec2 bd=vec2(0);for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 q=g+vec2(i,j);vec2 d=q+h2(q)*.86-p;float l=dot(d,d);if(l<b){b=l;id=q;bd=d;}}return vec4(id,sqrt(b),bd.x*bd.x);}
void main(){vec3 Y=vec3(1.,.824,.122);vec2 px=1./R;float dp=R.y/900.;
 float sh=M(v+vec2(-9.,16.)*px*dp,3.2)*.6+M(v+vec2(-20.,38.)*px*dp,4.6)*.4;vec3 c=Y*(1.-sh*vec3(.16,.3,.62));c+=vec3(.05,.05,.03)*smoothstep(1.,.0,length((v-vec2(.7,.62))*vec2(R.x/R.y,1.)));
 float a=smoothstep(.42,.58,M(v,0.));
 if(a>.001||pour>.001){vec2 e=px*2.2*max(dp,.7);float h=ht(v);vec2 n=vec2(ht(v-vec2(e.x,0))-ht(v+vec2(e.x,0)),ht(v-vec2(0,e.y))-ht(v+vec2(0,e.y)))*3.4;vec3 N=normalize(vec3(n,.62));vec3 S=normalize(vec3(-.45+mo.x*.5,.75+mo.y*.3,.7));
  float y=(v.y-yb)/yh;float top=lv*1.06-.02+(ns(vec2(v.x*22.,3.))-.5)*.05*step(lv,.985)+(ns(vec2(v.x*90.,T*pour*6.))-.5)*.02;float inS=smoothstep(.0,.012,top-y);
  // coque de verre jaune
  float di=max(dot(N,S),0.);float ri=pow(1.-N.z,1.6);vec3 gl=Y*(.86-.2*(1.-h))+vec3(1.,.93,.6)*pow(max(dot(reflect(-S,N),vec3(0,0,1)),0.),26.)*.9+vec3(1.,.95,.7)*ri*.55-vec3(.05,.12,.1)*smoothstep(.9,.4,h);
  // grains
  float gs=4.6*max(dp,.62);vec4 k=cell(v*R/gs);vec2 rr=h2(k.xy+3.7)-.5;vec3 gn=normalize(N+vec3(rr*1.5,0.));float r1=h1(k.xy*1.7+9.);float df=.72+.34*dot(gn,S);vec3 su=vec3(1.,.985,.95)*df;su-=smoothstep(.35,.75,k.z)*vec3(.1,.13,.17);su+=pow(max(dot(reflect(-S,gn),vec3(0,0,1)),0.),18.)*.55;su*=.8+.25*h+.12*di;
  vec4 k2=cell(v*R/(gs*3.1)+7.);float r2=h1(k2.xy+1.3);float on=step(r2,spr*.34)*smoothstep(.42,.34,k2.z);vec3 sc=r2*3.<spr*.2?vec3(1.,.27,.5):r2*3.<spr*.45?vec3(.36,.1,.36):r2*3.<spr*.7?vec3(.2,.72,.86):vec3(1.,.55,.1);float dome=1.-k2.z*k2.z*4.6;sc=sc*(.62+.45*dome)+vec3(.8)*pow(max(dome,0.),14.)*.7;su=mix(su,sc,on);
  su-=vec3(.12,.16,.2)*smoothstep(.05,.0,top-y)*step(lv,.99)*.6;
  vec3 f=mix(gl,su,inS);
  // pluie de sucre au-dessus du niveau
  vec2 gp=vec2(v.x*R.x/(gs*1.5),0);float cl=floor(gp.x);float sp=1.6+h1(vec2(cl,2.))*1.4;float yy=v.y*R.y/(gs*7.)+T*sp*5.+h1(vec2(cl,5.))*30.;float dr=step(.72,h1(vec2(cl,floor(yy))))*smoothstep(.5,.3,abs(fract(yy)-.5)*2.)*smoothstep(.5,.2,abs(fract(gp.x)-.5));f=mix(f,vec3(1.),dr*pour*(1.-inS)*.95);
  c=mix(c,f,a);}
 o=vec4(c,1);}`;
const LV=[[8, "danoise", "À peine sucré", "Une viennoiserie du matin."], [28, "beignet", "Un petit creux", "Un beignet roulé dans le sucre."], [48, "macarons", "Ça se place bien", "Des macarons, par deux."], [66, "dome", "On se gâte", "Des chocolats au décor peint."], [85, "fleurs", "C’est la fête", "Un gâteau en chiffres, avec des fleurs."], [100, "monstre", "100 % sucré", "Un gâteau qui a de la personnalité."]];
const say=()=>{let i=LV.findIndex(l=>o.p<=l[0]+7);if(i<0)i=LV.length-1;if(i===cur)return;const d=i>cur?1:-1;cur=i;im.forEach((e,j)=>{gsap.killTweensOf(e);if(j===i)RM?gsap.set(e,{opacity:1}):gsap.fromTo(e,{opacity:0,scale:.55,rotate:d*16,y:90},{opacity:1,scale:1,rotate:0,y:0,duration:.75,ease:'back.out(1.7)'});else gsap.to(e,{opacity:0,scale:.7,y:-70,duration:RM?0:.22})})};
const px=()=>{const n=Math.round(o.p);if(n!==last){last=n;write(n)}if(G){G.u.lv=o.lv;G.u.pour=o.pour;G.u.spr=o.p/100}jg.value=n;jg.style.setProperty('--p',n+'%')};
const talk=()=>{const l=LV[cur];if(l)q.textContent=`${l[2]}. ${l[3]}`};
document.fonts.load('400 40px Bw').then(async()=>{write(Math.round(o.p));try{if(location.hash==='#sans3d')throw 'demandé';G=await GQ(cv,frag,{tw:tc.toDataURL()},{lv:o.lv,pour:0,spr:1,yb:box[1],yh:box[3],mo:[0,0]});tx=G.gl.getParameter(G.gl.TEXTURE_BINDING_2D);last=-1;px();G.draw(1);self.K3={info:'sucre ok'}}catch(e){de.classList.add('no3d');self.K3={info:'repli '+e}}
 if(RM){say();return}
 gsap.timeline({onComplete:()=>{q.textContent='Et vous, sucré à combien ? Glissez.'}}).to(o,{p:100,lv:1,duration:2.7,ease:'power1.inOut',onUpdate(){o.pour=Math.sin(Math.PI*Math.min(1,this.progress()));px();const i=LV.findIndex(l=>o.p<=l[0]+7);if(i!==cur&&(i===LV.length-1||this.progress()>.97||i%2))say()}},.35).add(say)});
let idle;jg.addEventListener('input',()=>{const t=+jg.value;gsap.killTweensOf(o);o.p=t;o.pour=1;say();talk();gsap.to(o,{lv:Math.max(.0,t/100),duration:RM?0:.45,ease:'power2.out',onUpdate:px});gsap.to(o,{pour:0,duration:.6,delay:.25,onUpdate:px});px();clearTimeout(idle);idle=setTimeout(()=>{$('[name="Idée"]').placeholder=`Je suis sucré à ${t} %…`},300)});
if(matchMedia('(hover:hover)').matches)he.addEventListener('pointermove',e=>{const X=e.clientX/innerWidth-.5,Y=e.clientY/innerHeight-.5;if(G)gsap.to(G.u.mo,{0:X*1.6,1:-Y*1.6,duration:.6});if(!RM)gsap.to('.pr',{x:X*-22,y:Y*-14,duration:.9})});
let rw=innerWidth;LOOP(he,t=>G?.draw(t));addEventListener('resize',()=>{if(Math.abs(innerWidth-rw)<2&&mob())return;rw=innerWidth;G?.size();last=-1;px()});
// ---- gâteau qui grandit
const sv=$('.gx svg'),nb=$('#nb'),ou=$('output');const pick={occ:'',gen:''};
const cake=n=>{const t=n<=14?1:n<=30?2:n<=50?3:4,ST=[[190,92],[150,80],[112,70],[78,60]].slice(0,t);let y=430,h='<ellipse cx="260" cy="432" rx="230" ry="20" fill="#d9a800"/>';const k=n<=14?.62+n/14*.38:1;ST.forEach(([r,hh],i)=>{r*=k;hh*=.75+.25*k;const c=['#3b0f33','#ffffff','#ff5c8a','#3b0f33'][i],g=['#ff5c8a','#3b0f33','#ffffff','#ffd21f'][i];y-=hh;const L=260-r,R=260+r;let d=`M${L} ${y+8}`;const m=Math.max(5,Math.round(r/18)),st=2*r/m;for(let j=0;j<m;j++){const dy=14+((j*37+i*13)%5)*6;d+=`q${st/2} ${dy*2} ${st} 0`}
 h+=`<g class="et"><rect x="${L}" y="${y}" width="${2*r}" height="${hh}" rx="12" fill="${c}"/><path d="${d}V${y}Q${R} ${y-10} ${R-12} ${y-10}H${L+12}Q${L} ${y-10} ${L} ${y}Z" fill="${g}"/></g>`});const b=Math.min(9,Math.max(1,Math.round(n/6))),tr=ST[t-1][0]*k*.72;for(let i=0;i<b;i++){const x=260+(b>1?(i/(b-1)-.5)*2*tr:0);h+=`<g class="bo"><rect x="${x-4}" y="${y-46}" width="8" height="38" rx="3" fill="#fff"/><path d="M${x} ${y-70}q11 14 0 22q-11-8 0-22z" fill="#ff5c8a"/></g>`}sv.innerHTML=h;return t};let pt=0;
const mix=()=>{const n=+nb.value;ou.textContent=n;nb.style.setProperty('--p',(n-4)/76*100+'%');const t=cake(n);if(t!==pt&&!RM){gsap.from('.gx .et:last-of-type',{y:-60,opacity:0,duration:.45,ease:'bounce.out'})}pt=t;$('#f4').value=[pick.occ,`${n} personnes`,pick.gen].filter(Boolean).join(', ')};nb.addEventListener('input',mix);
$$('.gt .o').forEach(g=>$$('button',g).forEach(b=>b.onclick=()=>{const w=b.getAttribute('aria-pressed')==='true';$$('button',g).forEach(x=>x.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed',!w);pick[g.dataset.k]=w?'':b.textContent;mix();if(!RM)gsap.fromTo('.gx svg',{rotate:-2},{rotate:0,duration:.7,ease:'elastic.out(1.4,.4)'})}));mix();$('#f4').value='';$('#go').addEventListener('click',mix);
// ---- le comptoir
const r=$('.cp .r'),[pv,nx]=$$('.cp .fl button');const go=d=>r.scrollBy({left:d*Math.max(340,innerWidth*.6),behavior:RM?'auto':'smooth'});pv.onclick=()=>go(-1);nx.onclick=()=>go(1);
K.rise('.tt h2',{y:110});gsap.from('.tt figure button',{clipPath:'circle(0% at 50% 60%)',duration:1.1,stagger:.12,ease:'power3.inOut',clearProps:'clipPath',scrollTrigger:{trigger:'.tt .g',start:'top 82%'}});K.rise('.gt h2');gsap.from('.gx svg',{yPercent:60,duration:1,ease:'back.out(1.3)',scrollTrigger:{trigger:'.gx',start:'top 80%'}});K.rise('.cp h2');gsap.from('.cp article',{x:260,rotate:5,duration:1,stagger:.07,ease:'power3.out',clearProps:'transform',scrollTrigger:{trigger:'.cp .r',start:'top 85%'}});K.par('.pv .im img',5);K.rise('.pv h2');
{const b=$('.vx .big');const t=new SplitText(b,{type:'chars'});gsap.from(t.chars,{yPercent:-130,rotate:i=>[-20,14,-9,18][i%4],opacity:0,duration:1.1,stagger:.12,ease:'bounce.out',scrollTrigger:{trigger:b,start:'top 78%'}})}K.cas('.vx .g');K.rise('.pa h2')}
