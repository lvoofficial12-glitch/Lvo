# -*- coding: utf-8 -*-
"""LVO v8 · générateur tresses « Atelier » (m90). Usage : python3 gen_tr.py tresses.tsv  (colonnes : nom, compte IG, ville, prénom)"""
import sys, os, json, html, re, unicodedata, hashlib, random
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
E = lambda s: html.escape(s, quote=True)

def slugify(s):
    s = unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode()
    return re.sub(r"[^a-zA-Z0-9]+", '-', s.lower()).strip('-')

PAL = [  # bg, bg2, ink, ac, ac2, ac-ink, mèches, bague
 ('#120b08', '#1e130d', '#f4ebe0', '#d9a25a', '#f1d2a2', '#160d08', ['#2b1a10', '#5a3520', '#1a0f09'], '#d9b26a'),
 ('#140a12', '#22101d', '#f6e9ef', '#e08aa8', '#f6c6d6', '#1c0a16', ['#3a1630', '#6b2a4d', '#1f0c19'], '#e7b98f'),
 ('#0b110d', '#13201a', '#eef0e6', '#d9844a', '#f2c39b', '#120b06', ['#1c2a21', '#3d2a1b', '#0e1611'], '#d79a5c'),
 ('#0b0d14', '#141826', '#eef0f7', '#ff7a59', '#ffc2ae', '#1a0a05', ['#1d2236', '#4a2434', '#0a0b10'], '#f0b48c'),
 ('#150709', '#250d12', '#f7ece4', '#e8c58f', '#f6e2c0', '#1a0a08', ['#4a1018', '#2a0a0f', '#6a2a22'], '#e8c58f'),
 ('#0f0b09', '#1b1511', '#f1ece6', '#49b6a4', '#a8e3d8', '#06130f', ['#261a12', '#123b36', '#140e0a'], '#c9a46a'),
]
FONTS = [('Cormorant,Georgia,serif', 500, '-.02em', 1.12), ('Rozha,Georgia,serif', 400, '-.02em', .9), ('Gilda,Georgia,serif', 400, '-.02em', 1.0),
         ('Abril,Georgia,serif', 400, '-.01em', .86), ('Italiana,Georgia,serif', 400, '0em', 1.06), ('Marcellus,Georgia,serif', 400, '-.02em', .95)]
HEROES = [('h1', .5, .32), ('h2', .45, .3), ('h3', .5, .3), ('h4', .5, .28), ('h5', .5, .35), ('h6', .5, .3), ('h7', .5, .3), ('h8', .5, .4)]
TITLES = [['Des tresses', '*faites* avec', 'patience.'], ['Tes tresses,', 'mon *art*.'], ['Chaque mèche', 'à sa *place*.'], ["L'art de", 'la *tresse*.'],
          ['Tresser,', "c'est un *art*."], ['Belle,', '*tressée*,', 'prête.'], ['Le temps', "d'être *belle*."], ['Des tresses', 'qui *durent*.']]
STYLES = [('Knotless', 'Départ sans nœud, plus léger sur le cuir chevelu et très naturel.', 's1'),
          ('Box braids', 'Le classique : des sections carrées bien nettes, dans toutes les longueurs.', 's5'),
          ('Cornrows', 'Collées au cuir chevelu, en lignes droites ou en motifs.', 'p5'),
          ('Fulani', 'Des cornrows au centre et des tresses libres, souvent avec des bijoux.', 's4'),
          ('Boho braids', 'Des tresses avec des boucles laissées libres, pour un look tout doux.', 's2'),
          ('Twists', 'Deux mèches torsadées : une option légère et rapide à entretenir.', 's11'),
          ('Couleurs', 'Mèches colorées ou mélangées, pour oser autre chose.', 's6'),
          ('Longues tresses', 'Jusqu’à la taille ou plus bas : du volume et du mouvement.', 's3')]
GAL = ['p1', 'p2', 'p3', 'p4', 'p6', 'p7', 'p8', 's7', 's8', 's9', 's10', 's12', 's13', 's14', 'h2', 'h6', 'd1']
GCAP = {'p1': 'Le geste', 'p2': 'Raies nettes', 'p3': 'Au salon', 'p4': 'Texture', 'p6': 'Motif', 'p7': 'Finition', 'p8': 'Patience', 's7': 'Bleu électrique', 's8': 'Reflets verts',
        's9': 'Touche émeraude', 's10': 'Longueur', 's11': 'Twists', 's12': 'Mouvement', 's13': 'Bordeaux', 's14': 'Vert profond', 'h2': 'Cuivre', 'h6': 'Lumière', 'd1': 'Détail'}
