const { gsap, ScrollTrigger, SplitText, Lenis, LAE } = window;
gsap.registerPlugin(ScrollTrigger, SplitText);
gsap.config({ nullTargetWarn: false });
history.scrollRestoration = 'manual';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const CALME = matchMedia('(prefers-reduced-motion: reduce)').matches;
const MOBILE = matchMedia('(max-width: 820px)').matches;
const bornes = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), doux = t => t * t * t * (t * (t * 6 - 15) + 10), mix = (a, b, t) => a + (b - a) * t;
let lang = 'fr';
try { lang = localStorage.getItem('lae-langue') || 'fr'; } catch (e) { }

/* ——— défilement doux ——— */
let lenis = null;
if (!CALME && Lenis) { lenis = new Lenis({ lerp: .11, wheelMultiplier: 1 }); lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
const allerA = el => { const y = el.getBoundingClientRect().top + scrollY; lenis ? lenis.scrollTo(y, { duration: 1.3 }) : scrollTo(0, y); };
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const c = $(a.getAttribute('href')); if (c) { e.preventDefault(); fermerMenu(); allerA(c); } }));

/* ——— langue ——— */
$$('[data-en]').forEach(el => { el._fr = el.innerHTML; });
const txt = o => o[lang] || o.fr;
let splits = [];
function appliquerLangue(premier) {
  splits.forEach(s => s.revert()); splits = [];
  $$('[data-en]').forEach(el => { el.innerHTML = lang === 'en' ? el.dataset.en : el._fr; });
  document.documentElement.lang = lang;
  $('#langue').textContent = lang === 'fr' ? 'EN' : 'FR'; $('#langue').setAttribute('aria-label', lang === 'fr' ? 'Switch to English' : 'Passer en français');
  const m = $('.mega'); m.setAttribute('aria-label', lang === 'fr' ? 'Masterclass de tressage, un à un' : '1-on-1 braid masterclass');
  dessinerCats(); dessinerListe(false); vitrine(true); dessinerRaies(); dessinerPorto(); dessinerCompose(); dessinerJours(); dessinerMenu();
  if (!premier) { titres(); citation(); ScrollTrigger.sort(); ScrollTrigger.refresh(); }
}
$('#langue').addEventListener('click', () => { lang = lang === 'fr' ? 'en' : 'fr'; try { localStorage.setItem('lae-langue', lang); } catch (e) { } appliquerLangue(); });

/* ——— menu ——— */
const menu = $('#menu'), burger = $('#burger');
function dessinerMenu() { const n = $('nav', menu); n.innerHTML = ''; $$('.nav nav a').forEach(a => { const b = a.cloneNode(true); b.removeAttribute('data-en'); b.addEventListener('click', e => { e.preventDefault(); fermerMenu(); allerA($(a.getAttribute('href'))); }); n.append(b); }); }
function fermerMenu() { menu.classList.remove('ouvert'); menu.setAttribute('aria-hidden', 'true'); burger.setAttribute('aria-expanded', 'false'); lenis?.start(); }
burger.addEventListener('click', () => { const o = !menu.classList.contains('ouvert'); menu.classList.toggle('ouvert', o); menu.setAttribute('aria-hidden', String(!o)); burger.setAttribute('aria-expanded', String(o)); o ? lenis?.stop() : lenis?.start(); });
addEventListener('keydown', e => { if (e.key === 'Escape') fermerMenu(); });

/* ——— bandeau de décembre : disparaît tout seul après le 31 ——— */
if (Date.now() < new Date(2027, 0, 1).getTime()) $('#promo').hidden = false;
const promoH = () => document.documentElement.style.setProperty('--promo', $('#promo').offsetHeight + 'px'); promoH(); addEventListener('resize', promoH); document.fonts.ready.then(promoH);

/* ——— styles et prix ——— */
let cat = 'k';
const liste = $('#liste');
function dessinerCats() {
  const c = $('#cats'); c.innerHTML = '';
  Object.entries(LAE.services).forEach(([k, s]) => {
    const b = document.createElement('button'); b.type = 'button'; b.role = 'tab'; b.textContent = txt(s); b.dataset.k = k; b.setAttribute('aria-selected', String(k === cat));
    b.addEventListener('click', () => choisirCat(k)); c.append(b);
  });
}
function dessinerListe(anime = true) {
  liste.innerHTML = '';
  LAE.services[cat].l.forEach(([fr, en, d, p], i) => {
    const a = document.createElement('a'); a.href = 'https://laelaesuniverse.as.me'; a.target = '_blank'; a.rel = 'noopener';
    const v = new Image(128, 128), n = document.createElement('span'), e = document.createElement('em'), b = document.createElement('b');
    n.textContent = lang === 'fr' ? fr : en; e.textContent = d; b.textContent = lang === 'fr' ? p + '\u00a0$' : '$' + p; v.src = `img/s/${LAE.photos[cat][i][0]}-p.webp`; v.alt = ''; v.loading = 'lazy'; a.append(v, n, e, b); if (matchMedia('(hover:hover)').matches) a.addEventListener('pointerenter', () => { vitFige = true; montrerVit(i); }); a.addEventListener('focus', () => { vitFige = true; montrerVit(i); }); liste.append(a);
  });
  if (anime) gsap.fromTo(liste.children, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: .5, stagger: .045, ease: 'power3.out', clearProps: 'transform,opacity' });
}
function choisirCat(k) {
  if (k === cat && liste.children.length) return; cat = k;
  $$('#cats button').forEach(b => b.setAttribute('aria-selected', String(b.dataset.k === k)));
  vitFige = false; dessinerListe(); vitrine(); if (MOBILE) ScrollTrigger.refresh();
}

