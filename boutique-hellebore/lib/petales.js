// Bouquet en relief : la vraie photo détourée est posée sur un maillage bombé qui suit le pointeur.
// Changer d'occasion : le bouquet se défait en pétales, qui volent et composent le suivant.
self.Petales=function(cv,opt){
  const gl=cv.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true});if(!gl||gl.getParameter(gl.MAX_VERTEX_TEXTURE_IMAGE_UNITS)<1)return null;
  const N=innerWidth<760?3800:7000,hp='precision highp float;';
  const comp=(a,b)=>{const P=gl.createProgram();for(const [t,s] of [[gl.VERTEX_SHADER,a],[gl.FRAGMENT_SHADER,b]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);gl.attachShader(P,o)}gl.linkProgram(P);const U={};for(let i=0;i<gl.getProgramParameter(P,gl.ACTIVE_UNIFORMS);i++){const n=gl.getActiveUniform(P,i).name;U[n]=gl.getUniformLocation(P,n)}return{P,U,a:n=>gl.getAttribLocation(P,n)}};
  const proj=`uniform vec2 R,C,Q;uniform float S,Z;
  vec4 pr(vec3 p){float a=Q.x,b=Q.y;p.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*p.xz;p.yz=mat2(cos(b),sin(b),-sin(b),cos(b))*p.yz;float w=1./(1.-p.z*.42);vec2 s=C+p.xy*S*w;return vec4(s/R*2.-1.,-p.z*.2,1.)*vec4(1.,-1.,1.,1.)+vec4(0.,0.,0.,w*0.);}`;
  let M,G;try{
  M=comp(hp+proj+`attribute vec2 p;uniform sampler2D D;uniform vec2 A;varying vec2 v;varying float z;void main(){v=p;z=texture2D(D,p).r;gl_Position=pr(vec3((p.x-.5)*A.x,(p.y-.5)*A.y,(z-.45)*Z));}`,
  hp+`uniform sampler2D I,D;uniform float K,V;uniform vec2 L;varying vec2 v;varying float z;void main(){vec4 c=texture2D(I,v);vec3 d=texture2D(D,v).rgb;float e=smoothstep(K-.05,K+.05,d.g*1.0);float a=c.a*mix(e,1.-e,V);if(a<.02)discard;
   float h=.004;vec2 g=vec2(texture2D(D,v+vec2(h,0.)).r-texture2D(D,v-vec2(h,0.)).r,texture2D(D,v+vec2(0.,h)).r-texture2D(D,v-vec2(0.,h)).r);
   float li=dot(g,L);vec3 o=c.rgb*(1.+clamp(li*2.4,-.3,.34));gl_FragColor=vec4(o*a,a);}`);
  G=comp(hp+proj+`attribute vec3 a,b,ca,cb;attribute vec4 s;uniform float T,E;varying vec3 c;varying float r,o;varying vec2 f;
   void main(){float k=clamp((T-s.x*.38)/.62,0.,1.);float e=k*k*(3.-2.*k);float m=sin(k*3.14159);
   vec3 p=mix(a,b,e);float an=s.y*6.283+e*(3.+3.*s.z);
   p.x+=(cos(an)*.34+(s.w-.5)*.9)*m*(.5+s.z);p.y+=(sin(an*.8)*.3-.32*s.z)*m;p.z+=(.2+.7*s.w)*m;
   gl_Position=pr(p);c=mix(ca,cb,smoothstep(.3,.75,k));r=s.y*6.283+k*9.*(s.w-.5);f=vec2(.42+.4*abs(cos(k*11.*s.z+s.y*6.)),1.);
   o=smoothstep(0.,.05,k)*(1.-smoothstep(.93,1.,k));gl_PointSize=S*E*(.7+.9*s.w+1.5*m*s.z);}`,
  hp+`varying vec3 c;varying float r,o;varying vec2 f;void main(){vec2 q=gl_PointCoord*2.-1.;q=mat2(cos(r),-sin(r),sin(r),cos(r))*q;q/=f;float d=length(vec2(q.x*(1.15+.5*q.y),q.y));float a=(1.-smoothstep(.86,1.,d))*o;if(a<.02)discard;vec3 k=c*(.86+.3*(q.y*.5+.5))+.05*(1.-abs(q.x));gl_FragColor=vec4(k*a,a);}`)}catch(e){console.warn(e);return null}
  // maillage
  const nx=96,ny=120,gv=[],gi=[];for(let y=0;y<=ny;y++)for(let x=0;x<=nx;x++)gv.push(x/nx,y/ny);for(let y=0;y<ny;y++)for(let x=0;x<nx;x++){const i=y*(nx+1)+x;gi.push(i,i+1,i+nx+1,i+1,i+nx+2,i+nx+1)}
  const vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(gv),gl.STATIC_DRAW);const ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(gi),gl.STATIC_DRAW);
  const pb=gl.createBuffer(),PA=new Float32Array(N*16);for(let i=0;i<N;i++){PA.set([i/N,Math.random(),Math.random(),Math.random()],i*16+12)}
  const tex=(im,u)=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,t);for(const [a,b] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);return t};
  const img=s=>new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=j;i.src=s});
  const B={};const load=async k=>{if(B[k])return B[k];if(!self.BQ?.[k])await new Promise((r,j)=>{const s=document.createElement('script');s.src=`bq/${k}.js`;s.onload=r;s.onerror=j;document.head.append(s)});
    const q=BQ[k],[i,d]=await Promise.all([img(q.i),img(q.d)]);const m=Math.max(q.w,q.h),A=[q.w/m,q.h/m];
    const cx=document.createElement('canvas'),w=cx.width=d.width,h=cx.height=d.height,g=cx.getContext('2d',{willReadFrequently:true});g.drawImage(d,0,0);const Dd=g.getImageData(0,0,w,h).data;g.clearRect(0,0,w,h);g.drawImage(i,0,0,w,h);const I=g.getImageData(0,0,w,h).data;
    const L=[];for(let p=0;p<w*h;p++)if(I[p*4+3]>190)L.push(p);const pick=[];for(let n=0;n<N;n++)pick.push(L[Math.random()*L.length|0]);pick.sort((a,b)=>Dd[a*4+1]-Dd[b*4+1]);
    const pos=new Float32Array(N*3),col=new Float32Array(N*3);pick.forEach((p,n)=>{const x=(p%w+Math.random())/w,y=((p/w|0)+Math.random())/h;pos.set([(x-.5)*A[0],(y-.5)*A[1],(Dd[p*4]/255-.45)*.25],n*3);col.set([I[p*4]/255,I[p*4+1]/255,I[p*4+2]/255],n*3)});
    return B[k]={A,ti:tex(i,0),td:tex(d,1),pos,col}};
  const S={cx:.5,cy:.5,sz:.8,rx:0,ry:0,tx:0,ty:0,t:1,cur:null,old:null,vis:true,sway:0};
  let W,H,dpr;const fit=()=>{dpr=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;const b=opt.box();S.cx=b.x;S.cy=b.y;S.sz=b.s;S.dirty=1};
  const uni=(p)=>{gl.uniform2f(p.U.R,W,H);gl.uniform2f(p.U.C,S.cx,S.cy);gl.uniform2f(p.U.Q,S.rx,S.ry);gl.uniform1f(p.U.S,S.sz);gl.uniform1f(p.U.Z,.25)};
  const mesh=(b,k,v)=>{gl.useProgram(M.P);uni(M);gl.uniform2f(M.U.A,...b.A);gl.uniform1f(M.U.K,k);gl.uniform1f(M.U.V,v);gl.uniform2f(M.U.L,.35+S.rx*2.2,.5+S.ry*2.2);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,b.ti);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,b.td);gl.uniform1i(M.U.I,0);gl.uniform1i(M.U.D,1);gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);const a=M.a('p');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);gl.drawElements(gl.TRIANGLES,gi.length,gl.UNSIGNED_SHORT,0)};
  const parts=t=>{gl.useProgram(G.P);uni(G);gl.uniform1f(G.U.T,t);gl.uniform1f(G.U.E,.021*dpr);gl.bindBuffer(gl.ARRAY_BUFFER,pb);[['a',3,0],['b',3,3],['ca',3,6],['cb',3,9],['s',4,12]].forEach(([n,c,o])=>{const l=G.a(n);if(l<0)return;gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,c,gl.FLOAT,false,64,o*4)});gl.drawArrays(gl.POINTS,0,N);[...'b'].length;for(let i=0;i<5;i++)gl.disableVertexAttribArray(i)};
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.clearColor(0,0,0,0);
  const draw=()=>{gl.viewport(0,0,cv.width,cv.height);gl.clear(gl.COLOR_BUFFER_BIT);if(!S.cur)return;const t=S.t;
    if(t<1){if(S.old)mesh(S.old,t/.4*1.1-.05,0);mesh(S.cur,(t-.6)/.4*1.1-.05,1);parts(t)}else mesh(S.cur,1.2,1)};
  let last=0,on=0;const loop=n=>{if(!on)return;const d=Math.min(.05,(n-last)/1000||0);last=n;const k=1-Math.exp(-d*5);S.sway+=d;const sw=opt.still?0:Math.sin(S.sway*.7)*.05;const dx=S.tx+sw-S.rx,dy=S.ty-S.ry;S.rx+=dx*k;S.ry+=dy*k;if(S.t<1||S.dirty||Math.abs(dx)+Math.abs(dy)>.0006){draw();S.dirty=0}requestAnimationFrame(loop)};
  const start=()=>{if(!on&&S.vis&&!document.hidden){on=1;last=performance.now();requestAnimationFrame(loop)}};
  new IntersectionObserver(([e])=>{S.vis=e.isIntersecting;if(S.vis)start();else on=0}).observe(cv);document.addEventListener('visibilitychange',()=>{if(document.hidden)on=0;else start()});
  addEventListener('resize',fit);fit();
  let tw=null,jeton=0;
  return{load,fit,tilt(x,y){S.tx=x;S.ty=y},async show(k,anim=1){const j=++jeton;const b=await load(k);if(j!==jeton)return;if(S.cur===b&&S.t>=1)return;tw?.kill?.();const o=S.cur;S.old=o;S.cur=b;
      for(let n=0;n<N;n++){const i=n*16;if(o){PA.set(o.pos.subarray(n*3,n*3+3),i);PA.set(o.col.subarray(n*3,n*3+3),i+6)}else{const x=(Math.random()-.5)*2.6;PA[i]=x;PA[i+1]=-1-Math.random()*.8;PA[i+2]=Math.random()*.6;PA.set(b.col.subarray(n*3,n*3+3),i+6)}PA.set(b.pos.subarray(n*3,n*3+3),i+3);PA.set(b.col.subarray(n*3,n*3+3),i+9)}
      gl.bindBuffer(gl.ARRAY_BUFFER,pb);gl.bufferData(gl.ARRAY_BUFFER,PA,gl.DYNAMIC_DRAW);S.dirty=1;start();
      if(!anim){S.t=1;return}S.t=0;tw=gsap.to(S,{t:1,duration:o?2:2.3,ease:'power1.inOut',onComplete:()=>S.dirty=1})},S,N}};
