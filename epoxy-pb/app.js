/* Epoxy PB · Zone Garage Estrie — maquette LVO */
(() => {
gsap.registerPlugin(ScrollTrigger);
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const isTouch = matchMedia('(hover:none)').matches;
const mobile = () => innerWidth < 761;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.body.classList.add('is-loading');

/* ---------- défilement doux ---------- */
const lenis = new Lenis({ duration: 1.15, smoothWheel: !reduce });
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((t) => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);
lenis.stop();
let scrollVel = 0;
lenis.on('scroll', (e) => { scrollVel = e.velocity || 0; });
$$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
  const id = a.getAttribute('href'); if (id.length < 2) return;
  const el = $(id); if (!el) return; e.preventDefault();
  document.documentElement.classList.remove('menu-open');
  lenis.scrollTo(el, { offset: id === '#avant-apres' || id === '#services' ? 0 : -60, duration: 1.6 });
}));

/* ---------- chargement (court ; sauté si déjà vu ou mouvement réduit) ---------- */
const load = { v: 0 };
let seen = false;
try { seen = sessionStorage.getItem('epb-seen') === '1'; sessionStorage.setItem('epb-seen', '1'); } catch (e) {}
const endLoad = () => { const l = $('#loader'); if (l) l.remove(); document.body.classList.remove('is-loading'); lenis.start(); };
gsap.set('#loader', { clipPath: 'inset(0 0 0% 0)' });
if (seen || reduce) {
  gsap.to('#loader', { opacity: 0, duration: .35, onComplete: endLoad });
  gsap.delayedCall(.05, () => intro());
} else {
  gsap.timeline()
    .to('.loader__hex path', { strokeDashoffset: 0, duration: .7, ease: 'power2.inOut', stagger: .07 })
    .to('.loader__logo span, .loader__logo b', { y: 0, duration: .7, ease: 'expo.out', stagger: .06 }, .15)
    .to(load, { v: 100, duration: .95, ease: 'power2.inOut', onUpdate: () => { $('#loadNum').textContent = Math.round(load.v); } }, .1)
    .to('.loader__hex path', { fill: 'rgba(255,255,255,.9)', duration: .06, repeat: 3, yoyo: true }, '-=.15')
    .to('#loader', { clipPath: 'inset(0 0 100% 0)', duration: .75, ease: 'expo.inOut' })
    .add(endLoad, '-=.3')
    .add(() => intro(), '-=.6');
}

