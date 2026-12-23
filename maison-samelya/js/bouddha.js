/* Le Bouddha de la salle de massage, éclairé par une flamme : le relief est calculé à partir de la photo. */
(function () {
  'use strict';
  var c = document.getElementById('bou'), root = document.documentElement;
  var B = window.BOU = { lx: .3, ly: .35, k: 1, tx: .3, ty: .35, visible: false, dirty: true, ox: .3, oy: .4, age: -1 };
  var g = c.getContext('webgl', { alpha: false, antialias: false });
  if (!g || !window.BOUDDHA) { root.classList.add('bou-no'); return; }
  var VS = 'attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}';
  var FS = 'precision highp float;varying vec2 v;uniform sampler2D T;uniform vec2 R,Im;uniform vec4 P;uniform vec3 L;uniform float mob;uniform vec4 O;' +
    'float l(vec2 u){vec3 c=texture2D(T,u).rgb;return dot(c,vec3(.3,.55,.15));}' +
    'float h(vec2 p){return fract(sin(dot(p,vec2(12.99,78.23)))*43758.55);}' +
    'float onde(vec2 px){vec2 d=(px-O.xy*R)/R.y;float r=length(d),s=0.;for(int i=0;i<4;i++){float a=O.z-float(i)*.42;if(a>0.){float x=(r-a*.42)*15.;s+=exp(-x*x)*exp(-a*.62)*(1.-float(i)*.17);}}return s*O.w;}' +
    'void main(){vec2 px=vec2(v.x,1.-v.y)*R;float on=onde(px);vec2 od=(px-O.xy*R)/R.y;vec2 u=(px-normalize(od+1e-4)*on*9.-P.xy)/P.zw;vec3 night=vec3(.0314,.0431,.1333);vec3 col=night;' +
    'if(u.x>=0.&&u.x<=1.&&u.y>=0.&&u.y<=1.){vec2 e=1.6/Im;vec2 f=7./Im;' +
    'vec2 n=vec2(l(u-vec2(e.x,0.))-l(u+vec2(e.x,0.)),l(u-vec2(0.,e.y))-l(u+vec2(0.,e.y)))*1.5+vec2(l(u-vec2(f.x,0.))-l(u+vec2(f.x,0.)),l(u-vec2(0.,f.y))-l(u+vec2(0.,f.y)))*1.1;' +
    'vec3 N=normalize(vec3(n,1.));vec3 t=texture2D(T,u).rgb;float g=dot(t,vec3(.3,.55,.15));' +
    'vec2 q=(L.xy*R-px)/R.y;float d=length(q);vec3 D=normalize(vec3(q,.34));float df=max(dot(N,D),0.);float at=1./(1.+7.5*d*d);' +
    'vec3 V=vec3(0.,0.,1.);float sp=pow(max(dot(N,normalize(D+V)),0.),26.);' +
    'vec3 warm=vec3(1.45,.80,.34);vec3 base=mix(vec3(g),t,.45);' +
    'col=base*vec3(.10,.14,.36)+base*vec3(1.7,.98,.42)*on*(.35+df)*1.5+warm*sp*on*g*.8+base*warm*df*at*2.1*L.z+warm*sp*at*g*.95*L.z;' +
    'float fd=mix(smoothstep(1.,.52,u.x),smoothstep(1.,.74,u.y)*smoothstep(1.02,.9,u.x),mob);fd*=mix(smoothstep(0.,.05,u.y+.02),1.,.6);col=mix(night,col,fd);}' +
    'vec2 q2=(L.xy*R-px)/R.y;col+=vec3(.95,.52,.18)*.075*exp(-dot(q2,q2)*5.)*L.z;' +
    'col+=vec3(.95,.55,.2)*on*.055;col=col/(1.+max(max(col.r,col.g),col.b)*.22);col+=(h(px)-.5)/160.;gl_FragColor=vec4(col,1.);}';
  function sh(t, s) { var o = g.createShader(t); g.shaderSource(o, s); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) throw g.getShaderInfoLog(o); return o; }
  try {
    var p = g.createProgram(); g.attachShader(p, sh(g.VERTEX_SHADER, VS)); g.attachShader(p, sh(g.FRAGMENT_SHADER, FS)); g.linkProgram(p); g.useProgram(p);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
    var a = g.getAttribLocation(p, 'a'); g.enableVertexAttribArray(a); g.vertexAttribPointer(a, 2, g.FLOAT, false, 0, 0);
  } catch (e) { root.classList.add('bou-no'); console.warn(e); return; }
  var U = {}; ['T', 'R', 'Im', 'P', 'L', 'mob', 'O'].forEach(function (n) { U[n] = g.getUniformLocation(p, n); });
  var im = new Image(), ok = false, W, H;
  im.onload = function () { g.bindTexture(g.TEXTURE_2D, g.createTexture()); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, im); [[g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE], [g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR]].forEach(function (x) { g.texParameteri(g.TEXTURE_2D, x[0], x[1]); }); ok = true; size(); };
  im.src = window.BOUDDHA;
  function size() { var d = Math.min(devicePixelRatio || 1, 1.6); W = c.clientWidth; H = c.clientHeight; c.width = W * d; c.height = H * d; g.viewport(0, 0, c.width, c.height); B.dirty = true; }
  B.size = size; addEventListener('resize', size);
  B.frame = function () {
    if (!ok) return; var r = im.width / im.height, mob = W < 760, w = mob ? W * 1.12 : Math.max(W * .56, H * 1.02 * r), h = w / r, x = 0, y = mob ? -h * .1 : (H - h) * .42;
    g.uniform2f(U.R, W, H); g.uniform2f(U.Im, im.width, im.height); g.uniform4f(U.P, x, y, w, h); g.uniform3f(U.L, B.lx, B.ly, B.k); g.uniform1f(U.mob, mob ? 1 : 0); g.uniform4f(U.O, B.ox, B.oy, B.age, B.age >= 0 ? 1 : 0); g.drawArrays(g.TRIANGLES, 0, 3);
  };
  (function loop() { requestAnimationFrame(loop); if (!B.visible) return; var dx = B.tx - B.lx, dy = B.ty - B.ly; if (Math.abs(dx) + Math.abs(dy) > .0006) { B.lx += dx * .07; B.ly += dy * .07; B.dirty = true; } if (B.age >= 0) { B.age = (performance.now() - B.t0) / 1000; if (B.age > 9) B.age = -1; B.dirty = true; } if (B.dirty) { B.dirty = false; B.frame(); } })();

  /* le bol tibétain : partiels inharmoniques, chacun en paire légèrement désaccordée pour le battement */
  var AC = null, out = null;
  B.synth = function (ac, dest, t0) {
    var f0 = 174; [[1, 1, 14, .55], [2.76, .5, 9, .9], [5.18, .2, 5, 1.5], [8.12, .10, 2.6, 2.3], [11.6, .04, 1.4, 3.1]].forEach(function (p) {
      [0, p[3]].forEach(function (beat, i) { var o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f0 * p[0] + beat; g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(p[1] * (i ? .42 : .58) * .3, t0 + .012 + (p[0] < 2 ? .06 : 0)); g.gain.exponentialRampToValueAtTime(.0001, t0 + p[2]); o.connect(g); g.connect(dest); o.start(t0); o.stop(t0 + p[2] + .05); });
    });
  };
  B.strike = function (x, y) {
    B.ox = x; B.oy = y; B.t0 = performance.now(); B.age = 0; B.dirty = true;
    try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); if (!out) { out = AC.createDynamicsCompressor(); var v = AC.createGain(); v.gain.value = .8; out.connect(v); v.connect(AC.destination); } B.synth(AC, out, AC.currentTime + .01); } catch (e) {}
  };
})();
