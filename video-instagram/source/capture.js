// Capture des maquettes LVO en format cellulaire, avec noms remplacés par des noms fictifs.
// Usage : node capture.js [slug1 slug2 ...]  (sans argument = tous)
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const ROOT = '/home/user/Lvo';
const OUT = path.join(__dirname, 'shots');
const FULL = path.join(__dirname, 'full');
const KEEP_REAL = new Set(['pema-skin']); // clients signés : vrais noms
const SKIP = new Set(['assets', 'outils', 'gagnon', 'harmonie', 'lion', 'm30', 'm40', 'multi', 'laliberte', 'sentinelle']);

const FAKE = ['Valmont', 'Brumel', 'Altéris', 'Cardinel', 'Novéa', 'Larivel', 'Montbrun', 'Héliade', 'Boréal Pro', 'Saulnier',
  'Rivard-Lys', 'Delorme', 'Castelle', 'Mirabeau', 'Vertigo', 'Arcadia', 'Lambrin', 'Rochefort', 'Estérel', 'Duvernay',
  'Ormeaux', 'Bellerive', 'Granit', 'Solstice', 'Fortier-Lune', 'Marquis', 'Clément', 'Sauvé', 'Bastien', 'Lavallée'];
const GENERIC = new Set(['construction', 'constructions', 'électrique', 'electrique', 'électricité', 'electricite', 'rénovation', 'renovation',
  'rénovations', 'renovations', 'entreprises', 'entreprise', 'les', 'le', 'la', 'et', '&', 'fils', 'électriciens', 'électricien', 'electricien',
  'maçonnerie', 'maconnerie', 'toitures', 'gestion', 'groupe', 'inc', 'inc.', 'entrepreneur', 'général', 'générale', 'generale', 'de', 'du', 'des',
  'peintre', 'projets', 'travaux', 'habitations', 'installation', 'installations', 'reno', 'réno', 'gouttières', 'pro', 'solution', '·']);

const slugs = process.argv.slice(2).length ? process.argv.slice(2) :
  fs.readdirSync(ROOT).filter(d => !d.startsWith('.') && !SKIP.has(d) && fs.existsSync(path.join(ROOT, d, 'index.html')));

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const meta = [];
  let i = 0;
  for (const slug of slugs) {
    const page = await ctx.newPage();
    if (slug === 'pema-skin') await page.route(/\.mp4/, r => r.abort()); // affiche la photo vedette plutôt qu'une image de la vidéo
    try {
      await page.goto(`http://localhost:8765/${slug}/`, { waitUntil: 'load', timeout: 20000 });
      await page.waitForTimeout(KEEP_REAL.has(slug) ? 7000 : 3200); // laisse l'intro se terminer
      await page.addStyleTag({ content: '.demo{display:none!important}' });
      const fake = FAKE[i % FAKE.length];
      const info = await page.evaluate(({ keep, fake, generic: g, idx }) => {
        const generic = new Set(g);
        const title = document.title.split(/\s[·|]\s/)[0].trim();
        const trade = (document.title.split(/\s·\s/)[1] || '').split(/\sà\s/)[0].trim();
        if (keep) return { title, trade };
        const words = title.split(/\s+/);
        const distinct = words.filter(w => !generic.has(w.toLowerCase()) && w.length > 1);
        // nom fictif : garde les mots génériques (Construction, Électrique…) et remplace le reste
        let newName = words.map(w => generic.has(w.toLowerCase()) ? w : null).filter(Boolean).join(' ');
        newName = /^(construction|électrique|electrique|rénovation|maçonnerie|toitures|entreprises|les|groupe|gestion)/i.test(newName) ? `${newName.split(' ')[0]} ${fake}` : `${fake} ${newName || 'Pro'}`.trim();
        newName = newName.charAt(0).toUpperCase() + newName.slice(1);
        const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const reps = [[new RegExp(esc(title), 'gi'), newName]];
        distinct.sort((a, b) => b.length - a.length).forEach(w => reps.push([new RegExp('(^|[^\\p{L}])' + esc(w) + '(?![\\p{L}])', 'giu'), '$1' + fake]));
        const phone = /(\+?1[\s.-]?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}/g;
        const fakePhone = `819 555-0${String(100 + idx).slice(-3)}`;
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
        nodes.forEach(n => { let t = n.nodeValue; reps.forEach(([r, v]) => t = t.replace(r, v)); t = t.replace(phone, fakePhone); if (t !== n.nodeValue) n.nodeValue = t; });
        // titres découpés lettre par lettre : on recompose le texte puis on remplace
        document.querySelectorAll('[aria-label]').forEach(el => { let t = el.getAttribute('aria-label'); reps.forEach(([r, v]) => t = t.replace(r, v)); el.setAttribute('aria-label', t); });
        // monogrammes (initiales)
        const ini = newName.split(/\s+/).filter(w => !generic.has(w.toLowerCase())).map(w => w[0]).join('').slice(0, 2).toUpperCase() || newName.slice(0, 2).toUpperCase();
        document.querySelectorAll('.mono, .logo-m').forEach(el => { if (el.textContent.trim().length <= 3) el.textContent = ini; });
        document.querySelectorAll('img[alt]').forEach(el => { if (/logo/i.test(el.className + el.alt + el.src)) el.style.visibility = 'hidden'; });
        return { title, trade, newName };
      }, { keep: KEEP_REAL.has(slug), fake, generic: [...GENERIC], idx: i });
      await page.waitForTimeout(300);
      await page.screenshot({ path: path.join(OUT, slug + '.jpg'), type: 'jpeg', quality: 86 });
      meta.push({ slug, ...info });
      process.stdout.write(`${++i}/${slugs.length} ${slug} -> ${info.newName || info.title}\n`);
    } catch (e) { process.stdout.write(`ERR ${slug}: ${e.message.split('\n')[0]}\n`); }
    await page.close();
  }
  fs.writeFileSync(path.join(__dirname, 'meta.json'), JSON.stringify(meta, null, 1));
  await browser.close();
})();
