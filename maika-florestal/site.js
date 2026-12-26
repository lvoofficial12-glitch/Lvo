const { $, $$, h, duree, argent, longue, cle, deCle, plus } = LVO;
LVO.base(); LVO.fenetres();

/* ---------- données du salon (tout se change ici) ---------- */
const HEURES = { 2: [9, 19], 3: [9, 19], 4: [9, 19], 5: [9, 19], 6: [8, 18] };
const FERIES = ['2026-12-25', '2026-12-26', '2027-01-01', '2027-01-02'];
const COULEURS = {
  caramel: { nom: 'Caramel', no: 'mèche n° 30', c: '#a8672f', ton: '#8f5526', en: 'en caramel' },
  noir: { nom: 'Noir naturel', no: 'mèche n° 1B', c: '#2b2323', ton: '#2f211d', en: 'en noir' },
  brun: { nom: 'Brun chocolat', no: 'mèche n° 4', c: '#5b3421', ton: '#5a3524', en: 'en brun' },
  miel: { nom: 'Blond miel', no: 'mèche n° 27', c: '#c99a63', ton: '#8a5f28', en: 'en blond miel' },
  cuivre: { nom: 'Cuivré', no: 'mèche n° 350', c: '#b0441a', ton: '#a03d13', en: 'en cuivré' },
  bordeaux: { nom: 'Bordeaux', no: 'mèche n° 99J', c: '#741629', ton: '#6e1424', en: 'en bordeaux' } };
const STYLES = [
  { id: 'knotless', nom: 'Knotless', prix: 160, h: 4.5, img: 'knotless', pos: '60% 20%', txt: 'Sans nœud à la racine. Légères, souples, faciles à attacher dès le premier soir.' },
  { id: 'box', nom: 'Box braids', prix: 140, h: 4, img: 'box', pos: '40% 20%', txt: 'Le classique qui tient longtemps, avec des carrés bien tracés.' },
  { id: 'boheme', nom: 'Bohème', prix: 210, h: 5.5, img: 'boheme', pos: '58% 40%', txt: 'Des knotless avec des boucles qui s’échappent sur toute la longueur.' },
  { id: 'twists', nom: 'Twists', prix: 130, h: 3.5, img: 'twists', pos: '66% 60%', txt: 'Deux mèches torsadées, un effet corde, très léger à porter.' },
  { id: 'cornrows', nom: 'Cornrows', prix: 70, h: 2.5, k: .4, img: 'cornrows', pos: '50% 60%', txt: 'Collées sur la tête, droites ou en motif. Parfaites pour le sport et les enfants.' },
  { id: 'chignon', nom: 'Chignon', prix: 110, h: 2.5, img: 'chignon', pos: '45% 10%', fixe: true, txt: 'Tresses remontées pour un mariage, un bal ou un shooting.' }];
const GROS = [['Petite', 50, 1.5], ['Moyenne', 0, 0], ['Grosse', -20, -1], ['Jumbo', -35, -1.5]];
const LONG = [['Épaules', -15, -.5], ['Mi-dos', 0, 0], ['Taille', 25, .5], ['Hanches', 45, 1]];
const AJOUTS = [['Retrait de tes anciennes tresses', 40, 1], ['Lavage et séchage', 30, .5], ['Bouts bouclés', 25, .5], ['Perles et bijoux', 15, 0]];
const POSES = [
  ['Lâchées', 'lachees', 'Rien à faire en te levant. Un peu d’huile sur les longueurs et tu pars.', '50% 18%'],
  ['En queue', 'queue', 'Haute et bien lisse. Attends deux jours après la pose pour laisser reposer la racine.', '45% 30%'],
  ['En chignon', 'chignon', 'Enroule, rentre la pointe, un seul élastique. Il tient toute la journée.', '45% 0%'],
  ['De côté', 'cote', 'Tout ramené sur une épaule, pour montrer la longueur.', '60% 20%']];
const AG = LVO.agenda({ id: 'maika', heures: HEURES, feries: FERIES, postes: [''] });

