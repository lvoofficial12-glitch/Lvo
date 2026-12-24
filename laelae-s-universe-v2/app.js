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
  dessinerCats(); dessinerListe(false); vitrine(true); dessinerRaies(); dessinerCompose(); dessinerJours(); dessinerMenu();
  if (!premier) { titres(); citation(); ScrollTrigger.refresh(); }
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
  LAE.services[cat].l.forEach(([fr, en, d, p]) => {
    const a = document.createElement('a'); a.href = 'https://laelaesuniverse.as.me'; a.target = '_blank'; a.rel = 'noopener';
    const n = document.createElement('span'), e = document.createElement('em'), b = document.createElement('b');
    n.textContent = lang === 'fr' ? fr : en; e.textContent = d; b.textContent = lang === 'fr' ? p + '\u00a0$' : '$' + p; a.append(n, e, b); liste.append(a);
  });
  if (anime) gsap.fromTo(liste.children, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: .5, stagger: .045, ease: 'power3.out', clearProps: 'transform,opacity' });
}
function choisirCat(k) {
  if (k === cat && liste.children.length) return; cat = k;
  $$('#cats button').forEach(b => b.setAttribute('aria-selected', String(b.dataset.k === k)));
  dessinerListe(); vitrine(); if (MOBILE) ScrollTrigger.refresh();
}

/* ——— vitrine : les vraies photos de la catégorie choisie ——— */
const CEL = LAE.cats.map((c, i) => ({ c, i })).filter(x => ![0, 1].includes(x.i)), fichier = i => `img/g/${String(i).padStart(2, '0')}.webp`;
let vitI = 0, vitAuto = null, vitZ = 1, vitVu = false; const vitP = $('#vitP'), vitL = $('#vitL'), vitC = () => CEL.filter(x => x.c === cat);
function vitrine(premier) {
  vitL.innerHTML = ''; vitC().forEach((x, k) => { const b = document.createElement('button'), im = new Image(); b.type = 'button'; b.setAttribute('aria-label', (lang === 'fr' ? 'Photo ' : 'Photo ') + (k + 1)); im.src = fichier(x.i); im.alt = ''; im.loading = 'lazy'; b.append(im); b.addEventListener('click', () => { montrerVit(k); relanceVit(); }); vitL.append(b); });
  montrerVit(0, premier); relanceVit();
}
function montrerVit(k, sec) {
  const L = vitC(); vitI = (k + L.length) % L.length; $$('button', vitL).forEach((b, i) => b.setAttribute('aria-current', String(i === vitI)));
  const im = new Image(); im.src = fichier(L[vitI].i); im.alt = lang === 'fr' ? `${txt(LAE.services[cat])}, par Laeticia` : `${txt(LAE.services[cat])}, by Laeticia`; im.style.zIndex = ++vitZ; vitP.append(im);
  if (!sec) { gsap.fromTo(im, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: .9, ease: 'power3.inOut' }); gsap.fromTo(im, { scale: 1.15 }, { scale: 1, duration: 1.3, ease: 'power3.out' }); }
  setTimeout(() => { while (vitP.children.length > 2) vitP.firstElementChild.remove(); }, 1000);
}
function relanceVit() { clearInterval(vitAuto); if (!CALME) vitAuto = setInterval(() => { if (vitVu && vitC().length > 1) montrerVit(vitI + 1); }, 3400); }
vitP.addEventListener('click', () => ouvrirLoupe(vitC()[vitI].i)); new IntersectionObserver(e => { vitVu = e[0].isIntersecting; }).observe(vitP);

/* ——— avant / après ——— */
const aaP = $('#aaP'), aaR = $('#aaR'), aaX = { v: 50 }; let aaT = null; const aaPose = () => { aaP.style.setProperty('--x', aaX.v + '%'); aaR.value = aaX.v; };
const aaVa = (v, d = .35) => { aaT?.kill(); aaT = gsap.to(aaX, { v: bornes(v, 0, 100), duration: d, ease: 'power3.out', onUpdate: aaPose }); };
aaR.addEventListener('input', () => { const v = +aaR.value; aaVa(v, .18); }); aaP.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const f = aaP.getBoundingClientRect(); aaVa((e.clientX - f.left) / f.width * 100); });

