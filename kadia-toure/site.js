const { $, $$, h, duree, argent, longue, cle, deCle } = LVO;
LVO.base(); LVO.fenetres();

/* ---------- données du studio (tout se change ici) ---------- */
const HEURES = { 1: [8, 20], 2: [8, 20], 3: [8, 20], 4: [8, 20], 5: [8, 20], 6: [8, 20] };
const FERIES = ['2026-12-25', '2026-12-26', '2027-01-01', '2027-01-02'];
const STYLES = [
  { id: 'knotless', nom: 'Knotless', prix: 180, h: 5, img: 'box', pos: '50% 25%', txt: 'Sans nœud à la racine, tout en souplesse. La plus demandée.' },
  { id: 'boheme', nom: 'Bohème', prix: 230, h: 6, img: 'boheme', pos: '50% 15%', txt: 'Des knotless très longues avec des pointes bouclées laissées libres.' },
  { id: 'cornrows', nom: 'Cornrows', prix: 85, h: 2, k: .4, img: 'cornrows', pos: '55% 45%', txt: 'Collées, droites ou en motif. Le motif se décide ensemble sur place.' },
  { id: 'twists', nom: 'Twists', prix: 150, h: 4, img: 'twists', pos: '50% 25%', txt: 'Deux mèches torsadées, plus légères que des tresses.' },
  { id: 'cauris', nom: 'Fulani et cauris', prix: 140, h: 3.5, img: 'cauris', pos: '50% 35%', txt: 'Raies fines sur le dessus, coquillages ou perles posés un à un.' },
  { id: 'couleur', nom: 'Bicolores', prix: 200, h: 5.5, img: 'couleur', pos: '40% 20%', txt: 'Deux ou trois couleurs de mèches mélangées, réparties avant de commencer.' },
  { id: 'homme', nom: 'Homme', prix: 75, h: 1.5, k: .4, img: 'homme', pos: '55% 40%', txt: 'Cornrows ou tresses individuelles, contour net.' },
  { id: 'mariage', nom: 'Mariage et soirée', prix: 190, h: 3, fixe: true, img: 'perles', pos: '50% 15%', txt: 'Tresses remontées, bijoux posés, tenue pour toute la soirée.' }];
const GROS = [['Petite', 60, 2], ['Moyenne', 0, 0], ['Grosse', -25, -1], ['Jumbo', -40, -1.5]];
const LONG = [['Épaules', -20, -.5], ['Mi-dos', 0, 0], ['Taille', 30, .5], ['Hanches', 50, 1]];
const AJOUTS = [['Retrait des anciennes', 45, 1], ['Lavage, séchage, démêlage', 35, .5], ['Perles ou anneaux', 15, 0]];
const GENS = [['Kadia', 'Knotless et bohème, fondatrice du studio'], ['Mariam', 'Cornrows, motifs, hommes et enfants'], ['Sira', 'Twists, couleurs et coiffures de mariage']];
const QUI = [['', 'Peu importe'], ...GENS.map(g => [g[0], g[0]])];
const AG = LVO.agenda({ id: 'kadia', heures: HEURES, feries: FERIES, postes: GENS.map(g => g[0]), densite: 1.3 });

/* ---------- menu ---------- */
const st = LVO.statut(HEURES, FERIES); $('#statut').textContent = st.texte;
const nav = $('#nav'), burger = $('#burger'), menu = $('#menu');
const menuVa = o => { menu.hidden = !o; burger.setAttribute('aria-expanded', o); burger.setAttribute('aria-label', o ? 'Fermer le menu' : 'Ouvrir le menu'); o ? LVO.lenis?.stop() : LVO.lenis?.start(); };
burger.onclick = () => menuVa(menu.hidden); menu.onclick = e => e.target.closest('a') && menuVa(false); addEventListener('keydown', e => e.key === 'Escape' && !menu.hidden && menuVa(false));
let y0 = 0; const hero = $('#accueil'), barre = $('#barre'), rdvS = $('#rdv');
const auDefil = () => { const y = scrollY; nav.classList.toggle('cache', y > y0 && y > 500 && menu.hidden); y0 = y; const r = rdvS.getBoundingClientRect(); barre.classList.toggle('vue', y > hero.offsetHeight * .8 && !(r.top < innerHeight * .7 && r.bottom > innerHeight * .4)); };
addEventListener('scroll', auDefil, { passive: true }); auDefil();