/* ---------- menu ---------- */
const st = LVO.statut(HEURES, FERIES); $('#statut').textContent = st.texte; $('#statut').classList.toggle('ouvert', st.ouvert);
const nav = $('#nav'), burger = $('#burger'), menu = $('#menu');
const menuVa = o => { menu.hidden = !o; burger.setAttribute('aria-expanded', o); burger.setAttribute('aria-label', o ? 'Fermer le menu' : 'Ouvrir le menu'); o ? LVO.lenis?.stop() : LVO.lenis?.start(); };
burger.onclick = () => menuVa(menu.hidden); menu.onclick = e => e.target.closest('a') && menuVa(false); addEventListener('keydown', e => e.key === 'Escape' && !menu.hidden && menuVa(false));
let y0 = 0; const hero = $('#accueil'), barre = $('#barre'), rdvS = $('#rdv');
const auDefil = () => { const y = scrollY; nav.classList.toggle('pose', y > hero.offsetHeight - 90); nav.classList.toggle('cache', y > y0 && y > 500 && menu.hidden); y0 = y; const r = rdvS.getBoundingClientRect(); barre.classList.toggle('vue', y > hero.offsetHeight * .8 && !(r.top < innerHeight * .7 && r.bottom > innerHeight * .4)); };
addEventListener('scroll', auDefil, { passive: true }); auDefil();

/* ---------- couleur : une seule couleur choisie pour tout le site ---------- */
const E0 = { style: 'knotless', gros: 1, long: 1, coul: 'caramel', aj: [], jour: null, debut: null, etape: 0 };
const etat = Object.assign({}, E0, LVO.lire('maika-brouillon', {})); etat.etape = 0;
if (!COULEURS[etat.coul]) etat.coul = 'caramel';
const boutonsC = Object.entries(COULEURS).map(([k, c]) => `<button type="button" role="radio" data-c="${k}" style="--c:${c.c}" aria-label="${c.nom}, ${c.no}" title="${c.nom}"></button>`).join('');
$('#nuancier').innerHTML = $('#cCoul').innerHTML = boutonsC;
function afficheC(k) { const c = COULEURS[k]; $('#ncNom').textContent = c.nom; $('#ncNo').textContent = c.no; $('#ctaHero').textContent = 'Réserver ' + c.en; $$('.nuancier button').forEach(b => { const o = b.dataset.c === k; b.setAttribute('aria-checked', o); b.tabIndex = o ? 0 : -1; }); document.documentElement.style.setProperty('--ton', c.ton); $('#cCoulNom').textContent = '· ' + c.nom; }
window.SITE = { apercu: afficheC };
function choisirC(k) { window.choixFait = true; etat.coul = k; afficheC(k); window.HERO?.couleur(k); maj(); }
$$('.nuancier').forEach(n => { n.addEventListener('click', e => { const b = e.target.closest('button'); b && choisirC(b.dataset.c); });
  n.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); const l = $$('button', n), i = (l.indexOf(document.activeElement) + d + l.length) % l.length; l[i].focus(); choisirC(l[i].dataset.c); }); });
addEventListener('hero-pret', () => { afficheC(etat.coul); if (etat.coul !== 'caramel') window.HERO.couleur(etat.coul); });

/* ---------- arrivée ---------- */
if (!LVO.reduit) document.fonts.ready.then(() => { const s = new SplitText('#h1', { type: 'words,chars', wordsClass: 'mot-t' }); gsap.from(s.chars, { yPercent: 60, opacity: 0, rotate: 5, duration: .9, stagger: .028, ease: 'power4.out', delay: .25 }); gsap.from('.hr', { y: 26, opacity: 0, duration: .8, stagger: .11, delay: .85, ease: 'power3.out' }); });
LVO.titres('.t');

/* ---------- éventail des coiffures ---------- */
const ev = $('#eventail');
ev.innerHTML = STYLES.map((s, i) => `<article class="pan${i ? '' : ' on'}" data-s="${s.id}"><img src="img/${s.img}.webp" alt="${s.nom}" loading="lazy" style="object-position:${s.pos}"><div class="pan-c"><h3>${s.nom}</h3><div class="pan-d"><div><p>${s.txt}<br><b>Dès ${argent(s.prix - (s.fixe ? 0 : 50 * (s.k || 1)))}, environ ${duree(s.h)}</b></p><a class="btn clair" href="#rdv" data-reserve="${s.id}">Réserver ${s.nom === 'Bohème' ? 'ce style' : 'cette coiffure'}</a></div></div></div></article>`).join('');
const ouvreP = p => { if (LVO.petit()) return; $$('.pan', ev).forEach(x => x.classList.toggle('on', x === p)); };
$$('.pan', ev).forEach(p => { p.addEventListener('mouseenter', () => ouvreP(p)); p.addEventListener('click', () => ouvreP(p)); p.addEventListener('focusin', () => ouvreP(p)); });
gsap.from('.pan', { yPercent: 18, opacity: 0, duration: 1, stagger: .08, ease: 'power3.out', scrollTrigger: { trigger: ev, start: 'top 85%', once: true }, clearProps: 'transform,opacity' });

