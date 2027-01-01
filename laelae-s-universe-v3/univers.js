/* La mémoire du site : réglages, rendez-vous, étampes, avis, revenus.
   Version de démonstration : tout reste dans ce navigateur, rien n'est envoyé.
   Pour la mise en ligne, seules les fonctions lire() et ecrire() sont à brancher sur la vraie base de données. */
window.UNIVERS = (() => {
  const CLE = 'laelae-v3', LAE = window.LAE, TZ = 'America/Toronto';
  const PRIX0 = JSON.parse(JSON.stringify(LAE.services)), JOURS0 = JSON.parse(JSON.stringify(LAE.jours));
  let memoire = null;
  const lire = () => { try { const t = localStorage.getItem(CLE); return t ? JSON.parse(t) : memoire; } catch (e) { return memoire; } };
  const ecrire = () => { memoire = E; try { localStorage.setItem(CLE, JSON.stringify(E)); } catch (e) { } dispatchEvent(new Event('univers')); };

  /* ——— dates et nombres ——— */
  const p2 = n => String(n).padStart(2, '0'), cle = d => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`, deCle = k => { const [a, m, j] = k.split('-').map(Number); return new Date(a, m - 1, j); }, plus = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const maintenant = () => { const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: TZ, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).formatToParts(new Date()).map(x => [x.type, x.value])); return { date: new Date(+p.year, p.month - 1, +p.day), t: +p.hour + p.minute / 60 }; };
  const MOIS = { fr: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'], en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] };
  const JS = { fr: ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'], en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] };
  const longue = (d, l = 'fr') => l === 'en' ? `${JS.en[d.getDay()]}, ${MOIS.en[d.getMonth()]} ${d.getDate()}` : `${JS.fr[d.getDay()]} ${d.getDate() === 1 ? '1er' : d.getDate()} ${MOIS.fr[d.getMonth()]}`;
  const heure = (v, l = 'fr') => { const t = Math.round(v * 60), h = Math.floor(t / 60), m = t % 60; return l === 'fr' ? `${h}\u00a0h${m ? '\u00a0' + p2(m) : ''}` : `${(h + 11) % 12 + 1}${m ? ':' + p2(m) : ''}\u00a0${h % 24 < 12 ? 'am' : 'pm'}`; };
  const argent = (n, l = 'fr', c = false) => { const s = c || Math.round(n * 100) % 100 ? Math.abs(n).toFixed(2) : String(Math.abs(Math.round(n))), [a, b] = s.split('.'), g = a.replace(/\B(?=(\d{3})+$)/g, l === 'fr' ? '\u00a0' : ','), v = (n < 0 ? '−' : '') + (l === 'en' ? '$' : '') + g + (b ? (l === 'fr' ? ',' : '.') + b : ''); return l === 'fr' ? v + '\u00a0$' : v; };
  const dureeH = t => { const m = /(\d+) h(?: (\d+))?/.exec(t); return m ? +m[1] + (+m[2] || 0) / 60 : 3; };
  const tel = v => { const c = String(v).replace(/\D/g, '').replace(/^1/, '').slice(0, 10); return c.length > 6 ? `${c.slice(0, 3)} ${c.slice(3, 6)}-${c.slice(6)}` : c.length > 3 ? `${c.slice(0, 3)} ${c.slice(3)}` : c; };
  const chiffres = v => String(v || '').replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '');
  const alea = s => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  const graine = s => { let x = 2166136261; for (const c of s) { x ^= c.charCodeAt(0); x = Math.imul(x, 16777619); } x ^= x >>> 15; x = Math.imul(x, 2246822519); x ^= x >>> 13; return (x >>> 0) / 4294967296; };
  const no = () => 'LU-' + String(1000 + Math.floor(Math.random() * 9000));

  /* ——— données d'exemple : des clientes inventées, pour voir l'espace vivre ——— */
  function exemples() {
    const r = alea(4207), a = maintenant().date, rdv = [], depenses = [], NOMS = ['Cliente A', 'Cliente B', 'Cliente C', 'Cliente D', 'Cliente E', 'Cliente F', 'Cliente G', 'Cliente H', 'Client I', 'Cliente J', 'Cliente K', 'Cliente L', 'Cliente M', 'Client N'];
    const choixCat = ['k', 'k', 'k', 'k', 'l', 'l', 'c', 'c', 'n', 'n', 'w']; let n = 100;
    const ajout = (d, debut, passe, jx) => {
      let cat, i, s, du, g = 0; do { cat = choixCat[Math.floor(r() * choixCat.length)]; i = Math.floor(r() * LAE.services[cat].l.length); s = LAE.services[cat].l[i]; du = dureeH(s[2]); } while (debut + du > jx.a && ++g < 40); if (g >= 40) return 0;
      const q = Math.floor(Math.pow(r(), 1.35) * NOMS.length), x = r();
      rdv.push({ no: 'EX-' + n++, ex: 1, nom: NOMS[q], tel: '514555' + p2(1) + p2(10 + q), courriel: `exemple${q + 1}@courriel.test`, cat, i, prix: s[3], jour: cle(d), debut, duree: du, statut: passe ? (x < .05 ? 'absente' : 'faite') : (x < .3 ? 'attente' : 'confirmee'), depot: 20, pourboire: passe && x > .45 ? [5, 10, 10, 15, 20][Math.floor(r() * 5)] : 0, solde: r() < .72 ? 'comptant' : 'interac', renouv: r() < .7 ? 3 : 0, promos: r() < .6, sms: true });
      return du;
    };
    for (let k = -365; k <= 24; k++) { const d = plus(a, k), jx = JOURS0.find(x => x.j === d.getDay()); if (!jx || k === 0 && false) continue; if (r() < (k < 0 ? .24 : .35)) continue; let t = jx.de, nb = 0; while (t < jx.a - 1 && nb < 2) { const u = ajout(d, t, k < 0, jx); if (!u) break; t += Math.ceil((u + .5) * 2) / 2; nb++; if (r() < .45) break; } }
    for (let k = 11; k >= 0; k--) { const m = new Date(a.getFullYear(), a.getMonth() - k, 1), f = (j, c, d, v) => { const q = new Date(m.getFullYear(), m.getMonth(), j); if (q <= a) depenses.push({ id: 'd' + n++, ex: 1, jour: cle(q), cat: c, desc: d, montant: v }); }; f(4, 'Mèches et produits', 'Mèches et gel', 60 + Math.round(r() * 70)); f(17, 'Mèches et produits', 'Mousse, élastiques, huile', 18 + Math.round(r() * 22)); if (r() < .5) f(21, 'Déplacements', 'Métro et taxi', 12 + Math.round(r() * 25)); if (r() < .35) f(25, 'Publicité', 'Publication Instagram', 20 + Math.round(r() * 20)); }
    return { rdv, depenses };
  }

  const defaut = () => ({
    v: 1, ...exemples(), prix: {}, jours: JOURS0, conges: [], promo: { on: false, fr: 'Nouvelle année, nouvelles tresses\u00a0: 15\u00a0% sur les styles naturels', en: 'New year, new braids: 15% off natural hairstyles', code: 'UNIVERSE15', pct: 15, cat: 'n', fin: '' },
    recompenses: [{ n: 3, fr: '5\u00a0$ de rabais', en: '$5 off' }, { n: 6, fr: 'Bijoux de tresses offerts', en: 'Free braid jewellery' }, { n: 10, fr: '50\u00a0% sur ta prochaine coiffure', en: '50% off your next style' }],
    messages: { confirme: true, sms: 24, renouv: { k: 3, l: 3, c: 2, n: 2, w: 3 } }, promosEnvoyees: [], bonus: {}, remis: {}, relances: {}, rabais: {},
    avis: [
      { id: 'a1', ex: 1, nom: 'Prénom de la cliente', note: 5, style: 'i58-1', fr: 'Ici, le vrai avis d’une cliente, avec la photo de sa coiffure.', en: 'A real client’s review goes here, with a photo of her hair.', statut: 'publie' },
      { id: 'a2', ex: 1, nom: 'Prénom de la cliente', note: 5, style: 'u15', fr: 'Laeticia lit chaque avis avant qu’il apparaisse ici.', en: 'Laeticia reads every review before it shows up here.', statut: 'publie' },
      { id: 'a3', ex: 1, nom: 'Prénom de la cliente', note: 5, style: 'u47', fr: 'Ses avis Google peuvent aussi être montrés dans ce mur.', en: 'Her Google reviews can be shown on this wall too.', statut: 'publie' }],
    impots: 20, moi: null
  });
  const donnes = () => clientes().filter(c => c.ex).forEach(c => c.cadeaux.forEach(x => { if (+x.cle.split('|')[1] < c.etampes) E.remis[x.cle] = '1'; })); // les exemples : seuls les derniers cadeaux restent à donner
  let E = lire(); if (!E || E.v !== 1) { E = defaut(); memoire = E; }

  /* ——— réglages de Laeticia appliqués au site ——— */
  function appliquer() {
    Object.entries(PRIX0).forEach(([k, c]) => c.l.forEach((x, i) => { const m = E.prix[k + i]; LAE.services[k].l[i] = [x[0], x[1], m?.d || x[2], m?.p ?? x[3]]; }));
    LAE.jours = E.jours.slice().sort((a, b) => (a.j || 7) - (b.j || 7)).map(x => ({ ...x, fr: JS.fr[x.j][0].toUpperCase() + JS.fr[x.j].slice(1), en: JS.en[x.j] }));
  }
  appliquer();
  const promoActive = () => { const p = E.promo; return p.on && (!p.fin || cle(maintenant().date) <= p.fin) ? p : null; };

  /* ——— places libres ——— */
  const agenda = {
    creneaux(d, dur) {
      const jx = LAE.jours.find(x => x.j === d.getDay()), n = maintenant(), k = cle(d); if (!jx || E.conges.includes(k) || d < plus(n.date, 1) || d > plus(n.date, 75)) return [];
      const occ = E.rdv.filter(x => x.jour === k && x.statut !== 'annulee').map(x => [x.debut, x.debut + x.duree]); const out = [];
      for (let t = jx.de; t + dur <= jx.a + .01; t += dur > 3 ? 1 : .5) if (!occ.some(([a, b]) => t < b && t + dur > a)) out.push(t); return out;
    },
    prochaine(dur) { const d = maintenant().date; for (let i = 1; i <= 75; i++) { const x = plus(d, i); if (this.creneaux(x, dur).length) return x; } return null; },
    fin: () => plus(maintenant().date, 75)
  };

  /* ——— clientes, étampes, rappels ——— */
  const idC = r => chiffres(r.tel) || r.courriel || r.nom;
  function clientes() {
    const m = new Map(), auj = cle(maintenant().date);
    E.rdv.slice().sort((a, b) => a.jour < b.jour ? -1 : 1).forEach(r => { const k = idC(r); let c = m.get(k); if (!c) m.set(k, c = { id: k, ex: r.ex, visites: 0, total: 0, absences: 0, prochain: null, dernier: null }); Object.assign(c, { nom: r.nom, tel: r.tel, courriel: r.courriel, renouv: r.renouv, promos: r.promos }); if (r.statut === 'faite') { c.visites++; c.total += r.prix + (r.pourboire || 0); c.dernier = r; } if (r.statut === 'absente') c.absences++; if (['attente', 'confirmee'].includes(r.statut) && r.jour >= auj && !c.prochain) c.prochain = r; });
    return [...m.values()].map(c => { const e = c.visites + (E.bonus[c.id] || 0); const cadeaux = []; for (let q = 1; q <= e; q++) { const r = E.recompenses.find(x => x.n === (q - 1) % 10 + 1); if (r && !E.remis?.[c.id + '|' + q]) cadeaux.push({ r, cle: c.id + '|' + q }); } return { ...c, cadeaux, etampes: e, carte: e % 10 || (e ? 10 : 0), cartes: Math.floor(Math.max(0, e - 1) / 10) }; });
  }
  const nomS = (r, l = 'fr') => LAE.services[r.cat]?.l[r.i]?.[l === 'fr' ? 0 : 1] || (l === 'fr' ? 'Service' : 'Service');
  const aRelancer = () => { const a = maintenant().date; return clientes().filter(c => c.renouv && c.dernier && !c.prochain && !E.relances[c.id + c.dernier.jour]).map(c => { const s = c.dernier.renouvS || E.messages.renouv[c.dernier.cat] || 3, d = plus(deCle(c.dernier.jour), s * 7); return { c, d, s, j: Math.round((d - a) / 864e5) }; }).filter(x => x.j <= 7 && x.j > -45).sort((x, y) => x.j - y.j); };

  /* ——— argent : le dépôt compte quand il est reçu, le solde quand la visite est faite ——— */
  function ecritures() {
    const o = []; E.rdv.forEach(r => {
      if (r.statut === 'attente') return; const dep = Math.min(r.depot || 0, r.prix), dj = r.recu || r.jour;
      if (dep && (r.statut !== 'annulee' || r.recu)) o.push({ jour: dj, type: 'Dépôt', mode: 'interac', montant: dep, r });
      if (r.statut === 'faite') { o.push({ jour: r.jour, type: 'Solde', mode: r.solde || 'comptant', montant: r.prix - dep, r }); if (r.pourboire) o.push({ jour: r.jour, type: 'Pourboire', mode: r.solde || 'comptant', montant: r.pourboire, r }); }
    });
    (E.autres || []).forEach(x => o.push({ jour: x.jour, type: x.desc || 'Autre revenu', mode: x.mode || 'interac', montant: x.montant, a: x })); const auj = cle(maintenant().date); return o.filter(x => x.montant > 0 && x.jour <= auj).sort((a, b) => a.jour < b.jour ? 1 : -1);
  }
  /* seuil du petit fournisseur : le trimestre en cours et les quatre trimestres civils d'avant, sans les pourboires */
  function seuil() { const a = maintenant().date, q = Math.floor(a.getMonth() / 3) * 3, deb = cle(new Date(a.getFullYear(), q, 1)), d4 = cle(new Date(a.getFullYear() - 1, q, 1)), s = f => ecritures().filter(x => x.type !== 'Pourboire' && f(x.jour)).reduce((t, x) => t + x.montant, 0); return { quatre: s(j => j >= d4 && j < deb), trimestre: s(j => j >= deb) }; }

  if (E.rdv.length && !Object.keys(E.remis ||= {}).length) donnes();

  return {
    get E() { return E; }, LAE, PRIX0, JOURS0, ecrire, appliquer, promoActive, agenda, clientes, nomS, aRelancer, ecritures, seuil, idC,
    cle, deCle, plus, maintenant, MOIS, JS, longue, heure, argent, dureeH, tel, chiffres, no, graine,
    vider() { E.rdv = E.rdv.filter(x => !x.ex); E.depenses = E.depenses.filter(x => !x.ex); E.avis = E.avis.filter(x => !x.ex); ecrire(); }, exemples() { const x = exemples(); E.rdv = [...E.rdv.filter(r => !r.ex), ...x.rdv]; E.depenses = [...E.depenses.filter(r => !r.ex), ...x.depenses]; if (!E.avis.some(a => a.ex)) E.avis.push(...defaut().avis); donnes(); ecrire(); }
  };
})();
