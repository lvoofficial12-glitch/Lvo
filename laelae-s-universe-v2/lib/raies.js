// Transition des raies : la photo passe derrière un verre cannelé qui balaie l'image ; chaque cannelure est une mèche.
const VS = 'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
const FS = `precision highp float;varying vec2 v;uniform sampler2D uA,uB;uniform vec2 uT;uniform float uP,uN,uNet,uG,uRi;
vec2 cv(vec2 q,float z){float r=uT.x/uT.y;vec2 k=r>uRi?vec2(1.,uRi/r):vec2(r/uRi,1.);return clamp((q-.5)*k/z+.5,.001,.999);}
float ss(float a,float b,float x){x=clamp((x-a)/(b-a),0.,1.);return x*x*x*(x*(x*6.-15.)+10.);}
void main(){float sens=uG>.5?1.:-1.;float bx=sens>0.?v.x:1.-v.x;float o0=sin(v.y*3.1+uG*9.)*.030+sin(v.y*7.3+uP*2.)*.008;
  float loc=clamp((uP-bx*.40)/.60,0.,1.);float e=ss(0.,.42,loc)*(1.-ss(.52,1.,loc));
  float X=(v.x+o0*e)*uN,id=floor(X),f=X-id,c=(id+.5)/uN;float lc=clamp((uP-(sens>0.?c:1.-c)*.40)/.60,0.,1.);
  float u=f*2.-1.;float bosse=u*(1.-.35*u*u);           // lentille cylindrique : chaque cannelure voit une large tranche de la photo
  float amp=e*(.155+.03*sin(id*2.4));float dx=bosse*amp;float dy=e*.035*sin(id*1.7+uP*4.);
  float m=ss(.36,.60,lc+u*.05);float za=1.+.16*ss(0.,.7,loc),zb=1.14-.14*ss(.3,1.,loc);vec2 q=vec2(v.x+dx,v.y+dy);float ca=e*.005*(.4+abs(u));
  vec3 A=vec3(texture2D(uA,cv(q+vec2(ca,0.),za)).r,texture2D(uA,cv(q,za)).g,texture2D(uA,cv(q-vec2(ca,0.),za)).b);
  vec3 B=vec3(texture2D(uB,cv(q+vec2(ca,0.),zb)).r,texture2D(uB,cv(q,zb)).g,texture2D(uB,cv(q-vec2(ca,0.),zb)).b);
  vec3 col=mix(A,B,m);
  float ar=smoothstep(.72,1.,abs(u)),rf=exp(-pow((u+.52)/.13,2.)),rf2=exp(-pow((u-.70)/.07,2.));
  col*=1.-e*.42*ar*step(0.,u)-e*.20*ar;col+=vec3(1.,.86,.60)*e*(.20*rf+.10*rf2)*(.35+.65*dot(col,vec3(.33)));
  gl_FragColor=vec4(col,1.);}`;
export function creerRaies(canvas, ratio) {
  const g = canvas.getContext('webgl', { antialias: false, alpha: false }); if (!g) throw new Error('webgl');
  const sh = (t, s) => { const x = g.createShader(t); g.shaderSource(x, s); g.compileShader(x); if (!g.getShaderParameter(x, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(x)); return x; };
  const p = g.createProgram(); g.attachShader(p, sh(g.VERTEX_SHADER, VS)); g.attachShader(p, sh(g.FRAGMENT_SHADER, FS)); g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) throw new Error('link'); g.useProgram(p);
  g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); const a = g.getAttribLocation(p, 'p'); g.enableVertexAttribArray(a); g.vertexAttribPointer(a, 2, g.FLOAT, false, 0, 0);
  const U = n => g.getUniformLocation(p, n), u = { A: U('uA'), B: U('uB'), T: U('uT'), P: U('uP'), N: U('uN'), Net: U('uNet'), G: U('uG'), Ri: U('uRi') }, tex = new Map();
  const texture = im => { if (tex.has(im)) return tex.get(im); const t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); const c = document.createElement('canvas'); c.width = 1024; c.height = innerWidth > 820 ? 2048 : 1024; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, c.width, c.height); g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, c); g.generateMipmap(g.TEXTURE_2D); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); tex.set(im, t); return t; };
  return {
    preparer(im) { if (im.complete && im.naturalWidth) texture(im); },
    rendre(A, B, pr, gr) {
      const d = Math.min(window.devicePixelRatio || 1, 1.6), W = Math.round(canvas.clientWidth * d), H = Math.round(canvas.clientHeight * d); if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; } g.viewport(0, 0, W, H);
      const ta = texture(A), tb = texture(B); g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, ta); g.uniform1i(u.A, 0); g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, tb); g.uniform1i(u.B, 1);
      const n = Math.max(9, Math.round(canvas.clientWidth / 42)); g.uniform2f(u.T, W, H); g.uniform1f(u.P, pr); g.uniform1f(u.N, n); g.uniform1f(u.Net, Math.min(2, W / n / 26)); g.uniform1f(u.G, gr); g.uniform1f(u.Ri, ratio); g.drawArrays(g.TRIANGLES, 0, 3);
    }
  };
}