/* ---------- quatre façons de les porter ---------- */
const cadre = $('#cadre'), mots = $('#mots'); let poseI = 0;
mots.innerHTML = POSES.map((p, i) => `<button type="button" role="tab" id="po${i}" aria-selected="${!i}" tabindex="${i ? -1 : 0}">${p[0]}</button>`).join('');
cadre.innerHTML = POSES.map((p, i) => `<img src="img/${p[1]}.webp" alt="Tresses portées ${p[0].toLowerCase()}" loading="lazy" style="object-position:${p[3]};z-index:${i ? 0 : 1}">`).join('');
$('#motDesc').textContent = POSES[0][2]; let zz = 2;
function pose(i) { if (i === poseI) return; const m = $$('img', cadre)[i], v = $$('img', cadre)[poseI], bas = i > poseI; poseI = i; $$('button', mots).forEach((b, j) => { b.setAttribute('aria-selected', j === i); b.tabIndex = j === i ? 0 : -1; }); $('#motDesc').textContent = POSES[i][2];
  m.style.zIndex = ++zz; gsap.killTweensOf([m, v]); gsap.set(v, { yPercent: 0, scale: 1 }); gsap.fromTo(m, { clipPath: bas ? 'inset(100% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)', yPercent: 0, scale: 1.12 }, { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: .8, ease: 'power3.inOut' }); gsap.to(v, { yPercent: bas ? -9 : 9, duration: .8, ease: 'power3.inOut' }); }
$$('button', mots).forEach((b, i) => { b.onclick = () => pose(i); b.addEventListener('pointerenter', e => e.pointerType === 'mouse' && !LVO.petit() && pose(i)); b.onkeydown = e => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); const j = (i + d + 4) % 4; $('#po' + j).focus(); pose(j); } }; });
gsap.fromTo(cadre, { rotate: 5, y: 80 }, { rotate: 0, y: 0, ease: 'none', scrollTrigger: { trigger: '.porter', start: 'top 80%', end: 'top 10%', scrub: true } });

