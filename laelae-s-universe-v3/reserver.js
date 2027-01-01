/* La réservation sur le site : style, moment, coordonnées, dépôt sans frais, confirmation. */
window.RDV = (() => {
  const U = window.UNIVERS, LAE = window.LAE, d = document.getElementById('rdv'), z = d.querySelector('.rdv-z'), cote = d.querySelector('.rdv-c');
  const L = () => document.documentElement.lang === 'en' ? 'en' : 'fr', t = (f, e) => L() === 'en' ? e : f, esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const COURRIEL = 'laeticiamorraine@gmail.com';
  let R = null, etape = 1, mois = null;
  const neuf = () => ({ cat: 'k', i: 1, jour: '', debut: null, lavage: false, nom: '', tel: '', courriel: '', sms: true, renouv: false, semaines: 3, promos: false, regles: false, note: '', code: '', rabais: 0, no: U.no() });
  const S = () => LAE.services[R.cat].l[R.i], duree = () => U.dureeH(S()[2]);
  const promoOk = () => { const p = U.promoActive(); return p && R.code.trim().toUpperCase() === p.code.toUpperCase() && (!p.cat || p.cat === R.cat) ? p : null; };
  const total = () => { const p = promoOk(), b = S()[3]; R.rabais = p ? Math.round(b * p.pct) / 100 : 0; return b - R.rabais + (R.lavage ? 20 : 0); };
  const nomS = () => S()[L() === 'en' ? 1 : 0], $$ = (s, r = z) => [...r.querySelectorAll(s)], $ = (s, r = z) => r.querySelector(s);
  const quand = () => R.jour && R.debut !== null ? `${U.longue(U.deCle(R.jour), L())}${t(' à ', ' at ')}${U.heure(R.debut, L())}` : '';

  function resume() {
    const ph = LAE.photos[R.cat][R.i];
    cote.innerHTML = `<img src="img/s/${ph[0]}.webp" alt="${esc(ph[L() === 'en' ? 2 : 1])}"><div><p class="rdv-n">${esc(nomS())}</p><p class="rdv-q">${esc(quand() || t('environ ', 'about ') + (L() === 'en' ? S()[2].replace(' h', 'h') : S()[2]))}</p><p class="rdv-p">${U.argent(total(), L())}</p></div>`;
  }
  const TITRES = { 1: ['Quel style ?', 'Which style?'], 2: ['Quel moment ?', 'When?'], 3: ['C’est pour qui ?', 'Who is it for?'], 4: ['Le dépôt : 20\u00a0$, 0\u00a0$ de frais.', 'The deposit: $20, $0 in fees.'] };
  const haut = () => `<div class="rdv-pas" role="img" aria-label="${t('Étape', 'Step')} ${etape} ${t('de', 'of')} 4">${[1, 2, 3, 4].map(n => `<i class="${n <= etape ? 'on' : ''}"></i>`).join('')}</div><h2 tabindex="-1">${t(...TITRES[etape])}</h2>`;
  const bas = (txt, off) => `<div class="rdv-b">${etape > 1 ? `<button type="button" class="btn btn-l" data-dos>${t('Retour', 'Back')}</button>` : ''}<button type="button" class="btn btn-n" data-suite ${off ? 'disabled' : ''}>${txt}</button></div>`;

  function dessiner(bouge = true) {
    if (etape === 1) {
      z.innerHTML = haut() + `<div class="rdv-cats">${Object.entries(LAE.services).map(([k, s]) => `<button type="button" data-cat="${k}" aria-pressed="${k === R.cat}">${esc(L() === 'en' ? s.en : s.fr)}</button>`).join('')}</div>
      <div class="rdv-l" role="radiogroup" aria-label="${t('Styles', 'Styles')}">${LAE.services[R.cat].l.map((s, i) => `<button type="button" role="radio" aria-checked="${i === R.i}" data-i="${i}"><img src="img/s/${LAE.photos[R.cat][i][0]}-p.webp" alt="" width="46" height="46"><span>${esc(s[L() === 'en' ? 1 : 0])}</span><em>${L() === 'en' ? s[2].replace(' h', 'h') : s[2]}</em><b>${U.argent(s[3], L())}</b></button>`).join('')}</div>
      <label class="coche-l"><input type="checkbox" data-lavage ${R.lavage ? 'checked' : ''}><span>${t('Mes cheveux ne seront pas lavés, démêlés et séchés (+ 20 $)', 'My hair won’t be washed, detangled and blown out (+ $20)')}</span></label>` + bas(t('Choisir le moment', 'Pick a time'));
    } else if (etape === 2) {
      const auj = U.maintenant().date, dep = R.jour ? U.deCle(R.jour) : U.agenda.prochaine(duree()); if (!mois) mois = new Date((dep || auj).getFullYear(), (dep || auj).getMonth(), 1);
      const y = mois.getFullYear(), m = mois.getMonth(), dec = (mois.getDay() + 6) % 7, nb = new Date(y, m + 1, 0).getDate(), av = mois > new Date(auj.getFullYear(), auj.getMonth(), 1), ap = new Date(y, m + 1, 1) <= U.agenda.fin();
      const cr = R.jour ? U.agenda.creneaux(U.deCle(R.jour), duree()) : [];
      z.innerHTML = haut() + `<div class="cal"><div class="cal-h"><button type="button" data-m="-1" ${av ? '' : 'disabled'} aria-label="${t('Mois précédent', 'Previous month')}">‹</button><strong aria-live="polite">${U.MOIS[L()][m]} ${y}</strong><button type="button" data-m="1" ${ap ? '' : 'disabled'} aria-label="${t('Mois suivant', 'Next month')}">›</button></div>
      <div class="cal-g">${(L() === 'en' ? ['M', 'T', 'W', 'T', 'F', 'S', 'S'] : ['L', 'M', 'M', 'J', 'V', 'S', 'D']).map(x => `<span>${x}</span>`).join('')}${'<i></i>'.repeat(dec)}${Array.from({ length: nb }, (_, i) => { const x = new Date(y, m, i + 1), k = U.cle(x), l = U.agenda.creneaux(x, duree()).length; return `<button type="button" data-j="${k}" ${l ? '' : 'disabled'} aria-pressed="${k === R.jour}" aria-label="${esc(U.longue(x, L()))}${l ? '' : t(', complet ou fermé', ', full or closed')}">${i + 1}</button>`; }).join('')}</div></div>
      <div class="cr" aria-live="polite">${R.jour ? `<p>${esc(U.longue(U.deCle(R.jour), L()))}</p><div>${cr.map(h => `<button type="button" data-h="${h}" aria-pressed="${h === R.debut}">${U.heure(h, L())}</button>`).join('')}</div>` : `<p>${t('Choisis une journée. Les journées trop courtes pour ton style sont déjà enlevées.', 'Pick a day. Days too short for your style are already removed.')}</p>`}</div>` + bas(t('Continuer', 'Continue'), !(R.jour && R.debut !== null));
    } else if (etape === 3) {
      z.innerHTML = haut() + `<form class="rdv-f" novalidate><label>${t('Ton nom', 'Your name')}<input name="nom" autocomplete="name" required value="${esc(R.nom)}"></label><div class="deux-c"><label>${t('Cellulaire', 'Cell phone')}<input name="tel" type="tel" inputmode="tel" autocomplete="tel" required placeholder="514 555-0123" value="${esc(R.tel)}"></label><label>${t('Courriel', 'Email')}<input name="courriel" type="email" autocomplete="email" required value="${esc(R.courriel)}"></label></div>
      <label>${t('Un mot pour Laeticia (facultatif)', 'A note for Laeticia (optional)')}<textarea name="note" rows="2">${esc(R.note)}</textarea></label>
      <label class="coche-l"><input type="checkbox" name="sms" ${R.sms ? 'checked' : ''}><span>${t('Un texto de rappel la veille', 'A text reminder the day before')}</span></label>
      <label class="coche-l"><input type="checkbox" name="renouv" ${R.renouv ? 'checked' : ''}><span>${t('Me faire signe quand c’est le temps de refaire ma coiffure, après', 'Let me know when it’s time to redo my hair, after')} <select name="semaines" aria-label="${t('Nombre de semaines', 'Number of weeks')}">${[2, 3, 4, 6, 8].map(n => `<option value="${n}" ${n === R.semaines ? 'selected' : ''}>${n} ${t('semaines', 'weeks')}</option>`).join('')}</select></span></label>
      <label class="coche-l"><input type="checkbox" name="promos" ${R.promos ? 'checked' : ''}><span>${t('Recevoir les promotions (tu peux arrêter quand tu veux)', 'Get promotions (stop any time)')}</span></label>
      <p class="err" role="alert"></p><p class="rdv-petit">${t('Tes renseignements servent seulement à ton rendez-vous et à ce que tu coches.', 'Your details are used only for your appointment and what you tick.')}</p></form>` + bas(t('Passer au dépôt', 'Go to the deposit'));
    } else if (etape === 4) {
      const T = total(), p = U.promoActive();
      z.innerHTML = haut() + `<dl class="recu"><div><dt>${esc(nomS())}</dt><dd>${U.argent(S()[3], L())}</dd></div>${R.lavage ? `<div><dt>${t('Préparation des cheveux', 'Hair prep')}</dt><dd>${U.argent(20, L())}</dd></div>` : ''}${R.rabais ? `<div><dt>${t('Rabais', 'Discount')} ${esc(p.code)}</dt><dd>−${U.argent(R.rabais, L())}</dd></div>` : ''}<div><dt>${t('Frais', 'Fees')}</dt><dd class="zero">${U.argent(0, L())}</dd></div><div class="fort"><dt>${t('Dépôt aujourd’hui', 'Deposit today')}</dt><dd>${U.argent(20, L())}</dd></div><div><dt>${t('Solde le jour même', 'Balance on the day')}</dt><dd>${U.argent(T - 20, L())}</dd></div></dl>
      ${p ? `<div class="code"><label>${t('Code promo', 'Promo code')}<input name="code" value="${esc(R.code)}" autocapitalize="characters" autocomplete="off"></label><button type="button" class="btn btn-l petit" data-code>${t('Appliquer', 'Apply')}</button></div>` : ''}
      <div class="interac"><p>${t('Par virement Interac, depuis l’appli de ta banque', 'By Interac e-Transfer, from your banking app')}</p><dl><div><dt>${t('À', 'To')}</dt><dd>${COURRIEL}</dd><button type="button" data-copie="${COURRIEL}">${t('Copier', 'Copy')}</button></div><div><dt>${t('Message', 'Message')}</dt><dd>${R.no}</dd><button type="button" data-copie="${R.no}">${t('Copier', 'Copy')}</button></div></dl></div>
      <p class="demo">${t('Démonstration : n’envoie pas d’argent, rien n’est réservé pour vrai.', 'Demo: don’t send any money, nothing is really booked.')}</p>
      <label class="coche-l"><input type="checkbox" data-regles ${R.regles ? 'checked' : ''}><span>${t('J’accepte : dépôt non remboursable, reportable une fois ; 10 minutes de grâce, puis 1 $ la minute ; je viens sans invité.', 'I agree: deposit is non-refundable and can be moved once; 10 minutes of grace, then $1 per minute; I come alone.')}</span></label>` + bas(t('J’ai envoyé mon dépôt', 'I sent my deposit'), !R.regles);
    } else fin();
    resume(); if (bouge) { z.scrollTop = 0; d.querySelector('.rdv-d').scrollTop = 0; $('h2')?.focus({ preventScroll: true }); if (window.gsap) gsap.fromTo([...z.children], { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .35, stagger: .035, ease: 'power3.out', clearProps: 'all' }); }
  }

  function textes(r, l) { // les vrais textes des messages
    const e = l === 'en', q = `${U.longue(U.deCle(r.jour), l)}${e ? ' at ' : ' à '}${U.heure(r.debut, l)}`, s = U.nomS(r, l), p = String(r.nom).split(' ')[0], ren = U.plus(U.deCle(r.jour), 7 * (r.renouvS || 3));
    return {
      sujet: e ? `You’re booked: ${U.longue(U.deCle(r.jour), l)}` : `C’est réservé : ${U.longue(U.deCle(r.jour), l)}`,
      courriel: e ? [`Hi ${p},`, `Your spot is saved for ${q}.`, `Style: ${s} (about ${U.heure(r.duree, 'fr')}). Balance on the day: ${U.argent(r.prix - r.depot, l)}.`, `Come with your hair freshly washed, detangled and blown out, and come alone. You have 10 minutes of grace.`, `Laeticia sends you the address once your deposit is in.`] : [`Allô ${p},`, `Ta place est gardée pour le ${q}.`, `Style : ${s} (environ ${U.heure(r.duree)}). Solde le jour même : ${U.argent(r.prix - r.depot)}.`, `Arrive avec les cheveux fraîchement lavés, démêlés et séchés, et viens sans invité. Tu as 10 minutes de grâce.`, `Laeticia t’envoie l’adresse dès que ton dépôt est reçu.`],
      sms: e ? `Laelae’s Universe: see you tomorrow at ${U.heure(r.debut, l)} for your ${s}. Hair washed and dry! Can’t make it? Text me today.` : `Laelae’s Universe : on se voit demain à ${U.heure(r.debut)} pour ${s}. Cheveux lavés et secs ! Un empêchement ? Texte-moi aujourd’hui.`,
      renouv: e ? `Hi ${p}! It’s been ${r.renouvS || 3} weeks. Ready for a fresh style? Book here. Reply STOP to opt out.` : `Allô ${p} ! Ça fait ${r.renouvS || 3} semaines. On refait ta coiffure ? Réserve ici. Réponds STOP pour arrêter.`,
      dRenouv: ren, dSms: U.plus(U.deCle(r.jour), -1)
    };
  }
  const agendaG = r => { const k = r.jour.replace(/-/g, ''), f = v => { const m = Math.round(v * 60); return String(Math.floor(m / 60)).padStart(2, '0') + String(m % 60).padStart(2, '0') + '00'; }; return 'https://calendar.google.com/calendar/render?' + new URLSearchParams({ action: 'TEMPLATE', text: 'Laelae’s Universe : ' + U.nomS(r, L()), dates: `${k}T${f(r.debut)}/${k}T${f(Math.min(23.98, r.debut + r.duree))}`, ctz: 'America/Toronto' }); };
  let dernier = null, ong = 0;
  function fin() {
    const r = dernier, x = textes(r, L()), o = [[t('Courriel', 'Email'), t('Tout de suite', 'Right away'), `<b>${esc(x.sujet)}</b>${x.courriel.map(p => `<p>${esc(p)}</p>`).join('')}`]]; if (r.sms) o.push([t('Rappel', 'Reminder'), U.longue(x.dSms, L()), `<p>${esc(x.sms)}</p>`]); if (r.renouv) o.push([t('Renouvellement', 'Renewal'), U.longue(x.dRenouv, L()), `<p>${esc(x.renouv)}</p>`]);
    ong = Math.min(ong, o.length - 1);
    z.innerHTML = `<h2 tabindex="-1">${t('C’est réservé.', 'You’re booked.')}</h2><p class="rdv-gros">${esc(U.longue(U.deCle(r.jour), L()))}${t(' à ', ' at ')}${U.heure(r.debut, L())}</p><p>${t('Voici les messages que tu vas recevoir :', 'Here are the messages you’ll get:')}</p>
      <div class="msg"><div class="msg-o" role="tablist">${o.map((y, i) => `<button type="button" role="tab" aria-selected="${i === ong}" data-ong="${i}">${y[0]}</button>`).join('')}</div><div class="msg-c" role="tabpanel"><small>${esc(o[ong][1])}</small>${o[ong][2]}</div></div>
      <p class="demo">${t('Démonstration : aucun message n’est envoyé pour vrai.', 'Demo: no message is really sent.')}</p><div class="rdv-b"><a class="btn btn-l" href="${esc(agendaG(r))}" target="_blank" rel="noopener">${t('Ajouter à Google Agenda', 'Add to Google Calendar')}</a><button type="button" class="btn btn-n" data-fin>${t('Terminé', 'Done')}</button></div>`;
  }
  function confirmer() {
    const T = total(); dernier = { no: R.no, nom: R.nom.trim(), tel: U.chiffres(R.tel), courriel: R.courriel.trim(), cat: R.cat, i: R.i, prix: T, jour: R.jour, debut: R.debut, duree: duree(), statut: 'attente', depot: 20, pourboire: 0, sms: R.sms, renouv: R.renouv ? R.semaines : 0, renouvS: R.semaines, promos: R.promos, note: R.note, lavage: R.lavage, cree: U.cle(U.maintenant().date) };
    U.E.rdv.push(dernier); U.E.moi = U.idC(dernier); U.ecrire(); etape = 5; ong = 0; dessiner();
  }
  function valider() {
    const f = $('form'), e = $('.err'), faux = (n, m) => { e.textContent = m; f[n].setAttribute('aria-invalid', 'true'); f[n].focus(); return false; }; ['nom', 'tel', 'courriel'].forEach(n => f[n].removeAttribute('aria-invalid')); garder();
    if (R.nom.trim().length < 2) return faux('nom', t('Écris ton nom.', 'Enter your name.')); if (U.chiffres(R.tel).length !== 10) return faux('tel', t('Le numéro doit avoir 10 chiffres.', 'The number needs 10 digits.')); if (!/^\S+@\S+\.\S{2,}$/.test(R.courriel.trim())) return faux('courriel', t('Vérifie ton courriel.', 'Check your email.')); return true;
  }
  const garder = () => { const f = $('form'); if (f) { R.nom = f.nom.value; R.tel = f.tel.value; R.courriel = f.courriel.value; R.note = f.note.value; R.sms = f.sms.checked; R.renouv = f.renouv.checked; R.promos = f.promos.checked; R.semaines = +f.semaines.value; } };
  z.addEventListener('click', async e => {
    const b = e.target.closest('button'); if (!b) return; const s = b.dataset;
    if (s.cat) { R.cat = s.cat; R.i = 0; R.jour = ''; R.debut = null; R.semaines = U.E.messages.renouv[s.cat] || 3; dessiner(false); $(`[data-cat="${s.cat}"]`).focus(); }
    else if (s.i) { R.i = +s.i; R.jour = ''; R.debut = null; $$('[data-i]').forEach(x => x.setAttribute('aria-checked', x === b)); resume(); }
    else if (s.m) { mois = new Date(mois.getFullYear(), mois.getMonth() + +s.m, 1); dessiner(false); }
    else if (s.j) { R.jour = s.j; R.debut = null; dessiner(false); $(`[data-j="${s.j}"]`).focus({ preventScroll: true }); $('.cr').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
    else if (s.h) { R.debut = +s.h; dessiner(false); $(`[data-h="${s.h}"]`).focus({ preventScroll: true }); }
    else if ('dos' in s) { garder(); etape--; dessiner(); }
    else if ('suite' in s) { if (etape === 3 && !valider()) return; if (etape === 4) return confirmer(); etape++; if (etape === 2) mois = null; dessiner(); }
    else if ('code' in s) { R.code = $('[name=code]').value; total(); const ok = promoOk(); dessiner(false); if (!ok && R.code) { const i = $('[name=code]'); i.setAttribute('aria-invalid', 'true'); $('[data-code]').textContent = t('Code non valide', 'Invalid code'); } }
    else if (s.copie) { let ok = true; try { await navigator.clipboard.writeText(s.copie); } catch (x) { ok = false; } b.textContent = ok ? t('Copié', 'Copied') : t('À la main', 'By hand'); }
    else if (s.ong) { ong = +s.ong; fin(); $(`[data-ong="${ong}"]`).focus(); }
    else if ('fin' in s) { d.close(); document.getElementById('carte')?.dispatchEvent(new Event('moi')); }
  });
  z.addEventListener('change', e => { const x = e.target; if ('lavage' in x.dataset) { R.lavage = x.checked; resume(); } if ('regles' in x.dataset) { R.regles = x.checked; $('[data-suite]').disabled = !x.checked; } });
  z.addEventListener('input', e => { e.target.removeAttribute('aria-invalid'); const er = $('.err'); if (er) er.textContent = ''; if (e.target.name === 'tel') { const x = e.target; if (x.selectionStart === x.value.length) x.value = U.tel(x.value); } });
  z.addEventListener('submit', e => { e.preventDefault(); $('[data-suite]').click(); });

  function ouvrir({ cat, i, note } = {}) {
    if (!R || etape === 5) { const v = R; R = neuf(); if (v) Object.assign(R, { nom: v.nom, tel: v.tel, courriel: v.courriel }); etape = 1; }
    if (cat) { if (cat !== R.cat || i !== R.i) { R.jour = ''; R.debut = null; } R.cat = cat; R.i = i; R.semaines = U.E.messages.renouv[cat] || 3; if (note) R.note = note; etape = 2; mois = null; }
    dessiner(); if (!d.open) { d.showModal(); window.__LAE?.lenis?.stop(); }
  }
  document.addEventListener('click', e => { const a = e.target.closest('a[href="#reserver"],[data-reserver]'); if (!a) return; e.preventDefault(); const [c, i] = (a.dataset.rdv || '').split(':'); ouvrir(c ? { cat: c, i: +i, note: a.dataset.note } : {}); });
  addEventListener('langue', () => { if (d.open) { garder(); dessiner(false); } });
  return { ouvrir, textes, get etape() { return etape; } };
})();