/* ——— portfolio : deux rangées en sens inverse, on peut les tirer ——— */
const BANDES = $$('.bande').map((el, r) => {
  const L = CEL.filter((x, k) => k % 2 === r).map(x => ({ i: x.i })), V = r ? ['homme'] : ['bourgogne', 'blond']; V.forEach((v, k) => L.splice(3 + k * 7, 0, { v }));
  const un = () => L.forEach(x => { const f = document.createElement('figure'); if (x.v) { const v = document.createElement('video'); v.src = `vid/${x.v}.mp4`; v.poster = `vid/${x.v}.jpg`; v.muted = v.loop = v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'none'; f.append(v); } else { const im = new Image(); im.src = fichier(x.i); im.loading = 'lazy'; im.alt = ''; im.width = 656; im.height = 820; f.append(im); f._i = x.i; } el.append(f); });
  un(); un(); $$('figure', el).slice(L.length).forEach(f => f.setAttribute('aria-hidden', 'true'));
  const b = { el, sens: +el.dataset.sens, x: 0, v: 0, n: L.length, prise: null };
  el.addEventListener('pointerdown', e => { if (e.button) return; b.prise = { x: e.clientX, d: 0, f: e.target.closest('figure') }; el.classList.add('prise'); });
  addEventListener('pointermove', e => { if (!b.prise) return; const d = e.clientX - b.prise.x; b.prise.x = e.clientX; b.prise.d += Math.abs(d); b.x += d; b.v = d * 60; });
  const fin = e => { if (!b.prise) return; const p = b.prise; b.prise = null; el.classList.remove('prise'); if (e.type === 'pointerup' && p.d < 7 && p.f && p.f._i != null) ouvrirLoupe(p.f._i); }; addEventListener('pointerup', fin); addEventListener('pointercancel', fin); return b;
});
{ let vu = false, yB = scrollY; new IntersectionObserver(e => { vu = e[0].isIntersecting; }, { rootMargin: '20%' }).observe($('#portfolio'));
  gsap.ticker.add((t, dms) => { const dy = scrollY - yB; yB = scrollY; if (!vu) return; const dt = Math.min(.05, dms / 1000); BANDES.forEach(b => { const w = b.el.children[b.n].offsetLeft - b.el.children[0].offsetLeft; if (!b.prise) { b.v *= Math.pow(.05, dt); b.x += b.v * dt + b.sens * ((CALME ? 0 : 34 * dt) + Math.abs(dy) * .30 * (CALME ? 1.6 : 1)); } b.x = -(((-b.x % w) + w) % w); b.el.style.transform = `translate3d(${b.x}px,0,0)`; }); }); }

/* ——— raies : une tête à la fois, les vraies raies se tracent en or ——— */
let raie = 0, raieAuto = 0, raieZ = 1; const raiesP = $('#raiesP'), SVGNS = 'http://www.w3.org/2000/svg';
const raieF = LAE.raies.map((x, i) => {
  const f = document.createElement('figure'), im = new Image(), sv = document.createElementNS(SVGNS, 'svg'); im.src = `img/raies/${x.id}.webp`; im.loading = 'lazy'; im.width = 1120; im.height = 1400; sv.setAttribute('viewBox', '0 0 1120 1400'); sv.setAttribute('aria-hidden', 'true');
  ['g1', 'g2', 'g3'].forEach(c => x.t.forEach(d => { const p = document.createElementNS(SVGNS, 'path'); p.setAttribute('d', d); p.setAttribute('pathLength', '1'); p.setAttribute('class', c); sv.append(p); }));
  f.append(im, sv); raiesP.append(f); if (!i) f.style.clipPath = 'inset(0% 0 0 0)'; return f;
});
function tracer(i, d = .25) { const f = raieF[i], n = LAE.raies[i].t.length; ['g1', 'g2', 'g3'].forEach(c => gsap.fromTo($$('.' + c, f), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: .9, delay: d, stagger: Math.min(.12, 1.1 / n), ease: 'power2.inOut', overwrite: true })); }
function dessinerRaies() {
  const l = $('#raiesL'); l.innerHTML = '';
  LAE.raies.forEach((x, i) => { const b = document.createElement('button'); b.type = 'button'; b.role = 'tab'; b.textContent = txt(x); b.setAttribute('aria-selected', String(i === raie)); const f = () => { raieAuto = null; choisirRaie(i); }; b.addEventListener('click', f); if (matchMedia('(hover:hover)').matches) { let t; b.addEventListener('pointerenter', () => { t = setTimeout(f, 110); }); b.addEventListener('pointerleave', () => clearTimeout(t)); } l.append(b); });
  raieF.forEach((f, i) => { $('img', f).alt = lang === 'fr' ? `Coiffure de Laeticia, raies ${LAE.raies[i].dansFr}` : `Hairstyle by Laeticia, ${LAE.raies[i].dansEn}`; });
}
function choisirRaie(i) {
  if (i === raie) return; raie = i; const f = raieF[i], b = $$('#raiesL button'); b.forEach((x, k) => x.setAttribute('aria-selected', String(k === i)));
  if (MOBILE) $('#raiesL').scrollTo({ left: b[i].offsetLeft - 20, behavior: 'smooth' });
  f.style.zIndex = ++raieZ; gsap.fromTo(f, { clipPath: 'inset(100% 0 0% 0)' }, { clipPath: 'inset(0% 0 0% 0)', duration: .85, ease: 'power3.inOut', overwrite: true }); gsap.fromTo($('img', f), { scale: 1.16 }, { scale: 1, duration: 1.2, ease: 'power3.out', overwrite: true }); tracer(i, .5); dessinerTotal();
}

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