/* ---------- réservation ---------- */
const des = s => s.prix - (s.fixe ? 0 : 50 * (s.k || 1));
const S = () => STYLES.find(s => s.id === etat.style) || STYLES[0];
function calcul() { const s = S(); let p = s.prix, d = s.h; if (!s.fixe) { const k = s.k || 1; p += (GROS[etat.gros][1] + LONG[etat.long][1]) * k; d += (GROS[etat.gros][2] + LONG[etat.long][2]) * k; } etat.aj.forEach(i => { p += AJOUTS[i][1]; d += AJOUTS[i][2]; }); return { prix: Math.round(p / 5) * 5, h: Math.max(1, Math.round(d * 2) / 2) }; }
const signe = n => n > 0 ? `+\u00a0${n}\u00a0$` : n < 0 ? `−\u00a0${-n}\u00a0$` : 'compris';
$('#cStyle').innerHTML = STYLES.map(s => `<label for="s-${s.id}"><input type="radio" name="style" id="s-${s.id}" value="${s.id}"><img src="img/${s.img}.webp" alt="" loading="lazy" style="object-position:${s.pos}">${s.nom}<small>dès ${argent(des(s))}</small></label>`).join('');
const pil = (n, t, type) => t.map((x, i) => `<label for="${n}${i}"><input type="${type}" name="${n}" id="${n}${i}" value="${i}"><span>${x[0]}<small>${signe(x[1])}</small></span></label>`).join('');
$('#cGros').innerHTML = pil('gros', GROS, 'radio'); $('#cLong').innerHTML = pil('long', LONG, 'radio'); $('#cAjout').innerHTML = pil('aj', AJOUTS, 'checkbox');
const form = $('#form'); let mois = null, prixVu = 0;
form.addEventListener('change', e => { const t = e.target; if (t.name === 'style') etat.style = t.value; else if (t.name === 'gros') etat.gros = +t.value; else if (t.name === 'long') etat.long = +t.value; else if (t.name === 'aj') etat.aj = $$('[name=aj]:checked').map(x => +x.value); else return; maj(); });
const detail = () => { const s = S(); return [s.fixe ? null : `grosseur ${GROS[etat.gros][0].toLowerCase()}`, s.fixe ? null : (['jusqu’aux épaules', 'mi-dos', 'jusqu’à la taille', 'jusqu’aux hanches'][etat.long]), COULEURS[etat.coul].nom.toLowerCase(), ...etat.aj.map(i => AJOUTS[i][0].toLowerCase())].filter(Boolean).join(', '); };
function maj() {
  const s = S(), c = calcul();
  if (etat.jour && !AG.creneaux(deCle(etat.jour), c.h).some(x => x.t === etat.debut)) { etat.debut = null; if (!AG.creneaux(deCle(etat.jour), c.h).length) etat.jour = null; }
  $$('[name=style]').forEach(x => x.checked = x.value === etat.style); $$('[name=gros]').forEach(x => x.checked = +x.value === etat.gros); $$('[name=long]').forEach(x => x.checked = +x.value === etat.long); $$('[name=aj]').forEach(x => x.checked = etat.aj.includes(+x.value));
  $('#fGros').hidden = $('#fLong').hidden = !!s.fixe; [['gros', GROS], ['long', LONG]].forEach(([n, t]) => t.forEach((x, i) => $(`label[for=${n}${i}] small`).textContent = signe(Math.round(x[1] * (s.k || 1)))));
  const im = $('#bImg'); if (!im.src.endsWith(s.img + '.webp')) { im.src = `img/${s.img}.webp`; im.style.objectPosition = s.pos; gsap.fromTo(im, { scale: 1.12 }, { scale: 1, duration: .7, ease: 'power3.out' }); }
  $('#bNom').textContent = s.nom; const d = detail(); $('#bDet').textContent = d[0].toUpperCase() + d.slice(1); $('#bDur').textContent = duree(c.h);
  $('#bDate').textContent = etat.jour ? longue(deCle(etat.jour)) + (etat.debut != null ? `, ${h(etat.debut)}` : '') : 'à choisir';
  const o = { v: prixVu }; gsap.to(o, { v: c.prix, duration: prixVu ? .45 : 0, ease: 'power2.out', onUpdate: () => $('#bPrix').textContent = argent(o.v) }); prixVu = c.prix; $('#bPrix').textContent = argent(c.prix); $('#mini').textContent = `${argent(c.prix)}, ${duree(c.h)}`;
  if (etat.etape === 1) dates(); LVO.ecrire('maika-brouillon', { ...etat });
}
function dates() {
  const c = calcul(), p = AG.prochaine(c.h);
  if (!mois) mois = etat.jour ? deCle(etat.jour) : p ? new Date(p.d.getFullYear(), p.d.getMonth(), 1) : LVO.maintenant().date;
  $('#proch').innerHTML = p ? `<span>Il me faut <b>${duree(c.h)}</b>. Première place libre&nbsp;: <b>${longue(p.d)}, ${h(p.c[0].t)}</b>.</span><button type="button" class="btn plein" id="prendre">La prendre</button>` : 'Aucune place assez longue dans les prochaines semaines. Appelle-moi, on trouvera.';
  if (p) $('#prendre').onclick = () => { etat.jour = cle(p.d); etat.debut = p.c[0].t; mois = new Date(p.d.getFullYear(), p.d.getMonth(), 1); $('#err').textContent = ''; maj(); };
  LVO.calendrier($('#cal'), { mois, choisi: etat.jour, max: AG.horizon(), libre: d => AG.creneaux(d, c.h).length, surMois: m => { mois = m; dates(); }, surJour: k => { etat.jour = k; const l = AG.creneaux(deCle(k), c.h); etat.debut = l.length === 1 ? l[0].t : null; $('#err').textContent = ''; maj(); } });
  const z = $('#heuresC');
  if (!etat.jour) { z.innerHTML = '<h4>Choisis une journée</h4><p class="vide">Les journées barrées sont complètes, fermées ou trop courtes pour ta coiffure.</p>'; return; }
  const l = AG.creneaux(deCle(etat.jour), c.h);
  z.innerHTML = `<h4>${longue(deCle(etat.jour))}</h4><div class="cren">${l.map(x => `<button type="button" data-t="${x.t}" aria-pressed="${x.t === etat.debut}">${h(x.t)}<span>fini vers ${h(x.t + c.h)}</span></button>`).join('')}</div>`;
  z.onclick = e => { const b = e.target.closest('[data-t]'); if (b) { etat.debut = +b.dataset.t; $('#err').textContent = ''; maj(); } };
}
function etape(n, defile = true) {
  etat.etape = n; $$('.etape').forEach((x, i) => x.hidden = i !== n);
  $$('#fil button').forEach((b, i) => { b.classList.toggle('on', i === n); b.classList.toggle('fait', i < n); b.disabled = i > n; i === n ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); });
  $('#retour').style.visibility = n ? '' : 'hidden'; $('#suite').textContent = ['Choisir ma date', 'Continuer', 'Confirmer mon rendez-vous'][n]; $('#err').textContent = '';
  if (n === 1) dates(); ScrollTrigger.refresh(); if (defile) { gsap.from($$('.etape')[n], { x: 40, opacity: 0, duration: .45, ease: 'power3.out', clearProps: 'all' }); setTimeout(() => LVO.aller('#rdvIn'), 60); }
}
$('#fil').onclick = e => { const b = e.target.closest('button'); if (b && +b.dataset.e < etat.etape) etape(+b.dataset.e); }; $('#retour').onclick = () => etape(etat.etape - 1);
$('#fTel').addEventListener('input', e => { if (e.target.selectionStart === e.target.value.length) e.target.value = LVO.tel(e.target.value); e.target.classList.remove('faux'); }); $('#fPrenom').addEventListener('input', e => e.target.classList.remove('faux')); $$('.etape')[2].addEventListener('input', () => $('#err').textContent = '');
form.addEventListener('submit', e => {
  e.preventDefault(); const err = $('#err');
  if (etat.etape === 0) return etape(1);
  if (etat.etape === 1) { if (!etat.jour) return err.textContent = 'Choisis une journée dans le calendrier.'; if (etat.debut == null) return err.textContent = 'Choisis ton heure d’arrivée.'; return etape(2); }
  const p = $('#fPrenom'), t = $('#fTel'), m = $('#fCourriel');
  if (!p.value.trim()) { p.classList.add('faux'); p.focus(); return err.textContent = 'Écris ton prénom.'; }
  if (t.value.replace(/\D/g, '').length < 10) { t.classList.add('faux'); t.focus(); return err.textContent = 'Ton numéro doit avoir dix chiffres.'; }
  if (m.value && !m.checkValidity()) { m.focus(); return err.textContent = 'Vérifie ton courriel.'; }
  if (!$('#fOk').checked) { $('#fOk').focus(); return err.textContent = 'Coche la case pour accepter le dépôt et les règles.'; }
  const c = calcul();
  if (!AG.creneaux(deCle(etat.jour), c.h).some(x => x.t === etat.debut)) { etape(1); return $('#err').textContent = 'Cette place vient d’être prise. Choisis-en une autre.'; }
  const r = AG.reserver({ jour: etat.jour, debut: etat.debut, duree: c.h, poste: '', prix: c.prix, style: S().nom, detail: detail(), titre: `Tresses chez Maïka : ${S().nom}`, details: `${detail()}. Total ${argent(c.prix)}, dépôt 30 $. Cheveux lavés, secs, démêlés, sans produit.` });
  merci(r, p.value.trim());
});
function merci(r, prenom) {
  const z = $('#rdvIn'); etat.jour = etat.debut = null; etat.aj = []; LVO.ecrire('maika-brouillon', { ...etat });
  z.style.gridTemplateColumns = 'minmax(0,1fr)'; z.innerHTML = `<div id="form" class="merci" tabindex="-1"><h3></h3><p><b>${longue(deCle(r.jour)).replace(/^./, c => c.toUpperCase())}, de ${h(r.debut)} à environ ${h(r.debut + r.duree)}.</b><br>${r.style}, ${r.detail}. Total ${argent(r.prix)}. Dossier ${r.no}.</p><ol><li><span>Envoie ton dépôt de 30&nbsp;$ par virement Interac dans les 24 heures.</span></li><li><span>Tu reçois l’adresse par texto dès que le dépôt est entré.</span></li><li><span>Arrive les cheveux lavés, secs, démêlés et sans produit.</span></li></ol><div class="merci-b"><a class="btn plein grand" target="_blank" rel="noopener" href="${LVO.lienAgenda(r)}">Ajouter à Google Agenda</a><button type="button" class="btn contour" id="cop">Copier le résumé</button><button type="button" class="btn lien" id="autre">Prendre un autre rendez-vous</button></div><p class="note">Maquette&nbsp;: aucun texto ni courriel n’est envoyé pour vrai.</p></div>`;
  $('h3', z).textContent = `C’est noté, ${prenom}\u00a0!`; $('#cop').onclick = e => LVO.copier(`Tresses chez Maïka Florestal\n${longue(deCle(r.jour))}, ${h(r.debut)}\n${r.style}, ${r.detail}\nTotal ${argent(r.prix)}, dépôt 30 $\nDossier ${r.no}`, e.target); $('#autre').onclick = () => { location.hash = 'rdv'; location.reload(); };
  gsap.from('.merci > *', { y: 30, opacity: 0, stagger: .08, duration: .6, ease: 'power3.out' }); $('#monRdv').hidden = true; semaines(); ScrollTrigger.refresh(); $('.merci').focus({ preventScroll: true }); setTimeout(() => LVO.aller('#rdvIn'), 60);
}
function mien() { const a = cle(LVO.maintenant().date), r = AG.pris().filter(x => x.jour >= a).sort((x, y) => x.jour < y.jour ? -1 : 1)[0], z = $('#monRdv'); z.hidden = !r; if (!r) return; z.innerHTML = `<span><b>Ton prochain rendez-vous&nbsp;:</b> ${r.style}, ${longue(deCle(r.jour))} à ${h(r.debut)}</span><button type="button" class="txt">Annuler</button>`; const b = $('button', z); b.onclick = () => { if (b.dataset.sur) { AG.annuler(r.no); mien(); if (etat.etape === 1 && $('#cal')) dates(); } else { b.dataset.sur = 1; b.textContent = 'Appuie encore pour annuler'; } }; }
document.addEventListener('click', e => { const b = e.target.closest('[data-reserve]'); if (!b) return; etat.style = b.dataset.reserve; if ($('#cStyle')) { maj(); etape(0, false); } });
afficheC(etat.coul); etape(0, false); maj(); mien();