/* ---------- HERO : photo vivante (WebGL) ---------- */
const heroTitle = $('#heroTitle');
$$('.ln', heroTitle).forEach((ln) => { ln.innerHTML = [...ln.textContent].map((c) => c === ' ' ? ' ' : `<span class="ch">${c}</span>`).join(''); });
gsap.set('.hero__title .ch', { yPercent: 110, rotateX: -95, opacity: 0 });
const heroU = { light: 0, on: 0, scroll: 0, mx: 0, my: 0, tmx: 0, tmy: 0 };
const heroGL = (() => {
  const cv = $('#heroGL');
  const gl = cv.getContext('webgl', { antialias: false, alpha: false, premultipliedAlpha: false });
  if (!gl) { document.documentElement.classList.add('no-gl'); return null; }
  const vs = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
  const fs = `precision highp float;varying vec2 v;
  uniform sampler2D uImg,uMask;uniform vec2 uRes,uImgRes,uMouse,uFocus;uniform float uT,uScroll,uOn,uLight;
  float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  void main(){
    float ra=uRes.x/uRes.y, ri=uImgRes.x/uImgRes.y;
    vec2 s = ra>ri ? vec2(1.,ri/ra) : vec2(ra/ri,1.);
    vec2 uv = vec2(v.x, 1.-v.y);
    vec2 c = uFocus;
    if (ra<ri) c.x = clamp(c.x, s.x*.5, 1.-s.x*.5); else c.x=.5;
    float z = 1.06 + uScroll*.28;
    vec2 iuv = (uv-.5)*s/z + c;
    iuv.y = clamp(iuv.y + uScroll*.06, 0., 1.);
    float d = smoothstep(0.,.45,abs(iuv.y-.6));
    iuv += uMouse*vec2(.016,.010)*(.25+d);
    vec3 m = texture2D(uMask, iuv).rgb;
    vec3 col = texture2D(uImg, iuv).rgb;
    float lum = dot(col, vec3(.299,.587,.114));
    vec3 base = col*mix(.025,1.,uOn);
    base += col*m.b*uLight*(1.-uOn)*1.2 + m.b*uLight*.18;
    float ph = fract(uT*.06)*2.4-.7;
    float band = exp(-pow((iuv.x*.75 - iuv.y*.38 - ph)*7.,2.));
    base += m.r*band*.20*uOn*vec3(1.,.96,.92)*(.4+lum);
    vec2 g = floor(iuv*vec2(820.,460.));
    float n = h(g);
    float tw = pow(max(0.,sin(uT*1.7+n*70.)),24.)*step(.9,n);
    base += m.r*tw*1.1*uOn*smoothstep(.15,.6,lum);
    float snow = 0.;
    for(int i=0;i<3;i++){float fi=float(i);
      vec2 q = iuv*vec2(70.+fi*45.,40.+fi*26.);
      q.y -= uT*(1.1+fi*.7); q.x += sin(uT*.5+fi*2.+q.y*.25)*.35;
      vec2 ce=floor(q); vec2 f=fract(q)-.5; float r=h(ce+fi*7.31);
      vec2 o=vec2(h(ce+3.1),h(ce+5.7))-.5;
      snow += smoothstep(.13-fi*.03,0.,length(f-o*.6))*step(.55,r)*(1.-fi*.25);}
    base += snow*m.g*.85*uOn;
    vec2 vv = v-.5; base *= 1.-dot(vv,vv)*.55;
    base *= 1.-uScroll*.55;
    base += (h(v*uRes+uT)-.5)*.025;
    gl_FragColor = vec4(base,1.);
  }`;
  const sh = (t, src) => { const o = gl.createShader(t); gl.shaderSource(o, src); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); return o; };
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr); gl.useProgram(pr);
  const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = {}; ['uImg', 'uMask', 'uRes', 'uImgRes', 'uMouse', 'uFocus', 'uT', 'uScroll', 'uOn', 'uLight'].forEach((n) => U[n] = gl.getUniformLocation(pr, n));
  let ready = 0, imgW = 2200, imgH = 1238;
  const tex = (unit, src, cb) => {
    const t = gl.createTexture(); const im = new Image();
    im.onload = () => {
      gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im);
      [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach((w) => gl.texParameteri(gl.TEXTURE_2D, w, gl.CLAMP_TO_EDGE));
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      if (cb) cb(im); ready++;
    };
    im.src = src;
  };
  tex(0, mobile() ? 'img/hero-s.jpg' : 'img/hero.jpg', (im) => { imgW = im.width; imgH = im.height; });
  tex(1, 'img/hero-mask.png');
  gl.uniform1i(U.uImg, 0); gl.uniform1i(U.uMask, 1);
  function size() { const dpr = Math.min(devicePixelRatio, mobile() ? 1.5 : 1.25); cv.width = cv.clientWidth * dpr; cv.height = cv.clientHeight * dpr; gl.viewport(0, 0, cv.width, cv.height); }
  size(); addEventListener('resize', size);
  let vis = true, t0 = performance.now();
  ScrollTrigger.create({ trigger: '#hero', start: 'top top', end: 'bottom top', onToggle: (s) => vis = s.isActive });
  gsap.ticker.add(() => {
    if (!vis || ready < 2) return;
    heroU.mx += (heroU.tmx - heroU.mx) * .05; heroU.my += (heroU.tmy - heroU.my) * .05;
    gl.uniform2f(U.uRes, cv.width, cv.height); gl.uniform2f(U.uImgRes, imgW, imgH);
    gl.uniform2f(U.uMouse, heroU.mx, heroU.my); gl.uniform2f(U.uFocus, mobile() ? .58 : .5, .5);
    gl.uniform1f(U.uT, (performance.now() - t0) / 1000); gl.uniform1f(U.uScroll, heroU.scroll);
    gl.uniform1f(U.uOn, heroU.on); gl.uniform1f(U.uLight, heroU.light);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  });
  return true;
})();
if (!isTouch) addEventListener('pointermove', (e) => { heroU.tmx = e.clientX / innerWidth - .5; heroU.tmy = e.clientY / innerHeight - .5; });
else addEventListener('deviceorientation', (e) => { if (e.gamma != null) { heroU.tmx = gsap.utils.clamp(-.5, .5, e.gamma / 40); heroU.tmy = gsap.utils.clamp(-.5, .5, (e.beta - 45) / 60); } });