/* ---------- nom géant : chaque lettre s'étire (axe de largeur de la police) ---------- */
const lettres = el => { const t = el.textContent.trim(); el.innerHTML = [...t].map(c => `<span>${c}</span>`).join(''); return $$('span', el); };
const L1 = lettres($('#g1')), L2 = lettres($('#g2')), F1 = lettres($('#f1')), F2 = lettres($('#f2'));
const largeur = (l, w) => l.forEach(x => x.style.fontStretch = w + '%');
function ajuste(a, b, v, max, cible) { /* cherche la largeur de lettre qui remplit la colonne à la bonne hauteur */
  const root = document.documentElement.style, r = document.createRange(), m = l => { r.selectNodeContents(l[0].parentElement); return r.getBoundingClientRect().width; };
  root.setProperty(v, '100px'); let s = 100, w = 150;
  for (; w >= 88; w -= 6) { largeur([...a, ...b], w); s = max / Math.max(m(a), m(b)) * 100; if (s >= cible) { s = cible; break; } }
  root.setProperty(v, s.toFixed(1) + 'px'); return Math.max(w, 88); }
const etire = { v: 150 };
function mesure() {
  const petit = LVO.petit(), g = $('.hero-g'), cs = getComputedStyle(g), dispo = petit ? innerWidth - 32 : g.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
  etire.v = ajuste(L1, L2, '--fs', dispo, petit ? innerWidth * .245 : hero.offsetHeight * .232); const f = $('.fin'), c2 = getComputedStyle(f); etire.f = ajuste(F1, F2, '--ff', f.clientWidth - parseFloat(c2.paddingLeft) * 2, Math.min(innerHeight * .4, innerWidth * .26)); largeur([...L1, ...L2], etire.v);
}
document.fonts.load('900 40px Anybody').then(() => document.fonts.ready).then(() => {
  mesure(); let lw = innerWidth; addEventListener('resize', () => { if (innerWidth !== lw) { lw = innerWidth; mesure(); ScrollTrigger.refresh(); } });
  const tous = [...L1, ...L2];
  if (!LVO.reduit) { tous.forEach((x, i) => { const o = { w: 50 }; x.style.fontStretch = '50%'; gsap.to(o, { w: etire.v, duration: 1.5, delay: .25 + (i % 5) * .1 + (i > 4 ? .18 : 0), ease: 'expo.inOut', onUpdate: () => x.style.fontStretch = o.w + '%' }); }); gsap.from(tous, { yPercent: 30, opacity: 0, duration: .7, stagger: .045, ease: 'power3.out' }); gsap.from('.h1-s,.hr', { y: 24, opacity: 0, duration: .8, stagger: .1, delay: 1.1, ease: 'power3.out' }); }
  /* la souris resserre les lettres voisines */
  if (matchMedia('(hover:hover)').matches) { const w = tous.map(() => etire.v); let mx = -999, my = 0, act = false; hero.addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; act = true; }); hero.addEventListener('pointerleave', () => mx = -9999);
    gsap.ticker.add(() => { if (!act || scrollY > hero.offsetHeight || performance.now() < 3200) return; let bouge = false; tous.forEach((x, i) => { const r = x._r ||= null, b = x.getBoundingClientRect(), dx = mx - (b.left + b.width / 2), dy = my - (b.top + b.height / 2), c = etire.v - (etire.v - 58) * Math.exp(-(dx * dx) / 22000 - (dy * dy) / 16000), n = w[i] + (c - w[i]) * .12; if (Math.abs(n - w[i]) > .15) { w[i] = n; x.style.fontStretch = n.toFixed(1) + '%'; bouge = true; } }); if (!bouge && mx < -900) act = false; }); }
  /* fin de page : les lettres s'ouvrent au défilement */
  const f = [...F1, ...F2], o = { v: 0 }; const va = () => f.forEach((x, i) => { const p = gsap.utils.clamp(0, 1, o.v * 1.6 - (i % 5) * .12 - (i > 4 ? .1 : 0)); x.style.fontStretch = 50 + (etire.f - 50) * p + '%'; }); va();
  gsap.to(o, { v: 1, ease: 'none', onUpdate: va, scrollTrigger: { trigger: '.fin', start: 'top 95%', end: 'top 20%', scrub: true } }); ScrollTrigger.refresh();
});
LVO.titres('.t', { rotate: 0 });