/* ——— vitrine : la photo du service survolé ; sinon elles défilent, et la ligne s'allume ——— */
let vitI = -1, vitAuto = null, vitZ = 1, vitVu = false, vitFige = false; const vitP = $('#vitP'), vitN = $('#vitN'), fichier = k => `img/s/${k}.webp`, legende = x => (x[3] ? '' : lang === 'fr' ? 'Style proche : ' : 'Similar style: ') + x[lang === 'fr' ? 1 : 2];
function vitrine(premier) { vitI = -1; montrerVit(0, premier); relanceVit(); }
function montrerVit(k, sec) {
  const L = LAE.photos[cat]; k = (k + L.length) % L.length; if (k === vitI) return; const avant = vitI, meme = L[avant] && L[avant][0] === L[k][0]; vitI = k;
  [...liste.children].forEach((a, i) => a.classList.toggle('vue', i === k)); vitN.textContent = legende(L[k]); if (meme) return;
  const im = new Image(1000, 1250), haut = k > avant; im.src = fichier(L[k][0]); im.alt = legende(L[k]) + (lang === 'fr' ? ', par Laeticia' : ', by Laeticia'); im.style.zIndex = ++vitZ; const anc = vitP.lastElementChild; vitP.append(im);
  if (sec) return; const jouer = () => { const s = haut ? 1 : -1; gsap.fromTo(im, { clipPath: haut ? 'inset(100% 0 0% 0)' : 'inset(0% 0 100% 0)' }, { clipPath: 'inset(0% 0 0% 0)', duration: .75, ease: 'power4.inOut' }); gsap.fromTo(im, { scale: 1.22, yPercent: 14 * s }, { scale: 1, yPercent: 0, duration: 1.05, ease: 'power3.out' }); if (anc) gsap.to(anc, { yPercent: -12 * s, duration: .75, ease: 'power4.inOut' }); gsap.fromTo(vitN, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: .5, delay: .25, overwrite: true }); };
  im.style.clipPath = 'inset(100% 0 0 0)'; (im.decode ? im.decode().catch(() => { }) : Promise.resolve()).then(jouer);
  setTimeout(() => { while (vitP.children.length > 2) vitP.firstElementChild.remove(); }, 1600);
}
function relanceVit() { clearInterval(vitAuto); if (!CALME) vitAuto = setInterval(() => { if (vitVu && !vitFige && LAE.photos[cat].length > 1) montrerVit(vitI + 1); }, 2800); }
vitP.addEventListener('click', () => ouvrirLoupe(vitI)); new IntersectionObserver(e => { vitVu = e[0].isIntersecting; }).observe(vitP); Object.values(LAE.photos).slice(0, 1).flat().forEach(x => { const p = () => { new Image().src = fichier(x[0]); }; 'requestIdleCallback' in window ? requestIdleCallback(p, { timeout: 6000 }) : setTimeout(p, 3000); });

/* ——— avant / après ——— */
const aaP = $('#aaP'), aaR = $('#aaR'), aaX = { v: 50 }; let aaT = null; const aaPose = () => { aaP.style.setProperty('--x', aaX.v + '%'); aaP.style.setProperty('--og', bornes((aaX.v - 24) / 8)); aaP.style.setProperty('--od', bornes((76 - aaX.v) / 8)); aaR.value = aaX.v; };
const aaVa = (v, d = .35) => { aaT?.kill(); aaT = gsap.to(aaX, { v: bornes(v, 0, 100), duration: d, ease: 'power3.out', onUpdate: aaPose }); };
aaR.addEventListener('input', () => { const v = +aaR.value; aaVa(v, .18); }); aaP.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const f = aaP.getBoundingClientRect(); aaVa((e.clientX - f.left) / f.width * 100); });