/* ---------- avant de venir ---------- */
const PREP = [['Cheveux lavés', 'La veille ou le matin même'], ['Bien secs', 'Humides, ils rétrécissent dans la tresse'], ['Démêlés au complet', 'Des pointes vers la racine'], ['Sans huile ni crème', 'La mèche glisse sur les produits'], ['Un lunch et un chargeur', 'On passe quelques heures ensemble']];
$('#liste').innerHTML = PREP.map((p, i) => `<li><label for="p${i}"><input type="checkbox" id="p${i}"><span><b>${p[0]}</b><span>${p[1]}</span></span></label></li>`).join('');
const faits = LVO.lire('maika-prep', []); faits.forEach(i => $('#p' + i) && ($('#p' + i).checked = true));
const jauge = d => { const n = $$('#liste input:checked').length; gsap.to('#jaugeV', { clipPath: `inset(${100 - n * 20}% 0% 0% 0%)`, duration: d, ease: 'power3.inOut' }); $('#jaugeT').textContent = n === 5 ? 'Prête\u00a0!' : `${n} sur 5`; $('.jauge').classList.toggle('fini', n >= 5); };
$('#liste').onchange = () => { LVO.ecrire('maika-prep', $$('#liste input').map((x, i) => x.checked ? i : -1).filter(i => i >= 0)); jauge(.7); }; gsap.set('#jaugeV', { clipPath: 'inset(100% 0% 0% 0%)' }); jauge(0);
gsap.from('.liste li', { x: -60, opacity: 0, stagger: .08, duration: .7, ease: 'power3.out', scrollTrigger: { trigger: '#liste', start: 'top 82%', once: true } });

