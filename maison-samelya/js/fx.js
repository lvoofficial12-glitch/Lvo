/* La vapeur du hammam et l'eau du spa : deux petits shaders, dessinés seulement quand on les voit.
   Animations réduites : rien ne bouge tout seul, le défilement et la souris font avancer le temps. */
(function () {
  'use strict';
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches, FX = window.FX = { t: 12, v: 0, items: [] }, last = performance.now(), ly = scrollY;
  function push(k) { FX.v = Math.min(1.6, FX.v + k); }
  if (RM) { addEventListener('scroll', function () { push(Math.min(.5, Math.abs(scrollY - ly) * .004)); ly = scrollY; }, { passive: true }); addEventListener('pointermove', function () { push(.05); }, { passive: true }); }
  var VS = 'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
  var N = 'float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}' +
    'float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}' +
    'float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.7;a*=.5;}return s;}';
  function make(c, fs, uni, alpha, scale, onfail) {
    var g = c.getContext('webgl', { alpha: alpha, premultipliedAlpha: true, antialias: false }); if (!g) { onfail && onfail(); return null; }
    function sh(t, s) { var o = g.createShader(t); g.shaderSource(o, s); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(o)); return o; }
    try { var p = g.createProgram(); g.attachShader(p, sh(g.VERTEX_SHADER, VS)); g.attachShader(p, sh(g.FRAGMENT_SHADER, fs)); g.linkProgram(p); g.useProgram(p); } catch (e) { console.warn(String(e)); onfail && onfail(); return null; }
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); var a = g.getAttribLocation(p, 'a'); g.enableVertexAttribArray(a); g.vertexAttribPointer(a, 2, g.FLOAT, false, 0, 0);
    var U = {}; uni.forEach(function (n) { U[n] = g.getUniformLocation(p, n); });
    var o = { c: c, g: g, U: U, W: 1, H: 1, on: false, ready: true, size: function () { o.W = c.clientWidth || 1; o.H = c.clientHeight || 1; var k = scale * Math.min(devicePixelRatio || 1, 1.5); c.width = Math.max(2, o.W * k); c.height = Math.max(2, o.H * k); g.viewport(0, 0, c.width, c.height); }, draw: function () { if (!o.ready) return; g.uniform2f(U.R, o.W, o.H); g.uniform1f(U.t, FX.t); o.set && o.set(g, U); g.drawArrays(g.TRIANGLES, 0, 3); } };
    addEventListener('resize', o.size); new IntersectionObserver(function (e) { o.on = e[0].isIntersecting; if (o.on) { o.size(); o.draw(); } }, { rootMargin: '80px' }).observe(c); FX.items.push(o); return o;
  }
  var $ = function (s) { return document.querySelector(s); };

  /* ---- vapeur : elle sort de la porte, monte et s'étale ---- */
  var vc = $('#vapeur'), door = $('.porte-in');
  FX.open = 0; var mx = -999, my = -999, sx = 0, sy = 0;
  var vap = make(vc, 'precision highp float;varying vec2 v;uniform vec2 R,M,S;uniform float t,o;uniform vec4 D;' + N +
    'void main(){vec2 p=v*R;vec2 q=p-M;float md=exp(-dot(q,q)/22000.);p-=S*md*55.;' +
    'vec2 d=(p-D.xy)/D.zw;' +                                   // d : repère de la porte (0..1)
    'float s=1./max(D.z,1.);vec2 n=vec2(p.x,p.y)*s;' +
    'vec2 w=vec2(fb(n*1.6+vec2(0.,t*.16)),fb(n*1.6+vec2(5.2,t*.13)));' +
    'float f=fb(n*2.1+w*1.5+vec2(-t*.05,t*.26));f=smoothstep(.36,.86,f+w.x*.24);' +
    'float up=1.-d.y;float spread=.30+.42*max(up,0.)+.25*smoothstep(.0,1.,d.y)*0.;' +
    'float cx=.5+.34*max(up-.35,0.)+.05*sin(t*.3+up*4.);' +
    'float m=exp(-pow(abs(d.x-cx)/spread,2.)*1.25);m*=smoothstep(1.03,.72,d.y)*smoothstep(-.62,.35,d.y);' +
    'float sol=exp(-pow((d.y-1.)/.10,2.))*exp(-pow((d.x-.75)/1.15,2.))*.75;' + // nappe au sol
    'float a=clamp(f*(m*.88+sol*.8),0.,1.)*o;a*=1.-md*.55*step(1.,length(S)*20.);' +
    'vec3 col=mix(vec3(.62,.70,1.),vec3(1.,.985,.96),smoothstep(.15,.8,f*m));gl_FragColor=vec4(col*a,a);}', ['R', 't', 'M', 'S', 'D', 'o'], true, .5);
  if (vap) vap.set = function (g, U) { var r = door.getBoundingClientRect(), q = vc.getBoundingClientRect(); g.uniform4f(U.D, r.left - q.left, r.top - q.top, r.width, r.height); g.uniform2f(U.M, mx, my); g.uniform2f(U.S, sx, sy); g.uniform1f(U.o, FX.open); };
  $('#hammam').addEventListener('pointermove', function (e) { var q = vc.getBoundingClientRect(), x = e.clientX - q.left, y = e.clientY - q.top; if (mx > -900) { sx += (Math.max(-1, Math.min(1, (x - mx) / 30)) - sx) * .3; sy += (Math.max(-1, Math.min(1, (y - my) / 30)) - sy) * .3; } mx = x; my = y; });

  /* ---- eau : la vraie photo du spa, l'eau se plisse et fume ---- */
  var ec = $('#eau'), rip = [], ri = 0; for (var i = 0; i < 8; i++) rip.push([0, 0, -99]);
  var eau = make(ec, 'precision highp float;varying vec2 v;uniform sampler2D T;uniform vec2 R,I;uniform float t;uniform vec3 P[8];' + N + 'float on(vec2 p){return ns(p)*.62+ns(p*2.1+4.)*.28+ns(p*4.3+9.)*.10;}' +
    'void main(){float s=max(R.x/I.x,R.y/I.y);vec2 off=vec2((R.x-I.x*s)*.5,(R.y-I.y*s)*.7);vec2 u=(v*R-off)/(I*s);' +
    'float w=smoothstep(.405,.50,u.y+.05*abs(u.x-.5));float z=1./max(u.y-.26,.09);vec2 g=vec2((u.x-.5)*z*2.4,z*2.1);' + // surface de l'eau en perspective
    'float e=.05;float a0=on(g*2.4+vec2(t*.10,-t*.24));float ax=on(g*2.4+vec2(e+t*.10,-t*.24));float ay=on(g*2.4+vec2(t*.10,e-t*.24));vec2 n=vec2(ax-a0,ay-a0)/e;' +
    'float hi=0.;for(int i=0;i<8;i++){float age=t-P[i].z;if(age>0.&&age<4.){vec2 d=(v*R-P[i].xy)/R.y;d.y*=2.1;float r=length(d);float x=(r-age*.17)*46.;float k=exp(-x*x*.10)*cos(x)*exp(-age*1.05)*smoothstep(0.,.12,age);n+=normalize(d+1e-4)*k*3.4;hi+=k;}}' +
    'vec2 uv=u+n*vec2(.0068,.0050)*w*(.35+1.1*smoothstep(.4,1.,u.y));vec3 c=texture2D(T,uv).rgb;' +
    'float l=dot(c,vec3(.33));c+=w*(vec3(.30,.40,1.)*max(n.y*.10+hi*.13,0.)*(.5+l)+vec3(.9,.95,1.)*pow(max(n.x*.30+n.y*.10,0.),3.)*.35+vec3(.55,.68,1.)*clamp(hi,0.,1.)*.20);' +
    'vec2 q=vec2(u.x*1.7,u.y*1.5);vec2 k2=vec2(fb(q*1.7+vec2(0.,t*.10)),fb(q*1.7+vec2(4.,t*.08)));float f=fb(q*2.3+k2*1.6+vec2(-t*.05,t*.17));f=smoothstep(.42,.95,f+k2.x*.22);' +
    'float m=smoothstep(.95,.46,u.y)*smoothstep(-.12,.42,u.y);c=mix(c,vec3(.86,.90,1.),f*m*.40);gl_FragColor=vec4(c,1.);}', ['R', 't', 'I', 'P'], false, .8, function () { ec.style.display = 'none'; });
  if (eau) {
    eau.ready = false; var im = new Image(); im.onload = function () { var g = eau.g; g.bindTexture(g.TEXTURE_2D, g.createTexture()); g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, im); [[g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE], [g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR]].forEach(function (x) { g.texParameteri(g.TEXTURE_2D, x[0], x[1]); }); eau.ready = true; eau.size(); eau.draw(); ec.classList.add('ok'); }; im.src = window.SPA;
    var fl = new Float32Array(24), U2 = eau.g.getUniformLocation(eau.g.getParameter(eau.g.CURRENT_PROGRAM), 'P[0]');
    eau.set = function (g, U) { g.uniform2f(U.I, im.width, im.height); for (var i = 0; i < 8; i++) { fl[i * 3] = rip[i][0]; fl[i * 3 + 1] = rip[i][1]; fl[i * 3 + 2] = rip[i][2]; } g.uniform3fv(U2, fl); };
    var lr = 0, lx = 0, lyy = 0; FX.ride = function (x, y, force) { var n = performance.now(); if (!force && (n - lr < 240 || Math.hypot(x - lx, y - lyy) < 44)) return; lr = n; lx = x; lyy = y; rip[ri++ % 8] = [x, y, FX.t]; if (RM) push(.5); };
  }
  (function loop(n) { requestAnimationFrame(loop); n = n || performance.now(); var dt = Math.min(.05, (n - last) / 1000); last = n; if (RM) { if (FX.v < .004) return; FX.t += dt * Math.min(1, FX.v); FX.v *= .985; } else FX.t += dt; sx *= .94; sy *= .94; for (var i = 0; i < FX.items.length; i++) if (FX.items[i].on) FX.items[i].draw(); })();
  FX.poke = function () { for (var i = 0; i < FX.items.length; i++) if (FX.items[i].on) FX.items[i].draw(); };
})();
