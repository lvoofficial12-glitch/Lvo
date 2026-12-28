// LVO · le métier choisi, partagé entre toutes les sections. Les 58 métiers viennent de sites/x/metiers.js.
(() => {
  const EN = document.documentElement.lang.startsWith('en'), B = document.documentElement.dataset.base || '', t = (f, e) => EN ? e : f, L = METIERS, bas = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[-’']/g, ' ').replace(/\s+/g, ' ').trim();
  const K = L.map(m => ({ m, q: [...m.q.map(bas), bas(m.n), bas(m.en)] })), par = k => L.find(m => m.k === k);
  // reconnaît un métier dans ce que le visiteur écrit : le mot le plus long gagne
  const trouve = s => { const x = ' ' + bas(s); if (x.length < 3) return null; let b = [0, null]; for (const { m, q } of K) for (const w of q) if (w && x.includes(' ' + w) && w.length > b[0]) b = [w.length, m]; if (!b[1]) for (const { m, q } of K) if (m.k !== 'autre' && q.some(w => w.startsWith(x.slice(1)) && x.length > 3)) return m; return b[1]; };
  const proche = s => { const x = bas(s); if (!x) return []; const a = L.filter((m, i) => m.k !== 'autre' && [bas(m.n), bas(m.en), ...K[i].q].some(w => (' ' + w).includes(' ' + x))); const f = trouve(s); return [...new Set([f, ...a].filter(m => m && m.k !== 'autre'))].slice(0, 7); };
  const lum = h => { const [r, g, b] = [1, 3, 5].map(i => { const v = parseInt(h.slice(i, i + 2), 16) / 255; return v <= .04 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
  const S = { met: 'paysagiste', dit: '', touche: false }; try { const m = JSON.parse(sessionStorage.getItem('lvo-metier')); if (m && par(m.met)) Object.assign(S, m); } catch {}
  const suite = [], garde = () => { try { sessionStorage.setItem('lvo-metier', JSON.stringify(S)); } catch {} };
  // ces cinq métiers ont déjà un site dans les réalisations : l'aperçu en montre un autre
  const ALT = { resto: 'resto2', fleuriste: 'fleuriste2', neige: 'neige2', glace: 'glace2', design: 'design2' };
  self.AP = { f: k => ALT[k] || k, S, t, EN, B, L, par, trouve, proche, clair: h => lum(h) > .3, nom: m => EN ? m.en : m.n, m: () => par(S.met), titre: () => S.met === 'autre' && S.dit ? S.dit : (EN ? par(S.met).en : par(S.met).n),
    // couleur de la section : l'accent du site, sauf s'il est presque blanc ou presque noir
    coul: () => '#1F35F0',
    set: o => { Object.assign(S, o); if (S.touche) garde(); suite.forEach(f => f(S)); }, onchange: f => { suite.push(f); f(S); },
    url: (k, ap, nom) => { const z = new URLSearchParams(); if (ap) z.set('ap', 1); if (k === 'autre' && S.dit) z.set('t', S.dit); return `${B}sites/m/${nom ? k : ALT[k] || k}.html${z.size ? '?' + z : ''}`; } };
})();