PILLS = ['p1', 'p4', 'p7', 'd1', 'p2', 'p5', 's12']
STEPS = [('Préparer', 'Démêler, puis sectionner proprement. Des raies nettes, c’est la base d’une belle tresse.'),
         ('Placer', 'Chaque mèche ajoutée au bon endroit, à la bonne tension, sans tirer sur le cuir chevelu.'),
         ('Tresser', 'Trois mèches qui se croisent, encore et encore. La régularité fait toute la différence.'),
         ('Finir', 'Pointes scellées, bijoux si tu veux. Tu repars avec des tresses qui durent.')]
TIPS = [('Arrive les cheveux lavés', 'Des cheveux propres et bien démêlés, c’est un rendez-vous plus rapide et un meilleur résultat.'),
        ('Prévois du temps', 'Une belle tresse ne se presse pas. Viens reposée, avec de quoi t’occuper.'),
        ('Envoie une photo du style', 'Une photo d’inspiration aide à confirmer la longueur, la grosseur et les mèches.'),
        ('Prends soin de tes tresses', 'Hydrate ton cuir chevelu et dors avec un foulard en satin : elles dureront plus longtemps.')]
ARR = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 8h11M9 4l4 4-4 4"/></svg>'
IGI = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>'

def ln(t):
    return re.sub(r'\*(.+?)\*', r'<em class="it">\1</em>', E(t))

def mono(name):
    w = [x for x in re.split(r'[\s\-_.]+', name) if x and x[0].isalpha() and x.lower() not in ('by', 'les', 'la', 'le', 'de', 'des', 'et', 'and', 'the', 'hair', 'tresses', 'braids')]
    return (w[0][0] if w else name[0]).upper()

