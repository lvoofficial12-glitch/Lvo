/* Les étampes, les rappels et les avis (partie publique). */
(() => {
  const U = window.UNIVERS, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], CALME = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const L = () => document.documentElement.lang === 'en' ? 'en' : 'fr', t = (f, e) => L() === 'en' ? e : f, esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ——— la carte ——— */
  const sec = $('#carte'), cases = $('#cases'), carteE = $('#carteE'), ticket = $('#ticket'), btn = $('#etamper'); let n = 0, essai = false, gagne = {}, enCours = false;
  const rec = k => U.E.recompenses.find(r => r.n === k), moi = () => U.E.moi && U.clientes().find(c => c.id === U.E.moi);
  const angle = i => [-9, 6, -4, 11, -7, 5, -12, 8, -5, 4][i];
  function dessinerCarte() {
    const m = !essai && moi(); if (!essai) n = m ? m.carte : 0;
    $('#carteNom').textContent = m ? m.nom : t('Ta carte', 'Your card'); $('#carteN').textContent = n;
    cases.innerHTML = Array.from({ length: 10 }, (_, i) => { const r = rec(i + 1); return `<li class="${i < n ? 'on' : ''} ${r ? 'don' : ''}" style="--a:${angle(i)}deg" aria-label="${t('Étampe', 'Stamp')} ${i + 1}${i < n ? t(', obtenue', ', earned') : ''}${r ? ' : ' + esc(r[L()]) : ''}"><span>${r ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11h18v10H3zM2 7h20v4H2zM12 7v14M12 7C9 7 7 6 7 4.300C7 2 11 2 12 7c1-5 5-5 5-2.700C17 6 15 7 12 7" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linejoin="round"/></svg>' : i + 1}</span><b><img src="img/emblem.webp" alt=""></b></li>`; }).join('');
    $('#dons').innerHTML = U.E.recompenses.map(r => `<li class="${n >= r.n ? 'on' : ''}"><b>${r.n}</b><span>${esc(r[L()])}</span></li>`).join('');
    const pr = U.E.recompenses.find(r => r.n > n); btn.textContent = n >= 10 ? t('Recommencer une carte', 'Start a new card') : n ? t('Encore une étampe', 'One more stamp') : t('Essaie : étampe la carte', 'Try it: stamp the card');
    $('#carteMot').textContent = pr ? (pr.n - n === 1 ? t('Plus qu’une étampe avant ton cadeau.', 'One more stamp until your gift.') : t(`Encore ${pr.n - n} étampes avant ton prochain cadeau.`, `${pr.n - n} more stamps until your next gift.`)) : t('Carte pleine.', 'Card full.');
  }
  function etamper() {
    if (enCours) return; if (!essai) { const m = moi(); essai = true; n = m ? m.carte : 0; } if (n >= 10) { n = 0; dessinerCarte(); return; } n++; enCours = true; dessinerCarte();
    const c = cases.children[n - 1], b = $('b', c), r = rec(n), fini = () => { enCours = false; if (r) ouvrirTicket(r); };
    if (CALME) return fini(); gsap.fromTo(b, { scale: 2.6, opacity: 0, rotate: angle(n - 1) - 26 }, { scale: 1, opacity: 1, rotate: angle(n - 1), duration: .34, ease: 'power4.in', clearProps: 'all', onComplete: () => { gsap.fromTo(carteE, { '--pousse': 1 }, { '--pousse': 0, duration: .5, ease: 'elastic.out(1,.45)' }); fini(); } });
  }
  btn.addEventListener('click', etamper);
  sec.addEventListener('moi', () => { essai = false; dessinerCarte(); });
  const zc = $('.carte-c'); zc.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || ticket.classList.contains('vu')) return; const f = zc.getBoundingClientRect(); gsap.to(carteE, { '--rx': ((e.clientY - f.top) / f.height - .5) * -14, '--ry': ((e.clientX - f.left) / f.width - .5) * 18, '--lx': (e.clientX - f.left) / f.width * 100 + '%', duration: .5, overwrite: 'auto' }); }); zc.addEventListener('pointerleave', () => gsap.to(carteE, { '--rx': 0, '--ry': 0, '--lx': '30%', duration: .9, ease: 'power3.out', overwrite: 'auto' }));

  /* ——— le cadeau à gratter : une feuille d'or qui s'effrite sous le doigt ——— */
  const gr = $('#gratte'), g2 = gr.getContext('2d', { willReadFrequently: true }); let tient = null, ouvert = false, grains = [], tourne = false, dM = 0;
  const pl = $('#grains'), gp = pl.getContext('2d');
  function ouvrirTicket(r) {
    $('#ticketR').textContent = r[L()]; $('#ticketC').textContent = t(`Étampe ${r.n}`, `Stamp ${r.n}`); ouvert = false; ticket.classList.remove('ouvert'); ticket.classList.add('vu'); ticket.inert = false; carteE.inert = true; btn.disabled = true; $('#ticketB').textContent = t('Révéler', 'Reveal');
    const W = gr.clientWidth, H = gr.clientHeight, d = Math.min(2, devicePixelRatio || 1); gr.width = W * d; gr.height = H * d; g2.setTransform(d, 0, 0, d, 0, 0); g2.globalCompositeOperation = 'source-over'; gr.style.opacity = 1;
    const l = g2.createLinearGradient(0, 0, W, H); [[0, '#B98D45'], [.3, '#F0DCAE'], [.5, '#C79E55'], [.72, '#F6E6BF'], [1, '#A87C36']].forEach(x => l.addColorStop(...x)); g2.fillStyle = l; g2.fillRect(0, 0, W, H);
    for (let i = 0; i < 900; i++) { g2.fillStyle = Math.random() > .5 ? 'rgba(255,250,232,.28)' : 'rgba(110,74,20,.20)'; g2.fillRect(Math.random() * W, Math.random() * H, 1.3, 1.3); }
    g2.fillStyle = '#3A290E'; g2.textAlign = 'center'; g2.textBaseline = 'middle'; g2.font = `500 ${Math.round(W * .13)}px Bodoni, serif`; g2.fillText(t('Gratte ici', 'Scratch here'), W / 2, H / 2);
    if (!CALME) gsap.fromTo(ticket, { yPercent: 40, rotate: 5, opacity: 0 }, { yPercent: 0, rotate: -2, opacity: 1, duration: .7, ease: 'power4.out' });
  }
  function gratter(x, y) {
    const r = Math.max(20, gr.clientWidth * .085); g2.globalCompositeOperation = 'destination-out'; g2.lineCap = g2.lineJoin = 'round'; g2.lineWidth = r * 2; g2.beginPath(); g2.moveTo(...(tient || [x, y])); g2.lineTo(x + .01, y); g2.stroke(); tient = [x, y];
    const a = gr.getBoundingClientRect(), b = pl.getBoundingClientRect(); if (!CALME) for (let i = 0; i < 5; i++) grains.push({ x: a.left - b.left + x + (Math.random() - .5) * r * 1.6, y: a.top - b.top + y, vx: (Math.random() - .5) * 2.4, vy: -Math.random() * 1.6, s: 1 + Math.random() * 2.6, c: ['#C79E55', '#F0DCAE', '#A87C36'][i % 3], v: 1 }); poussiere();
    if (performance.now() - dM > 140) { dM = performance.now(); const p = g2.getImageData(0, 0, gr.width, gr.height).data; let v = 0, N = 0; for (let i = 3; i < p.length; i += 4 * 97) { N++; if (p[i] < 60) v++; } if (v / N > .46) reveler(); }
  }
  function poussiere() { if (tourne || !grains.length) return; tourne = true; pl.width = pl.clientWidth; pl.height = pl.clientHeight; const f = () => { gp.clearRect(0, 0, pl.width, pl.height); grains = grains.filter(g => g.v > 0 && g.y < pl.height); grains.forEach(g => { g.vy += .22; g.x += g.vx; g.y += g.vy; g.v -= .012; gp.globalAlpha = Math.min(1, g.v * 2); gp.fillStyle = g.c; gp.fillRect(g.x, g.y, g.s, g.s); }); if (grains.length) requestAnimationFrame(f); else tourne = false; }; requestAnimationFrame(f); }
  function reveler() { if (ouvert) return; ouvert = true; tient = null; gr.style.opacity = 0; ticket.classList.add('ouvert'); $('#ticketB').textContent = t('Continuer', 'Continue'); $('#ticketB').focus({ preventScroll: true }); }
  const pos = e => { const f = gr.getBoundingClientRect(), k = gr.clientWidth / f.width; return [(e.clientX - f.left) * k, (e.clientY - f.top) * k]; };
  gr.addEventListener('pointerdown', e => { if (ouvert) return; gr.setPointerCapture(e.pointerId); tient = null; gratter(...pos(e)); }); gr.addEventListener('pointermove', e => { if (ouvert || (!tient && e.pointerType !== 'mouse')) return; if (e.pointerType === 'mouse' && !e.buttons) { tient = null; return; } gratter(...pos(e)); }); ['pointerup', 'pointercancel'].forEach(x => gr.addEventListener(x, () => { tient = null; }));
  $('#ticketB').addEventListener('click', () => { if (!ouvert) return reveler(); ticket.classList.remove('vu'); ticket.inert = true; carteE.inert = false; btn.disabled = false; btn.focus({ preventScroll: true }); });

  /* ——— les rappels dans le téléphone ——— */
  const quatre = () => { const S = U.E.messages.renouv.k, j0 = U.maintenant().date.getDay(), sam = (6 - j0 + 7) % 7 + (j0 > 2 ? 7 : 0); return [
    { h: ['Tout de suite', 'Right away'], s: ['Ta confirmation arrive par courriel.', 'Your confirmation lands by email.'], t: '19:42', j: 0, app: ['Courriel', 'Email'], n: ['C’est réservé : samedi, 8 h 30', 'You’re booked: Saturday, 8:30 am'], m: ['Ta place est gardée. Arrive avec les cheveux lavés, démêlés et séchés.', 'Your spot is saved. Come with your hair washed, detangled and dry.'] },
    { h: ['La veille', 'The day before'], s: ['Un texto te rappelle l’heure.', 'A text reminds you of the time.'], t: '08:30', j: sam - 1, app: ['Messages', 'Messages'], n: ['Laelae’s Universe', 'Laelae’s Universe'], m: ['On se voit demain à 8 h 30 pour tes knotless. Un empêchement ? Texte-moi aujourd’hui.', 'See you tomorrow at 8:30 for your knotless. Can’t make it? Text me today.'] },
    { h: [`${S} semaines après`, `${S} weeks later`], s: ['Un petit signe quand c’est le temps de refaire ta coiffure.', 'A little nudge when it’s time to redo your hair.'], t: '11:00', j: sam + S * 7, app: ['Messages', 'Messages'], n: ['Laelae’s Universe', 'Laelae’s Universe'], m: [`Ça fait ${S} semaines. On refait ta coiffure ? Les places de samedi sont ouvertes.`, `It’s been ${S} weeks. Ready for a fresh style? Saturday spots are open.`] },
    { h: ['Quand il y a une promo', 'When there’s a promo'], s: ['Seulement si tu as dit oui, et tu arrêtes quand tu veux.', 'Only if you said yes, and you can stop any time.'], t: '17:15', j: sam + 33, app: ['Messages', 'Messages'], n: ['Laelae’s Universe', 'Laelae’s Universe'], m: [`${U.E.promo.fr}. Code ${U.E.promo.code}.`, `${U.E.promo.en}. Code ${U.E.promo.code}.`] }]; };
  let rI = 0, rT = null, rVu = false, rFige = false; const secR = $('#rappels'), listeR = $('#moments'), notif = $('#notif');
  function dessinerRappels() { const q = quatre(), k = L() === 'en' ? 1 : 0; listeR.innerHTML = q.map((x, i) => `<button type="button" aria-pressed="${i === rI}" data-r="${i}"><b>${esc(x.h[k])}</b><span>${esc(x.s[k])}</span></button>`).join(''); montrer(rI, true); }
  function montrer(i, sec0) {
    const x = quatre()[i], k = L() === 'en' ? 1 : 0, prec = rI; rI = i; $$('button', listeR).forEach((b, j) => b.setAttribute('aria-pressed', j === i));
    const pose = () => { $('#telH').textContent = x.t; $('#telD').textContent = U.longue(U.plus(U.maintenant().date, x.j), L()); notif.innerHTML = `<small><img src="img/emblem.webp" alt="">${esc(x.app[k])}<i>${t('maintenant', 'now')}</i></small><b>${esc(x.n[k])}</b><p>${esc(x.m[k])}</p>`; };
    if (sec0 || CALME || prec === i) return pose(); gsap.killTweensOf([notif, '#telH', '#telD']); gsap.to([notif, '#telH', '#telD'], { opacity: 0, y: -14, duration: .2, ease: 'power2.in', onComplete: () => { pose(); gsap.fromTo(['#telH', '#telD'], { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .45, ease: 'power3.out' }); gsap.fromTo(notif, { opacity: 0, y: -46, scale: .92 }, { opacity: 1, y: 0, scale: 1, duration: .7, delay: .18, ease: 'back.out(1.5)' }); gsap.fromTo('#tel', { rotate: -1.4 }, { rotate: 0, duration: .55, delay: .2, ease: 'elastic.out(1.6,.22)' }); } });
  }
  listeR.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { rFige = true; montrer(+b.dataset.r); } }); listeR.addEventListener('pointerover', e => { const b = e.target.closest('button'); if (b && e.pointerType === 'mouse' && +b.dataset.r !== rI) { rFige = true; montrer(+b.dataset.r); } });
  new IntersectionObserver(e => { rVu = e[0].isIntersecting; }, { threshold: .35 }).observe(secR); if (!CALME) rT = setInterval(() => { if (rVu && !rFige) montrer((rI + 1) % 4); }, 4200);

  /* ——— les avis ——— */
  const etoiles = k => `<span class="et" role="img" aria-label="${k} ${t('sur', 'out of')} 5">${'★'.repeat(k)}<i>${'★'.repeat(5 - k)}</i></span>`;
  function dessinerAvis() {
    const a = U.E.avis.filter(x => x.statut === 'publie').slice(-6).reverse().sort((x, y) => (x.ex || 0) - (y.ex || 0)).slice(0, 3);
    $('#mur').innerHTML = a.map(x => `<article class="av-c${x.ex ? ' ex' : ''}">${x.style ? `<img src="img/s/${esc(x.style)}.webp" alt="" loading="lazy">` : '<div class="av-v"><img src="img/emblem.webp" alt=""></div>'}<div>${x.ex ? `<span class="av-ex">${t('Exemple', 'Example')}</span>` : etoiles(x.note)}<p>${esc(x[L()] || x.fr)}</p><b>${esc(x.ex ? t('Prénom de la cliente', 'Client’s first name') : x.nom)}</b></div></article>`).join('');
  }
  const fA = $('#formAvis'); let note = 0; const poseNote = k => { note = k; $$('.note-e button', fA).forEach((b, i) => { b.classList.toggle('on', i < k); b.setAttribute('aria-checked', i + 1 === k); }); };
  fA.addEventListener('click', e => { const b = e.target.closest('.note-e button'); if (b) poseNote(+b.dataset.n); });
  fA.addEventListener('submit', e => { e.preventDefault(); const m = $('.err', fA), no = fA.nom.value.trim(), tx = fA.texte.value.trim(); m.className = 'err'; if (!note) return m.textContent = t('Choisis le nombre d’étoiles.', 'Pick how many stars.'); if (no.length < 2) { m.textContent = t('Écris ton prénom.', 'Enter your first name.'); return fA.nom.focus(); } if (tx.length < 8) { m.textContent = t('Écris une petite phrase.', 'Write a short sentence.'); return fA.texte.focus(); } U.E.avis.push({ id: 'a' + Date.now(), nom: no.slice(0, 40), note, fr: tx.slice(0, 400), statut: 'attente', date: U.cle(U.maintenant().date) }); U.ecrire(); fA.reset(); poseNote(0); m.className = 'err ok'; m.textContent = t('Merci ! Laeticia le lit, puis il apparaît ici.', 'Thank you! Laeticia reads it, then it shows up here.'); });

  /* ——— bandeau de promotion, piloté par Laeticia ——— */
  function promo() { const p = U.promoActive(), b = $('#promo'); b.hidden = !p; if (p) $('p', b).innerHTML = `${esc(p[L()])} <b>${esc(p.code)}</b>`; document.documentElement.style.setProperty('--promo', b.offsetHeight + 'px'); }
  const tout = () => { dessinerCarte(); dessinerRappels(); dessinerAvis(); promo(); }; tout(); addEventListener('langue', tout); addEventListener('univers', () => { if (!enCours) dessinerCarte(); dessinerRappels(); dessinerAvis(); promo(); });

  /* ——— l'espace de Laeticia, chargé seulement quand on l'ouvre ——— */
  const espace = async () => { const m = await import('./espace.js?v=1'); m.ouvrir(); };
  $$('[data-espace]').forEach(b => b.addEventListener('click', espace)); if (location.hash === '#espace') espace();
  window.__CLUB = { etamper, reveler, montrer, get n() { return n; } };
})();