/* ---------- vues de l'accueil ---------- */
const VUES = [['envol', 'envol', 'Knotless bordeaux'], ['velours', 'velours', 'Cornrows bouclées'], ['cornrows', 'cornrows', 'Cornrows'], ['rouge', 'rouge', 'Twists attachés'], ['boheme', 'boheme', 'Bohème']];
$('#vues').innerHTML = VUES.map((v, i) => `<button type="button" data-v="${v[0]}" aria-pressed="${!i}" aria-label="${v[2]}" title="${v[2]}"><img src="img/${v[1]}.webp" alt="" loading="lazy"></button>`).join('');
$('#vues').onclick = e => { const b = e.target.closest('button'); if (!b) return; $$('#vues button').forEach(x => x.setAttribute('aria-pressed', x === b)); if (window.HERO) HERO.voir(b.dataset.v); else $('#heroImg').src = $('img', b).src; };

/* ---------- carte des prix ---------- */
$('#cartePh').innerHTML = STYLES.map((s, i) => `<img src="img/${s.img}.webp" alt="" loading="lazy" style="object-position:${s.pos};z-index:${i ? 0 : 1}">`).join('');
$('#lignes').innerHTML = STYLES.map((s, i) => `<li><a class="lig${i ? '' : ' on'}" href="#rdv" data-reserve="${s.id}"><img src="img/${s.img}.webp" alt="" loading="lazy" style="object-position:${s.pos}"><b>${s.nom}</b><i>${duree(s.h)}</i><em>${argent(s.prix)}</em><small><span>${s.txt}</span></small></a></li>`).join('');
let ci = 0, cz = 2; $$('.lig').forEach((l, i) => { const va = () => { if (i === ci || LVO.petit()) return; $$('.lig').forEach(x => x.classList.toggle('on', x === l)); const im = $$('#cartePh img'), m = im[i]; m.style.zIndex = ++cz; gsap.fromTo(m, { clipPath: i > ci ? 'polygon(0% 100%,100% 130%,100% 130%,0% 100%)' : 'polygon(0% 0%,100% -30%,100% -30%,0% 0%)', scale: 1.15 }, { clipPath: i > ci ? 'polygon(0% -30%,100% 0%,100% 130%,0% 130%)' : 'polygon(0% -30%,100% -30%,100% 100%,0% 130%)', scale: 1, duration: .65, ease: 'power3.out' }); ci = i; }; l.addEventListener('pointerenter', va); l.addEventListener('focus', va); });
gsap.from('.lig', { x: 90, opacity: 0, stagger: .06, duration: .7, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: '#lignes', start: 'top 82%', once: true } });