def build(i, row):
    name, ig, city, first = (row + ['', '', '', ''])[:4]
    slug = slugify(name)
    h = int(hashlib.md5(slug.encode()).hexdigest(), 16); rnd = random.Random(h)
    pal = PAL[i % len(PAL)]; font = FONTS[(i * 5 + 2) % len(FONTS)]; hero = HEROES[(i * 3 + 1) % len(HEROES)]
    title = TITLES[i % len(TITLES)]
    styles = STYLES[:]; rnd.shuffle(styles); styles = styles[:6]
    gal = rnd.sample(GAL, 5); pills = rnd.sample(PILLS, 3)
    where = (' à ' + city) if city else ''
    lead = '%s réalise tes tresses%s : knotless, box braids, cornrows et plus. Un travail soigné, des tresses qui durent.' % (name, where)
    igurl = 'https://www.instagram.com/%s/' % ig
    lvo = {'ac': pal[3], 'strands': pal[6], 'cuff': pal[7], 'fx': hero[1], 'fy': hero[2], 'name': name}
    T = []; a = T.append
    a('<!DOCTYPE html>\n<html lang="fr-CA">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">')
    a('<title>%s · Tresses%s</title>' % (E(name), E(where)))
    a('<meta name="description" content="%s">\n<meta name="robots" content="noindex">' % E(lead))
    a('<meta name="theme-color" content="%s">' % pal[0])
    a('<link rel="icon" href="data:image/svg+xml,%%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 32 32\'%%3E%%3Ccircle cx=\'16\' cy=\'16\' r=\'15\' fill=\'%%23%s\'/%%3E%%3Ctext x=\'16\' y=\'22\' font-size=\'17\' text-anchor=\'middle\' font-family=\'Georgia\' font-style=\'italic\' fill=\'%%23%s\'%%3E%s%%3C/text%%3E%%3C/svg%%3E">' % (pal[0][1:], pal[3][1:], E(mono(name))))
    a('<meta property="og:title" content="%s"><meta property="og:image" content="https://lvoofficial12-glitch.github.io/Lvo/m90/img/%s.webp">' % (E(name), hero[0]))
    a('<link rel="preload" href="../m90/img/%s.webp" as="image" media="(min-width:761px)"><link rel="preload" href="../m90/img/%s-s.webp" as="image" media="(max-width:760px)">' % (hero[0], hero[0]))
    a('<link rel="stylesheet" href="../m90/style.css">')
    a('<style>:root{--bg:%s;--bg2:%s;--ink:%s;--ac:%s;--ac2:%s;--ac-ink:%s;--fd:%s;--fdw:%d;--fdt:%s;--fds:%s;--mute:color-mix(in srgb,%s 62%%,transparent);--line:color-mix(in srgb,%s 14%%,transparent)}.hero-gl{--fp:%d%% %d%%}</style>' % (pal[0], pal[1], pal[2], pal[3], pal[4], pal[5], font[0], font[1], font[2], font[3], pal[2], pal[2], hero[1] * 100, hero[2] * 100))
    a('<script>window.LVO=%s</script>\n</head>\n<body>' % json.dumps(lvo, ensure_ascii=False))
    a('<a class="skip" href="#styles">Aller au contenu</a><div class="grain" aria-hidden="true"></div>')
    a('<div class="pre" aria-hidden="true"><svg viewBox="0 0 120 120"><path d="M30 10c40 20 40 40 0 60s-40 40 0 60"/><path d="M60 10c-40 20-40 40 0 60s40 40 0 60"/><path d="M90 10c-40 30 20 50-30 60"/></svg><span>%s</span></div>' % E(name))
    a('<header class="hdr"><div class="wrap"><a class="logo" href="#top"><span class="logo-m">%s</span><span class="logo-t">%s<small>Tresses%s</small></span></a>' % (E(mono(name)), E(name), E(' · ' + city if city else '')))
    a('<nav class="nav" aria-label="Menu"><a href="#tressage">Le tressage</a><a href="#styles">Styles</a><a href="#galerie">Galerie</a><a href="#conseils">Conseils</a></nav><a class="btn btn-ac" href="#reserver">Réserver %s</a><button class="burger" aria-label="Menu" aria-expanded="false"><i></i></button></div></header>' % ARR)
    a('<nav class="sheet" aria-label="Menu cellulaire"><a href="#tressage">Le tressage</a><a href="#styles">Styles</a><a href="#galerie">Galerie</a><a href="#conseils">Conseils</a><a href="#reserver">Réserver</a><span class="eyb">@%s</span></nav>' % E(ig))
    a('<main id="top">')
    a('<section class="hero" aria-label="Accueil"><div class="hero-gl" data-src="../m90/img/%s.webp" data-srcm="../m90/img/%s-s.webp"><img class="fb" src="../m90/img/%s.webp" alt="Tresses réalisées avec soin" fetchpriority="high"></div>' % (hero[0], hero[0], hero[0]))
    a('<svg class="seal" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="58"/><defs><path id="c" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0"/></defs><text><textPath href="#c">Réservations ouvertes · %s · </textPath></text></svg>' % E(city or 'Tresses'))
    a('<div class="hero-in"><div class="wrap"><div><p class="eyb fade-up">Tresses%s</p><h1 class="disp">%s</h1></div>' % (E(' · ' + city if city else ' · sur rendez-vous'), ''.join('<span class="ln">%s</span>' % ln(x) for x in title)))
    a('<div class="hero-side fade-up"><p>%s</p><div class="cta"><a class="btn btn-ac" href="#reserver">Réserver %s</a><a class="btn btn-gh" href="#styles">Voir les styles</a></div></div></div></div></section>' % (E(lead), ARR))
    a('<div class="band" aria-hidden="true"><div class="band-in">' + ''.join('<span>%s</span><i></i>' % E(s[0]) for s in styles) + '</div></div>')
    pi = ['<span class="pill"><img src="../m90/img/%s-s.webp" alt=""></span>' % p for p in pills]
    words = "Une belle tresse, ça prend {0} du temps, des mains {1} patientes et beaucoup de {2} soin. C’est exactement ce que je t’offre.".split(' ')
    out = []
    for w in words:
        if w.startswith('{'): out.append(pi[int(w[1])])
        else: out.append('<span class="w">%s</span>' % E(w))
    a('<section class="manif" aria-label="Manifeste"><div class="wrap"><p>%s</p><span class="note">%s</span></div></section>' % (' '.join(out), E(name + (', ' + city if city else ''))))
    a('<section class="craft" id="tressage" aria-label="Le tressage"><div class="craft-in"><div class="craft-gl"></div><div class="craft-head"><div class="wrap"><span class="eyb">Le tressage</span><h2 class="disp">Trois mèches, <em class="it">un geste</em>.</h2></div></div>')
    a('<div class="steps">' + ''.join('<div class="step"><b>%02d / 04</b><h3>%s</h3><p>%s</p></div>' % (k + 1, E(s[0]), E(s[1])) for k, s in enumerate(STEPS)) + '</div>')
    a('<div class="craft-bar" aria-hidden="true"><i><b></b></i><i><b></b></i><i><b></b></i><i><b></b></i></div></div></section>')
    a('<section class="styles" id="styles" aria-label="Styles"><div class="styles-pin"><div class="wrap styles-h"><div><span class="eyb">Les styles</span><h2 class="disp">Choisis <em class="it">ton</em> style.</h2></div><span class="cnt">01 / %02d</span></div><div class="track">' % len(styles))
    for k, s in enumerate(styles):
        a('<article class="card"><div class="ph"><img src="../m90/img/%s-s.webp" alt="%s" loading="lazy"><span class="n">%02d</span></div><h3>%s</h3><p>%s</p></article>' % (s[2], E(s[0]), k + 1, E(s[0]), E(s[1])))
    a('<div class="card end"><h3 class="disp">Un autre style en tête?</h3><p>Envoie une photo d’inspiration : on regarde ensemble ce qui t’ira le mieux.</p><a class="btn btn-ac" href="%s" target="_blank" rel="noopener">M’écrire %s</a></div></div></div></section>' % (igurl, ARR))
    a('<section class="gal" id="galerie" aria-label="Galerie"><div class="wrap"><div class="gal-h rv"><div><span class="eyb">Galerie</span><h2 class="disp">Fait <em class="it">main</em>,<br>mèche par mèche.</h2></div><p>Des photos d’exemple, pour donner le ton. Sur ton vrai site, ce seront tes réalisations, directement de ton Instagram.</p></div><div class="mosaic">')
    a(''.join('<figure class="tile t%d"><img src="../m90/img/%s%s.webp" alt="%s" loading="lazy"><figcaption>%s</figcaption></figure>' % (k + 1, g, '' if k in (0, 4) else '-s', E(GCAP[g]), E(GCAP[g])) for k, g in enumerate(gal)))
    a('</div></div></section>')
    a('<section class="tips" id="conseils" aria-label="Conseils"><div class="wrap tips-grid"><h2 class="disp rv">Avant ton <em class="it">rendez-vous</em>.</h2><div>' + ''.join('<div class="tip rv"><b>%02d</b><div><h3>%s</h3><p>%s</p></div></div>' % (k + 1, E(t[0]), E(t[1])) for k, t in enumerate(TIPS)) + '</div></div></section>')
    a('<section class="book" id="reserver" aria-label="Réserver"><div class="book-bg" style="background-image:url(../m90/img/%s.webp)"></div><div class="wrap"><span class="eyb">Réserver</span><h2 class="disp">Prête pour tes <em class="it">tresses</em>?</h2><p>Écris-moi sur Instagram avec le style que tu veux. Je te réponds avec les disponibilités%s.</p><div class="cta"><a class="btn btn-ac" href="%s" target="_blank" rel="noopener">Écrire sur Instagram %s</a><a class="btn btn-gh" href="#styles">Revoir les styles</a></div><a class="ig" href="%s" target="_blank" rel="noopener">%s @%s</a></div></section>' % (gal[1] if gal[1] in ('h2', 'h6') else 'p3', E(where), igurl, ARR, igurl, IGI, E(ig)))
    a('</main>')
    words2 = name.split(' ')
    big = E(name) if len(words2) < 2 else '%s <em>%s</em>' % (E(' '.join(words2[:-1])), E(words2[-1]))
    a('<footer class="ftr"><div class="wrap"><div class="big" aria-hidden="true">%s</div><div class="row"><span>© 2026 %s%s</span><span>Site préparé par LVO, création de sites web · Sherbrooke</span></div></div></footer>' % (big, E(name), E(' · ' + city if city else '')))
    a('<div class="badge">Maquette préparée par LVO · aperçu, pas le résultat final</div>')
    a('<script src="../m90/vendor/gsap.min.js" defer></script><script src="../m90/vendor/ScrollTrigger.min.js" defer></script><script src="../m90/vendor/lenis.min.js" defer></script><script src="../m60/three.min.js" defer></script><script src="../m90/gl.js" defer></script><script src="../m90/app.js" defer></script>')
    a('</body>\n</html>\n')
    os.makedirs(os.path.join(ROOT, slug), exist_ok=True)
    open(os.path.join(ROOT, slug, 'index.html'), 'w', encoding='utf-8').write('\n'.join(T))
    return {'slug': slug, 'name': name, 'ig': ig, 'city': city, 'first': first}

if __name__ == '__main__':
    rows = [l.rstrip('\n').split('\t') for l in open(sys.argv[1], encoding='utf-8') if l.strip()]
    meta = [build(int(sys.argv[2]) + i if len(sys.argv) > 2 else i, r) for i, r in enumerate(rows)]
    json.dump(meta, open(os.path.join(os.path.dirname(os.path.abspath(sys.argv[1])), 'meta.json'), 'w'), ensure_ascii=False, indent=1)
    print(len(meta), 'pages')
