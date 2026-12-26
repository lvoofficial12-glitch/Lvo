/* Photo vivante : la couleur des tresses change par une vague qui descend de la racine aux pointes,
   et les tresses libres bougent avec le vent et la souris. */
import * as T from './lib/three.module.min.js';
const boite = document.getElementById('scene'), toile = document.getElementById('toile');
const debug = location.hash === '#debug';
const mobile = matchMedia('(max-width:899px)').matches;
const TEINTES = { // r, g, b, force (0 = photo d'origine), gain, gamma
  caramel: [.62, .38, .22, 0, 1, 1], noir: [.165, .145, .148, 1, 1, 1], brun: [.33, .185, .125, 1, 1, 1],
  miel: [.80, .60, .39, 1, 1.05, .86], cuivre: [.68, .27, .11, 1, 1, .95], bordeaux: [.43, .075, .13, 1, 1, .95] };
const charge = src => new Promise((ok, non) => { const i = new Image(); i.onload = () => ok(i); i.onerror = non; i.src = src; });
try {
  const { photo, masque } = await import(mobile ? './hero-m.js' : './hero-d.js');
  const [ip, im] = await Promise.all([charge(photo), charge(masque)]);
  const rendu = new T.WebGLRenderer({ canvas: toile, antialias: false, alpha: false, powerPreference: 'high-performance' });
  rendu.setPixelRatio(Math.min(devicePixelRatio, 2));
  let casse = false; rendu.debug.onShaderError = () => { casse = true; toile.remove(); };
  const tex = i => { const t = new T.Texture(i); t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.anisotropy = 4; t.needsUpdate = true; t.colorSpace = T.NoColorSpace; return t; };
  const LI = mobile ? 2400 : 5100, DX = mobile ? 0 : 2700;
  const u = { uP: { value: tex(ip) }, uM: { value: tex(im) }, uA: { value: new T.Vector4() }, uAg: { value: new T.Vector2(1, 1) }, uB: { value: new T.Vector4() }, uBg: { value: new T.Vector2(1, 1) },
    uV: { value: 1.3 }, uT: { value: 0 }, uS: { value: new T.Vector2() }, uC: { value: new T.Vector4(1, 1, 0, 0) }, uL: { value: new T.Vector2(LI, DX) }, uVent: { value: 1 } };
  const mat = new T.ShaderMaterial({ uniforms: u, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: `
    precision highp float; varying vec2 v; uniform sampler2D uP,uM; uniform vec4 uA,uB,uC; uniform vec2 uAg,uBg,uS,uL; uniform float uV,uT,uVent;
    vec3 teint(vec3 c,vec4 t,vec2 g){ float l=dot(c,vec3(.299,.587,.114)); vec3 o=t.rgb*pow(l/.42,g.y)*g.x; o+=vec3(max(l-.5,0.)*.45); return mix(c,o,t.a); }
    void main(){
      vec2 p=vec2(v.x*uC.x+uC.z,(1.-v.y)*uC.y+uC.w);           // 0..1 dans la photo, y vers le bas
      vec2 q=vec2(p.x*uL.x-uL.y,p.y*3600.);                     // pixels de la photo d'origine
      float w=smoothstep(1930.,2230.,q.x)*pow(smoothstep(850.,3700.,q.y),1.25);
      float d=(sin(uT*.95-q.y*.0019)*.62+sin(uT*1.7-q.y*.0036+q.x*.003)*.26)*30.*uVent + uS.x*46.;
      vec2 s=p-vec2(d*w/uL.x,0.);
      vec3 c=texture2D(uP,vec2(s.x,1.-s.y)).rgb; float m=texture2D(uM,vec2(s.x,1.-s.y)).r;
      float br=sin(q.x*.021)*.5+sin(q.x*.047+1.7)*.5;          // chaque tresse part un peu avant ou après
      float f=uV*4600.-520.; float y=q.y+br*190.; float k=smoothstep(f+170.,f-170.,y);
      vec3 h=mix(teint(c,uA,uAg),teint(c,uB,uBg),k);
      float lu=exp(-pow((y-f)/150.,2.))*step(uV,1.2); h+=h*lu*.85+lu*.05;
      gl_FragColor=vec4(mix(c,h,m),1.);
    }` });
  const scene = new T.Scene(), cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); scene.add(new T.Mesh(new T.PlaneGeometry(2, 2), mat));
  const met = (v, g, n) => { const t = TEINTES[n]; v.set(t[0], t[1], t[2], t[3]); g.set(t[4], t[5]); };
  let courante = LVO.reduit ? 'caramel' : 'noir'; met(u.uA.value, u.uAg.value, courante); met(u.uB.value, u.uBg.value, courante);
  function cadrer() {
    const w = boite.clientWidth, h = boite.clientHeight; rendu.setSize(w, h, false);
    const ai = LI / 3600, a = w / h; let sx = 1, sy = 1, ox = 0, oy = 0;
    if (a > ai) { sy = ai / a; oy = (1 - sy) * (mobile ? .12 : .18); } else { sx = a / ai; ox = (1 - sx) * (mobile ? .62 : 1); }
    u.uC.value.set(sx, sy, ox, oy); dessine();
  }
  const dessine = () => { if (!casse) rendu.render(scene, cam); };
  let anim;
  function couleur(n, d = 1.5) {
    if (n === courante && !anim?.isActive()) return Promise.resolve();
    if (anim?.isActive()) anim.progress(1);
    met(u.uA.value, u.uAg.value, courante); met(u.uB.value, u.uBg.value, n); courante = n;
    return new Promise(ok => { anim = gsap.fromTo(u.uV, { value: 0 }, { value: 1.3, duration: d, ease: 'sine.inOut', onUpdate: dessine, onComplete: ok }); });
  }
  let visible = true, t0 = performance.now(), cible = 0;
  new IntersectionObserver(e => visible = e[0].isIntersecting).observe(boite);
  boite.parentElement.addEventListener('pointermove', e => { cible = (e.clientX / innerWidth - .5) * 2; }, { passive: true });
  let dy = scrollY, vit = 0;
  gsap.ticker.add(() => {
    if (!visible || casse) return;
    vit += ((scrollY - dy) * .02 - vit) * .08; dy = scrollY;
    if (!LVO.reduit) u.uT.value = (performance.now() - t0) / 1000; else u.uT.value += Math.abs(vit) * .2;
    u.uS.value.x += (cible * .5 + gsap.utils.clamp(-1, 1, vit) - u.uS.value.x) * .045; dessine();
  });
  new ResizeObserver(cadrer).observe(boite); cadrer(); boite.classList.add('pret');
  window.HERO = { couleur, u, dessine };
  if (!LVO.reduit) { await new Promise(r => setTimeout(r, 350)); for (const [n, d] of [['bordeaux', .95], ['miel', .95], ['caramel', 1.25]]) { if (window.choixFait) break; SITE.apercu(n); await couleur(n, d); } }
  dispatchEvent(new CustomEvent('hero-pret'));
  if (debug) { const p = document.createElement('pre'); p.style.cssText = 'position:fixed;bottom:0;left:0;z-index:99;background:#000;color:#0f0;font:12px monospace;padding:8px'; p.textContent = rendu.getContext().getParameter(rendu.getContext().VERSION) + ' ' + innerWidth + 'x' + innerHeight + ' réduit:' + LVO.reduit; document.body.append(p); }
} catch (e) { toile.remove(); console.warn('Photo fixe utilisée', e); }
