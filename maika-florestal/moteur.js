/* Moteur commun LVO : défilement, titres, heures en direct, fenêtres, moteur de rendez-vous.
   Aucune donnée n'est envoyée : tout reste dans le navigateur (démonstration). */
window.LVO = (() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduit = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const petit = () => innerWidth < 900;
  const JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
  const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  const cle = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const deCle = k => { const [a, m, j] = k.split('-').map(Number); return new Date(a, m - 1, j); };
  const plus = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const jour = d => d.getDate() === 1 ? '1er' : d.getDate();
  const longue = d => `${JOURS[d.getDay()]} ${jour(d)} ${MOIS[d.getMonth()]}`;
  const h = t => { const m = Math.round(t * 60), H = Math.floor(m / 60), M = m % 60; return `${H}\u00a0h${M ? '\u00a0' + String(M).padStart(2, '0') : ''}`; };
  const duree = t => t < 1 ? `${Math.round(t * 60)}\u00a0min` : h(t);
  const argent = n => `${Math.round(n)}\u00a0$`;
  const lire = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const ecrire = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch {} };

  let lenis = null;
  function base() {
    history.scrollRestoration = 'manual';
    gsap.registerPlugin(ScrollTrigger, SplitText);
    gsap.config({ nullTargetWarn: false });
    if (!reduit) {
      lenis = new Lenis({ lerp: .11, anchors: true });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
    }
    LVO.lenis = lenis;
    addEventListener('load', () => ScrollTrigger.refresh());
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  }
  const aller = (el, o = {}) => { el = typeof el === 'string' ? $(el) : el; if (!el) return; lenis ? lenis.scrollTo(el, o) : el.scrollIntoView(); };

  /* Titres : mots qui montent. Le texte complet reste lisible par les lecteurs d'écran. */
  function titres(sel, opt = {}) {
    $$(sel).forEach(t => {
      const s = new SplitText(t, { type: 'words', wordsClass: 'mot-t', aria: 'auto' });
      gsap.from(s.words, { yPercent: 70, opacity: 0, rotate: opt.rotate ?? 2, duration: .9, stagger: .05, ease: 'power4.out', scrollTrigger: { trigger: t, start: 'top 86%', once: true } });
    });
  }

  /* Heures : {1:[9,18], ...} ; affiche aujourd'hui + ouvert / fermé au fuseau du Québec */
  function maintenant() {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Toronto', hour12: false, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).formatToParts(new Date()).map(x => [x.type, x.value]));
    return { date: new Date(+p.year, p.month - 1, +p.day), t: (+p.hour % 24) + p.minute / 60 };
  }
  function statut(heures, feries = []) {
    const n = maintenant(), f = d => feries.includes(cle(d)) ? null : heures[d.getDay()], a = f(n.date);
    if (a && n.t >= a[0] && n.t < a[1]) return { ouvert: true, texte: `Ouvert jusqu’à ${h(a[1])}` };
    if (a && n.t < a[0]) return { ouvert: false, texte: `Ouvre aujourd’hui à ${h(a[0])}` };
    for (let i = 1; i < 12; i++) { const d = plus(n.date, i), x = f(d); if (x) return { ouvert: false, texte: `Ouvre ${i === 1 ? 'demain' : JOURS[d.getDay()]} à ${h(x[0])}` }; }
    return { ouvert: false, texte: 'Fermé' };
  }

  /* Fenêtre (Loi 25) */
  function fenetres() {
    $$('[data-ouvre]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); $('#' + b.dataset.ouvre).showModal(); lenis?.stop(); }));
    $$('dialog').forEach(d => { d.addEventListener('close', () => lenis?.start()); d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-ferme]')) d.close(); }); });
  }

  /* ------------ Moteur de rendez-vous ------------ */
  const graine = s => { let x = 2166136261; for (const c of s) { x ^= c.charCodeAt(0); x = Math.imul(x, 16777619); } x ^= x >>> 15; x = Math.imul(x, 2246822519); x ^= x >>> 13; return (x >>> 0) / 4294967296; };
  function agenda({ id, heures, feries = [], postes = [''], delaiJours = 1, horizon = 75, densite = 1 }) {
    const K = id + '-rdv';
    const pris = () => lire(K, []);
    /* occupations d'exemple, stables d'une visite à l'autre */
    const exemple = (d, p) => {
      const o = heures[d.getDay()]; if (!o) return [];
      const r = graine(id + p + cle(d)), m = Math.floor((o[0] + o[1]) / 2);
      if (r < .2 * densite) return [[o[0], o[1]]];
      if (r < .4 * densite) return [[o[0], m]];
      if (r < .55 * densite) return [[m + 1, o[1]]];
      return [];
    };
    function creneauxPoste(d, dur, p) {
      const o = heures[d.getDay()], a = maintenant().date;
      if (!o || feries.includes(cle(d)) || d < plus(a, delaiJours) || d > plus(a, horizon)) return [];
      const occ = [...exemple(d, p), ...pris().filter(x => x.jour === cle(d) && x.poste === p).map(x => [x.debut, x.debut + x.duree])];
      const out = [];
      for (let t = o[0]; t + dur <= o[1] + .001; t += dur <= 2 ? .5 : 1) if (!occ.some(([x, y]) => t < y && t + dur > x)) out.push(t);
      return out;
    }
    const creneaux = (d, dur, poste) => {
      const m = new Map(); (poste ? [poste] : postes).forEach(p => creneauxPoste(d, dur, p).forEach(t => m.has(t) || m.set(t, p)));
      return [...m].sort((a, b) => a[0] - b[0]).map(([t, p]) => ({ t, poste: p }));
    };
    const prochaine = (dur, poste, apres) => { let d = apres || maintenant().date; for (let i = 0; i <= horizon; i++) { const x = plus(d, i), c = creneaux(x, dur, poste); if (c.length) return { d: x, c }; } return null; };
    return {
      creneaux, prochaine, pris, horizon: () => plus(maintenant().date, horizon),
      reserver(r) { const l = pris(); r.no = r.no || (id.slice(0, 2).toUpperCase() + '-' + String(1000 + Math.floor(Math.random() * 9000))); l.push(r); ecrire(K, l); return r; },
      annuler(no) { ecrire(K, pris().filter(x => x.no !== no)); },
      ouvert: d => !!heures[d.getDay()] && !feries.includes(cle(d))
    };
  }
  /* Calendrier du mois : bouton par jour, nombre de places restantes lisible */
  function calendrier(el, { mois, choisi, libre, max, surJour, surMois }) {
    const a = maintenant().date, y = mois.getFullYear(), m = mois.getMonth(), dec = (new Date(y, m, 1).getDay() + 6) % 7, nb = new Date(y, m + 1, 0).getDate();
    const avant = new Date(y, m, 1) > new Date(a.getFullYear(), a.getMonth(), 1), apres = new Date(y, m + 1, 1) <= max;
    el.innerHTML = `<div class="cal-haut"><button type="button" class="cal-nav" data-m="-1" aria-label="Mois précédent" ${avant ? '' : 'disabled'}>‹</button><strong aria-live="polite">${MOIS[m]} ${y}</strong><button type="button" class="cal-nav" data-m="1" aria-label="Mois suivant" ${apres ? '' : 'disabled'}>›</button></div>
      <div class="cal-grille"><span>lun</span><span>mar</span><span>mer</span><span>jeu</span><span>ven</span><span>sam</span><span>dim</span>${'<i></i>'.repeat(dec)}${Array.from({ length: nb }, (_, i) => {
      const d = new Date(y, m, i + 1), n = d < a ? 0 : libre(d), k = cle(d);
      return `<button type="button" class="cal-j${n ? ' dispo' : ''}${k === choisi ? ' choisi' : ''}${k === cle(a) ? ' auj' : ''}" data-j="${k}" ${n ? '' : 'disabled'} aria-pressed="${k === choisi}" aria-label="${longue(d)}${n ? ', places libres' : ', complet ou fermé'}">${i + 1}</button>`;
    }).join('')}</div>`;
    el.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.m) surMois(new Date(y, m + +b.dataset.m, 1)); else surJour(b.dataset.j); };
  }
  const lienAgenda = r => { const d = deCle(r.jour), f = t => cle(d).replace(/-/g, '') + 'T' + String(Math.floor(t)).padStart(2, '0') + String(Math.round(t % 1 * 60)).padStart(2, '0') + '00';
    return 'https://calendar.google.com/calendar/render?' + new URLSearchParams({ action: 'TEMPLATE', text: r.titre, dates: f(r.debut) + '/' + f(r.debut + r.duree), ctz: 'America/Toronto', details: r.details || '' }); };
  const copier = async (t, b, ok) => { let r = true; try { await navigator.clipboard.writeText(t); } catch { const a = document.createElement('textarea'); a.value = t; document.body.append(a); a.select(); r = document.execCommand('copy'); a.remove(); } const x = b.textContent; b.textContent = r ? (ok || 'Copié') : 'Copie impossible'; setTimeout(() => b.textContent = x, 1800); };
  const tel = v => { const c = v.replace(/\D/g, '').replace(/^1/, '').slice(0, 10); return c.length > 6 ? `${c.slice(0, 3)} ${c.slice(3, 6)}-${c.slice(6)}` : c.length > 3 ? `${c.slice(0, 3)} ${c.slice(3)}` : c; };
  return { $, $$, reduit, petit, JOURS, MOIS, cle, deCle, plus, longue, h, duree, argent, lire, ecrire, base, aller, titres, maintenant, statut, fenetres, agenda, calendrier, lienAgenda, copier, tel };
})();