/* ——— accueil : profil, soleil et tresses ; la même scène revient à la fin ——— */
const secH = $('#hero'), toileH = $('#toileH'), toile = $('#univers'), finale = $('#finale'), zoneFin = $('#toileFin'), heroT = $('#heroT');
let U = null, enFinale = false, entree = { v: 0 }, aube = { v: 0 }, sourisX = 0, sourisH = null, ventH = 0;
addEventListener('pointermove', e => { sourisX = e.clientX; if (e.pointerType !== 'mouse') return; const f = toile.getBoundingClientRect(); sourisH = e.target.closest('#hero,#finale') ? [e.clientX - f.left, e.clientY - f.top] : null; }, { passive: true });
async function accueil() {
  try { const { creerHeros } = await import('./lib/heros.js'); U = creerHeros(toile, { mobile: MOBILE, calme: CALME, profil: 'img/profil.webp' }); await U.charger(); if (U.casse) throw new Error('shader'); }
  catch (e) { console.error('3D', e); U = null; document.documentElement.classList.add('plat-h'); return; }
  const mesure = () => { const c = toile.parentElement; U.taille(c.clientWidth, c.clientHeight); }; mesure(); addEventListener('resize', mesure); U.mesure = mesure;
  gsap.to(entree, { v: 1, duration: CALME ? 1.4 : 4.2, ease: CALME ? 'power1.out' : 'power1.inOut' });
  let tp = performance.now(), yp = scrollY;
  gsap.ticker.add(() => {
    const now = performance.now(), dt = Math.min(.05, (now - tp) / 1000); tp = now; const dy = scrollY - yp; yp = scrollY; ventH += (bornes(dy * -.012, -.5, .5) - ventH) * Math.min(1, dt * 3);
    const f = toile.parentElement.getBoundingClientRect(); if (f.bottom < 0 || f.top > innerHeight) return;
    const { W, H } = U.S, tps = CALME ? scrollY * .006 + sourisX * .002 + 3 : now / 1000, mx = sourisH ? sourisH[0] / W - .5 : 0, my = sourisH ? sourisH[1] / H - .5 : 0;
    if (enFinale) {
      const bas = $('.finale-t').getBoundingClientRect().bottom - f.top, p = bornes((innerHeight - f.top) / (innerHeight * .95)), e = MOBILE ? Math.min(W * .40, H * .25) : Math.min(H * .36, W * .25); aube.v += (p - aube.v) * Math.min(1, dt * 3);
      U.rendre(tps, dt, { cx: W * (MOBILE ? .42 : .47) - mx * 14, cy: Math.max(bas + e * 1.22, H * .62) - my * 10, ech: e, p: aube.v, vent: ventH - .62, souris: sourisH, sol: [mx * .06, -my * .05] });
    } else {
      const d = bornes(-f.top / H), bT = MOBILE ? $('.quoi').getBoundingClientRect().bottom - f.top + 12 : 0, e = MOBILE ? Math.min(W * .345, (H - bT - 40) / 2.0) : Math.min(H * .392, W * (W < 1200 ? .222 : .245));
      U.rendre(tps, dt, { cx: W * (MOBILE ? .44 : W < 1200 ? .765 : .73) - mx * 18, cy: (MOBILE ? bT + e * 1.14 : H * .595) - my * 12 + d * H * .16, ech: e * (1 + d * .16), p: entree.v, vent: ventH, souris: sourisH, sol: [mx * .08, -my * .06 - d * .25], defil: scrollY / innerHeight });
    }
  });
}
function versFinale(o) { if (!U || o === enFinale) return; enFinale = o; aube.v = 0; (o ? zoneFin : toileH).append(toile); U.mesure(); }