function intro() {
  const tl = gsap.timeline();
  if (reduce) { // pas de clignotement : tout s'allume en douceur
    tl.to(heroU, { light: 1, on: 1, duration: .8 }).set('.hero__title .ch', { yPercent: 0, rotateX: 0, opacity: 1 })
      .to('.hero__kicker, .hero .hz', { opacity: 1, y: 0, duration: .5 });
    if (!heroGL) gsap.set('#heroImg', { opacity: 1 });
    return;
  }
  // les néons hexagonaux s'allument en grésillant, puis tout le garage
  tl.to(heroU, { light: 1, duration: .05 })
    .to(heroU, { light: .2, duration: .06 })
    .to(heroU, { light: 1, duration: .04 })
    .to(heroU, { light: .4, duration: .1 })
    .to(heroU, { light: 1, duration: .05 })
    .to(heroU, { on: 1, duration: 1.8, ease: 'power2.inOut' }, '+=.25')
    .to('.hero__title .ch', { yPercent: 0, rotateX: 0, opacity: 1, duration: 1.2, ease: 'expo.out', stagger: .025 }, '-=1.4')
    .to('.hero__kicker', { opacity: 1, duration: .8 }, '-=1')
    .to('.hero .hz', { opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: .08 }, '-=.9');
  if (!heroGL) gsap.set('#heroImg', { opacity: 1 });
}
gsap.to(heroU, { scroll: 1, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true } });
gsap.to('.hero__content', { y: -140, opacity: 0, ease: 'none', scrollTrigger: { trigger: '#hero', start: '15% top', end: '75% top', scrub: true } });
gsap.to('.hero__seal', { y: -220, opacity: 0, ease: 'none', scrollTrigger: { trigger: '#hero', start: '5% top', end: '60% top', scrub: true } });

/* ---------- curseur et boutons magnétiques ---------- */
if (!isTouch) {
  const cur = $('#cursor');
  const qx = gsap.quickTo(cur, 'x', { duration: .25, ease: 'power3' });
  const qy = gsap.quickTo(cur, 'y', { duration: .25, ease: 'power3' });
  addEventListener('pointermove', (e) => { qx(e.clientX); qy(e.clientY); });
  $$('a,button,.ba__wrap').forEach((el) => {
    el.addEventListener('pointerenter', () => cur.classList.add('is-big'));
    el.addEventListener('pointerleave', () => cur.classList.remove('is-big'));
  });
  if (!reduce) $$('.magnetic').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * .25, y: (e.clientY - r.top - r.height / 2) * .35, duration: .4, ease: 'power3' });
    });
    el.addEventListener('pointerleave', () => gsap.to(el, { x: 0, y: 0, duration: .7, ease: 'elastic.out(1,.4)' }));
  });
}

