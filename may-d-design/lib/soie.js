// Satin plein écran : plis calculés dans un shader, la couleur suit la robe choisie. Un seul canevas, en pause hors écran.
self.Soie=function(cv,col){
  const gl=cv.getContext('webgl',{antialias:false,powerPreference:'low-power'});if(!gl)return null;
  const vs='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const fs=`precision highp float;uniform vec2 R;uniform float T,W;uniform vec2 M;uniform vec3 A,B;uniform float X;
  float n2(vec2 p){return sin(p.x)*sin(p.y);}
  float h(vec2 p){
    float t=T*.12;p.x+=.22*sin(p.y*1.3+t)+.1*sin(p.y*3.1-t*1.7);
    vec2 d=p-M;float r=dot(d,d);p+=d*W*.35*exp(-r*5.);
    float a=sin(p.x*2.6+1.3*sin(p.y*.8+t*.6));
    float b=sin(p.x*5.4+2.1*sin(p.y*1.25-t*.5)+.8);
    float c=sin(p.x*11.+p.y*2.2+2.4*sin(p.y*1.9+t*.4));
    float e=n2(p*vec2(7.,2.4)+t*.3);
    float v=.52*a+.26*b*(.6+.4*a)+.085*c*(.5+.5*b)+.06*e;
    return v*.43;}
  void main(){
    vec2 u=(gl_FragCoord.xy-.5*R)/R.y;vec2 p=mat2(.88,-.47,.47,.88)*u*1.25;
    float e=.0045;float z=h(p);
    vec3 n=normalize(vec3(-(h(p+vec2(e,0.))-z)/e,-(h(p+vec2(0.,e))-z)/e,1.25));
    vec3 l=normalize(vec3(-.45,.62,.72)),l2=normalize(vec3(.8,-.25,.5)),v=vec3(0.,0.,1.);
    float df=max(dot(n,l),0.),s=pow(max(dot(n,normalize(l+v)),0.),26.),s2=pow(max(dot(n,normalize(l2+v)),0.),12.);
    float sh=smoothstep(-.42,.4,z);
    float m=smoothstep(X-.18,X+.18,u.y*.5+.5+.12*sin(u.x*4.+z*9.)); // balayage de couleur
    vec3 c=mix(B,A,m);
    vec3 o=c*(.12+.95*df)*(.42+.72*sh);
    o+=(c*.75+.12)*s*.75+c*s2*.35;
    o+=c*.12*pow(1.-n.z,2.);
    o=mix(o,o*o*(3.-2.*o),.35);
    float g=fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5);o+=(g-.5)*.012;
    gl_FragColor=vec4(o,1.);}`;
  const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o};
  let P;try{P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,vs));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(P)}catch(e){console.warn(e);return null}
  gl.useProgram(P);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const q=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(q);gl.vertexAttribPointer(q,2,gl.FLOAT,false,0,0);
  const U={};for(const k of ['R','T','W','M','A','B','X'])U[k]=gl.getUniformLocation(P,k);
  const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255);
  const S={a:hx(col),b:hx(col),x:1.4,t:0,w:0,mx:.3,my:0,vis:true,info:'soie ok'};let tx=.3,ty=0,tw=0,last=0,k=1;
  const fit=()=>{const r=cv.getBoundingClientRect();if(!r.width)return;k=Math.min(1,1100/r.width)*(innerWidth<700?1.3:1);cv.width=r.width*k;cv.height=r.height*k;gl.viewport(0,0,cv.width,cv.height);draw()};
  function draw(){gl.uniform2f(U.R,cv.width,cv.height);gl.uniform1f(U.T,S.t);gl.uniform1f(U.W,S.w);gl.uniform2f(U.M,S.mx,S.my);gl.uniform3fv(U.A,S.a);gl.uniform3fv(U.B,S.b);gl.uniform1f(U.X,S.x);gl.drawArrays(gl.TRIANGLES,0,3)}
  S.color=c=>{S.a=S.x<.5?S.b:S.a;S.b=hx(c);S.x=-.4;const o={v:-.4};gsap.to(o,{v:1.4,duration:1.5,ease:'power2.inOut',overwrite:true,onUpdate:()=>{S.x=o.v},onComplete:()=>{S.a=S.b}})};
  cv.parentElement.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect(),x=(e.clientX-r.left-r.width/2)/r.height,y=-(e.clientY-r.top-r.height/2)/r.height;tx=(.88*x+.47*y)*1.45;ty=(-.47*x+.88*y)*1.45;tw=1});
  new IntersectionObserver(([e])=>S.vis=e.isIntersecting).observe(cv);new ResizeObserver(fit).observe(cv);
  S.step=dt=>{S.t+=dt;S.w+=(tw-S.w)*.06;tw*=.985;S.mx+=(tx-S.mx)*.07;S.my+=(ty-S.my)*.07;draw()};
  S.lent=false;gsap.ticker.add(t=>{if(!S.vis)return;const dt=Math.min(.05,t-last);last=t;S.step(K.RM?dt*.35:dt)});fit();self.K3=S;return S};