/* ---------- réservation ---------- */
const etat = Object.assign({ style: 'knotless', gros: 1, long: 1, aj: [], qui: '', jour: null, debut: null }, LVO.lire('kadia-brouillon', {})); etat.etape = 0;
const S = () => STYLES.find(s => s.id === etat.style) || STYLES[0];
function calcul() { const s = S(), k = s.k || 1; let p = s.prix, d = s.h; if (!s.fixe) { p += (GROS[etat.gros][1] + LONG[etat.long][1]) * k; d += (GROS[etat.gros][2] + LONG[etat.long][2]) * k; } etat.aj.forEach(i => { p += AJOUTS[i][1]; d += AJOUTS[i][2]; }); return { prix: Math.round(p / 5) * 5, h: Math.max(1, Math.round(d * 2) / 2) }; }
const signe = n => n > 0 ? `+\u00a0${n}\u00a0$` : n < 0 ? `−\u00a0${-n}\u00a0$` : 'compris';
const op = (n, l, t = 'radio') => l.map(([v, a, b]) => `<label for="${n}-${v || 'x'}"><input type="${t}" name="${n}" id="${n}-${v || 'x'}" value="${v}"><span>${a}${b ? `<small>${b}</small>` : ''}</span></label>`).join('');
$('#cStyle').innerHTML = STYLES.map(s => `<label for="s-${s.id}"><input type="radio" name="style" id="s-${s.id}" value="${s.id}"><img src="img/${s.img}.webp" alt="" loading="lazy" style="object-position:${s.pos}">${s.nom}</label>`).join('');
$('#cGros').innerHTML = op('gros', GROS.map((g, i) => [String(i), g[0], ' '])); $('#cLong').innerHTML = op('long', LONG.map((g, i) => [String(i), g[0], ' '])); $('#cAjout').innerHTML = op('aj', AJOUTS.map((a, i) => [String(i), `${a[0]}, ${signe(a[1])}`]), 'checkbox'); $('#cQui').innerHTML = op('qui', QUI);
/* chiffres du cadran */
$('.horl').insertAdjacentHTML('beforeend', Array.from({ length: 12 }, (_, i) => { const n = i || 12, a = i / 12 * 2 * Math.PI, r = 46.5; return `<b class="${i % 3 ? '' : 'gr'}" style="left:${50 + Math.sin(a) * r}%;top:${50 - Math.cos(a) * r}%">${n}</b>`; }).join(''));
const form = $('#form'); let mois = null, pv = 0, hv = null;
form.addEventListener('change', e => { const t = e.target; if (t.name === 'style') etat.style = t.value; else if (t.name === 'gros') etat.gros = +t.value; else if (t.name === 'long') etat.long = +t.value; else if (t.name === 'qui') etat.qui = t.value; else if (t.name === 'aj') etat.aj = $$('[name=aj]:checked').map(x => +x.value); else return; maj(); });
const detail = () => { const s = S(); return [s.fixe ? null : `grosseur ${GROS[etat.gros][0].toLowerCase()}`, s.fixe ? null : ['aux épaules', 'mi-dos', 'à la taille', 'aux hanches'][etat.long], ...etat.aj.map(i => AJOUTS[i][0].toLowerCase())].filter(Boolean).join(', '); };
const poste = () => etat.jour && etat.debut != null ? AG.creneaux(deCle(etat.jour), calcul().h, etat.qui || undefined).find(x => x.t === etat.debut)?.poste : null;
function horloge(c) { const de = etat.debut ?? 9, a = de + c.h; $('#hDe').textContent = h(de); $('#hA').textContent = h(a); HORLOGE.va(de, a); const midi = de < 12 && a > 13.5, qui = poste() || etat.qui; $('#horlP').textContent = `${etat.jour ? longue(deCle(etat.jour)).replace(/^./, x => x.toUpperCase()) + '. ' : etat.debut == null ? 'Si tu arrives à 9 h. ' : ''}${duree(c.h)} de pose${qui ? ` avec ${qui}` : ''}${midi ? ', pause repas vers midi' : ''}.`; $('#horloge').setAttribute('aria-label', `Rendez-vous de ${h(de)} à ${h(a)}`); }
function maj() {
  const s = S(), c = calcul();
  if (etat.jour) { const l = AG.creneaux(deCle(etat.jour), c.h, etat.qui || undefined); if (!l.some(x => x.t === etat.debut)) etat.debut = null; if (!l.length) etat.jour = null; }
  const coche = (n, v) => $$(`[name=${n}]`).forEach(x => x.checked = x.value === String(v)); coche('style', etat.style); coche('gros', etat.gros); coche('long', etat.long); coche('qui', etat.qui); $$('[name=aj]').forEach(x => x.checked = etat.aj.includes(+x.value));
  $('#fGros').hidden = $('#fLong').hidden = !!s.fixe; [['gros', GROS], ['long', LONG]].forEach(([n, t]) => t.forEach((x, i) => $(`label[for=${n}-${i}] small`).textContent = signe(Math.round(x[1] * (s.k || 1)))));
  const o = { v: pv || c.prix }; gsap.to(o, { v: c.prix, duration: .5, ease: 'power2.out', onUpdate: () => $('#prix').textContent = argent(o.v) }); pv = c.prix; $('#prix').textContent = argent(c.prix); $('#resume').textContent = etat.etape && etat.jour && etat.debut != null ? `${longue(deCle(etat.jour)).replace(/^(\S{3})\S*/, '$1.')}, ${h(etat.debut)}` : `${s.nom}, ${duree(c.h)}`;
  horloge(c); if (etat.etape === 1) dates(); LVO.ecrire('kadia-brouillon', { ...etat });
}
function dates() {
  const c = calcul(), q = etat.qui || undefined, p = AG.prochaine(c.h, q); if (!mois) mois = etat.jour ? deCle(etat.jour) : p ? new Date(p.d.getFullYear(), p.d.getMonth(), 1) : LVO.maintenant().date;
  $('#proch').innerHTML = p ? `<span>Première place libre&nbsp;: <b>${longue(p.d)}, ${h(p.c[0].t)}</b>${etat.qui ? '' : ` avec ${p.c[0].poste}`}</span><button type="button" class="btn rouge" id="prendre">La prendre</button>` : 'Aucune place assez longue bientôt. Appelle-nous, on trouvera.';
  if (p) $('#prendre').onclick = () => { etat.jour = cle(p.d); etat.debut = p.c[0].t; mois = new Date(p.d.getFullYear(), p.d.getMonth(), 1); $('#err').textContent = ''; maj(); };
  LVO.calendrier($('#cal'), { mois, choisi: etat.jour, max: AG.horizon(), libre: d => AG.creneaux(d, c.h, q).length, surMois: m => { mois = m; dates(); }, surJour: k => { etat.jour = k; const l = AG.creneaux(deCle(k), c.h, q); etat.debut = l[0].t; $('#err').textContent = ''; maj(); } });
  const z = $('#heuresC'); if (!etat.jour) { z.innerHTML = '<h4>Choisis une journée</h4><p class="note">Les journées barrées sont complètes ou fermées.</p>'; return; }
  z.innerHTML = `<h4>${longue(deCle(etat.jour))}, tu arrives à</h4><div class="cren">${AG.creneaux(deCle(etat.jour), c.h, q).map(x => `<button type="button" data-t="${x.t}" aria-pressed="${x.t === etat.debut}">${h(x.t)}<span>${etat.qui ? `fini ${h(x.t + c.h)}` : `avec ${x.poste}`}</span></button>`).join('')}</div>`;
  z.onclick = e => { const b = e.target.closest('[data-t]'); if (b) { etat.debut = +b.dataset.t; $('#err').textContent = ''; maj(); } };
}
function etape(n, defile = true) {
  etat.etape = n; $$('.bloc').forEach((x, i) => x.hidden = i !== n); $('#retour').style.display = n ? '' : 'none'; $('#suite').textContent = ['Voir les dates', 'Continuer', 'Confirmer'][n]; $('#err').textContent = ''; maj(); ScrollTrigger.refresh();
  if (defile) { gsap.from($$('.bloc')[n], { y: 40, opacity: 0, duration: .45, ease: 'power3.out', clearProps: 'all' }); setTimeout(() => LVO.aller('#form'), 60); }
}
$('#retour').onclick = () => etape(etat.etape - 1);
$('#fTel').addEventListener('input', e => { if (e.target.selectionStart === e.target.value.length) e.target.value = LVO.tel(e.target.value); }); $$('.bloc')[2].addEventListener('input', e => { e.target.classList.remove('faux'); $('#err').textContent = ''; });
form.addEventListener('submit', e => {
  e.preventDefault(); const err = $('#err'); if (etat.etape === 0) return etape(1);
  if (etat.etape === 1) return etat.jour && etat.debut != null ? etape(2) : err.textContent = 'Choisis une journée et une heure.';
  const p = $('#fPrenom'), t = $('#fTel'); if (!p.value.trim()) { p.classList.add('faux'); p.focus(); return err.textContent = 'Écris ton prénom.'; } if (t.value.replace(/\D/g, '').length < 10) { t.classList.add('faux'); t.focus(); return err.textContent = 'Ton numéro doit avoir dix chiffres.'; } if (!$('#fOk').checked) { $('#fOk').focus(); return err.textContent = 'Coche la case pour accepter le dépôt et les règles.'; }
  const c = calcul(), q = poste(); if (!q) { etape(1); return $('#err').textContent = 'Cette place vient d’être prise. Choisis-en une autre.'; }
  const r = AG.reserver({ jour: etat.jour, debut: etat.debut, duree: c.h, poste: q, prix: c.prix, style: S().nom, detail: detail(), titre: `Tresses chez Kadia Touré : ${S().nom}`, details: `Avec ${q}. ${detail()}. Total ${argent(c.prix)}, dépôt 40 $. Cheveux lavés, secs, démêlés.` }); merci(r, p.value.trim());
});
function merci(r, prenom) {
  const z = $('.form-col'); etat.aj = []; const j = etat.jour, d = etat.debut; LVO.ecrire('kadia-brouillon', { ...etat, jour: null, debut: null });
  z.innerHTML = `<div class="merci" id="merci" tabindex="-1"><h3></h3><p><b>${longue(deCle(r.jour)).replace(/^./, x => x.toUpperCase())}, de ${h(r.debut)} à environ ${h(r.debut + r.duree)}, avec ${r.poste}.</b><br>${r.style}${r.detail ? ', ' + r.detail : ''}. Total ${argent(r.prix)}. Dossier ${r.no}.</p><ul><li><b>Aujourd’hui.</b> Envoie ton dépôt de 40&nbsp;$ par virement Interac.</li><li><b>Dès qu’il est reçu.</b> L’adresse arrive par texto.</li><li><b>La veille.</b> Lave, sèche et démêle tes cheveux, sans produit.</li></ul><div class="merci-b"><a class="btn rouge grand" target="_blank" rel="noopener" href="${LVO.lienAgenda(r)}">Ajouter à Google Agenda</a><button type="button" class="btn lien" id="cop">Copier le résumé</button><button type="button" class="btn lien" id="autre">Autre rendez-vous</button></div><p class="note">Maquette&nbsp;: aucun texto ni courriel n’est envoyé pour vrai.</p></div>`;
  $('h3', z).textContent = `${prenom}, ta place est prise.`; $('#cop').onclick = e => LVO.copier(`Tresses chez Kadia Touré\n${longue(deCle(r.jour))}, ${h(r.debut)}, avec ${r.poste}\n${r.style}, ${r.detail}\nTotal ${argent(r.prix)}, dépôt 40 $\nDossier ${r.no}`, e.target); $('#autre').onclick = () => { location.hash = 'rdv'; location.reload(); };
  gsap.from('.merci > *', { y: 30, opacity: 0, stagger: .08, duration: .6, ease: 'power3.out' }); ScrollTrigger.refresh(); $('#merci').focus({ preventScroll: true }); setTimeout(() => LVO.aller('#merci'), 60);
}
function mien() { const a = cle(LVO.maintenant().date), r = AG.pris().filter(x => x.jour >= a).sort((x, y) => x.jour < y.jour ? -1 : 1)[0], z = $('#monRdv'); z.hidden = !r; if (!r) return; z.innerHTML = `<span><b>Ton rendez-vous&nbsp;:</b> ${r.style}, ${longue(deCle(r.jour))} à ${h(r.debut)}, avec ${r.poste}</span><button type="button" class="txt">Annuler</button>`; const b = $('button', z); b.onclick = () => { if (b.dataset.sur) { AG.annuler(r.no); mien(); maj(); } else { b.dataset.sur = 1; b.textContent = 'Appuie encore pour annuler'; } }; }
document.addEventListener('click', e => { const b = e.target.closest('[data-reserve],[data-avec]'); if (!b || !$('#form')) return; if (b.dataset.reserve) etat.style = b.dataset.reserve; if (b.dataset.avec != null) { etat.qui = b.dataset.avec; LVO.aller('#rdv'); } mois = null; etape(0, false); });
etape(0, false); mien();
HORLOGE.etat.de = 9; HORLOGE.etat.a = 9.05; HORLOGE.dessine(); gsap.killTweensOf(HORLOGE.etat);
ScrollTrigger.create({ trigger: '.horl', start: 'top 82%', once: true, onEnter: () => { const c = calcul(), de = etat.debut ?? 9; HORLOGE.va(de, de + c.h, 2.2); } });