/* ---------- nav, menu, progression ---------- */
const nav = $('#nav');
let lastY = 0;
lenis.on('scroll', ({ scroll }) => {
  nav.classList.toggle('is-solid', scroll > 60);
  document.documentElement.classList.toggle('past-hero', scroll > innerHeight * .8);
  nav.classList.toggle('is-hidden', scroll > lastY && scroll > 500 && !document.documentElement.classList.contains('menu-open'));
  lastY = scroll;
});
$('#burger').addEventListener('click', () => document.documentElement.classList.toggle('menu-open'));
gsap.to('#progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } });

/* ---------- bande défilante ---------- */
const band = $('#bandTrack');
const bandTw = gsap.to(band, { xPercent: -50, duration: 26, ease: 'none', repeat: -1 });
if (reduce) bandTw.pause();
else gsap.ticker.add(() => {
  const v = gsap.utils.clamp(-4, 4, scrollVel * .25);
  bandTw.timeScale(1 + Math.abs(v) * 1.5);
  gsap.set(band, { skewX: -v * 1.6 });
});

/* ---------- titres découpés ---------- */
$$('.split').forEach((h) => {
  h.innerHTML = h.innerHTML.split(/<br\s*\/?>/i).map((l) => `<span class="line" style="display:block;overflow:hidden"><span style="display:inline-block">${l}</span></span>`).join('');
  gsap.from($$('.line>span', h), { yPercent: 110, rotateX: -35, transformOrigin: '50% 100%', duration: 1.2, ease: 'expo.out', stagger: .1,
    scrollTrigger: { trigger: h, start: 'top 85%' } });
});
$$('.h2:not(.split)').forEach((h) => gsap.from(h, { y: 60, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 88%' } }));

/* ---------- manifeste : les mots s'allument ---------- */
const man = $('#manifest');
man.innerHTML = man.textContent.split(' ').map((w) => `<span class="w">${w}</span>`).join(' ');
gsap.to($$('.w', man), { opacity: 1, stagger: .05, ease: 'none',
  scrollTrigger: { trigger: man, start: 'top 75%', end: 'bottom 45%', scrub: true } });
$$('.w', man).forEach((w) => { if (/fissures|Taches|lustrée|journée\./.test(w.textContent)) w.style.color = 'var(--acc)'; });

/* ---------- PROCESSUS sur la photo : les 6 couches s'appliquent au défilement, puis avant / après ---------- */
const STEPS = [
  ['Préparation de la surface', 'Le béton est meulé au diamant pour ouvrir ses pores et assurer une adhérence parfaite.'],
  ['Réparation des fissures', 'Chaque fissure et chaque trou est rempli et nivelé avant la pose.'],
  ['Surfaces verticales', "Le revêtement remonte sur le bas des murs : l'eau et le sel ne s'infiltrent plus aux joints."],
  ['Couche de polyurée', 'La couche de base, flexible et ultra résistante, est coulée sur tout le plancher.'],
  ['Flocons de vinyle', 'Les flocons sont lancés à la main : fini texturé, antidérapant, qui cache les saletés.'],
  ['Couche protectrice', 'Une couche finale de polyurée scelle le tout. Fini lustré, prêt à utiliser 3 heures après.']
];
const seg = (p, a, b) => gsap.utils.clamp(0, 1, (p - a) / (b - a));
const eo = (x) => 1 - Math.pow(1 - x, 3);
const eio = (x) => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const baSec = $('#avant-apres'), baFrame = $('#baFrame'), baAfter = $('#baAfter'), baEdge = $('#baEdge');
const PS = { s: [0, 0, 0, 0, 0, 0] };
const baGL = (() => {
  const cv = $('#baGL');
  const gl = cv.getContext('webgl', { antialias: false, alpha: false, premultipliedAlpha: false });
  if (!gl) { cv.remove(); return null; }
  const vs = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
  const fs = `precision highp float;varying vec2 v;
  uniform sampler2D uA,uB,uM;uniform vec2 uRes,uImgRes;uniform float uT,s1,s2,s3,s4,s5,s6;
  float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  float wipe(float x,float pos,float w){return 1.-smoothstep(pos-w,pos+w,x);}
  void main(){
    float ra=uRes.x/uRes.y, ri=uImgRes.x/uImgRes.y;
    vec2 s = ra>ri ? vec2(1.,ri/ra) : vec2(ra/ri,1.);
    vec2 uv=vec2(v.x,1.-v.y), iuv=(uv-.5)*s+vec2(.5,.74*(1.-s.y)+s.y*.5); // = object-position 50% 74%
    vec3 A=texture2D(uA,iuv).rgb, B=texture2D(uB,iuv).rgb;
    float m=texture2D(uM,iuv).r, lum=dot(A,vec3(.299,.587,.114));
    vec3 c=A;
    // 1 · meulage : une passe claire balaie le plancher, étincelles au front
    float gx=s1*1.25-.12, on1=step(.001,s1)*step(s1,.999);
    vec3 ground=mix(A,vec3(lum)*1.1+vec3(.06,.055,.05),.7);
    c=mix(c,ground,wipe(iuv.x,gx,.03)*step(.001,s1)*m);
    float band=exp(-pow((iuv.x-gx)*26.,2.))*m*on1;
    c+=band*vec3(.9,.5,.2)*.3;
    float r=h(floor(iuv*vec2(430.,250.))+floor(uT*24.));
    c+=step(.982,r)*band*vec3(1.,.72,.38)*2.2;
    // 2 · fissures et taches : elles rougeoient puis sont comblées
    float dark=smoothstep(.44,.2,lum)*smoothstep(.75,1.,m);
    c+=dark*sin(min(s2*1.3,1.)*3.1416)*vec3(1.,.42,.1)*.55;
    c=mix(c,vec3(dot(ground,vec3(.333)))+.03,dark*smoothstep(.45,1.,s2)*.92);
    // 3 · remontée murale : une bande foncée longe le bas des murs
    float cove=clamp(texture2D(uM,iuv+vec2(0.,.028)).r-m,0.,1.);
    c=mix(c,vec3(.17,.18,.2),cove*wipe(iuv.x,s3*1.2-.1,.04)*step(.001,s3));
    // 4 · polyurée coulée de l'avant vers le fond, bord mouillé brillant
    float py=1.06-s4*1.2, cov=smoothstep(py-.015,py+.015,iuv.y)*step(.001,s4);
    c=mix(c,vec3(.21,.22,.24)*(.8+lum*.4),cov*m);
    c+=exp(-pow((iuv.y-py)*70.,2.))*m*step(s4,.999)*step(.001,s4)*.45;
    // 5 · flocons lancés à la main
    float app=0.; vec3 fc=vec3(0.);
    for(int i=0;i<2;i++){ float fi=float(i);
      vec2 g=iuv*vec2(300.,170.)*(1.+fi*.55)+fi*17.3, q=floor(g), f=fract(g)-.5;
      vec2 o=vec2(h(q+1.3),h(q+7.9))-.5; float k=h(q+3.7);
      float a=smoothstep(.36,.22,length(f-o*.3))*step(h(q),s5*1.05-fi*.05);
      vec3 col=k<.45?vec3(.09):k<.85?vec3(.42,.43,.45):vec3(.8,.8,.78);
      fc=mix(fc,col,a); app=max(app,a); }
    c=mix(c,fc*(.8+lum*.3),app*m*.95);
    // 6 · couche protectrice : le vrai fini lustré + reflet qui passe
    c=mix(c,B,smoothstep(0.,.75,s6));
    float ph=s6*1.7-.35;
    c+=exp(-pow((iuv.x*.7+iuv.y*.5-ph-.3)*9.,2.))*m*sin(s6*3.1416)*.35;
    vec2 vv=v-.5; c*=1.-dot(vv,vv)*.25;
    gl_FragColor=vec4(c,1.);
  }`;
  const sh = (t, src) => { const o = gl.createShader(t); gl.shaderSource(o, src); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); return o; };
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr); gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = {}; ['uA', 'uB', 'uM', 'uRes', 'uImgRes', 'uT', 's1', 's2', 's3', 's4', 's5', 's6'].forEach((n) => U[n] = gl.getUniformLocation(pr, n));
  let ready = 0, imgW = 2000, imgH = 1125;
  const tex = (unit, src) => {
    const t = gl.createTexture(), im = new Image();
    im.onload = () => {
      gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im);
      [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach((w) => gl.texParameteri(gl.TEXTURE_2D, w, gl.CLAMP_TO_EDGE));
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      if (unit === 0) { imgW = im.width; imgH = im.height; }
      ready++;
    };
    im.src = src;
  };
  tex(0, 'img/ba-avant.jpg'); tex(1, 'img/ba-graphite.jpg'); tex(2, 'img/ba-mask.png');
  gl.uniform1i(U.uA, 0); gl.uniform1i(U.uB, 1); gl.uniform1i(U.uM, 2);
  const size = () => { const dpr = Math.min(devicePixelRatio, mobile() ? 1.5 : 1.25); cv.width = cv.clientWidth * dpr; cv.height = cv.clientHeight * dpr; gl.viewport(0, 0, cv.width, cv.height); };
  size(); addEventListener('resize', size); new ResizeObserver(size).observe(cv);
  let vis = false; const t0 = performance.now();
  ScrollTrigger.create({ trigger: '#avant-apres', start: 'top bottom', end: 'bottom top', refreshPriority: -1, onToggle: (s) => vis = s.isActive });
  gsap.ticker.add(() => {
    if (!vis || ready < 3 || cv.style.opacity === '0') return;
    gl.uniform2f(U.uRes, cv.width, cv.height); gl.uniform2f(U.uImgRes, imgW, imgH);
    gl.uniform1f(U.uT, (performance.now() - t0) / 1000);
    PS.s.forEach((x, i) => gl.uniform1f(U['s' + (i + 1)], x));
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  });
  return true;
})();

const procK = $('#procK'), procT = $('#procT'), procP = $('#procP'), rail = $$('#procRail i');
let curStep = -1;
const setStep = (i) => {
  if (i === curStep) return; curStep = i;
  rail.forEach((r, k) => r.classList.toggle('is-on', k <= i));
  gsap.to([procK, procT, procP], { y: -14, opacity: 0, duration: .16, stagger: .03, overwrite: true, onComplete: () => {
    procK.textContent = 'Étape 0' + (i + 1); procT.textContent = STEPS[i][0]; procP.textContent = STEPS[i][1];
    gsap.fromTo([procK, procT, procP], { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: .45, stagger: .05, ease: 'expo.out' });
  } });
};
setStep(0);
const ba = { v: 100 }; let baUser = false;
const setBA = () => { baAfter.style.clipPath = `inset(0 ${100 - ba.v}% 0 0)`; baEdge.style.left = ba.v + '%'; };
const late = $$('.ba__tag, #baEdge'), early = $$('#baShade, #baStep');
ScrollTrigger.create({
  trigger: '#baPin', start: 'top top', end: () => '+=' + innerHeight * (mobile() ? 5 : 5.5), pin: true, scrub: true,
  onUpdate: (st) => {
    const p = st.progress;
    const k0 = eo(seg(p, 0, .06));
    gsap.set(baFrame, { scale: .82 + .18 * k0, borderRadius: 60 - 32 * k0 });
    const q = seg(p, .06, .84);
    PS.s = PS.s.map((_, i) => seg(q, i / 6, (i + 1) / 6));
    setStep(Math.min(5, Math.floor(q * 6)));
    const h = 7 + q * 10, mm = Math.floor((h % 1) * 4) * 15;
    $('#clockTxt').textContent = Math.floor(h) + ' h' + (mm ? String(mm).padStart(2, '0') : '');
    gsap.set('#clockBar', { scaleX: q });
    const e = seg(p, .86, .93);
    if (baGL) $('#baGL').style.opacity = e >= 1 ? '0' : String(1 - e);
    gsap.set(early, { opacity: 1 - e }); gsap.set(late, { opacity: e });
    if (p < .86) baUser = false;
    if (!baUser) { ba.v = baGL ? 100 - 50 * eio(seg(p, .88, 1)) : (q < 1 ? q * 100 : 100 - 50 * eio(seg(p, .88, 1))); setBA(); }
    baSec.classList.toggle('is-ready', p > .97);
  }
});
let baDrag = false;
const moveBA = (e) => { const r = baFrame.getBoundingClientRect(); ba.v = gsap.utils.clamp(0, 100, (e.clientX - r.left) / r.width * 100); setBA(); };
baFrame.addEventListener('pointerdown', (e) => { if (!baSec.classList.contains('is-ready')) return; baDrag = baUser = true; baFrame.setPointerCapture(e.pointerId); moveBA(e); });
baFrame.addEventListener('pointermove', (e) => { if (baDrag) moveBA(e); });
baFrame.addEventListener('pointerup', () => baDrag = false);
const baImg = $('#baAfterImg');
new Image().src = 'img/ba-granite.jpg';
$$('.blend').forEach((b) => b.addEventListener('click', () => {
  $$('.blend').forEach((x) => x.classList.toggle('is-on', x === b));
  gsap.to(baImg, { opacity: 0, duration: .25, onComplete: () => { baImg.src = `img/ba-${b.dataset.b}.jpg`; const done = () => gsap.to(baImg, { opacity: 1, duration: .5 }); baImg.complete ? done() : baImg.onload = done; } });
  if (ba.v < 30 || ba.v > 70) { baUser = true; gsap.to(ba, { v: 50, duration: .8, ease: 'power3.inOut', onUpdate: setBA }); }
}));

/* ---------- chiffres ---------- */
$$('.stat b').forEach((b) => {
  const n = +b.dataset.count; const o = { v: n === 0 ? 9 : 0 };
  gsap.to(o, { v: n, duration: 1.8, ease: 'expo.out', scrollTrigger: { trigger: b, start: 'top 85%' }, onUpdate: () => b.textContent = Math.round(o.v) });
});
gsap.from('.stat', { y: 60, opacity: 0, stagger: .1, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.stats', start: 'top 80%' } });

/* ---------- services : défilement horizontal ---------- */
const track = $('#servicesTrack');
const dist = () => track.scrollWidth - (innerWidth - track.getBoundingClientRect().left) + 40;
const hTween = gsap.to(track, { x: () => -Math.max(0, track.scrollWidth - innerWidth + (mobile() ? 20 : track.offsetLeft) + 40), ease: 'none',
  scrollTrigger: { trigger: '#servicesPin', start: 'top top', end: () => '+=' + track.scrollWidth * .9, pin: true, scrub: 1, invalidateOnRefresh: true,
    onUpdate: (s) => { gsap.set('#servicesBar', { scaleX: s.progress }); } } });
const cards = $$('.card');
let lastTilt = 0;
gsap.ticker.add(() => {
  if (mobile() || reduce) return;
  const v = gsap.utils.clamp(-5, 5, scrollVel * .25);
  if (Math.abs(v - lastTilt) < .02) return; lastTilt = v;
  cards.forEach((c) => gsap.to(c, { rotate: v * .4, skewX: -v * .3, duration: .5, overwrite: 'auto' }));
});
cards.forEach((c) => gsap.to($('img', c), { xPercent: 8, ease: 'none',
  scrollTrigger: { trigger: c, containerAnimation: hTween, start: 'left right', end: 'right left', scrub: true } }));

/* ---------- écriture manuscrite au défilement ---------- */
const writers = {};
fetch('script.json').then((r) => r.json()).then((data) => {
  $$('.script').forEach((el) => {
    const d = data[el.dataset.w]; if (!d) return;
    el.innerHTML = `<svg viewBox="${d.vb.join(' ')}" preserveAspectRatio="xMinYMid meet" aria-hidden="true">${d.g.map((p) => `<path d="${p}"/>`).join('')}</svg>`;
    const paths = $$('path', el);
    paths.forEach((p) => { const l = p.getTotalLength(); p.style.strokeDasharray = l; p.style.strokeDashoffset = l; p._l = l; });
    const tl = gsap.timeline({ paused: true });
    let at = 0;
    paths.forEach((p) => { const dur = Math.max(.12, p._l / 900); tl.to(p, { strokeDashoffset: 0, duration: dur, ease: 'power1.inOut' }, at); at += dur * .72; });
    tl.to(paths, { fill: 'var(--acc)', duration: .6, ease: 'power2.out' }, at * .85).to(paths, { strokeWidth: 0, duration: .4 }, '<.2');
    writers[el.dataset.w] = tl;
  });
  const play = (k) => writers[k] && writers[k].play();
  ScrollTrigger.create({ trigger: '#servicesPin', start: 'top 60%', once: true, onEnter: () => play('intro') });
  ScrollTrigger.create({ trigger: '#revPin', start: 'top 30%', once: true, onEnter: () => gsap.delayedCall(1.4, () => play('rev')) });
  $$('.card').forEach((c, i) => ScrollTrigger.create({ trigger: c, containerAnimation: hTween, start: 'left 85%', once: true, onEnter: () => play('c' + (i + 1)) }));
  ScrollTrigger.refresh();
});

/* ---------- pourquoi / avis ---------- */
gsap.from('.why__col', { y: 80, opacity: 0, stagger: .15, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.why__grid', start: 'top 80%' } });
gsap.from('.why__col li', { x: -20, opacity: 0, stagger: .06, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: '.why__grid', start: 'top 70%' } });

/* ---------- avis : note qui monte, étoiles qui se remplissent, carrousel 3D ---------- */
const ring = $('#revRing'), rcs = $$('.rc', ring);
let ringR = 0;
const ringRot = { a: 40 };
const drawRing = () => rcs.forEach((c, i) => { const a = i * 60 + ringRot.a; c.style.transform = `rotateY(${a}deg) translateZ(${ringR}px)`;
  const k = Math.cos(a * Math.PI / 180); c.style.opacity = k > -.1 ? Math.min(1, (k + .1) * 2.5) : 0; c.style.zIndex = Math.round(k * 100) + 100; });
const sizeRing = () => { ringR = rcs[0].offsetWidth * (mobile() ? .78 : 1.1); drawRing(); };
sizeRing(); addEventListener('resize', sizeRing);
ring.style.transform = 'rotateX(-6deg)';
const revN = { v: 0 };
const revTl = gsap.timeline({ scrollTrigger: { trigger: '#revPin', start: 'top top', end: () => '+=' + innerHeight * 2.6, pin: true, scrub: .8 } });
revTl.to(revN, { v: 5, duration: .25, ease: 'power2.out', onUpdate: () => $('#revNum').textContent = revN.v.toFixed(1).replace('.', ',') }, 0)
  .to('#revStars b', { scaleX: 1, duration: .05, stagger: .04, ease: 'none' }, .05)
  .fromTo('#revStars i', { scale: .6 }, { scale: 1, duration: .05, stagger: .04, ease: 'back.out(3)' }, .05)
  .fromTo(ringRot, { a: 40 }, { a: -340, duration: 1, ease: 'none', onUpdate: drawRing }, 0)
  .fromTo('.rev__glow', { scale: .6, opacity: .3 }, { scale: 1.2, opacity: 1, duration: 1, ease: 'none' }, 0);

/* ---------- inspiration : rideau, parallaxe, légendes ---------- */
$$('.ig').forEach((g, i) => {
  gsap.to(g, { clipPath: 'inset(0 0 0% 0 round 22px)', duration: 1.5, ease: 'expo.inOut', delay: (i % 2) * .15,
    scrollTrigger: { trigger: g, start: 'top 88%', onEnter: () => setTimeout(() => g.classList.add('is-in'), 900) } });
  gsap.fromTo($('img', g), { yPercent: -5, scale: 1.18 }, { yPercent: 5, scale: 1.02, ease: 'none', scrollTrigger: { trigger: g, start: 'top bottom', end: 'bottom top', scrub: true } });
});

/* ---------- région ---------- */
gsap.fromTo('#regionBig', { xPercent: 10 }, { xPercent: -30, ease: 'none', scrollTrigger: { trigger: '.region', start: 'top bottom', end: 'bottom top', scrub: true } });

/* ---------- soumission : cercle qui s'ouvre ---------- */
gsap.to('#quoteBg', { clipPath: 'circle(150% at 50% 100%)', ease: 'none', scrollTrigger: { trigger: '#soumission', start: 'top 95%', end: 'top 15%', scrub: true } });
gsap.from('.form', { y: 100, rotate: 3, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.form', start: 'top 90%' } });
$$('#seg button').forEach((b) => b.addEventListener('click', () => $$('#seg button').forEach((x) => x.classList.toggle('is-on', x === b))));
const sizes = ['Simple', 'Double', 'Triple', 'Commercial'];
$('#size').addEventListener('input', (e) => $('#sizeOut').textContent = sizes[e.target.value - 1]);

addEventListener('load', () => ScrollTrigger.refresh());
})();
