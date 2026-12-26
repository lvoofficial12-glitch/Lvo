/* Horloge : une vraie tresse à trois brins posée sur un cadran de 12 heures, dessinée au pixel (WebGL). */
window.HORLOGE = (() => {
  const c = document.getElementById('horloge'), etat = { de: 9, a: 9.02 }; let gl, prog, U = {};
  const FS = `precision highp float; uniform vec2 S; uniform float D,A; const float PI=3.14159265;
  void main(){ vec2 p=(gl_FragCoord.xy-.5*S)/(.5*min(S.x,S.y)); float R=.70,r=length(p); float th=atan(p.x,p.y); if(th<0.)th+=2.*PI; float px=2./min(S.x,S.y);
    float s=mod(th-D+2.*PI*.0,2.*PI); s=th-D; if(s<-.25) s+=2.*PI; if(s>2.*PI-.25) s-=2.*PI; float lg=A-D; vec4 o=vec4(0.);
    float piste=smoothstep(.052+px,.052,abs(r-R)); o=mix(o,vec4(.165,.024,.04,.10),piste);
    if(s>-.2&&s<lg+.2){ float fin=smoothstep(-.09,.05,s)*smoothstep(lg+.10,lg-.06,s); float W=.105*mix(.35,1.,fin); float k=15.; float best=-9.; vec3 col=vec3(0.); float al=0.;
      float omb=smoothstep(.20,.0,abs(r-R-.012))*fin*.0;
      for(int i=0;i<3;i++){ float ph=k*s+float(i)*2.0944; float off=sin(ph)*W*.62; float z=sin(2.*ph); float d=(r-R-off); float pente=cos(ph)*W*.62*k/R; float dn=d/sqrt(1.+pente*pente*.55); float w=W*.52*fin+.004;
        float q=dn/w; float cov=smoothstep(1.+px/w*1.4,1.-px/w*1.4,abs(q)); if(cov>.01&&z>best){ float n=sqrt(max(0.,1.-q*q)); float f=.5+.5*sin(q*17.+s*k*.9*sign(pente)+float(i)); float f2=.5+.5*sin(q*41.+ph*1.3);
          vec3 b=mix(vec3(.10,.018,.028),vec3(.40,.055,.075),pow(n,1.6)); b*=.78+.30*f+.14*f2; float sp=pow(max(0.,n*.86-q*.42),9.); b+=vec3(1.,.52,.46)*sp*(.35+.5*f); b*=mix(.5,1.,smoothstep(-1.,.35,z)); b*=mix(.42,1.,smoothstep(1.,.72,abs(q)));
          if(al<.01||cov>.5){ col=b; } else col=mix(col,b,cov); best=mix(best,z,step(.5,cov)); al=max(al,cov); } }
      al*=smoothstep(-.10,-.04,s)*smoothstep(lg+.12,lg+.05,s); o=mix(o,vec4(col,1.),al);
      float bague=smoothstep(.030,.024,abs(s-.02))*smoothstep(.088+px,.088,abs(r-R)); vec3 or=mix(vec3(.45,.27,.08),vec3(1.,.84,.5),pow(max(0.,1.-abs((r-R+.02)/.088)),1.4)); o=mix(o,vec4(or,1.),bague);
      float b2=smoothstep(.030,.024,abs(s-lg+.02))*smoothstep(.088+px,.088,abs(r-R)); o=mix(o,vec4(or,1.),b2*step(.3,lg)); }
    gl_FragColor=vec4(o.rgb*o.a,o.a); }`;
  try {
    gl = c.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false }); const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(x); return x; };
    prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}')); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(prog); gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(prog, 0, 'p'); gl.vertexAttribPointer(gl.getAttribLocation(prog, 'p'), 2, gl.FLOAT, false, 0, 0); ['S', 'D', 'A'].forEach(k => U[k] = gl.getUniformLocation(prog, k));
  } catch (e) { console.warn('Horloge simple', e); gl = null; }
  function dessine() {
    const t = c.clientWidth, d = Math.min(devicePixelRatio || 1, 2), n = Math.round(t * d); if (!n) return; if (c.width !== n) c.width = c.height = n;
    const D = etat.de / 12 * 2 * Math.PI, A = etat.a / 12 * 2 * Math.PI, m = Math.floor(D / (2 * Math.PI)) * 2 * Math.PI;
    if (gl) { gl.viewport(0, 0, n, n); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform2f(U.S, n, n); gl.uniform1f(U.D, D - m); gl.uniform1f(U.A, A - m); gl.drawArrays(gl.TRIANGLES, 0, 3); }
    else { const x = c.getContext('2d'); if (!x) return; x.clearRect(0, 0, n, n); x.lineWidth = n * .08; x.strokeStyle = '#6d1019'; x.beginPath(); x.arc(n / 2, n / 2, n * .35, D - Math.PI / 2, A - Math.PI / 2); x.stroke(); }
  }
  new ResizeObserver(dessine).observe(c);
  return { etat, dessine, va(de, a, d = 1.1) { gsap.to(etat, { de, a, duration: d, ease: 'power3.inOut', overwrite: true, onUpdate: dessine }); } };
})();