/* ——— portfolio : une coiffure à la fois sort d'un soleil ; on avance en défilant, en glissant ou en cliquant ——— */
const porto = $('#portfolio'), portoE = $('#portoE'), scene = $('#scene'), portoN = $('#portoN'), portoL = $('#portoL'), NL = LAE.looks.length; let pST = null, pX = 0, pC = -1, pMx = 0, pMy = 0, pVu = false;
const LOOKS = LAE.looks.map((x, i) => {
  const f = document.createElement('figure'), o = document.createElement('i'), c = document.createElement('div'), im = new Image(); f.className = 'look'; o.className = 'astre'; c.className = 'corps'; im.src = `img/p/${x.id}.webp`; im.loading = i < 3 ? 'eager' : 'lazy'; im.draggable = false; im.style.width = `calc(var(--D)*${x.w})`; im.style.top = `calc(var(--D)*${(.3 - x.h).toFixed(3)})`; im.style.left = `calc(50% + var(--D)*${x.x})`; im.style.aspectRatio = x.r;
  c.append(im); f.append(o, c); scene.append(f); f.addEventListener('click', () => { if (!pGl.d && i !== pC) allerLook(i); }); return { f, o, c, im };
});
function allerLook(i) { i = Math.max(0, Math.min(NL - 1, i)); if (!pST) return; const y = pST.start + (pST.end - pST.start) * (i / (NL - 1)); lenis ? lenis.scrollTo(y, { duration: 1.1 }) : scrollTo({ top: y, behavior: 'smooth' }); }
function dessinerPorto() {
  LOOKS.forEach((l, i) => { l.im.alt = lang === 'fr' ? `${LAE.looks[i].fr}, coiffure de Laeticia` : `${LAE.looks[i].en}, hairstyle by Laeticia`; });
  portoL.innerHTML = ''; LAE.looks.forEach((x, i) => { const b = document.createElement('button'), im = new Image(120, 120); b.type = 'button'; b.role = 'tab'; b.setAttribute('aria-label', txt(x)); b.setAttribute('aria-selected', String(i === pC)); im.src = `img/p/${x.id}-p.webp`; im.alt = ''; im.loading = 'lazy'; b.append(im); b.addEventListener('click', () => allerLook(i)); portoL.append(b); });
  nomLook(Math.max(0, pC), true);
}
function nomLook(i, sec) {
  const x = LAE.looks[i], anc = portoN.lastElementChild, d = document.createElement('div'), h = document.createElement('h3'), p = document.createElement('p'), s = document.createElement('span'), t = document.createElement('span'); s.textContent = txt(x); t.textContent = x.d[lang]; h.append(s); p.append(t); d.append(h, p);
  if (sec) { portoN.innerHTML = ''; portoN.append(d); return; }
  const h2 = i > pC ? 1 : -1; [...portoN.children].slice(0, -1).forEach(e => e.remove()); portoN.append(d); if (anc) { anc.setAttribute('aria-hidden', 'true'); gsap.to(anc.querySelectorAll('span'), { yPercent: -115 * h2, duration: .5, ease: 'power3.in', overwrite: true, onComplete: () => anc.remove() }); }
  gsap.fromTo([s, t], { yPercent: 115 * h2 }, { yPercent: 0, duration: .85, delay: .28, stagger: .07, ease: 'power4.out' });
}
const pGl = { x: null, d: 0 }; scene.addEventListener('pointerdown', e => { if (e.button) return; pGl.x = e.clientX; pGl.d = 0; }); addEventListener('pointerup', e => { if (pGl.x === null) return; const d = e.clientX - pGl.x; pGl.x = null; if (Math.abs(d) > 45) { pGl.d = 1; allerLook(pC + (d < 0 ? 1 : -1)); setTimeout(() => { pGl.d = 0; }, 60); } }); addEventListener('pointercancel', () => { pGl.x = null; });
portoE.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; pMx = e.clientX / innerWidth - .5; pMy = e.clientY / innerHeight - .5; }); new IntersectionObserver(e => { pVu = e[0].isIntersecting; }, { rootMargin: '10%' }).observe(porto);
let pMX = 0, pMY = 0; gsap.ticker.add((t, dms) => {
  if (!pVu || !pST) return; const dt = Math.min(.05, dms / 1000), brut = bornes((scrollY - pST.start) / (pST.end - pST.start)) * (NL - 1), k = Math.floor(brut), f = brut - k, but = k + doux(bornes((f - .14) / .72)); pX += (but - pX) * Math.min(1, dt * 7); if (Math.abs(but - pX) < .0004) pX = but; pMX += (pMx - pMX) * Math.min(1, dt * 4); pMY += (pMy - pMY) * Math.min(1, dt * 4);
  const c = Math.round(pX); if (c !== pC) { const p = pC; if (p >= 0) { nomLook(c); } pC = c; $$('button', portoL).forEach((b, i) => b.setAttribute('aria-selected', String(i === c))); if (MOBILE) { const b = portoL.children[c]; if (b) portoL.scrollTo({ left: b.offsetLeft - portoL.clientWidth / 2 + 28, behavior: 'smooth' }); } }
  const D = scene.clientHeight, vw = innerWidth, dr = MOBILE ? vw * .74 : Math.max(D * .72, vw * .25), ga = MOBILE ? vw * .95 : vw * .52;
  LOOKS.forEach((l, i) => {
    const d = i - pX, a = Math.abs(d), vis = d < 1 ? d > -1.02 : d < 2.35; l.f.style.visibility = vis ? 'visible' : 'hidden'; if (!vis) return;
    const s = d > 0 ? Math.max(.34, 1 - .44 * Math.min(1, d) - .12 * Math.max(0, d - 1)) : 1 + .10 * a, x = d > 0 ? dr * Math.min(1, d) + dr * .62 * Math.max(0, d - 1) : -ga * a, y = d > 0 ? D * .05 * Math.min(1, d) : 0, ry = d > 0 ? -34 * Math.min(1, d) : 46 * a, op = d > 0 ? bornes(2.35 - d) : bornes(1 - a * 1.7), pres = 1 - bornes(a);
    l.f.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,${(-a * 60).toFixed(1)}px) rotateY(${(ry + pMX * 9 * pres).toFixed(2)}deg) rotateX(${(-pMY * 6 * pres).toFixed(2)}deg) scale(${s.toFixed(4)})`; l.f.style.opacity = op.toFixed(3); l.f.style.zIndex = String(20 - Math.round(a * 4));
    l.im.style.transform = `translate3d(calc(-50% + ${(d * D * (d > 0 ? .10 : .16) - pMX * 16 * pres).toFixed(1)}px),${(bornes(a) * D * .05 - pMY * 10 * pres).toFixed(1)}px,0) scale(${(1.045 - .045 * bornes(a)).toFixed(4)})`; l.f.style.setProperty('--ombre', (.62 * bornes(a)).toFixed(3));
  });
});

/* ——— raies : la photo passe derrière un verre cannelé, comme des mèches ——— */
let raie = 0, raieAuto = 0, raieT = null, RG = null, raieDe = 0; const raiesP = $('#raiesP'), toileR = $('#toileR');
const raieF = LAE.raies.map((x, i) => { const im = new Image(1120, 1400); im.src = `img/raies/${x.id}.webp`; im.loading = 'lazy'; im.style.visibility = i ? 'hidden' : 'visible'; raiesP.insertBefore(im, toileR); return im; });
function dessinerRaies() {
  const l = $('#raiesL'); l.innerHTML = '';
  LAE.raies.forEach((x, i) => { const b = document.createElement('button'); b.type = 'button'; b.role = 'tab'; b.textContent = txt(x); b.setAttribute('aria-selected', String(i === raie)); const f = () => { raieAuto = null; choisirRaie(i); }; b.addEventListener('click', f); if (matchMedia('(hover:hover)').matches) { let t; b.addEventListener('pointerenter', () => { t = setTimeout(f, 110); }); b.addEventListener('pointerleave', () => clearTimeout(t)); } l.append(b); });
  raieF.forEach((im, i) => { im.alt = lang === 'fr' ? `Coiffure de Laeticia, raies ${LAE.raies[i].dansFr}` : `Hairstyle by Laeticia, ${LAE.raies[i].dansEn}`; });
}
function choisirRaie(i) {
  if (i === raie) return; const de = raieT ? raieDe : raie; raie = i; const b = $$('#raiesL button'); b.forEach((x, k) => x.setAttribute('aria-selected', String(k === i)));
  if (MOBILE) $('#raiesL').scrollTo({ left: b[i].offsetLeft - 20, behavior: 'smooth' }); dessinerTotal();
  if (raieT) { raieT.kill(); } const poser = () => { raieF.forEach((im, k) => { im.style.visibility = k === raie ? 'visible' : 'hidden'; }); toileR.style.visibility = 'hidden'; raieDe = raie; raieT = null; };
  const A = raieF[de], B = raieF[i], ok = RG && A.naturalWidth && B.naturalWidth; if (!ok || de === i) { poser(); if (!ok) gsap.fromTo(B, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: .9, ease: 'power3.inOut', clearProps: 'clipPath' }); return; }
  raieDe = de; const p = { v: 0 }, g = i > de ? .5 + Math.random() * .5 : Math.random() * .5; try { RG.rendre(A, B, 0, g); } catch (e) { RG = null; poser(); return; } toileR.style.visibility = 'visible'; raieT = gsap.to(p, { v: 1, duration: 1.7, ease: 'power1.inOut', onUpdate: () => RG.rendre(A, B, p.v, g), onComplete: poser });
}
{ const o = new IntersectionObserver(es => { if (!es.some(x => x.isIntersecting)) return; o.disconnect(); raieF.forEach(im => { im.loading = 'eager'; }); import('./lib/raies.js').then(({ creerRaies }) => { RG = creerRaies(toileR, .8); raieF.forEach(im => { im.complete ? RG.preparer(im) : im.addEventListener('load', () => RG && RG.preparer(im)); }); }).catch(e => { console.error('raies', e); RG = null; }); }, { rootMargin: '120% 0%' }); o.observe(raiesP); }

/* ——— compose ta coiffure ——— */
const TA = [['petites', 'Petites', 'Small'], ['moyennes', 'Moyennes', 'Medium'], ['grosses', 'Grosses', 'Large'], ['jumbo', 'Jumbo', 'Jumbo']], LO = [['epaules', 'Épaules', 'Shoulders'], ['dos', 'Mi-dos', 'Mid-back'], ['taille', 'Taille', 'Waist'], ['tres', 'Très longues', 'Extra long']], BO = [['droits', 'Droits', 'Straight'], ['boucles', 'French curls', 'French curls']];
const BI = [['aucun', 'Sans', 'None'], ['anneaux', 'Anneaux dorés', 'Gold cuffs'], ['perles', 'Perles', 'Beads']], JO = { fr: ['', ', avec anneaux dorés', ', avec perles au bout'], en: ['', ', with gold cuffs', ', with beads'] };
const choix = { t: 1, l: 1, b: 0, c: 0, j: 0 }; let K = null, compVu = false, grand = { v: 0 }, longC = { v: -3.35 }, compS = null, compAuto = 0, noms = null, balT = null, pousseT = null;
const secK = $('#compose'), toileK = $('#toileComp'), nomC = i => txt(LAE.couleurs[i]), T2 = a => lang === 'fr' ? a[1] : a[2];
const service = () => LAE.services.k.l[choix.b ? 6 + choix.t : choix.t];
function radios(el, liste, cle, f) {
  el.innerHTML = ''; liste.forEach((x, i) => { const b = document.createElement('button'); b.type = 'button'; b.role = 'radio'; b.setAttribute('aria-checked', String(choix[cle] === i)); f(b, x, i); b.addEventListener('click', () => { compAuto = null; choisirK(cle, i); }); el.append(b); });
}
function dessinerCompose() {
  radios($('#oTaille'), TA, 't', (b, x, i) => { b.textContent = T2(x); b.disabled = i === 3 && choix.b === 1; }); radios($('#oLong'), LO, 'l', (b, x) => { b.textContent = T2(x); }); radios($('#oBouts'), BO, 'b', (b, x) => { b.textContent = T2(x); }); radios($('#oBij'), BI, 'j', (b, x, i) => { b.textContent = T2(x); b.disabled = i === 2 && choix.b === 1; });
  radios($('#oCoul'), LAE.couleurs, 'c', (b, x) => { b.style.backgroundImage = `url(img/sw-${x.id}.webp)`; b.setAttribute('aria-label', txt(x)); b.title = txt(x); }); dessinerTotal(); $('#copier').textContent = lang === 'fr' ? 'Copier ma demande' : 'Copy my request'; $('#compBoite')?.remove();
}
function demande() {
  const s = service(), r = LAE.raies[raie];
  return lang === 'fr' ? `Allô Laeticia ! J’aimerais ${choix.b ? 'des French curls' : 'des knotless'} ${TA[choix.t][1].toLowerCase()}, couleur ${nomC(choix.c).toLowerCase()}, longueur ${LO[choix.l][1].toLowerCase()}, raies ${r.dansFr}${JO.fr[choix.j]}. J’ai vu ${s[3]} $ et environ ${s[2]} sur ta page. As-tu une place ?`
    : `Hi Laeticia! I’d like ${TA[choix.t][2].toLowerCase()} ${choix.b ? 'French curls' : 'knotless braids'}, colour ${nomC(choix.c).toLowerCase()}, ${LO[choix.l][2].toLowerCase()} length, ${r.dansEn}${JO.en[choix.j]}. I saw $${s[3]} and about ${s[2].replace(' h', 'h')} on your page. Do you have a spot?`;
}
let prixT = null, prixV = { v: 0 };
function dessinerTotal() {
  const s = service(), p = $('#compPrix'); prixT?.kill(); prixT = gsap.to(prixV, { v: s[3], duration: .6, ease: 'power3.out', onUpdate: () => { p.textContent = lang === 'fr' ? Math.round(prixV.v) + '\u00a0$' : '$' + Math.round(prixV.v); } });
  $('#nomCoul').textContent = nomC(choix.c); $('#compResume').textContent = lang === 'fr' ? `${choix.b ? 'French curls' : 'Knotless'} ${TA[choix.t][1].toLowerCase()}, environ ${s[2]}. Raies ${LAE.raies[raie].dansFr}.` : `${TA[choix.t][2]} ${choix.b ? 'French curls' : 'knotless'}, about ${s[2].replace(' h', 'h')}. ${LAE.raies[raie].dansEn[0].toUpperCase() + LAE.raies[raie].dansEn.slice(1)}.`;
  if (K) K.uTe.uTri.value = LAE.raies[raie].id === 'triangles' ? 1 : 0;
  const l = $('#compSuite'); l.href = 'https://laelaesuniverse.as.me'; l.textContent = lang === 'fr' ? 'Réserver' : 'Book';
}
function repousser(f) { pousseT?.kill(); pousseT = gsap.timeline().to(grand, { v: .15, duration: .42 * Math.max(.3, grand.v), ease: 'power2.in' }).add(f).to(grand, { v: 1, duration: 1.15, ease: 'power3.out' }); }
function choisirK(cle, i) {
  if (choix[cle] === i) return; choix[cle] = i; let regrain = cle === 't'; if (cle === 'b' && i === 1 && choix.t === 3) { choix.t = 2; regrain = true; } if (cle === 'b' && i === 1 && choix.j === 2) choix.j = 0;
  dessinerCompose(); secK.style.setProperty('--repli', `url(img/c-${LAE.couleurs[choix.c].id}.webp)`); if (!K) return;
  if (regrain || cle === 'b') repousser(() => { K.semer(TA[choix.t][0]); K.u.uCurl.value = choix.b; K.u.uBij.value = choix.j; }); else K.u.uBij.value = choix.j;
  if (cle === 'l') gsap.to(longC, { v: LONG[choix.l], duration: 1.2, ease: 'power3.inOut', overwrite: true });
  if (cle === 'c') { balT?.kill(); K.fixerCouleur(); K.couleur(LAE.couleurs[i].pal, true); balT = gsap.fromTo(K.u.uBal, { value: 0 }, { value: 1.05, duration: 1.5, ease: 'power1.inOut', onComplete: () => K.fixerCouleur() }); }
}
const LONG = [-2.15, -3.35, -4.7, -6.1];
async function copier(t) { try { await navigator.clipboard.writeText(t); return true; } catch (e) { const z = document.createElement('textarea'); z.value = t; z.style.cssText = 'position:fixed;left:0;top:0;opacity:0'; document.body.append(z); z.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (e2) { } z.remove(); return ok; } }
$('#copier').addEventListener('click', async () => {
  compAuto = null; const t = demande(), ok = await copier(t), b = $('#copier'), l = $('#compSuite'); b.textContent = ok ? (lang === 'fr' ? 'Copié !' : 'Copied!') : (lang === 'fr' ? 'Copie le texte ci-dessous' : 'Copy the text below');
  l.href = 'https://ig.me/m/laelaes_universe'; l.textContent = lang === 'fr' ? 'Coller sur Instagram' : 'Paste on Instagram';
  let z = $('#compBoite'); if (!z) { z = document.createElement('textarea'); z.id = 'compBoite'; z.readOnly = true; z.rows = 4; z.setAttribute('aria-label', lang === 'fr' ? 'Ta demande' : 'Your request'); $('.compose-t .actions').after(z); } z.value = t; if (!ok) z.select();
});
secK.addEventListener('pointermove', e => { const f = toileK.getBoundingClientRect(), x = e.clientX - f.left, y = e.clientY - f.top, v = compS ? bornes((x - compS[0]) / 26, -1.6, 1.6) : 0; compS = e.target.closest('.compose-t') && !MOBILE ? null : [x, y, mix(compS?.[2] || 0, v, .5)]; });
secK.addEventListener('pointerleave', () => { compS = null; });
let tourne = null, tourA = 0, tourV = 0; toileK.addEventListener('pointerdown', e => { if (e.button) return; tourne = e.clientX; compAuto = null; secK.style.cursor = 'grabbing'; }); addEventListener('pointermove', e => { if (tourne === null) return; const d = e.clientX - tourne; tourne = e.clientX; tourA = bornes(tourA + d * .0065, -1.15, 1.15); }); ['pointerup', 'pointercancel'].forEach(n => addEventListener(n, () => { tourne = null; secK.style.cursor = ''; })); addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') compS = null; });

/* ——— emblème en poussière d'or ——— */
let E = null, embVue = false, embP = 0, embS = null; const secE = $('.emb'), toileE = $('#toileEmb');
secE.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const f = toileE.getBoundingClientRect(); embS = [e.clientX - f.left, e.clientY - f.top]; }); secE.addEventListener('pointerleave', () => { embS = null; });

const script = src => new Promise((ok, ko) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = ko; document.head.append(s); });
async function scenesOr() { // préparées seulement quand on approche
  const [{ creerEmbleme }, { creerCompose }] = await Promise.all([import('./lib/scenes.js'), import('./lib/compose.js')]);
  const { creerTresse } = await import('./lib/tresse.js');
  const pres = (el, f) => { const o = new IntersectionObserver(es => { if (es.some(x => x.isIntersecting)) { o.disconnect(); f().catch(er => { console.error('3D', er); el.closest('section').classList.add('plat'); }); } }, { rootMargin: '140% 0%' }); o.observe(el); };
  pres(toileT, async () => { const g = creerTresse(toileT); g.taille(toileT.clientWidth, toileT.clientHeight); G = g; });
  new IntersectionObserver(e => { gVu = e[0].isIntersecting; }).observe(toileT);
  pres(toileK, async () => { const k = creerCompose(toileK, { mobile: MOBILE, bas: 'img/buste.webp' }); k.semer(TA[choix.t][0]); k.u.uCurl.value = choix.b; k.couleur(LAE.couleurs[choix.c].pal); k.taille(toileK.clientWidth, toileK.clientHeight); await k.charger(); longC.v = LONG[choix.l]; K = k; });
  pres(toileE, async () => { await script('lib/embleme.js'); const e = creerEmbleme(toileE, { mobile: MOBILE }); e.taille(toileE.clientWidth, toileE.clientHeight); E = e; });
  const oV = new IntersectionObserver(es => es.forEach(x => { if (x.target === toileK) compVu = x.isIntersecting; else embVue = x.isIntersecting; })); oV.observe(toileK); oV.observe(toileE);
  addEventListener('resize', () => { G?.taille(toileT.clientWidth, toileT.clientHeight); K?.taille(toileK.clientWidth, toileK.clientHeight); E?.taille(toileE.clientWidth, toileE.clientHeight); });
  let t1 = performance.now();
  gsap.ticker.add(() => {
    const now = performance.now(), dt = Math.min(.05, (now - t1) / 1000), tps = CALME ? scrollY * .004 + sourisX * .002 : now / 1000; t1 = now;
    if (G && gVu) {
      const f = toileT.getBoundingClientRect(), W = G.S.W, H = G.S.H, dl = MOBILE ? W * .165 : Math.min(W * .098, 175), but = (innerHeight * .60 - f.top) / dl; gF += (but - gF) * Math.min(1, dt * 4); gS += ((sourisH === null ? (sourisX / innerWidth - .5) : 0) - gS) * Math.min(1, dt * 2);
      G.rendre(tps, { cx: W * (MOBILE ? .5 : .80), dl, front: gF, sx: gS * 1.4, sy: innerHeight * .5 - f.top });
    }
    if (K && compVu) {
      if (grand.v === 0 && secK.getBoundingClientRect().top < innerHeight * .92) { grand.v = .16; gsap.to(grand, { v: 1, duration: CALME ? .9 : 2.4, ease: 'power2.inOut' }); }
      const { W, H } = K.etat, v = MOBILE ? H : innerHeight, but = Math.min(v * (MOBILE ? .79 : .90) / (1.35 - Math.min(-2.9, longC.v) + (MOBILE ? .1 : .35)), v * (MOBILE ? .235 : .215), W * (MOBILE ? .19 : .098)); K.S.zoom = K.S.zoom ? K.S.zoom + (but - K.S.zoom) * Math.min(1, dt * 3.2) : but;
      K.u.uL.value = longC.v; K.u.uGrow.value = Math.max(.16, grand.v); const e = K.S.zoom, r = MOBILE ? W * .5 : W * .725; if (compS) compS[2] *= Math.pow(.02, dt);
      K.rendre(CALME ? scrollY * .004 : tps, dt, { cx: r, cy: (MOBILE ? v * .035 : v * .085) + e * 1.2, ech: e, souris: compS, yaw: tourA + (tourne !== null ? 0 : CALME ? Math.sin(scrollY * .003) * .22 : Math.sin(tps * .45) * .22) });
    }
    if (E && embVue) {
      const { W, H } = E.etat, but = bornes((innerHeight * .92 - secE.getBoundingClientRect().top) / (innerHeight * .85)); embP += (but - embP) * Math.min(1, dt * 2.6);
      const ech = MOBILE ? W * .335 : Math.min(W * .185, H * .355);
      E.rendre(tps, dt, { cx: MOBILE ? W * .44 : W * .27, cy: MOBILE ? H * .60 : H * .47, ech, p: embP, souris: embS });
    }
  });
}

/* ——— horaire ——— */
const h2 = v => { const h = Math.floor(v), m = Math.round((v - h) * 60); return lang === 'fr' ? `${h} h${m ? ' ' + String(m).padStart(2, '0') : ''}` : `${(h + 11) % 12 + 1}${m ? ':' + String(m).padStart(2, '0') : ''} ${h < 12 ? 'am' : 'pm'}`; };
function dessinerJours() {
  const z = $('#jours'); z.innerHTML = '';
  let d; try { d = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Toronto' })); } catch (e) { d = new Date(); }
  const j = d.getDay(), t = d.getHours() + d.getMinutes() / 60, D = 7, F = 23;
  LAE.jours.forEach(x => {
    const r = document.createElement('div'); r.className = 'jour' + (x.j === j ? ' auj' : ''); const n = document.createElement('span'), p = document.createElement('div'), i = document.createElement('i');
    n.textContent = txt(x); i.textContent = `${h2(x.de)} – ${h2(x.a)}`; i.style.left = (x.de - D) / (F - D) * 100 + '%'; i.style.width = (x.a - x.de) / (F - D) * 100 + '%'; p.append(i); r.append(n, p); z.append(r);
  });
  const now = LAE.jours.find(x => x.j === j && t >= x.de && t < x.a), next = LAE.jours.map(x => ({ x, dt: ((x.j - j) * 24 + x.de - t + 168) % 168 })).sort((a, b) => a.dt - b.dt)[0].x;
  $('#etat').textContent = now ? (lang === 'fr' ? `En rendez-vous en ce moment, jusqu’à ${h2(now.a)}.` : `With clients right now, until ${h2(now.a)}.`) : (lang === 'fr' ? `Prochaine journée : ${next.fr.toLowerCase()}, dès ${h2(next.de)}.` : `Next day: ${next.en}, from ${h2(next.de)}.`);
}

/* ——— accueil : la mannequin, le soleil et ses tresses ; à la fin, la femme sculptée ——— */
const secH = $('#hero'), toileH = $('#toileH'), toile = $('#univers'), finale = $('#finale'), zoneFin = $('#toileFin'), heroT = $('#heroT');
let U = null, Fi = null, entree = { v: 0 }, aube = { v: 0 }, sourisX = 0, sourisH = null, ventH = 0;
addEventListener('pointermove', e => { sourisX = e.clientX; if (e.pointerType !== 'mouse') return; const f = toile.getBoundingClientRect(); sourisH = e.target.closest('#hero') ? [e.clientX - f.left, e.clientY - f.top] : null; }, { passive: true });
async function accueil() {
  try { const { creerHeros } = await import('./lib/heros.js?v=5'); U = creerHeros(toile, { mobile: MOBILE, calme: CALME, profil: MOBILE ? 'img/modele-m.webp' : 'img/modele.webp', photo: 'img/anneau.webp' }); await U.charger(); if (U.casse) throw new Error('shader'); }
  catch (e) { console.error('3D', e); U = null; document.documentElement.classList.add('plat-h'); return; }
  const mesure = () => { const c = toile.parentElement; U.taille(c.clientWidth, c.clientHeight); }; mesure(); addEventListener('resize', mesure); U.mesure = mesure;
  gsap.to(entree, { v: 1, duration: CALME ? 1.4 : 4.2, ease: CALME ? 'power1.out' : 'power1.inOut' });
  let tp = performance.now(), yp = scrollY;
  gsap.ticker.add(() => {
    const now = performance.now(), dt = Math.min(.05, (now - tp) / 1000); tp = now; const dy = scrollY - yp; yp = scrollY; ventH += (bornes(dy * -.012, -.5, .5) - ventH) * Math.min(1, dt * 3);
    const f = toile.parentElement.getBoundingClientRect(); if (f.bottom < 0 || f.top > innerHeight) return;
    const { W, H } = U.S, tps = CALME ? scrollY * .006 + sourisX * .002 + 3 : now / 1000, mx = sourisH ? sourisH[0] / W - .5 : 0, my = sourisH ? sourisH[1] / H - .5 : 0;
    {
      const d = bornes(-f.top / H), bT = MOBILE ? $('.quoi').getBoundingClientRect().bottom - f.top + 12 : 0, e = MOBILE ? Math.min(W * .285, (H - bT - 40) / 2.0) : Math.min(H * .305, W * (W < 1200 ? .150 : .168));
      U.rendre(tps, dt, { cx: W * (MOBILE ? .37 : W < 1200 ? .63 : .615) - mx * 18, cy: (MOBILE ? bT + e * 1.30 + 10 : H * .53) - my * 12 + d * H * .16, ech: e * (1 + d * .16), p: entree.v, vent: ventH, souris: sourisH, sol: [mx * .08, -my * .06 - d * .25], defil: scrollY / innerHeight });
    }
  });
}
async function scenesFin() { // la femme sculptée de la fin : préparée seulement quand on approche
  const c = document.createElement('canvas'); c.setAttribute('aria-hidden', 'true'); zoneFin.append(c);
  try { const { creerHeros } = await import('./lib/heros.js?v=5'); Fi = creerHeros(c, { mobile: MOBILE, calme: CALME, profil: 'img/profil.webp' }); await Fi.charger(); if (Fi.casse) throw new Error('shader'); }
  catch (e) { console.error('3D fin', e); Fi = null; c.remove(); finale.classList.add('plat'); return; }
  const mes = () => Fi.taille(zoneFin.clientWidth, zoneFin.clientHeight); mes(); addEventListener('resize', mes);
  let tp = performance.now(), yp = scrollY, vent = 0;
  gsap.ticker.add(() => {
    const now = performance.now(), dt = Math.min(.05, (now - tp) / 1000); tp = now; const dy = scrollY - yp; yp = scrollY; vent += (bornes(dy * -.012, -.5, .5) - vent) * Math.min(1, dt * 3);
    const f = zoneFin.getBoundingClientRect(); if (f.bottom < 0 || f.top > innerHeight) return;
    const { W, H } = Fi.S, tps = CALME ? scrollY * .006 + sourisX * .002 + 3 : now / 1000, s = sourisF, mx = s ? s[0] / W - .5 : 0, my = s ? s[1] / H - .5 : 0;
    const bas = $('.finale-t').getBoundingClientRect().bottom - f.top, p = bornes((innerHeight - f.top) / (innerHeight * .95)), e = MOBILE ? Math.min(W * .40, H * .25) : Math.min(H * .36, W * .25); aube.v += (p - aube.v) * Math.min(1, dt * 3);
    Fi.rendre(tps, dt, { cx: W * (MOBILE ? .42 : .47) - mx * 14, cy: Math.max(bas + e * 1.22, H * .62) - my * 10, ech: e, p: aube.v, vent: vent - .62, souris: s, sol: [mx * .06, -my * .05] });
  });
}
let sourisF = null; finale.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const f = zoneFin.getBoundingClientRect(); sourisF = [e.clientX - f.left, e.clientY - f.top]; }); finale.addEventListener('pointerleave', () => { sourisF = null; });
{ const o = new IntersectionObserver(es => { if (es.some(x => x.isIntersecting)) { o.disconnect(); scenesFin(); } }, { rootMargin: '160% 0%' }); o.observe(finale); }

/* ——— la grande tresse se tresse au défilement ——— */
let G = null, gVu = false, gF = 0, gS = 0; const secM = $('#manif'), toileT = $('#toileTr');

/* ——— loupe ——— */
const loupe = $('#loupe'); let li = 0;
function montrer(i) { const L = LAE.photos[cat]; li = (i + L.length) % L.length; const im = $('img', loupe); im.src = fichier(L[li][0]); im.alt = legende(L[li]); $('p', loupe).textContent = legende(L[li]); }
function ouvrirLoupe(i) { montrer(i); loupe.showModal(); lenis?.stop(); gsap.fromTo($('img', loupe), { scale: .8, opacity: 0 }, { scale: 1, opacity: 1, duration: .4, ease: 'power3.out' }); }
$('.av', loupe).onclick = () => montrer(li - 1); $('.ap', loupe).onclick = () => montrer(li + 1);
loupe.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') montrer(li - 1); if (e.key === 'ArrowRight') montrer(li + 1); });
let lx = 0; loupe.addEventListener('touchstart', e => { lx = e.touches[0].clientX; }, { passive: true }); loupe.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - lx; if (Math.abs(d) > 50) montrer(li + (d < 0 ? 1 : -1)); });
$('#ouvreConf').onclick = () => { $('#conf').showModal(); lenis?.stop(); };
$$('dialog').forEach(d => { $('.x', d).onclick = () => d.close(); d.addEventListener('click', e => { if (e.target === d) d.close(); }); d.addEventListener('close', () => lenis?.start()); });

/* ——— animations liées au défilement ——— */
function titres() {
  $$('.titre, .geant2').forEach(t => {
    t._st?.kill(); const s = new SplitText(t, { type: 'words', wordsClass: 'm', aria: 'auto' }); splits.push(s);
    const dedans = s.words.map(w => { const i = document.createElement('span'); i.style.display = 'inline-block'; while (w.firstChild) i.append(w.firstChild); w.append(i); return i; });
    const tw = gsap.fromTo(dedans, { yPercent: 118, rotate: 5 }, { yPercent: 0, rotate: 0, duration: 1, stagger: .07, ease: 'power4.out', paused: true });
    t._st = ScrollTrigger.create({ trigger: t, start: 'top 86%', once: true, onEnter: () => tw.play() });
  });
}
let citT = null;
function citation() { citT?.scrollTrigger?.kill(); citT?.kill(); const s = new SplitText('#citation', { type: 'words', aria: 'auto' }); splits.push(s); citT = gsap.fromTo(s.words, { opacity: .16 }, { opacity: 1, stagger: .1, ease: 'none', scrollTrigger: { trigger: '#citation', start: 'top 80%', end: 'bottom 52%', scrub: true } }); }
function scenes() {
  // signature qui s'écrit
  gsap.fromTo('.signe span', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1.3, ease: 'power2.inOut', scrollTrigger: { trigger: '.signe', start: 'top 84%' } });
  // raies : elles défilent tant qu'on n'a rien touché
  gsap.fromTo('#raiesP img', { scale: 1.16 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '#raies', start: 'top 90%', end: 'top top', scrub: .5 } });
  let minR = null; ScrollTrigger.create({ trigger: '#raies', start: 'top 35%', end: 'bottom 45%', onToggle: t => { clearInterval(minR); if (t.isActive && raieAuto !== null && !CALME) minR = setInterval(() => { if (raieAuto === null) return clearInterval(minR); choisirRaie((raie + 1) % LAE.raies.length); }, 4200); } });
  // composeur : montre deux ou trois coiffures tant qu'on n'a rien touché
  const demo = [['c', 2], ['j', 1], ['c', 3], ['b', 1], ['c', 7], ['b', 0], ['c', 1], ['j', 2], ['t', 0], ['c', 0], ['j', 0], ['t', 1]]; let kD = 0, minK = null; ScrollTrigger.create({ trigger: '#compose', start: 'top 30%', end: 'bottom 50%', onToggle: t => { clearInterval(minK); if (t.isActive && compAuto !== null && !CALME) minK = setInterval(() => { if (compAuto === null) return clearInterval(minK); const [a, v] = demo[kD++ % demo.length]; choisirK(a, v); }, 3600); } });
  pST = ScrollTrigger.create({ trigger: porto, start: 'top top', end: () => '+=' + Math.round(innerHeight * (MOBILE ? .30 : .36) * (NL - 1)), pin: portoE, pinType: 'fixed', anticipatePin: 1, invalidateOnRefresh: true });
  // horizons : le haut de chaque monde est courbe, puis s'aplatit
  $$('.horizon').forEach(z => gsap.fromTo(z, { '--hz': MOBILE ? '7vh' : '13vh' }, { '--hz': '0vh', ease: 'power1.in', scrollTrigger: { trigger: z, start: 'top 70%', end: 'top 2%', scrub: true } }));
  // avant / après : la barre se promène une fois à l'arrivée
  ScrollTrigger.create({ trigger: aaP, start: 'top 45%', once: true, onEnter: () => { aaT = gsap.timeline({ onUpdate: aaPose }).to(aaX, { v: 96, duration: .9, ease: 'power2.inOut' }).to(aaX, { v: 22, duration: 1.8, ease: 'power2.inOut' }).to(aaX, { v: 52, duration: 1, ease: 'power2.inOut' }); } });
  gsap.fromTo('.aa-p img', { y: MOBILE ? 60 : 130 }, { y: 0, ease: 'none', scrollTrigger: { trigger: '#avantapres', start: 'top 90%', end: MOBILE ? 'center 60%' : 'top -4%', scrub: .5 } });
  gsap.from('.aa-f div', { y: 40, opacity: 0, stagger: .12, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: '.aa-f', start: 'top 90%' } });
  // lumière qui suit la souris (ou le défilement) sur le portrait
  const vis = $('#laeticia'), lum = (x, y) => gsap.to(vis, { '--lx': x + '%', '--ly': y + '%', duration: .8, overwrite: 'auto' });
  vis.addEventListener('pointermove', e => { const f = vis.getBoundingClientRect(); lum((e.clientX - f.left) / f.width * 100, (e.clientY - f.top) / f.height * 100); });
  // principes
  $$('.princ li').forEach((l, i) => gsap.from(l, { y: 90, opacity: 0, duration: 1, delay: MOBILE ? 0 : i * .12, ease: 'power3.out', scrollTrigger: { trigger: l, start: 'top 88%' } }));
  $$('.princ .rond').forEach((l, i) => gsap.from(l, { scale: 0, duration: 1.1, delay: MOBILE ? 0 : .15 + i * .12, ease: 'back.out(1.6)', scrollTrigger: { trigger: l, start: 'top 90%' } }));
  // masterclass
  const tl = gsap.timeline({ scrollTrigger: { trigger: '.mega', start: 'top 74%' } });
  tl.fromTo('.m2', { clipPath: 'inset(0 0 100% 0)', yPercent: 60 }, { clipPath: 'inset(-10% -5% -10% -5%)', yPercent: 0, duration: 1.1, ease: 'power4.out' }).from('.m1', { opacity: 0, y: 20, duration: .6 }, .2).fromTo('.m3', { clipPath: 'inset(-20% 100% -20% 0)' }, { clipPath: 'inset(-20% -10% -20% 0)', duration: 1.1, ease: 'power2.inOut' }, .55);
  gsap.fromTo('.classe-i img', { yPercent: 16 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.classe-i', start: 'top bottom', end: 'bottom bottom', scrub: true } });
  gsap.from('.coche li', { opacity: 0, x: -22, stagger: .07, duration: .5, scrollTrigger: { trigger: '.deux', start: 'top 82%' } });
  const px = { v: 0 }; gsap.to(px, { v: 500, duration: 1.4, ease: 'power3.out', scrollTrigger: { trigger: '.prix', start: 'top 88%' }, onUpdate: () => { $('#prix500').textContent = Math.round(px.v); } });
  // billet
  gsap.fromTo('.billet', { rotateX: 48, y: 160, scale: .86 }, { rotateX: 0, y: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: '.billet-c', start: 'top 96%', end: 'top 38%', scrub: .4 } });
  gsap.fromTo('.billet', { '--ref': '100%' }, { '--ref': '0%', ease: 'none', scrollTrigger: { trigger: '.billet-c', start: 'top 70%', end: 'bottom 25%', scrub: .6 } });
  if (!MOBILE) $('#billet').addEventListener('pointermove', e => { const f = $('#billet').getBoundingClientRect(); gsap.to('.billet', { '--ref': 100 - (e.clientX - f.left) / f.width * 100 + '%', duration: .5, overwrite: 'auto' }); });
  const nav = { t: 0 }, ch = $('#trajet'), pt = $('#navette'), L = ch.getTotalLength(); gsap.to(nav, { t: 1, ease: 'none', scrollTrigger: { trigger: '.billet-c', start: 'top 60%', end: 'top 5%', scrub: .5 }, onUpdate: () => { const q = ch.getPointAtLength(L * nav.t); pt.setAttribute('cx', q.x); pt.setAttribute('cy', q.y); } });
  gsap.fromTo('.billet-d', { rotate: 0 }, { rotate: MOBILE ? 0 : 3.2, x: MOBILE ? 0 : 7, duration: .7, ease: 'back.out(3)', scrollTrigger: { trigger: '.billet', start: 'top 24%', toggleActions: 'play none none reverse' } });
  // horaire
  ScrollTrigger.create({ trigger: '#jours', start: 'top 84%', once: true, onEnter: () => gsap.from('.jour i', { scaleX: 0, duration: 1, stagger: .13, ease: 'power3.out' }) });
  gsap.from('.faq details', { opacity: 0, y: 40, stagger: .08, duration: .7, ease: 'power3.out', scrollTrigger: { trigger: '.faq', start: 'top 76%' } });
}

/* ——— vidéos : jouent à l'écran ; en animations réduites, elles suivent le défilement ——— */
const vids = $$('video');
const oV = new IntersectionObserver(es => es.forEach(({ target: v, isIntersecting: i }) => { v._vu = i; if (i && v.preload === 'none') { v.preload = 'auto'; v.load(); } if (CALME) return; i ? v.play().catch(() => { }) : v.pause(); }), { rootMargin: '15% 10%' });
vids.forEach(v => oV.observe(v));
if (CALME) addEventListener('scroll', () => vids.forEach(v => { if (!v._vu || !v.duration || v.seeking) return; const r = v.getBoundingClientRect(); v.currentTime = bornes((innerHeight - r.top) / (innerHeight + r.height)) * v.duration * .98; }), { passive: true });

/* ——— poussière d'or devant le portrait ——— */
{ const c = $('#poudre'), x = c.getContext('2d'), G = Array.from({ length: MOBILE ? 46 : 110 }, () => ({ x: Math.random(), y: Math.random(), z: Math.random(), p: Math.random() * 6 })); let vu = false;
  new IntersectionObserver(e => { vu = e[0].isIntersecting; if (vu) { c.width = c.clientWidth; c.height = c.clientHeight; } }).observe(c);
  gsap.ticker.add(() => { if (!vu) return; const W = c.width, H = c.height, t = CALME ? scrollY * .004 : performance.now() / 1000; x.clearRect(0, 0, W, H); G.forEach(g => { const a = (.35 + .65 * Math.sin(t * (.6 + g.z) + g.p) ** 2) * (.25 + .75 * g.z), px = (((g.x + Math.sin(t * .12 + g.p) * .02 + t * .006 * g.z) % 1) + 1) % 1 * W, py = (((g.y - t * (.008 + .016 * g.z)) % 1) + 1) % 1 * H; x.globalAlpha = a; x.fillStyle = g.z > .7 ? '#FFF3D2' : '#F2C462'; x.beginPath(); x.arc(px, py, .8 + 2.4 * g.z * g.z, 0, 7); x.fill(); }); }); }

/* ——— barres ——— */
const nav = $('#nav'), barre = $('#barre'); let yN = 0;
addEventListener('scroll', () => {
  const y = scrollY; nav.classList.toggle('plein', y > innerHeight * .5); if (y > yN + 4 && y > 90) nav.classList.add('cache'); if (y < 60 || menu.classList.contains('ouvert') || y < yN - 4) nav.classList.remove('cache'); yN = y;
  const f = finale.getBoundingClientRect().top; barre.classList.toggle('vue', y > innerHeight * .8 && f > innerHeight * .55);
}, { passive: true });

/* ——— départ ——— */
appliquerLangue(true);
document.fonts.ready.then(() => {
  titres(); citation(); scenes(); ScrollTrigger.sort(); ScrollTrigger.refresh();
  const g = gsap.timeline({ defaults: { ease: 'power4.out' } });
  if (CALME) g.from('#heroT > *', { opacity: 0, duration: .6, stagger: .08 });
  else {
    const s = new SplitText('.geant', { type: 'chars', aria: 'none' });
    g.from(s.chars, { yPercent: 70, opacity: 0, rotateX: -60, stagger: { each: .035, from: 'center' }, duration: 1.2 }, .1)
      .fromTo('.devise', { clipPath: 'inset(-20% 100% -30% 0)' }, { clipPath: 'inset(-20% -5% -30% 0)', duration: 1.3, ease: 'power2.inOut' }, .5)
      .from('.quoi,.hero .actions', { y: 24, opacity: 0, stagger: .1, duration: .9 }, .8);
  }
});
accueil(); scenesOr().catch(e => { console.error('3D', e); secK.classList.add('plat'); $('#principes').classList.add('plat'); });
addEventListener('load', () => ScrollTrigger.refresh());

/* ——— #debug ——— */
if (location.hash === '#debug') { const d = document.createElement('div'); d.id = 'debug'; document.body.append(d); const er = []; addEventListener('error', e => er.push(e.message)); setInterval(() => { d.textContent = `calme ${CALME} mobile ${MOBILE} dpr ${devicePixelRatio}\naccueil ${U ? 'ok' : 'absent'} ${entree.v.toFixed(2)} raies ${RG ? 'ok' : '-'} fin ${Fi ? 'ok' : '-'} tresse ${G ? 'ok' : '-'} composeur ${K ? 'ok' : '-'} logo ${E ? 'ok' : '-'}\n${er.slice(-3).join('\n')}`; }, 300); }
window.__LAE = { get U() { return U; }, lenis, choisirCat, entree, choisirK, choisirRaie, get K() { return K; }, get E() { return E; }, allerLook, get pST() { return pST; }, get RG() { return RG; }, raieF };