/* ——— la grande tresse se tresse au défilement ——— */
let G = null, gVu = false, gF = 0, gS = 0; const secM = $('#manif'), toileT = $('#toileTr');

/* ——— loupe ——— */
const loupe = $('#loupe'); let li = 0;
function montrer(i) { li = (i + LAE.cats.length) % LAE.cats.length; const im = $('img', loupe); im.src = `img/g/${String(li).padStart(2, '0')}.webp`; im.alt = 'Coiffure réalisée par Laeticia'; $('p', loupe).textContent = txt(LAE.services[LAE.cats[li]]); }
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
  // raies : la première se trace à l'arrivée, puis elles défilent tant qu'on n'a rien touché
  ScrollTrigger.create({ trigger: raiesP, start: 'top 70%', once: true, onEnter: () => tracer(raie, .1) });
  gsap.fromTo(raiesP, { y: 90, rotate: 3 }, { y: 0, rotate: 0, ease: 'none', scrollTrigger: { trigger: '#raies', start: 'top 90%', end: 'top 10%', scrub: .5 } });
  let minR = null; ScrollTrigger.create({ trigger: '#raies', start: 'top 35%', end: 'bottom 45%', onToggle: t => { clearInterval(minR); if (t.isActive && raieAuto !== null && !CALME) minR = setInterval(() => { if (raieAuto === null) return clearInterval(minR); choisirRaie((raie + 1) % LAE.raies.length); }, 4200); } });
  // composeur : montre deux ou trois coiffures tant qu'on n'a rien touché
  const demo = [['c', 2], ['j', 1], ['c', 3], ['b', 1], ['c', 7], ['b', 0], ['c', 1], ['j', 2], ['t', 0], ['c', 0], ['j', 0], ['t', 1]]; let kD = 0, minK = null; ScrollTrigger.create({ trigger: '#compose', start: 'top 30%', end: 'bottom 50%', onToggle: t => { clearInterval(minK); if (t.isActive && compAuto !== null && !CALME) minK = setInterval(() => { if (compAuto === null) return clearInterval(minK); const [a, v] = demo[kD++ % demo.length]; choisirK(a, v); }, 3600); } });
  // horizons : le haut de chaque monde est courbe, puis s'aplatit
  $$('.horizon').forEach(z => gsap.fromTo(z, { '--hz': MOBILE ? '7vh' : '13vh' }, { '--hz': '0vh', ease: 'power1.in', scrollTrigger: { trigger: z, start: 'top 70%', end: 'top 2%', scrub: true } }));
  // avant / après : la barre se promène une fois à l'arrivée
  ScrollTrigger.create({ trigger: aaP, start: 'top 60%', once: true, onEnter: () => { aaT = gsap.timeline({ onUpdate: aaPose }).to(aaX, { v: 92, duration: .9, ease: 'power2.inOut' }).to(aaX, { v: 10, duration: 1.5, ease: 'power2.inOut' }).to(aaX, { v: 50, duration: 1, ease: 'power2.inOut' }); } });
  gsap.fromTo(aaP, { y: 110, rotate: 3 }, { y: 0, rotate: 0, ease: 'none', scrollTrigger: { trigger: '#avantapres', start: 'top 90%', end: 'top 8%', scrub: .5 } });
  gsap.from('.bande', { y: 120, opacity: 0, stagger: .14, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: '.bande', start: 'top 92%' } });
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
  // finale : la même planète revient
  ScrollTrigger.create({ trigger: finale, start: 'top 130%', onEnter: () => versFinale(true), onLeaveBack: () => versFinale(false) });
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
  titres(); citation(); scenes(); ScrollTrigger.refresh();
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
if (location.hash === '#debug') { const d = document.createElement('div'); d.id = 'debug'; document.body.append(d); const er = []; addEventListener('error', e => er.push(e.message)); setInterval(() => { d.textContent = `calme ${CALME} mobile ${MOBILE} dpr ${devicePixelRatio}\naccueil ${U ? 'ok' : 'absent'} ${entree.v.toFixed(2)} tresse ${G ? 'ok' : '-'} composeur ${K ? 'ok' : '-'} logo ${E ? 'ok' : '-'}\n${er.slice(-3).join('\n')}`; }, 300); }
window.__LAE = { get U() { return U; }, lenis, choisirCat, entree, choisirK, choisirRaie, get K() { return K; }, get E() { return E; } };