/* ---------- entretien ---------- */
const SEM = [['Un foulard de satin dès ce soir', 'Attache tes tresses bas, sans serrer, et dors avec un foulard ou une taie de satin. C’est ce qui évite les frisottis.'], ['Hydrate ton cuir chevelu', 'Quelques gouttes d’huile légère sur les raies, deux fois par semaine. Pas de crème épaisse, elle laisse des dépôts.'], ['Premier lavage', 'Shampoing dilué dans l’eau, massé sur le cuir chevelu seulement. Rince bien et laisse sécher au complet.'], ['Donne un repos à tes tempes', 'Évite la queue très haute tous les jours. Alterne avec les tresses lâchées pour ne pas tirer sur le contour.'], ['Deuxième lavage', 'Même méthode. Profites-en pour couper les petits cheveux qui dépassent sur les longueurs.'], ['Rafraîchis le contour', 'Les premières rangées bougent plus vite que le reste. Je peux les refaire en une heure environ.'], ['Pense à la suite', 'Deux semaines avant le retrait, c’est le bon moment pour réserver ta prochaine coiffure.'], ['Dernier lavage', 'Un nettoyage doux avant le retrait facilite le démêlage.'], ['On les enlève', 'Après huit semaines, la repousse s’emmêle et peut casser. Laisse ensuite tes cheveux respirer une semaine.']];
let sv = 0;
function semaines() { const n = +$('#eRange').value, e = $('#eNum'); $('#eRange').style.setProperty('--p', n / 8 * 100 + '%'); if (n !== sv) { gsap.fromTo(e, { yPercent: n > sv ? 40 : -40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .35, ease: 'power3.out', overwrite: true }); sv = n; } e.textContent = n; $('#eUni').textContent = n === 0 ? 'jour de la pose' : n === 1 ? 'semaine' : 'semaines'; $('#eTitre').textContent = SEM[n][0]; $('#eTexte').textContent = SEM[n][1];
  const a = LVO.maintenant().date, r = AG.pris().filter(x => x.jour >= cle(a))[0], d0 = r ? deCle(r.jour) : a; $('#eDate').textContent = n === 0 ? (r ? `Ta pose : ${longue(d0)}.` : 'Avance le curseur, semaine par semaine.') : `${r ? 'Après ton rendez-vous' : 'Pour une pose faite aujourd’hui'}, ce sera vers le ${longue(plus(d0, n * 7)).replace(/^\S+ /, '')}.`; $('#eRange').setAttribute('aria-valuetext', n ? `${n} semaines` : 'jour de la pose'); }
