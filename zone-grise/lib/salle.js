// La vraie photo de la salle : on isole la lumière rose, puis on la remplace par la couleur choisie
self.Salle=(cv,{still})=>{const gl=cv.getContext('webgl',{antialias:false,alpha:false});if(!gl)return null;
const V='attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
const F=`precision highp float;varying vec2 v;uniform sampler2D t;uniform vec2 r,m;uniform vec3 L;uniform float T,on[5],all;
float lampe(vec2 u,vec2 c,float k){vec2 d=(u-c)*vec2(1.33,1.);return k*exp(-dot(d,d)*9.);}
void main(){float ai=1.3333,ac=r.x/r.y;vec2 s=ac>ai?vec2(1.,ai/ac):vec2(ac/ai,1.);vec2 f=vec2(ac>1.?.5:.44,ac>1.?.43:.5);
 if(ac<1.){s*=.84;f.y=.43;}vec2 u=(v-.5)*s*.955+f+m*.014;u=clamp(u,s*.5*.0,vec2(1.));vec2 q=vec2(u.x,1.-u.y);
 vec3 c=texture2D(t,q).rgb;float a=max(0.,min(c.r,c.b)-c.g);a*=smoothstep(.0,.05,a);
 vec3 n=vec3(c.r-a,c.g,c.b-a);vec3 z=n+a*L*1.08;
 float g=all+lampe(q,vec2(.21,.42),on[0])+lampe(q,vec2(.37,.42),on[1])+lampe(q,vec2(.53,.42),on[2])+lampe(q,vec2(.695,.42),on[3])+lampe(q,vec2(.91,.5),on[4]);
 g=min(g,1.);z*=mix(.05,1.,g);z+=a*L*.16*sin(T*1.7+q.x*9.)*.35*all;
 gl_FragColor=vec4(pow(max(z,0.),vec3(.94)),1.);}`;
const sh=(k,s)=>{const o=gl.createShader(k);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o};
const P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,V));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,F));gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(P));gl.useProgram(P);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(P,0,'p');const lp=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(lp);gl.vertexAttribPointer(lp,2,gl.FLOAT,false,0,0);
const U=n=>gl.getUniformLocation(P,n),ur=U('r'),um=U('m'),uL=U('L'),uT=U('T'),uo=U('on'),ua=U('all');
const L=[1,.05,.95],on=[0,0,0,0,0],st={all:0,mx:0,my:0};let vis=true,pret=false,t0=performance.now();
const taille=()=>{const d=Math.min(devicePixelRatio||1,1.75);cv.width=Math.round(cv.clientWidth*d);cv.height=Math.round(cv.clientHeight*d);gl.viewport(0,0,cv.width,cv.height)};
const dessin=()=>{gl.uniform2f(ur,cv.width,cv.height);gl.uniform2f(um,st.mx,-st.my);gl.uniform3fv(uL,L);gl.uniform1f(uT,still?0:(performance.now()-t0)/1000);gl.uniform1fv(uo,on);gl.uniform1f(ua,st.all);gl.drawArrays(gl.TRIANGLES,0,3)};
new ResizeObserver(()=>{taille();if(pret)dessin()}).observe(cv);new IntersectionObserver(([e])=>vis=e.isIntersecting).observe(cv);
const ready=new Promise((ok,no)=>{const im=new Image();im.onload=()=>{try{gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);for(const [a,b] of [[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b);pret=true;taille();
 if(still){st.all=1;dessin()}else{const tl=gsap.timeline({delay:.35});[0,1,2,3,4].forEach(i=>tl.to(on,{[i]:.9,duration:.07},i*.26).to(on,{[i]:.2,duration:.05}).to(on,{[i]:1,duration:.3}));tl.to(st,{all:1,duration:1.4,ease:'power2.inOut'},1.35)}
 gsap.ticker.add(()=>{if(vis)dessin()});ok()}catch(e){no(e)}};im.onerror=no;im.src=self.SALLE});
return{ready,lum(c){gsap.to(L,{0:c[0],1:c[1],2:c[2],duration:.9,ease:'power2.out',overwrite:true});if(!still)gsap.fromTo(st,{all:.35},{all:1,duration:1,ease:'power2.out'})},souris(x,y){if(!still)gsap.to(st,{mx:x,my:y,duration:1.2,ease:'power2.out',overwrite:'auto'})}}};