/* ---------- photos ---------- */
const LOOKS = [['envol', 'Knotless bordeaux'], ['cornrows', 'Cornrows'], ['velours', 'Cornrows bouclées'], ['twists', 'Twists'], ['terre', 'Tresses remontées'], ['couleur', 'Trois couleurs'], ['soir', 'Queue bouclée'], ['box', 'Knotless noires'], ['perles', 'Chignon de mariée'], ['boheme', 'Bohème'], ['rouge', 'Twists attachés'], ['cauris', 'Cauris'], ['bois', 'Bohème très longue'], ['retro', 'Cornrows fines']];
$('#rangs').innerHTML = [0, 7].map(a => `<div class="rang">${LOOKS.slice(a, a + 7).map((l, i) => `<button type="button" data-l="${a + i}" aria-label="Agrandir : ${l[1]}"><img src="img/${l[0]}.webp" alt="${l[1]}" loading="lazy"><span>${l[1]}</span></button>`).join('')}</div>`).join('');
$$('.rang').forEach((r, i) => { const d = () => Math.max(0, r.scrollWidth - innerWidth + 40); gsap.fromTo(r, { x: () => i ? -d() : 20 }, { x: () => i ? 20 : -d(), ease: 'none', scrollTrigger: { trigger: '.looks', start: 'top bottom', end: 'bottom top', scrub: .6, invalidateOnRefresh: true } }); $$('img', r).forEach(m => m.addEventListener('load', () => ScrollTrigger.refresh(), { once: true })); });
let vi = 0; const visio = $('#visio'), voir = n => { vi = (n + LOOKS.length) % LOOKS.length; $('#vI').src = `img/${LOOKS[vi][0]}.webp`; $('#vI').alt = LOOKS[vi][1]; $('#vC').textContent = LOOKS[vi][1]; gsap.fromTo('#vI', { scale: .94, opacity: .3 }, { scale: 1, opacity: 1, duration: .3 }); };
$('#rangs').onclick = e => { const b = e.target.closest('button'); if (b) { voir(+b.dataset.l); visio.showModal(); LVO.lenis?.stop(); } }; $('#vP').onclick = () => voir(vi - 1); $('#vS').onclick = () => voir(vi + 1); visio.addEventListener('keydown', e => { if (e.key === 'ArrowRight') voir(vi + 1); if (e.key === 'ArrowLeft') voir(vi - 1); });
let tx = null; visio.addEventListener('touchstart', e => tx = e.touches[0].clientX, { passive: true }); visio.addEventListener('touchend', e => { if (tx == null) return; const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 45) voir(vi - Math.sign(d)); tx = null; });

