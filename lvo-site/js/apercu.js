// LVO · état de l'aperçu : nom, métier, couleur, logo. Chaque métier a son vrai site de démonstration.
(() => {
  const EN = document.documentElement.lang.startsWith('en'), B = document.documentElement.dataset.base || '', t = (f, e) => EN ? e : f;
  const M = (k, c, n, r, av) => ({ k, c, n, r, av });
  const MET = {
    resto: M('braise', '#FF4A14', t('Restaurant', 'Restaurant'), t(['De la cuisine sur le feu.', 'Le menu, les heures, une table.'], ['Food cooked over fire.', 'The menu, the hours, a table.']), t('Une table pour quatre, samedi', 'A table for four, Saturday')),
    beaute: M('couronne', '#EF8B0C', t('Coiffure', 'Hair'), t(['Des tresses et des soins.', 'Une place cette semaine.'], ['Braids and hair care.', 'An opening this week.']), t('Tresses longues, jeudi', 'Long braids, Thursday')),
    spa: M('lueur', '#2F5D54', t('Spa', 'Spa'), t(['Des massages et des soins.', 'Du calme, et réserver sans appeler.'], ['Massages and treatments.', 'Quiet, and booking without calling.']), t('Un soin à deux, dimanche', 'A treatment for two, Sunday')),
    paysage: M('cime', '#38522A', t('Paysagement', 'Landscaping'), t(['Des arbres et des terrains.', 'Un prix, et vite.'], ['Trees and yards.', 'A price, and fast.']), t('Un érable à émonder', 'A maple to prune')),
    reno: M('nordet', '#1B2A4A', t('Construction', 'Construction'), t(['Des maisons et des agrandissements.', 'Voir vos projets avant d’appeler.'], ['Houses and extensions.', 'To see your projects before calling.']), t('Un agrandissement à planifier', 'An extension to plan')),
    animaux: M('museau', '#6C4797', t('Animaux', 'Pets'), t(['Du toilettage, petits et gros.', 'Savoir que leur chien sera bien.'], ['Grooming, small dogs and big ones.', 'To know their dog is in good hands.']), t('Un bain pour Biscuit, vendredi', 'A bath for Biscuit, Friday')),
    autre: M('cardinal', '#0E5C4A', t('Autre', 'Other'), t(['Du travail bien fait.', 'Savoir qui vous êtes, puis vous joindre.'], ['Good, honest work.', 'To know who you are, then reach you.']), t('Quelqu’un veut vous parler', 'Someone wants to talk to you'))
  };
  const COL = [['', t('Couleur du site', 'The site’s colour')], ['#C8102E', t('Rouge', 'Red')], ['#FFB703', t('Jaune', 'Yellow')], ['#1F8A4C', t('Vert', 'Green')], ['#0A6CFF', t('Bleu', 'Blue')], ['#D6336C', t('Rose', 'Pink')], ['#15161C', t('Noir', 'Black')]];
  const clair = h => { const [r, g, b] = [1, 3, 5].map(i => { const v = parseInt(h.slice(i, i + 2), 16) / 255; return v <= .04 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b > .3; };
  const S = { nom: '', met: 'resto', autre: '', c: '', logo: '', touche: false };
  try { const m = JSON.parse(sessionStorage.getItem('lvo-apercu')); if (m && MET[m.met]) { for (const k of ['nom', 'met', 'autre', 'touche']) S[k] = m[k] ?? S[k]; S.c = COL.some(c => c[0] === m.c) ? m.c : ''; } } catch {}
  const garde = () => { try { sessionStorage.setItem('lvo-apercu', JSON.stringify({ ...S, logo: '' })); } catch {} }, suite = [], dit = () => { if (S.touche) garde(); suite.forEach(f => f(S)); };
  self.AP = {
    MET, COL, S, t, EN, B, clair, coul: s => s.c || MET[s.met].c, set: o => { Object.assign(S, o); dit(); }, nom: n => { S.nom = n; dit(); }, onchange: f => { suite.push(f); f(S); },
    url: (k, ap, neuf) => { const q = new URLSearchParams; if (ap) q.set('ap', 1); if (!neuf) { if (S.nom && S.touche) q.set('nom', S.nom); if (S.c) q.set('c', S.c); if (S.met === 'autre' && S.autre) q.set('metier', S.autre); } if (document.documentElement.classList.contains('calme')) q.set('calme', 1); return `${B}sites/${k}/${q.size ? '?' + q : ''}`; }
  };
})();
