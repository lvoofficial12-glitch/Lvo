// Du sirop d'érable qui coule sur la nappe à carreaux : épaisseur, réfraction et reflets calculés. Il suit le pointeur et descend avec le défilement.
self.Sirop=function(cv,opt={}){
  const gl=cv.getContext('webgl',{antialias:false,alpha:false});if(!gl)return null;const N=opt.n||11,Q=12;
  const fs=`precision highp float;uniform vec2 R;uniform float T,P,Px,O;uniform vec3 G[${N}];uniform vec3 M[${Q}];
  float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1.,0.)),f.x),mix(hs(i+vec2(0.,1.)),hs(i+vec2(1.,1.)),f.x),f.y);}
  float sm(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
  float df(vec2 p){p.y-=O;float w=.055+.03*sin(p.x*3.1+.6)+.018*sin(p.x*7.3+2.);float d=p.y-w-P*2.1*(.75+.25*sin(p.x*2.3+1.));
    for(int i=0;i<${N};i++){vec3 g=G[i];float y=clamp(p.y,-.2,g.y);float k=smoothstep(g.y-g.z*3.2,g.y,p.y);float r=g.z*mix(.62+.3*smoothstep(.22,0.,p.y),1.08,k);float sw=.012*sin(p.y*6.+g.x*20.);float e=length(vec2(p.x-g.x-sw,(p.y-y)*.86))-r;d=sm(d,e,.075);}
    for(int i=0;i<${Q};i++){vec3 m=M[i];if(m.z>.002)d=sm(d,length(p+vec2(0.,O)-m.xy)-m.z,.11);}
    return d;}
  float ht(vec2 p){float d=df(p);float t=clamp(-d/.03,0.,1.);float a=sqrt(max(0.,1.-(1.-t)*(1.-t)));float w=1.-exp(-max(-d,0.)*46.);return .026*mix(a,w,.55);}
  vec3 flo(vec2 p){float s=.168;vec2 b=vec2(0.);vec2 q=fract(p/s*.5);vec2 e=vec2(.012);b=smoothstep(.5-e,.5+e,q)-smoothstep(1.-e,vec2(1.),q)+(1.-smoothstep(vec2(0.),e,q))*.0;vec3 ro=vec3(.74,.035,.085),no=vec3(.052,.04,.045);float pl=ns(p*1.7+3.)*.6+ns(p*3.9)*.4;return mix(ro,no,(b.x+b.y)*.5)*(.62+.62*pl);}
  vec3 nap(vec2 p){float s=.168;vec2 q=p/s;vec2 b=step(.5,fract(q*.5));float th=Px;vec2 f=p/th;float tw=step(.5,fract((f.x+f.y)*.25));float th2=.86+.14*sin(f.x*1.5708)*sin(f.y*1.5708);
    vec3 ro=vec3(.74,.035,.085),no=vec3(.052,.04,.045);vec3 a=mix(ro,no,b.x),c=mix(ro,no,b.y);vec3 o=mix(a,c,tw)*th2;o*=.9+.2*ns(p*90.);float pl=ns(p*1.7+3.)*.6+ns(p*3.9)*.4;return o*(.62+.62*pl);}
  void main(){vec2 p=vec2(gl_FragCoord.x-.5*R.x,R.y-gl_FragCoord.y)/R.y;float d=df(p);vec3 c;
    float e=.0035;float ds=df(p-vec2(.012,.02));vec3 base=nap(p);
    if(d>0.){float sh=1.-.55*smoothstep(.035,-.012,ds);c=base*sh;}
    else{float h=ht(p);vec2 g=vec2(ht(p+vec2(e,0.))-h,ht(p+vec2(0.,e))-h)/e;float fl=ns(vec2(p.x*9.,p.y*2.2-T*.1))*.5+ns(vec2(p.x*21.,p.y*4.-T*.16))*.25;g+=(vec2(ns(vec2(p.x*9.+.5,p.y*2.2-T*.1)),ns(vec2(p.x*9.,p.y*2.2+.4-T*.1)))-fl*1.33)*.22;
      vec3 n=normalize(vec3(-g.x*1.25,-g.y*1.25,1.));vec2 q=p-n.xy*h*.55;vec3 b=mix(flo(q),nap(q),.22);
      float k=h*34.+P*2.2*smoothstep(0.,.02,h);float lu=dot(b,vec3(.6,.3,.1));vec3 tr=exp(-k*vec3(.5,1.7,5.));
      vec3 am=mix(vec3(1.,.63,.13),vec3(.60,.235,.018),smoothstep(.05,1.15,k));am=mix(am,vec3(.36,.115,.008),smoothstep(1.,3.4,k)*.7);
      float df2=.62+.5*dot(n,normalize(vec3(.3,.72,.62)));c=am*df2*(.55+.75*lu*2.2)*1.02+b*tr*.42;
      float ri=smoothstep(.15,.95,n.y)*smoothstep(0.,.01,h);c+=vec3(1.,.55,.12)*ri*.2;
      vec3 r=reflect(vec3(0.,0.,-1.),n);r.y=-r.y;
      float w=smoothstep(-.98,-.86,r.x)*(1.-smoothstep(-.62,-.42,r.x))*smoothstep(-.45,-.2,r.y)*(1.-smoothstep(.55,.8,r.y));float w2=smoothstep(.2,.34,r.y)*(1.-smoothstep(.6,.76,r.y))*smoothstep(-.5,-.36,r.x)*(1.-smoothstep(-.12,.02,r.x));
      c+=vec3(1.,.95,.84)*(w*.5+w2*.75);float f=pow(1.-max(n.z,0.),3.);c*=1.-.35*f*(1.-ri);
      c=mix(base*.5,c,smoothstep(0.,-.0035,d));}
    c=pow(c,vec3(.94));c=mix(c,vec3(.478,.2,.02),smoothstep(.22,.62,P)*smoothstep(0.,-.05,d));gl_FragColor=vec4(c,1.);}`;
  const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o};
  let P;try{P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))throw gl.getProgramInfoLog(P)}catch(e){console.warn(e);return null}
  gl.useProgram(P);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
  const U=n=>gl.getUniformLocation(P,n),u={R:U('R'),T:U('T'),P:U('P'),Px:U('Px'),O:U('O'),G:U('G[0]'),M:U('M[0]')};
  let W,H,D,As,on=0,last=0,vis=true,t=opt.fixe?9:0,p=0,pc=0;const g=new Float32Array(N*3),m=new Float32Array(Q*3),tr=[];
  const FX=opt.x||[-.46,-.37,-.29,-.2,-.09,.03,.13,.22,.31,.4,.47],FL=opt.l||[.34,.2,.52,.16,.24,.13,.19,.44,.27,.62,.3],FW=[.021,.015,.027,.013,.018,.012,.016,.025,.017,.03,.019];
  const fit=()=>{D=Math.min(devicePixelRatio||1,innerWidth<760?1.6:1.25);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*D;cv.height=H*D;As=W/H;go()};
  const draw=()=>{gl.viewport(0,0,cv.width,cv.height);for(let i=0;i<N;i++){const a=1-Math.exp(-Math.max(0,t-.15-i%4*.12)*(.85+.13*(i*7%5)));g[i*3]=FX[i]*As;g[i*3+1]=-.12+(FL[i]*(As<.8?.8:1)+.12)*a+Math.min(.12,t*.0035)+pc*(1.5+.5*(i*3%4)/3);g[i*3+2]=FW[i]*(As<.8?1.05:1.35)}
    for(let i=0;i<Q;i++){const k=tr[i];m[i*3]=k?k.x:0;m[i*3+1]=k?k.y:0;m[i*3+2]=k?k.r:0}
    gl.uniform2f(u.R,cv.width,cv.height);gl.uniform1f(u.T,t);gl.uniform1f(u.P,pc);gl.uniform1f(u.Px,3/H);gl.uniform1f(u.O,(opt.haut||0)/H);gl.uniform3fv(u.G,g);gl.uniform3fv(u.M,m);gl.drawArrays(gl.TRIANGLES,0,3)};
  const loop=n=>{if(!on)return;const d=Math.min(.05,(n-last)/1000);last=n;t+=d;pc+=(p-pc)*(1-Math.exp(-d*9));for(let i=tr.length-1;i>=0;i--){tr[i].r-=d*.011;tr[i].y+=d*.02;if(tr[i].r<=.003)tr.splice(i,1)}draw();if(opt.fixe&&!tr.length&&Math.abs(p-pc)<.0005&&t>9.4){on=0;return}requestAnimationFrame(loop)};
  const go=()=>{if(!on&&vis&&!document.hidden){on=1;last=performance.now();requestAnimationFrame(loop)}};
  new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(vis)go();else on=0}).observe(cv);document.addEventListener('visibilitychange',()=>{if(document.hidden)on=0;else go()});addEventListener('resize',fit);fit();
  return{scroll(v){p=v;go()},touche(x,y){const a=(x-.5)*As,b=tr[0];if(b&&Math.hypot(a-b.x,y-b.y)<.017){b.x+=(a-b.x)*.5;b.y+=(y-b.y)*.5;b.r=Math.min(.036,b.r+.0012);go();return}tr.unshift({x:a,y,r:.021});if(tr.length>Q)tr.pop();go()}}};