/* ---------- équipe, retard, soin, heures ---------- */
$('#gens').innerHTML = GENS.map(g => `<li><button type="button" class="gen" data-avec="${g[0]}"><b>${g[0]}</b><span>${g[1]}</span><em>Réserver</em></button></li>`).join('');
gsap.from('.gen', { x: 100, opacity: 0, stagger: .1, duration: .8, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: '#gens', start: 'top 85%', once: true } }); gsap.fromTo('.equipe>img', { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: '.equipe', start: 'top 90%', end: 'top 25%', scrub: true } });
const RET = [[0, 'Parfait. On commence à l’heure et tu finis à l’heure prévue.'], [5, 'Aucun problème. Entre, on t’attend.'], [15, 'Ça passe. Écris-nous en chemin pour qu’on prépare tes mèches.'], [30, 'On garde ta place, mais il faudra une grosseur plus grosse ou un extra en moins.'], [45, 'On doit reporter. La première fois, ton dépôt te suit à la nouvelle date.']];
const ret = () => { const v = +$('#rRange').value, l = v / 45; $('#rNum').textContent = v; $('#rNum').style.fontStretch = 60 + l * 80 + '%'; const t = RET.find(x => v <= x[0])[1]; if ($('#rTxt').textContent !== t) { $('#rTxt').textContent = t; gsap.fromTo('#rTxt', { y: 14, opacity: .3 }, { y: 0, opacity: 1, duration: .35 }); } const r = $('.retard'); r.style.setProperty('--m', (v > 15 ? (v - 15) / 30 * 100 : 0) + '%'); r.style.setProperty('--rc', v >= 30 ? '#fff' : 'var(--bord)'); $('#rRange').setAttribute('aria-valuetext', v + ' minutes'); };
$('#rRange').oninput = ret; ret(); if (!LVO.reduit) { const o = { v: 0 }, r = $('#rRange'); gsap.to(o, { v: 20, duration: .9, repeat: 1, yoyo: true, ease: 'power2.inOut', onUpdate: () => { r.value = o.v; ret(); }, scrollTrigger: { trigger: '.retard', start: 'top 70%', once: true } }); }
$('#soin').innerHTML = [['mains', '50% 50%', 'La première nuit', 'Foulard ou taie de satin. Dors les tresses rassemblées sur le côté, sans élastique serré.'], ['retro', '50% 25%', 'Chaque semaine', 'Deux ou trois gouttes d’huile légère sur les raies. Masse, ne frotte pas.'], ['twists', '50% 10%', 'Aux deux semaines', 'Shampoing dilué sur le cuir chevelu, puis séchage complet avant d’attacher.'], ['soir', '50% 40%', 'Après 6 à 8 semaines', 'On les enlève. Laisse une semaine de repos à tes cheveux avant la suite.']].map(s => `<article><img src="img/${s[0]}.webp" alt="" loading="lazy" style="object-position:${s[1]}"><div><h3>${s[2]}</h3><p>${s[3]}</p></div></article>`).join('');
if (!LVO.petit()) gsap.from('.soin article', { y: i => 90 + i * 50, ease: 'none', scrollTrigger: { trigger: '.soin-g', start: 'top 100%', end: 'top 45%', scrub: true } });
const n = LVO.maintenant(), aj = n.date.getDay(); $('#barres').innerHTML = [1, 2, 3, 4, 5, 6, 0].map(j => { const x = j === aj && FERIES.includes(cle(n.date)) ? null : HEURES[j]; return `<div class="bj${j === aj ? ' auj' : ''}" role="row"><span role="rowheader">${LVO.JOURS[j]}</span><div role="cell">${x ? `<i><span>${h(x[0])}</span><span>${h(x[1])}</span></i>` : `<em>${j === aj && HEURES[j] ? 'Fermé, congé des fêtes' : 'Fermé'}</em>`}</div></div>`; }).join('');
gsap.from('.bj i', { scaleX: 0, stagger: .08, duration: .9, ease: 'power3.inOut', scrollTrigger: { trigger: '#barres', start: 'top 80%', once: true } });
gsap.from('.avis-g div', { scale: .8, opacity: 0, stagger: .1, duration: .6, ease: 'back.out(1.6)', scrollTrigger: { trigger: '.avis-g', start: 'top 90%', once: true } });
$$('details').forEach(d => d.addEventListener('toggle', () => ScrollTrigger.refresh()));
