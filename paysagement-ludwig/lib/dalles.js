// Dallage vivant : la photo est taillée en vraies dalles irrégulières (volume, chanfrein, épaisseur).
// Au chargement elles se posent une à une ; choisir un autre projet les retourne en vague et la photo suivante apparaît au dos.
self.Dalles=function(cv,opt){
  const gl=cv.getContext('webgl',{antialias:true,alpha:false});if(!gl)return null;
  const VS=`precision highp float;attribute vec3 a,b;attribute vec3 n,m;attribute vec2 c;attribute vec4 s;uniform float T,I,As,H,D,O;uniform vec2 M;varying vec2 l,ce,ax;varying vec3 N;varying float f,op;varying vec3 P;
  mat3 rot(vec3 u,float t){float k=cos(t),q=sin(t),o=1.-k;return mat3(k+u.x*u.x*o,u.y*u.x*o+u.z*q,u.z*u.x*o-u.y*q,u.x*u.y*o-u.z*q,k+u.y*u.y*o,u.z*u.y*o+u.x*q,u.x*u.z*o+u.y*q,u.y*u.z*o-u.x*q,k+u.z*u.z*o);}
  void main(){
    float k=clamp((T*1.75-s.x*.95)/.8,0.,1.);float e=k*k*(3.-2.*k);float li=sin(3.14159*k);
    float i=clamp((I*2.2-s.y*1.35)/.85,0.,1.);float q=1.-pow(1.-i,3.);float po=smoothstep(0.,.75,I);
    float d=distance(c,M);float h=exp(-d*d*26.)*O;
    op=clamp(max(smoothstep(0.,.22,li),max((1.-smoothstep(.86,1.,I)),h*.9)),0.,1.);
    vec3 p=mix(a,b,op);vec3 nn=normalize(mix(m,n,op));
    vec2 u=vec2(cos(s.z),sin(s.z));mat3 R=rot(vec3(u,0.),e*3.14159265+(1.-q)*2.4*(s.w-.5));
    l=p.xy;p=R*p;N=R*nn;ce=c;ax=u;f=n.z;
    p.xy+=c;p.z+=li*(.16+.2*s.w)+h*.035+(1.-q)*(.25+.35*s.w);p.y+=(1.-q)*(1.35+.5*s.w);p.x+=(1.-q)*(s.w-.5)*.6;
    float w=D-(p.z-H);P=p;gl_Position=vec4(p.x/As*2.*D,p.y*2.*D,(w-.05)/(3.)*w*2.-w,w);}`;
  const FS=`precision highp float;uniform sampler2D A,B;uniform vec4 ra,rb;uniform float As;uniform float T;varying vec2 l,ce,ax;varying vec3 N,P;varying float f,op;
  float hs(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5);}float ns(vec2 p){vec2 i=floor(p),g=fract(p);g=g*g*(3.-2.*g);return mix(mix(hs(i),hs(i+vec2(1.,0.)),g.x),mix(hs(i+vec2(0.,1.)),hs(i+vec2(1.,1.)),g.x),g.y);}
  vec2 uv(vec2 w,vec4 r){vec2 t=vec2(w.x/As+.5,.5-w.y);return r.xy+t*r.zw;}
  void main(){vec3 n=normalize(N);float L=max(dot(n,normalize(vec3(-.45,.6,.75))),0.);vec3 c;
    if(f>.5)c=texture2D(A,uv(ce+l,ra)).rgb;else if(f<-.5){vec2 d=2.*dot(l,ax)*ax-l;c=texture2D(B,uv(ce+d,rb)).rgb;}
    else{float g=ns((ce+l)*34.+P.z*90.)*.5+ns((ce*7.+l)*110.+P.z*300.)*.5;c=mix(vec3(.30,.29,.26),vec3(.63,.60,.53),g);}
    float sh=.3+.92*L;float rl=abs(f)>.5?mix(1.,sh,op*(1.-smoothstep(.93,1.,abs(n.z)))):sh;c*=rl;gl_FragColor=vec4(c,1.);}`;
  const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o};
  let Pg;try{Pg=gl.createProgram();gl.attachShader(Pg,sh(gl.VERTEX_SHADER,VS));gl.attachShader(Pg,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(Pg);if(!gl.getProgramParameter(Pg,gl.LINK_STATUS))throw gl.getProgramInfoLog(Pg)}catch(e){console.warn(e);return null}
  gl.useProgram(Pg);const U={};for(let i=0;i<gl.getProgramParameter(Pg,gl.ACTIVE_UNIFORMS);i++){const n=gl.getActiveUniform(Pg,i).name;U[n]=gl.getUniformLocation(Pg,n)}
  const TH=.02,BV=.007;let W,H,As,cnt=0,cells=[];const buf=gl.createBuffer();
  const rnd=(s=>()=>(s=Math.imul(s^s>>>15,2246822519)+0x9e3779b9|0,((s^s>>>13)>>>0)/4294967296))(opt.seed||7);
  const voro=()=>{const cs=W<=760?.2:.225,nx=Math.max(3,Math.round(As/cs)),ny=Math.round(1/cs)+0,S=[];for(let y=-1;y<=ny;y++)for(let x=-1;x<=nx;x++)S.push([((x+.5+(rnd()-.5)*.78+(y&1?.25:-.25))/nx-.5)*As,((y+.5+(rnd()-.5)*.78)/ny-.5)]);
    const out=[];for(const s of S){let p=[[-As*.8,-.9],[As*.8,-.9],[As*.8,.9],[-As*.8,.9]];for(const t of S){if(t===s)continue;const mx=(s[0]+t[0])/2,my=(s[1]+t[1])/2,nx=t[0]-s[0],ny=t[1]-s[1];const q=[];for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length],da=(a[0]-mx)*nx+(a[1]-my)*ny,db=(b[0]-mx)*nx+(b[1]-my)*ny;if(da<=0)q.push(a);if(da*db<0){const k=da/(da-db);q.push([a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k])}}p=q;if(p.length<3)break}
      if(p.length<3)continue;const r=p.filter((a,i)=>{const b=p[(i+1)%p.length];return Math.hypot(a[0]-b[0],a[1]-b[1])>.004});if(r.length<3)continue;if(r.every(a=>Math.abs(a[0])>As/2+.01||Math.abs(a[1])>.51))continue;
      let cx=0,cy=0;r.forEach(a=>{cx+=a[0];cy+=a[1]});cx/=r.length;cy/=r.length;out.push({c:[cx,cy],p:r.map(a=>[a[0]-cx,a[1]-cy])})}return out};
  const build=()=>{cells=voro();const V=[];
    for(const o of cells){const n=o.p.length,raw=[],st=[];for(let i=0;i<n;i++){const a=o.p[(i+n-1)%n],b=o.p[i],c=o.p[(i+1)%n];const j=(q,k)=>[b[0]+(q[0]-b[0])*k,b[1]+(q[1]-b[1])*k];for(const [q,k] of [[a,.24],[a,.07],[c,.07],[c,.24]]){raw.push(b);const z=j(q,k),r=Math.hypot(...z)||1,g=1-Math.min(.16,.0075/r*1.0);st.push([z[0]*g*(1+(rnd()-.5)*.018),z[1]*g*(1+(rnd()-.5)*.018)])}}
      const m=raw.length,ox=o.c[0]/As+.5,oy=o.c[1]+.5,s=[Math.min(1,(ox*.75+(1-oy)*.25)*.9+rnd()*.1),Math.min(1,oy*.62+rnd()*.38),rnd()*6.283,rnd()];
      const inn=st.map(a=>{const r=Math.hypot(...a)||1;return[a[0]*(1-BV/r),a[1]*(1-BV/r)]});
      const v=(ra,sa,za,zb,nn,mm)=>V.push(ra[0],ra[1],za,sa[0],sa[1],zb,...nn,...mm,...o.c,...s);
      for(let i=0;i<m;i++){const j=(i+1)%m,ex=st[j][1]-st[i][1],ey=-(st[j][0]-st[i][0]),el=Math.hypot(ex,ey)||1,e=[ex/el,ey/el];const F=[0,0,1],K=[0,0,-1];
        v([0,0],[0,0],TH,TH,F,F);v(raw[i],inn[i],TH,TH,F,F);v(raw[j],inn[j],TH,TH,F,F);
        v([0,0],[0,0],-TH,-TH,K,K);v(raw[j],inn[j],-TH,-TH,K,K);v(raw[i],inn[i],-TH,-TH,K,K);
        const R=[[inn,TH],[st,TH-BV],[st,-TH+BV],[inn,-TH]],Nn=[[e[0]*.7,e[1]*.7,.45],[e[0],e[1],0],[e[0]*.7,e[1]*.7,-.45]];
        for(let k=0;k<3;k++){const [A,z]=R[k],[B,y]=R[k+1],nn=Nn[k];const za=k<2?TH*(k?-.2:1):-TH*.2;v(raw[i],A[i],k==0?TH:z,z,nn,nn);v(raw[i],B[i],k==2?-TH:y,y,nn,nn);v(raw[j],A[j],k==0?TH:z,z,nn,nn);v(raw[j],A[j],k==0?TH:z,z,nn,nn);v(raw[i],B[i],k==2?-TH:y,y,nn,nn);v(raw[j],B[j],k==2?-TH:y,y,nn,nn)}}}
    cnt=V.length/18;gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(V),gl.STATIC_DRAW);
    [['a',3,0],['b',3,3],['n',3,6],['m',3,9],['c',2,12],['s',4,14]].forEach(([n,k,o])=>{const l=gl.getAttribLocation(Pg,n);if(l>=0){gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,k,gl.FLOAT,false,72,o*4)}})};
  const tx={},img=s=>new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=j;i.src=s});
  const load=async k=>{if(tx[k])return tx[k];if(!self.PH?.[k])await new Promise((r,j)=>{const s=document.createElement('script');s.src=`ph/${k}.js`;s.onload=r;s.onerror=j;document.head.append(s)});const i=await img(PH[k]);const t=gl.createTexture();gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,t);for(const [a,b] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,i);return tx[k]={t,w:i.width,h:i.height,f:opt.focus[k]||[.5,.5]}};
  const cad=b=>{const r=b.w/b.h;let w=1,h=1;if(r>As)w=As/r;else h=r/As;return[(1-w)*b.f[0],(1-h)*b.f[1],w,h]};
  const S={T:0,I:0,O:0,a:null,b:null,mx:9,my:9,tx:9,ty:9,vis:true,d:1,to:0};
  const fit=()=>{const dpr=Math.min(devicePixelRatio||1,W<=760?2:1.75);const w=cv.clientWidth,h=cv.clientHeight;if(w===W&&Math.abs(h-H)<90&&cnt)return;W=w;H=h;const d2=Math.min(devicePixelRatio||1,1.75);cv.width=W*d2;cv.height=H*d2;As=W/H;build();S.d=1};
  gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE);gl.cullFace(gl.BACK);gl.clearColor(...(opt.sol||[.075,.085,.06]),1);
  const draw=()=>{gl.viewport(0,0,cv.width,cv.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);if(!S.a)return;const b=S.b||S.a;gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,S.a.t);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,b.t);gl.uniform1i(U.A,0);gl.uniform1i(U.B,1);gl.uniform4f(U.ra,...cad(S.a));gl.uniform4f(U.rb,...cad(b));gl.uniform1f(U.T,S.T);gl.uniform1f(U.I,S.I);gl.uniform1f(U.O,S.O);gl.uniform1f(U.As,As);gl.uniform1f(U.H,TH);gl.uniform1f(U.D,1.5);gl.uniform2f(U.M,S.mx,S.my);gl.drawArrays(gl.TRIANGLES,0,cnt)};
  let on=0,last=0;const loop=n=>{if(!on)return;const dt=Math.min(.05,(n-last)/1000);last=n;const k=1-Math.exp(-dt*9);const mv=Math.abs(S.tx-S.mx)+Math.abs(S.ty-S.my);if(S.mx>8&&S.tx<8){S.mx=S.tx;S.my=S.ty}S.mx+=(S.tx-S.mx)*k;S.my+=(S.ty-S.my)*k;const od=S.to-S.O;S.O+=od*k;if(S.d||S.T>0||S.I<1||mv>.001||Math.abs(od)>.004){draw();S.d=0}requestAnimationFrame(loop)};
  const go=()=>{if(!on&&S.vis&&!document.hidden){on=1;last=performance.now();requestAnimationFrame(loop)}};
  new IntersectionObserver(([e])=>{S.vis=e.isIntersecting;if(S.vis)go();else on=0}).observe(cv);document.addEventListener('visibilitychange',()=>{if(document.hidden)on=0;else go()});addEventListener('resize',fit);fit();
  let tw=null,j=0;
  return{load,S,get n(){return cells.length},souris(x,y,o){S.tx=(x-.5)*As;S.ty=.5-y;S.to=o},
    async show(k,anim=1){const q=++j,b=await load(k);if(q!==j)return;if(!S.a){S.a=b;go();if(!anim){S.I=1;S.d=1;return}tw=gsap.to(S,{I:1,duration:2.6,ease:'none',onComplete:()=>S.d=1});return}
      if(tw?.isActive()){tw.progress(1)}if(S.a===b)return;S.b=b;S.T=0;tw=gsap.to(S,{T:1,duration:1.9,ease:'none',onComplete(){S.a=b;S.b=null;S.T=0;S.d=1}})}}};