$('#eRange').oninput = semaines; semaines();
gsap.fromTo('.ent-in>img', { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: '.entretien', start: 'top 85%', end: 'top 25%', scrub: true } });

/* ---------- mains, heures, fin ---------- */
gsap.from('.mains-ph img', { y: i => [120, 200, 60][i], rotate: i => [-4, 5, -6][i], ease: 'none', scrollTrigger: { trigger: '.mains-ph', start: 'top 100%', end: 'top 35%', scrub: true } });
const auj = LVO.maintenant().date.getDay(); $('#semaine tbody').innerHTML = [1, 2, 3, 4, 5, 6, 0].map(j => `<tr class="${j === auj ? 'auj' : ''}"><td>${LVO.JOURS[j]}${j === auj ? ', aujourd’hui' : ''}</td><td>${j === auj && FERIES.includes(cle(LVO.maintenant().date)) ? 'Fermé (congé)' : HEURES[j] ? `${h(HEURES[j][0])} à ${h(HEURES[j][1])}` : 'Fermé'}</td></tr>`).join('');
gsap.from('.semaine tr', { scaleX: .6, opacity: 0, transformOrigin: '0 50%', stagger: .06, duration: .6, ease: 'power3.out', scrollTrigger: { trigger: '.semaine', start: 'top 82%', once: true } });
gsap.from('.regles-g>div', { y: 50, opacity: 0, stagger: .1, duration: .7, ease: 'power3.out', scrollTrigger: { trigger: '.regles-g', start: 'top 88%', once: true } });
gsap.from('.avis article', { y: 70, rotate: i => [-3, 0, 3][i], opacity: 0, stagger: .1, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: '.avis-g', start: 'top 88%', once: true } });
document.fonts.ready.then(() => { const s = new SplitText('#finT', { type: 'chars' }); gsap.from(s.chars, { yPercent: i => 40 + i * 16, rotate: i => (i % 2 ? 9 : -9), ease: 'none', stagger: .04, scrollTrigger: { trigger: '.fin', start: 'top 95%', end: 'top 25%', scrub: true } }); ScrollTrigger.refresh(); });
$$('details').forEach(d => d.addEventListener('toggle', () => ScrollTrigger.refresh()));
