# -*- coding: utf-8 -*-
# LVO — Multi Comptoirs v3 : nouvelles sections (accueil, comptoirs, pros, liquidations, soumission).
# Ce fichier est exécuté par build.py juste avant la génération (il remplace les anciennes fonctions).

ICONS = {
    'cal': '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    'house': '<path d="M4 20V9l8-5 8 5v11M9 20v-6h6v6"/>',
    'shield': '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
    'clock': '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    'check': '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    'swatch': '<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="8" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5"/>',
    'ruler': '<path d="M3 17L17 3l4 4L7 21z"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2"/>',
    'truck': '<path d="M2 6h11v10H2zM13 10h5l3 3v3h-8"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
    'saw': '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.5"/><path d="M12 4v2M12 18v2M4 12h2M18 12h2M6.3 6.3l1.4 1.4M16.3 16.3l1.4 1.4M6.3 17.7l1.4-1.4M16.3 7.7l1.4-1.4"/>',
    'file': '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
    'store': '<path d="M3 9l2-5h14l2 5M4 9v11h16V9M3 9h18M9 20v-6h6v6"/>',
    'phone': '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    'tag': '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>',
    'fb': '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8"/>',
    'chat': '<path d="M4 5h16v11H9l-5 4z"/>',
    'spark': '<path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M6 18l3-3M15 9l3-3"/>',
    'kitchen': '<rect x="3" y="11" width="18" height="9" rx="1"/><path d="M3 15h18M8 11V5h8v6M12 7h0"/>',
    'bath': '<path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM6 12V6a2 2 0 0 1 4 0"/><path d="M7 19l-1 2M17 19l1 2"/>',
    'wash': '<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="13" r="4"/><path d="M8 6h2"/>',
    'build': '<path d="M3 21h18M5 21V8l7-5 7 5v13M9 12h6M9 16h6"/>',
    'door': '<rect x="6" y="3" width="12" height="18" rx="1"/><path d="M15 12h.01"/>',
    'helmet': '<path d="M4 16a8 8 0 0 1 16 0zM3 16h18v3H3zM12 8v4"/>',
}
def ico(k, cls='ic'):
    return f'<svg class="{cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">{ICONS[k]}</svg>'

def ticker(p, items, cls=''):
    row = ''.join(f'<span class="tk">{ico(i)}<b>{a}</b>{f"<em>{b}</em>" if b else ""}</span><i class="dia"></i>' for i, a, b in items)
    return f'<div class="ticker {cls}" aria-label="{p.t("Points forts", "Highlights")}"><div class="trk"><div class="row">{row}</div><div class="row" aria-hidden="true">{row}</div></div></div>'

def outline_marquee(words, cls=''):
    row = ''.join(f'<span>{w}</span><i>✦</i>' for w in words)
    return f'<div class="omq {cls}" aria-hidden="true"><div class="trk"><div class="row">{row}</div><div class="row">{row}</div></div></div>'

def tex_bg(k, a, small=False):
    if k == 'acrylique': return 'background:linear-gradient(135deg,#fbfaf8,#e5e1db)'
    if k == 'stratifie': return 'background:repeating-linear-gradient(90deg,#ece9e4 0 3px,#e3dfd8 3px 6px)'
    return f"background-image:url({a}tex/{k}{'-s' if small else '-m'}.jpg)"

# ===================== ACCUEIL =====================
def page_index(p):
    t = p.t; a = p.a
    hero_intro = f'''<div class="hintro" id="hintro">
  <span class="eyebrow hl">{t('Centre de coupe · Sherbrooke · depuis 2008', 'Cutting centre · Sherbrooke · since 2008')}</span>
  <h1 class="htitle"><span class="mask"><span>Multi</span></span> <span class="mask"><span><em>Comptoirs</em></span></span></h1>
  <div class="hrow"><p class="hl hsub">{t('Quartz, granit, marbre et Dekton, coupés et installés sur mesure en Estrie.', 'Quartz, granite, marble and Dekton, cut and installed to measure in the Eastern Townships.')}</p>
  <div class="hl hctas"><a class="btn" href="{p.u("soumission")}">{t("Soumission gratuite", "Free quote")} {ARROW}</a><a class="btn ghost hg" href="{p.u("comptoirs")}">{t("Voir les matériaux", "See materials")}</a></div></div>
 </div>'''
    H360 = ['calacatta', 'dekton-noir', 'granit-dore', 'quartz-sable', 'noyer', 'granit-blanc']
    LMJ = open(os.path.join(ROOT, 'k360', 'lm.json')).read() if os.path.exists(os.path.join(ROOT, 'k360', 'lm.json')) else '{}'
    FD = os.path.join(ROOT, 'k360', 'film'); FILMN = 121 if os.path.exists(os.path.join(FD, 'f000.jpg')) and False else 0  # film désactivé : on garde la 3D en direct (v11)
    FATTR = ' data-auto="1" data-vsrc="https://videos.pexels.com/video-files/15887298/15887298-hd_1920_1080_30fps.mp4"'  # héros : la 3D joue seule (aller-retour autour de l'îlot), le scroll passe à la section suivante
    FILMN = 0
    hero = f'''<section class="hero3d photo h360 hvideo" id="hero3d" data-lm='{LMJ}' data-mats="{','.join(H360)}"{FATTR}><div class="stick"><div class="hcard" id="hcard"><div class="hfall" id="hfall" style="background-image:url({a}k360/{'film/f000.jpg' if FILMN else 'poster.jpg'})"></div>
 <canvas id="hgl" aria-label="{t('Cuisine en 3D : la caméra fait le tour de l’îlot et le comptoir change de matériau', '3D kitchen: the camera circles the island and the countertop changes material')}"></canvas>
 <div class="hshade"></div>
 {hero_intro}
 <div class="hmat" id="hmat" aria-live="polite"><span class="k" id="hmatk">01 / 06</span><span class="row"><span class="sw base" id="hmats"></span><span class="v" id="hmatv"></span></span><span class="d" id="hmatd"></span></div>
 <div class="hprog pills" id="hprog">{''.join(f'<i class="pill{" base" if k is None else ""}" style="{"" if k is None else f"background-image:url({a}tex/{k}.jpg)"}"></i>' for k in H360)}</div>
 <div class="scrollhint" id="shint">{t('Défiler', 'Scroll')}<i></i></div></div>
 <div class="loader" id="loader"><div class="lin"><span class="logo"><span class="mk"><i></i><i></i><i></i><i></i></span><span class="tx"><b>MULTI COMPTOIRS</b><small>{t('Centre de coupe', 'Cutting centre')}</small></span></span><div class="lbar"><i id="lbar"></i></div><span class="lpct" id="lpct">0</span></div></div>
</div></section>'''
    tk = ticker(p, [
        ('cal', t('Depuis 2008', 'Since 2008'), t('à Sherbrooke', 'in Sherbrooke')),
        ('house', t('Membre APCHQ', 'APCHQ member'), ''),
        ('shield', t('Licence RBQ', 'RBQ licence'), '56805682'),
        ('swatch', t('+500 échantillons', '500+ samples'), t('en salle de montre', 'in the showroom')),
        ('clock', t('Ouvert jeudi et vendredi', 'Open Thursday & Friday'), t('jusqu’à 20 h', 'until 8 pm')),
        ('ruler', t('Mesure et installation', 'Measuring & installation'), ''),
        ('check', t('Soumission gratuite', 'Free quote'), ''),
        ('saw', t('Centre de coupe', 'Cutting centre'), t('sur plan', 'to plan')),
    ])
    # --- À propos : énoncé avec pastilles d'images ---
    def pill(src, cls=''):
        return f'<span class="pill {cls}" style="background-image:url({src})"></span>'
    stmt = t(
        f'Depuis 2008, on <span class="u">coupe</span> {pill(a + "img/atelier-cnc.jpg")}, on <span class="u">façonne</span> {pill(a + "tex/calacatta-m.jpg", "tx")} et on <span class="u">installe</span> {pill(a + "img/hero-ilot.jpg")} des comptoirs pour les cuisines et les salles de bain de l’Estrie.',
        f'Since 2008, we <span class="u">cut</span> {pill(a + "img/atelier-cnc.jpg")}, <span class="u">shape</span> {pill(a + "tex/calacatta-m.jpg", "tx")} and <span class="u">install</span> {pill(a + "img/hero-ilot.jpg")} countertops for kitchens and bathrooms across the Eastern Townships.')
    stats = [('500', '+', t('échantillons de couleurs', 'colour samples'), 'calacatta'), ('18', '', t('ans à Sherbrooke', 'years in Sherbrooke'), 'chene'),
             ('7', '', t('familles de comptoirs', 'countertop families'), 'granit-blanc'), ('4', '', t('gammes de portes', 'door ranges'), 'dekton-noir')]
    st = ''.join(f'<div class="scard"><div class="stx" style="background-image:url({a}tex/{k}-m.jpg)"></div><div class="n"><span data-count="{n}">0</span>{s}</div><div class="l">{l}</div></div>' for n, s, l, k in stats)
    ring = t('CENTRE DE COUPE · SHERBROOKE · DEPUIS 2008 · ', 'CUTTING CENTRE · SHERBROOKE · SINCE 2008 · ')
    about = f'''<section class="about sec" id="about"><div class="wrap">
 <div class="ahead"><span class="eyebrow" data-reveal>Multi Comptoirs</span>
  <div class="ring" aria-hidden="true"><svg viewBox="0 0 200 200"><defs><path id="rp" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0"/></defs><text><textPath href="#rp">{ring}{ring}</textPath></text></svg><span class="mk"><i></i><i></i><i></i><i></i></span></div></div>
 <p class="stmt" data-fill>{stmt}</p>
 <div class="sgrid">{st}</div>
</div></section>'''
    # --- Nos matériaux : vitrine collante ---
    mats = [
        ('calacatta', 'Quartz', t('Non poreux, couleur uniforme et zéro scellant. Le choix numéro un des cuisines d’aujourd’hui.', 'Non-porous, consistent colour, zero sealing. Today’s number-one kitchen choice.'), ['Silestone', 'Caesarstone', 'Hanstone', 'Viatera'], 'quartz'),
        ('granit-blanc', t('Granit', 'Granite'), t('Pierre naturelle polie : chaque pièce est unique. Gamme Sensa® garantie 15 ans contre les taches.', 'Polished natural stone: every piece is unique. Sensa® range with a 15-year stain warranty.'), ['Sensa®', 'Cosentino', t('Résiste à la chaleur', 'Heat resistant')], 'granit'),
        ('carrara', t('Marbre', 'Marble'), t('Le luxe intemporel du veinage naturel, pour un îlot ou une vanité qui fait tourner les têtes.', 'Timeless natural veining for an island or vanity that turns heads.'), ['Bianco Carrara', t('Pièce unique', 'One of a kind')], 'marbre'),
        ('dekton-noir', 'Dekton®', t('Surface ultra-compacte : résiste au feu, au gel et aux rayures. Même dehors, même au restaurant.', 'Ultra-compact surface: fire, frost and scratch resistant. Even outdoors, even in restaurants.'), [t('Intérieur / extérieur', 'Indoor / outdoor'), t('Commercial', 'Commercial')], 'dekton'),
        ('chene', t('Bois', 'Wood'), t('Six essences, brut, huilé ou verni. Se jumelle au quartz ou au granit. Distributeur Slabica.', 'Six species, raw, oiled or varnished. Pairs with quartz or granite. Slabica dealer.'), [t('Érable', 'Maple'), t('Noyer', 'Walnut'), t('Merisier', 'Birch'), t('Caryer', 'Hickory')], 'bois'),
        ('acrylique', t('Acrylique', 'Acrylic'), t('Surface solide sans joints apparents, antibactérienne : idéale en milieu de santé et en restauration.', 'Seamless, antibacterial solid surface: ideal for healthcare and food service.'), [t('Réparable', 'Repairable'), t('Sans entretien', 'Low upkeep')], 'acrylique'),
        ('stratifie', t('Stratifié', 'Laminate'), t('Moulé ou plaqué carré, bordure acrylique ou bois. Imite le marbre, le granit, le ciment.', 'Post-formed or square-edged with acrylic or wood edging. Mimics marble, granite or concrete.'), ['Prémoulé', t('Économique', 'Budget-friendly')], 'stratifie'),
    ]
    layers = ''.join(f'<div class="mlayer{" on" if i == 0 else ""}" data-i="{i}"><div class="mimg" style="{tex_bg(k, a).replace("-m.jpg", ".jpg")}"></div></div>' for i, (k, n, d, tags, anc) in enumerate(mats))
    items = ''.join(f'''<article class="mitem{" on" if i == 0 else ""}" data-i="{i}"><span class="mn">0{i + 1}</span><h3>{n}</h3><p>{d}</p><ul>{"".join(f"<li>{x}</li>" for x in tags)}</ul><a class="link" href="{p.u("comptoirs")}#{anc}">{t("Voir la fiche", "See details")} {ARROW}</a></article>''' for i, (k, n, d, tags, anc) in enumerate(mats))
    dots = ''.join(f'<i{" class=on" if i == 0 else ""}></i>' for i in range(len(mats)))
    matsec = f'''<section class="matx" id="mats"><div class="wrap">
 <div class="mxhead"><span class="eyebrow" data-reveal>{t('Nos matériaux', 'Our materials')}</span><h2 data-split>{t('Sept familles, <em>une seule adresse.</em>', 'Seven families, <em>one address.</em>')}</h2></div>
 <div class="mxgrid">
  <div class="mxstick"><div class="mxslab">{layers}<div class="mxname" id="mxname">Quartz</div><div class="mxdots" id="mxdots">{dots}</div><div class="mxglint"></div></div></div>
  <div class="mxlist">{items}<a class="btn ghost" href="{p.u('comptoirs')}" style="margin-top:20px">{t('Essayer dans le visualiseur 3D', 'Try them in the 3D visualizer')} {ARROW}</a></div>
 </div>
</div></section>'''
    # --- Comment ça marche : cartes empilées ---
    proc = [
        ('hero-ilot', t('Consultation', 'Consultation'), t('On écoute votre projet, vos goûts et votre budget, en personne ou au téléphone. Vous repartez avec des pistes claires.', 'We listen to your project, taste and budget, in person or by phone. You leave with clear options.'), [t('Gratuit', 'Free'), t('En salle de montre ou au téléphone', 'In the showroom or by phone')]),
        ('echantillons', t('Choix en salle de montre', 'Showroom selection'), t('Plus de 500 échantillons à toucher et à comparer côte à côte, avec des conseillers qui connaissent chaque matériau.', '500+ samples to touch and compare side by side, with advisors who know every material.'), [t('+500 échantillons', '500+ samples'), t('Ouvert jusqu’à 20 h jeu. et ven.', 'Open until 8 pm Thu & Fri')]),
        ('atelier-dalles', t('Prise de mesure et coupe', 'Measuring & cutting'), t('Nos techniciens mesurent sur place, puis votre comptoir est coupé et façonné dans notre centre de coupe.', 'Our technicians measure on site, then your countertop is cut and shaped in our cutting centre.'), [t('Mesure sur place', 'On-site measuring'), t('Coupe au millimètre', 'Precision cutting')]),
        ('cuisine-luxe', t('Installation', 'Installation'), t('Notre équipe installe votre comptoir, découpe d’évier comprise. Vous n’avez qu’à en profiter.', 'Our team installs your countertop, sink cut-out included. All you do is enjoy it.'), [t('Par notre équipe', 'By our team'), t('Évier et robinet', 'Sink & faucet')]),
    ]
    cards = ''.join(f'''<div class="pcard" style="--i:{i}"><div class="pin"><div class="pph"><img src="{a}img/{im}.jpg" alt="" loading="lazy"></div>
  <div class="ptx"><span class="pnum">0{i + 1}</span><h3>{h}</h3><p>{d}</p><div class="pills">{"".join(f"<span>{x}</span>" for x in tags)}</div></div></div></div>''' for i, (im, h, d, tags) in enumerate(proc))
    process = f'''<section class="howsec sec" id="process"><div class="wrap">
 <div class="hwhead"><div><span class="eyebrow" data-reveal>{t('Comment ça marche', 'How it works')}</span><h2 data-split style="margin-top:18px">{t('De l’idée à la pose, <em>en quatre étapes.</em>', 'From idea to install, <em>in four steps.</em>')}</h2></div>
 <p class="lead" data-reveal>{t('Un seul interlocuteur du début à la fin : on s’occupe du choix, de la mesure, de la coupe et de l’installation.', 'One point of contact from start to finish: we handle selection, measuring, cutting and installation.')}</p></div>
 <div class="pstack">{cards}</div>
</div></section>'''
    # --- Réalisations : colonnes en parallaxe ---
    picks = REAL[:12]
    cols = [[], [], []]
    for i, r in enumerate(picks): cols[i % 3].append(r)
    asp = ['4/5', '1/1', '4/3', '3/4']
    def rcard(r, j):
        f, th, tf, te, c, lf, le = r
        return f'<a class="rcard" href="{p.u("realisations")}" data-cursor="{t("Voir", "View")}" style="aspect-ratio:{asp[j % 4]}">{img(f, t(tf, te), 900)}<span class="cap"><small>{t(lf, le)}</small>{t(tf, te)}</span></a>'
    colhtml = ''.join(f'<div class="rcol" data-speed="{s}">{"".join(rcard(r, j + ci) for j, r in enumerate(col))}</div>' for ci, (col, s) in enumerate(zip(cols, [-12, 10, -18])))
    real = f'''<section class="rsec sec" id="real"><div class="wrap rgrid2">
 <div class="rintro"><span class="eyebrow" data-reveal>{t('Réalisations', 'Projects')}</span><h2 data-split style="margin:18px 0 22px">{t('Des cuisines <em>bien de chez nous.</em>', 'Kitchens <em>made right here.</em>')}</h2>
  <p class="lead" data-reveal>{t('Quartz, granit, bois, Dekton, salles de bain : un aperçu de projets réalisés pour nos clients de l’Estrie.', 'Quartz, granite, wood, Dekton, bathrooms: a glimpse of projects for our Eastern Townships clients.')}</p>
  <a class="btn" data-reveal href="{p.u('realisations')}">{t('Toutes les réalisations', 'All projects')} {ARROW}</a></div>
 <div class="rcols">{colhtml}</div>
</div></section>'''
    # --- Pros ---
    feats = [('saw', t('Centre de coupe sur plan', 'Cut-to-plan centre'), t('Envoyez votre plan, on coupe au millimètre.', 'Send your plan, we cut to the millimetre.')),
             ('build', t('Fabricants d’armoires', 'Cabinet makers'), t('Comptoirs Prémoulé, portes et quincaillerie en volume.', 'Prémoulé tops, doors and hardware in volume.')),
             ('store', t('Centres de rénovation', 'Renovation centres'), t('Un fournisseur local fiable pour la région.', 'A reliable local supplier for the region.')),
             ('truck', t('Ramassage en semaine', 'Weekday pick-up'), t('Lun. – jeu. 8 h – 16 h, ven. 8 h – 11 h.', 'Mon – Thu 8 am – 4 pm, Fri 8 – 11 am.'))]
    fl = ''.join(f'<li data-reveal>{ico(i)}<div><b>{h}</b><span>{d}</span></div></li>' for i, h, d in feats)
    pros = f'''<section class="prohome dark" id="pros"><div class="wrap phgrid">
 <div class="phimg"><img src="{a}img/atelier-cnc.jpg" alt="{t('Machine de coupe à commande numérique', 'CNC cutting machine')}" loading="lazy" data-par><span class="phchip"><i class="live"></i>{t('Centre de coupe · Sherbrooke', 'Cutting centre · Sherbrooke')}</span></div>
 <div class="phtx"><span class="eyebrow" data-reveal>{t('Pour les pros', 'For the trade')}</span><h2 data-split style="margin:18px 0 22px">{t('Le partenaire <em>des pros</em> de l’Estrie.', 'The Townships’ <em>trade</em> partner.')}</h2>
  <p class="lead" data-reveal>{t('Entrepreneurs, revendeurs et fabricants d’armoires : coupe sur plan, prix pros et un service qui suit le rythme de vos chantiers.', 'Contractors, dealers and cabinet makers: cut-to-plan, trade pricing and service that keeps up with your job sites.')}</p>
  <ul class="phfeat">{fl}</ul>
  <div class="ctas" data-reveal style="display:flex;gap:12px;flex-wrap:wrap"><a class="btn" href="{p.u('pros')}">{t('Espace pros', 'Trade services')} {ARROW}</a><a class="btn ghost" href="{p.u('pros')}#compte">{t('Ouvrir un compte pro', 'Open a trade account')}</a></div></div>
</div>{outline_marquee([t('Entrepreneurs', 'Contractors'), t('Revendeurs', 'Dealers'), t('Fabricants d’armoires', 'Cabinet makers'), t('Centres de rénovation', 'Renovation centres'), t('Designers', 'Designers')], 'onDark')}</section>'''
    brands = ['<span class="u">Prémoulé</span>', '<span>Silestone</span>', '<span class="s">Caesarstone</span>', '<span class="u">Dekton</span>', '<span>Hanstone</span>', '<span class="s">Viatera</span>', '<span>Vicostone</span>', '<span class="u">Technistone</span>', '<span class="s">Quantra</span>', '<span>Richelieu</span>', '<span class="u">Blanco</span>', '<span class="s">Slabica</span>', '<span>Cosentino</span>']
    br = ''.join(brands)
    revs = [
        (t('Service impeccable du début à la fin. Le quartz est encore plus beau que l’échantillon.', 'Flawless service from start to finish. The quartz looks even better than the sample.'), 'M. L.', t('Cuisine · Fleurimont', 'Kitchen · Fleurimont')),
        (t('Conseils honnêtes en salle de montre et installation rapide. On recommande sans hésiter.', 'Honest advice in the showroom and a fast install. We recommend them without hesitation.'), 'S. B.', t('Salle de bain · Rock Forest', 'Bathroom · Rock Forest')),
        (t('Comme entrepreneur, je fais couper toutes mes pièces ici. Fiable et précis, à chaque fois.', 'As a contractor, I get all my tops cut here. Reliable and precise, every time.'), 'J.-F. R.', t('Entrepreneur · Magog', 'Contractor · Magog')),
        (t('Notre îlot en cascade est la pièce maîtresse de la maison. Les joints sont invisibles.', 'Our waterfall island is the centrepiece of the house. The seams are invisible.'), 'C. D.', t('Îlot · Lennoxville', 'Island · Lennoxville')),
        (t('On a pu voir les dalles en vrai le jeudi soir, après le travail. Super pratique.', 'We saw the slabs in person on a Thursday evening after work. So convenient.'), 'É. T.', t('Cuisine · Sherbrooke', 'Kitchen · Sherbrooke')),
        (t('Prise de mesure précise et équipe d’installation très propre. Rien à redire.', 'Precise measuring and a very tidy install crew. Nothing to fault.'), 'P. G.', t('Comptoir · Magog', 'Countertop · Magog')),
        (t('Le comptoir de bois pour notre café est magnifique et tient très bien le coup.', 'The wood counter for our café is gorgeous and holding up very well.'), 'A. M.', t('Commercial · Sherbrooke', 'Commercial · Sherbrooke')),
        (t('Belle trouvaille dans les liquidations pour notre vanité. Excellent rapport qualité-prix.', 'Great clearance find for our vanity. Excellent value.'), 'N. R.', t('Salle de bain · Ascot', 'Bathroom · Ascot')),
        (t('Ils nous ont aidés à agencer les portes et le comptoir. Le résultat est parfait.', 'They helped us match the doors and counter. The result is perfect.'), 'L. P.', t('Rénovation · Fleurimont', 'Renovation · Fleurimont')),
        (t('Réponse rapide à ma demande de soumission, prix clair, aucune surprise.', 'Quick reply to my quote request, clear price, no surprises.'), 'K. B.', t('Cuisine · Orford', 'Kitchen · Orford')),
    ]
    def rv(q, w, d): return f'<div class="rev2"><div class="st">★★★★★</div><q>{q}</q><div class="who"><i>{w[0]}</i><span><b>{w}</b>{d}</span></div></div>'
    r1 = ''.join(rv(*r) for r in revs[:5]); r2 = ''.join(rv(*r) for r in revs[5:])
    reviews = f'''<section class="revsec sec"><div class="wrap rvhead"><div><span class="eyebrow" data-reveal>{t('Avis clients', 'Reviews')}</span><h2 data-split style="margin-top:18px">{t('Ce qu’on dit <em>de nous.</em>', 'What people <em>say.</em>')}</h2></div>
 <div class="rvscore" data-reveal><b>5,0</b><span class="st">★★★★★</span><small>{t('Avis d’exemple : vos vrais avis Google et Facebook s’afficheront ici.', 'Sample reviews: your real Google and Facebook reviews will appear here.')}</small></div></div>
 <div class="rvmq"><div class="trk l"><div class="row">{r1}</div><div class="row" aria-hidden="true">{r1}</div></div></div>
 <div class="rvmq"><div class="trk r"><div class="row">{r2}</div><div class="row" aria-hidden="true">{r2}</div></div></div>
</section>'''
    # ======== v4 : versions retravaillées ========
    rib = [('calacatta', t('Quartz Calacatta', 'Calacatta quartz')), ('granit-blanc', t('Granit', 'Granite')), ('carrara', t('Marbre Carrara', 'Carrara marble')),
           ('dekton-noir', 'Dekton'), ('chene', t('Bois massif', 'Solid wood')), ('statuario', t('Quartz Statuario', 'Statuario quartz')), ('granit-dore', t('Granit doré', 'Golden granite')),
           ('noyer', t('Noyer', 'Walnut')), ('quartz-sable', t('Quartz sable', 'Sand quartz')), ('dekton-beton', t('Dekton béton', 'Concrete Dekton'))]
    rrow = ''.join(f'<span class="rbi"><i style="background-image:url({a}tex/{k}-s.jpg)"></i>{n}</span>' for k, n in rib)
    tk = f'''<div class="ribbon" aria-label="{t('Matériaux offerts', 'Materials we offer')}"><div class="rbl">{t('En salle de montre', 'In our showroom')}</div><div class="rbm"><div class="trk"><div class="row">{rrow}</div><div class="row" aria-hidden="true">{rrow}</div></div></div></div>'''
    proc2 = [
        ('hero-ilot', t('Consultation', 'Consultation'), t('On écoute votre projet, vos goûts et votre budget.', 'We listen to your project, taste and budget.')),
        ('echantillons', t('Choix en salle de montre', 'Showroom selection'), t('Plus de 500 échantillons à toucher et comparer.', '500+ samples to touch and compare.')),
        ('atelier-dalles', t('Mesure et coupe', 'Measuring & cutting'), t('Mesure sur place, coupe dans notre centre.', 'On-site measuring, cut in our centre.')),
        ('cuisine-luxe', t('Installation', 'Installation'), t('Pose par notre équipe, évier compris.', 'Installed by our team, sink included.')),
    ]
    pc = ''.join(f'''<article class="hstep" data-reveal><div class="hsimg"><img src="{a}img/{im}.jpg" alt="" loading="lazy"><span class="hsn">0{i + 1}</span></div>
  <h3>{h}</h3><p>{d}</p></article>''' for i, (im, h, d) in enumerate(proc2))
    process = f'''<section class="howsec sec" id="process"><div class="wrap">
 <div class="hwhead"><div><span class="eyebrow" data-reveal>{t('Comment ça marche', 'How it works')}</span><h2 data-split style="margin-top:18px">{t('De l’idée à la pose, <em>en quatre étapes.</em>', 'From idea to install, <em>in four steps.</em>')}</h2></div>
 <a class="btn ghost" data-reveal href="{p.u('soumission')}">{t('Commencer ma soumission', 'Start my quote')} {ARROW}</a></div>
 <div class="hline"><i id="hline"></i></div>
 <div class="hsteps">{pc}</div>
</div></section>'''
    bento = [REAL[6], REAL[1], REAL[5], REAL[7], REAL[4], REAL[8], REAL[0], REAL[2]]
    bcls = ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'b8']
    bt = ''.join(f'<a class="bitem {c}" href="{p.u("realisations")}" data-cursor="{t("Voir", "View")}">{img(r[0], t(r[2], r[3]), 1600)}<span class="bcap">{t(r[2], r[3])}</span></a>' for c, r in zip(bcls, bento))
    bento = [REAL[6], REAL[1], REAL[5], REAL[7], REAL[4], REAL[8], REAL[0], REAL[2]]
    bt = ''.join(f'<a class="bitem {c}" href="{p.u("realisations")}" data-cursor="{t("Voir", "View")}">{img(r[0], t(r[2], r[3]), 2000)}<span class="bcap">{t(r[2], r[3])}</span></a>' for c, r in zip(bcls, bento))
    real = f'''<section class="rsec2 sec" id="real"><div class="wrap">
 <div class="hwhead"><div><span class="eyebrow" data-reveal>{t('Réalisations', 'Projects')}</span><h2 data-split style="margin-top:18px">{t('Nos <em>réalisations.</em>', 'Our <em>projects.</em>')}</h2></div>
 <a class="btn ghost" data-reveal href="{p.u('realisations')}">{t('Tout voir', 'See all')} {ARROW}</a></div></div>
 <div class="bento full">{bt}</div>
</section>'''
    feats2 = [(t('Coupe sur plan', 'Cut to plan'), t('Envoyez votre plan, on coupe au millimètre.', 'Send your plan, we cut to the millimetre.')),
              (t('Tous les matériaux', 'Every material'), t('Stratifié Prémoulé, quartz, granit, Dekton, bois.', 'Prémoulé laminate, quartz, granite, Dekton, wood.')),
              (t('Portes et quincaillerie', 'Doors & hardware'), t('En volume pour les fabricants d’armoires.', 'In volume for cabinet makers.')),
              (t('Ramassage en semaine', 'Weekday pick-up'), t('Lun. – jeu. 8 h – 16 h, ven. 8 h – 11 h.', 'Mon – Thu 8 am – 4 pm, Fri 8 – 11 am.'))]
    fl2 = ''.join(f'<li data-reveal><span class="fn">0{i + 1}</span><b>{h}</b><span class="fd">{d}</span></li>' for i, (h, d) in enumerate(feats2))
    cols3 = ''.join(f'<li><i class="ln"></i><span class="n">0{i + 1}</span><b>{h}</b><p>{d}</p></li>' for i, (h, d) in enumerate(feats2))
    pros = f'''<section class="prohome3 dark" id="pros"><div class="wrap ph3head">
 <div><span class="eyebrow" data-reveal>{t('Pour les pros', 'For the trade')}</span><h2 data-split style="margin-top:18px">{t('Le partenaire <em>des pros</em> de l’Estrie.', 'The Townships’ <em>trade</em> partner.')}</h2></div>
 <div class="ph3intro"><p class="lead" data-reveal>{t('Entrepreneurs, revendeurs et fabricants d’armoires : un fournisseur local qui coupe sur plan et suit le rythme de vos chantiers.', 'Contractors, dealers and cabinet makers: a local supplier that cuts to plan and keeps up with your job sites.')}</p>
  <div class="ctas" data-reveal><a class="btn light" href="{p.u('pros')}">{t('Espace pros', 'Trade services')} {ARROW}</a><a class="btn ghost" href="{p.u('pros')}#compte">{t('Ouvrir un compte pro', 'Open a trade account')}</a></div></div>
</div>
<div class="ph3stage"><div class="ph3frame"><img src="{a}img/atelier-cnc.jpg" alt="{t('Machine de coupe à commande numérique', 'CNC cutting machine')}" loading="lazy"></div>
 <span class="phchip"><i class="live"></i>{t('Centre de coupe · Sherbrooke', 'Cutting centre · Sherbrooke')}</span>
 <div class="ph3float"><img src="{a}img/atelier-dalles.jpg" alt="{t('Dalles de pierre en entrepôt', 'Stone slabs in the warehouse')}" loading="lazy"></div></div>
<div class="wrap"><ol class="ph3cols">{cols3}</ol></div>
{outline_marquee([t('Entrepreneurs', 'Contractors'), t('Revendeurs', 'Dealers'), t('Fabricants d’armoires', 'Cabinet makers'), t('Centres de rénovation', 'Renovation centres'), t('Designers', 'Designers')], 'onDark')}</section>'''
    cols = ['#1f4f8f', '#7a5c3e', '#3d5a4a', '#8a3f3f', '#4a4f7a', '#6b6258', '#2f6c7a', '#7a6a2f', '#5a3d6b', '#3f6b52']
    def rv3(k, q, w, d): return f'''<figure class="rev3"><svg class="qm" viewBox="0 0 40 30"><path d="M0 30V17Q0 5 12 0l2 4Q7 8 7 15h7v15zm22 0V17q0-12 12-17l2 4q-7 4-7 11h7v15z"/></svg>
  <div class="st">★★★★★</div><blockquote>{q}</blockquote><figcaption><i style="background:{cols[k % len(cols)]}">{w[0]}</i><span><b>{w}</b>{d}</span></figcaption></figure>'''
    r1 = ''.join(rv3(k, *r) for k, r in enumerate(revs[:5])); r2 = ''.join(rv3(k + 5, *r) for k, r in enumerate(revs[5:]))
    reviews = f'''<section class="revsec2 sec"><div class="wrap rv2head">
 <div><span class="eyebrow" data-reveal>{t('Avis clients', 'Reviews')}</span><h2 data-split style="margin-top:18px">{t('Ils nous ont <em>fait confiance.</em>', 'They <em>trusted us.</em>')}</h2></div>
 <div class="rvcard" data-reveal><div class="rvn">5,0</div><div><div class="st">★★★★★</div><span>{t('Note moyenne de nos clients', 'Average client rating')}</span></div></div>
</div>
 <div class="rvmq"><div class="trk l"><div class="row">{r1}</div><div class="row" aria-hidden="true">{r1}</div></div></div>
 <div class="rvmq"><div class="trk r"><div class="row">{r2}</div><div class="row" aria-hidden="true">{r2}</div></div></div>
 <div class="wrap"><span class="note-ex">{t('Avis d’exemple : vos vrais avis Google et Facebook s’afficheront ici.', 'Sample reviews: your real Google and Facebook reviews will appear here.')}</span></div>
</section>'''
    # ======== v5 ========
    creds = [('cal', t('Depuis 2008', 'Since 2008'), t('Entreprise sherbrookoise', 'Sherbrooke-owned business')),
             ('shield', t('Licence RBQ', 'RBQ licence'), '56805682'),
             ('house', t('Membre APCHQ', 'APCHQ member'), t('Association des professionnels de la construction', 'Quebec home builders association')),
             ('swatch', t('+500 échantillons', '500+ samples'), t('En salle de montre', 'In the showroom')),
             ('clock', t('Ouvert le soir', 'Open evenings'), t('Jeudi et vendredi jusqu’à 20 h', 'Thursday & Friday until 8 pm')),
             ('ruler', t('Mesure et installation', 'Measuring & installation'), t('Par notre équipe', 'By our team')),
             ('saw', t('Centre de coupe', 'Cutting centre'), t('Coupe sur plan', 'Cut to plan')),
             ('check', t('Soumission gratuite', 'Free quote'), t('Sans engagement', 'No obligation'))]
    cr = ''.join(f'<div class="cred">{ico(i)}<div><b>{h}</b><span>{d}</span></div></div>' for i, h, d in creds)
    about = f'''<section class="about sec" id="about"><div class="wrap">
 <div class="ahead"><span class="eyebrow" data-reveal>Multi Comptoirs</span>
  <div class="ring" aria-hidden="true"><svg viewBox="0 0 200 200"><defs><path id="rp" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0"/></defs><text><textPath href="#rp">{ring}{ring}</textPath></text></svg><span class="mk"><i></i><i></i><i></i><i></i></span></div></div>
 <p class="stmt" data-fill>{stmt}</p>
 <div class="facts"><div class="fact"><small>{t('Licence RBQ', 'RBQ licence')}</small><b data-type>56805682</b><span>{t('Entrepreneur licencié au Québec', 'Licensed Quebec contractor')}</span></div><div class="fact"><small>{t('Membre de', 'Member of')}</small><b data-type>APCHQ</b><span>{t('Association des professionnels de la construction et de l’habitation', 'Quebec home builders association')}</span></div><div class="fact"><small>{t('En affaires depuis', 'In business since')}</small><b data-type>2008</b><span>{t('Une entreprise d’ici, à Sherbrooke', 'A local Sherbrooke business')}</span></div><div class="fact"><small>{t('Fabriqué', 'Made')}</small><b data-type>{t('Ici', 'Here')}</b><span>{t('Coupe et finition dans notre atelier du boul. Industriel', 'Cut and finished in our Boul. Industriel shop')}</span></div></div>
 <p class="factline">{t('Mesure et installation par notre équipe', 'Measuring & installation by our team')}<i></i>{t('Centre de coupe sur plan', 'Cut-to-plan centre')}<i></i>{t('Ouvert jeudi et vendredi jusqu’à 20 h', 'Open Thursday & Friday until 8 pm')}<i></i>{t('Soumission gratuite, sans engagement', 'Free quote, no obligation')}</p>
 <div class="sgrid">{st}</div>
</div></section>'''
    cards5 = ''.join(f'''<div class="pcard5" style="--i:{i}"><div class="pin5">
  <div class="p5tx"><div class="p5top"><span class="p5n">0{i + 1}</span><span class="p5of">/ 04</span></div><h3>{h}</h3><p>{d}</p><div class="pills">{"".join(f"<span>{x}</span>" for x in tags)}</div></div>
  <div class="p5ph"><img src="{a}img/{im}.jpg" alt="" loading="lazy"></div></div></div>''' for i, (im, h, d, tags) in enumerate(proc))
    process = f'''<section class="how5 sec" id="process"><div class="wrap">
 <div class="hwhead"><div><span class="eyebrow" data-reveal>{t('Comment ça marche', 'How it works')}</span><h2 data-split style="margin-top:18px">{t('De l’idée à la pose, <em>en quatre étapes.</em>', 'From idea to install, <em>in four steps.</em>')}</h2></div>
 <a class="btn ghost" data-reveal href="{p.u('soumission')}">{t('Commencer ma soumission', 'Start my quote')} {ARROW}</a></div>
 <div class="pstack5">{cards5}</div>
</div></section>'''
    spot = ''.join(f'<figure class="spq{" on" if k == 0 else ""}"><blockquote>« {q} »</blockquote><figcaption><b>{w}</b> · {d}</figcaption></figure>' for k, (q, w, d) in enumerate(revs[:6]))
    def rw(k, q, w, d): return f'<figure class="rw"><div class="st">★★★★★</div><blockquote>{q}</blockquote><figcaption><i style="background:{cols[k % len(cols)]}">{w[0]}</i><span><b>{w}</b>{d}</span></figcaption></figure>'
    allr = [rw(k, *r) for k, r in enumerate(revs)]
    groups = [allr[0::3] + allr[1:2], allr[1::3] + allr[0:1], allr[2::3] + allr[3:4]]
    wall = ''.join(f'<div class="wcol {"dn" if i == 1 else "up"}" style="--d:{[62, 74, 56][i]}s"><div class="wtrk">{"".join(g)}{"".join(g)}</div></div>' for i, g in enumerate(groups))
    reviews = f'''<section class="rev6 dark" id="avis"><div class="wrap r6grid">
 <div class="r6side"><span class="eyebrow" data-reveal>{t('Avis clients', 'Reviews')}</span><h2 data-split style="margin:18px 0 34px">{t('Ils nous ont <em>fait confiance.</em>', 'They <em>trusted us.</em>')}</h2>
  <div class="r6score" data-reveal><b>5,0</b><div><span class="st">★★★★★</span><span>{t('Note moyenne de nos clients', 'Average client rating')}</span></div></div>
  <span class="note-ex" data-reveal>{t('Avis d’exemple : vos vrais avis Google et Facebook s’afficheront ici.', 'Sample reviews: your real Google and Facebook reviews will appear here.')}</span></div>
 <div class="r6wall" aria-label="{t('Avis de clients', 'Client reviews')}">{wall}</div>
</div></section>'''
    showroom = f'''<section class="sec" style="padding-top:40px"><div class="wrap split">
 <div class="media" data-reveal><img src="{a}img/hero-ilot.jpg" alt="{t('Îlot de cuisine moderne au comptoir blanc', 'Modern kitchen island with white countertop')}" data-par><span class="tag">{t('Salle de montre · 4035, boul. Industriel', 'Showroom · 4035 boul. Industriel')}</span></div>
 <div><span class="eyebrow" data-reveal>{t('Salle de montre', 'Showroom')}</span><h2 data-split style="margin:18px 0 22px">{t('Ouverte au public, <em>même le soir.</em>', 'Open to the public, <em>even evenings.</em>')}</h2>
 <p class="lead" data-reveal>{t('Venez voir les dalles en vrai, comparer les couleurs côte à côte et repartir avec une idée claire de votre projet.', 'See the slabs in person, compare colours side by side and leave with a clear plan for your project.')}</p>
 <div data-reveal>{hours(p)}</div>
 <div data-reveal style="display:flex;gap:12px;flex-wrap:wrap"><a class="btn" href="{MAPL}" target="_blank" rel="noopener">{t('Itinéraire', 'Directions')} {ARROW}</a><a class="btn ghost" href="{TELH}">{TEL}</a></div></div>
</div></section>'''
    body = hero + tk + about + matsec + process + real + pros + f'<div class="brands dk" aria-label="{t("Marques offertes", "Brands we carry")}"><span class="bl">{t("Les marques qu’on fournit", "Brands we supply")}</span><div class="bvp"><div class="row">{br}</div><div class="row" aria-hidden="true">{br}</div></div></div>' + reviews + showroom + cta(p)
    js = '' if FILMN else f'<script src="{a}hero360.min.js?v={V}" defer></script>\n'
    return doc(p, 'index', t('Multi Comptoirs · Comptoirs de quartz, granit et Dekton à Sherbrooke', 'Multi Comptoirs · Quartz, granite & Dekton countertops in Sherbrooke'),
               t('Centre de coupe et salle de montre à Sherbrooke depuis 2008 : comptoirs de quartz, granit, marbre, Dekton, bois et stratifié, portes d’armoires et quincaillerie. Soumission gratuite.', 'Cutting centre and showroom in Sherbrooke since 2008: quartz, granite, marble, Dekton, wood and laminate countertops, cabinet doors and hardware. Free quote.'), body, js)

# ===================== COMPTOIRS : visualiseur en premier =====================
_old_comptoirs = page_comptoirs
def page_comptoirs(p):
    html_ = _old_comptoirs(p)
    t = p.t
    # retire l'en-tête de page et place le visualiseur en tête, en plein écran
    s = html_.index('<section class="phero">'); e = html_.index('<section class="sec-sm" id="visualiseur">')
    html_ = html_[:s] + html_[e:]
    html_ = html_.replace('<section class="sec-sm" id="visualiseur"><div class="wrap">', '<section class="vizfirst" id="visualiseur"><div class="wrap">', 1)
    old_head_start = html_.index('<span class="eyebrow" data-reveal>' + t('Visualiseur 3D', '3D visualizer'))
    old_head_end = html_.index('<div class="viz" data-reveal>')
    head = f'''<div class="vfhead"><div><div class="crumbs"><a href="{p.u('index')}">{t('Accueil', 'Home')}</a> / {t('Comptoirs', 'Countertops')}</div>
  <h1 data-split>{t('Visualiseur <em>3D</em>', '3D <em>visualizer</em>')}</h1></div>
  <p class="lead">{t('Choisissez le comptoir, les portes et les poignées, puis faites pivoter la cuisine. Votre combinaison suit dans la demande de soumission.', 'Choose the countertop, doors and pulls, then rotate the kitchen. Your combination carries over to your quote request.')}</p></div>
 '''
    html_ = html_[:old_head_start] + head + html_[old_head_end:]
    html_ = html_.replace('<div class="viz" data-reveal>', '<div class="viz">', 1)
    return html_

# ===================== PROS =====================
def page_pros(p):
    t = p.t; a = p.a
    hero = f'''<section class="prohero dark"><div class="phbg"><img src="{a}img/atelier-cnc.jpg" alt=""></div><div class="phshade"></div>
 <div class="wrap phin"><div class="crumbs" data-reveal><a href="{p.u('index')}">{t('Accueil', 'Home')}</a> / Pros</div>
  <span class="eyebrow" data-reveal style="margin-top:28px">{t('Espace pros', 'Trade services')}</span>
  <h1 data-split>{t('Le centre de coupe <em>des pros.</em>', 'The pros’ <em>cutting centre.</em>')}</h1>
  <p class="lead" data-reveal>{t('Entrepreneurs, revendeurs, fabricants d’armoires et centres de rénovation : un partenaire local, précis et fiable depuis 2008.', 'Contractors, dealers, cabinet makers and renovation centres: a precise, reliable local partner since 2008.')}</p>
  <div class="ctas" data-reveal><a class="btn light" href="#compte">{t('Ouvrir un compte pro', 'Open a trade account')} {ARROW}</a><a class="btn ghost" href="mailto:{MAIL}?subject={t('Plan%20%C3%A0%20soumissionner', 'Plan%20to%20quote')}">{t('Envoyer un plan', 'Send a plan')}</a></div>
  <div class="phstats" data-reveal><div><b>2008</b><span>{t('au service des pros', 'serving the trade')}</span></div><div><b>{t('Sur plan', 'To plan')}</b><span>{t('coupe au millimètre', 'precision cutting')}</span></div><div><b>{t('Lun. – ven.', 'Mon – Fri')}</b><span>{t('ramassage en semaine', 'weekday pick-up')}</span></div></div>
 </div></section>'''
    mq = outline_marquee([t('Entrepreneurs', 'Contractors'), t('Revendeurs', 'Dealers'), t('Fabricants d’armoires', 'Cabinet makers'), t('Centres de rénovation', 'Renovation centres'), t('Designers', 'Designers')])
    why = [('saw', t('Coupe sur plan', 'Cut to plan'), t('Envoyez vos plans : comptoirs coupés, chants finis, découpes d’évier et de plaque faites chez nous.', 'Send your plans: tops cut, edges finished, sink and cooktop cut-outs done in-house.')),
           ('swatch', t('Tous les matériaux', 'Every material'), t('Stratifié Prémoulé, quartz, granit, Dekton, acrylique, bois : un seul fournisseur pour tout le chantier.', 'Prémoulé laminate, quartz, granite, Dekton, acrylic, wood: one supplier for the whole job.')),
           ('door', t('Portes et quincaillerie', 'Doors & hardware'), t('Portes thermoplastiques, polyester et bois, quincaillerie Richelieu, éviers Blanco, en volume.', 'Thermofoil, polyester and wood doors, Richelieu hardware, Blanco sinks, in volume.')),
           ('helmet', t('Au rythme du chantier', 'On your schedule'), t('Ramassage en semaine ou installation par notre équipe, selon vos besoins.', 'Weekday pick-up or installation by our team, as you need.'))]
    wy = ''.join(f'<div class="wcard" data-reveal>{ico(i)}<span class="wn">0{k + 1}</span><h3>{h}</h3><p>{d}</p></div>' for k, (i, h, d) in enumerate(why))
    steps = [('file', t('Envoyez votre plan', 'Send your plan'), t('Plan de commande, mesures, chants et découpes. Par courriel ou en salle de montre.', 'Order form, measurements, edges and cut-outs. By email or in the showroom.')),
             ('saw', t('On coupe et on façonne', 'We cut and shape'), t('Votre commande passe dans notre centre de coupe. On vous confirme le délai avec la soumission.', 'Your order goes through our cutting centre. We confirm timing with your quote.')),
             ('truck', t('Ramassage ou pose', 'Pick-up or install'), t('Passez la prendre au 4035, boul. Industriel, ou faites-la installer par notre équipe.', 'Pick it up at 4035 boul. Industriel, or have our team install it.'))]
    sp = ''.join(f'<div class="tstep" data-reveal><div class="tdot">{ico(i)}</div><span class="tn">{t("Étape", "Step")} {k + 1}</span><h3>{h}</h3><p>{d}</p></div>' for k, (i, h, d) in enumerate(steps))
    mats = [('stratifie', t('Stratifié Prémoulé', 'Prémoulé laminate')), ('calacatta', 'Quartz'), ('granit-blanc', t('Granit', 'Granite')), ('dekton-noir', 'Dekton'), ('acrylique', t('Acrylique', 'Acrylic')), ('chene', t('Bois Slabica', 'Slabica wood'))]
    mg = ''.join(f'<div class="mtile" data-reveal><div class="mt" style="{tex_bg(k, a)}"></div><span>{n}</span></div>' for k, n in mats)
    faq = [(t('Comment passer une commande?', 'How do I place an order?'), t('Envoyez votre plan et vos mesures par courriel à info@multicomptoirs.com, ou passez en salle de montre. On vous revient avec une soumission.', 'Email your plan and measurements to info@multicomptoirs.com, or drop by the showroom. We’ll get back to you with a quote.')),
           (t('Pouvez-vous installer pour mes clients?', 'Can you install for my clients?'), t('Oui. Notre équipe peut s’occuper de la prise de mesure et de l’installation directement chez votre client.', 'Yes. Our team can handle measuring and installation directly at your client’s site.')),
           (t('Quels sont les délais?', 'What are the lead times?'), t('Ils varient selon le matériau et la saison. On vous les confirme avec chaque soumission.', 'They vary by material and season. We confirm them with every quote.')),
           (t('Où et quand ramasser?', 'Where and when can I pick up?'), t('Au 4035, boul. Industriel, du lundi au jeudi de 8 h à 16 h et le vendredi de 8 h à 11 h.', 'At 4035 boul. Industriel, Monday to Thursday 8 am – 4 pm and Friday 8 – 11 am.'))]
    fq = ''.join(f'<details class="fq" data-reveal><summary>{q}<i></i></summary><p>{r}</p></details>' for q, r in faq)
    types = [t('Entrepreneur', 'Contractor'), t('Revendeur', 'Dealer'), t('Fabricant d’armoires', 'Cabinet maker'), t('Centre de rénovation', 'Renovation centre'), t('Designer', 'Designer')]
    form = f'''<form class="proform" id="proform" novalidate data-reveal>
   <h3>{t('Ouvrir un compte pro', 'Open a trade account')}</h3><p class="muted">{t('Un conseiller vous contacte pour ouvrir votre compte.', 'An advisor will contact you to open your account.')}</p>
   <div class="fields"><div class="fld"><label for="pe">{t('Entreprise', 'Company')} *</label><input id="pe" name="ent" required><div class="err">{t('Requis', 'Required')}</div></div>
   <div class="fld"><label for="pt">{t('Type', 'Type')}</label><select id="pt" name="type">{''.join(f'<option>{x}</option>' for x in types)}</select></div>
   <div class="fld"><label for="pn">{t('Nom', 'Name')} *</label><input id="pn" name="nom" autocomplete="name" required><div class="err">{t('Requis', 'Required')}</div></div>
   <div class="fld"><label for="ptel">{t('Téléphone', 'Phone')} *</label><input id="ptel" name="tel" type="tel" required><div class="err">{t('Numéro invalide', 'Invalid number')}</div></div>
   <div class="fld full"><label for="pc">{t('Courriel', 'Email')} *</label><input id="pc" name="cour" type="email" required><div class="err">{t('Courriel invalide', 'Invalid email')}</div></div>
   <div class="fld full"><label for="pm">{t('Vos besoins', 'Your needs')}</label><textarea id="pm" name="msg" placeholder="{t('Ex. : 10 à 15 comptoirs stratifiés par mois, portes thermoplastiques…', 'E.g. 10–15 laminate tops per month, thermofoil doors…')}"></textarea></div></div>
   <button type="submit" class="btn" style="margin-top:22px">{t('Envoyer la demande', 'Send request')} {ARROW}</button>
   <p class="small okmsg" hidden>{t('Merci! Votre courriel est prêt à être envoyé.', 'Thank you! Your email is ready to send.')}</p>
  </form>'''
    body = hero + mq + f'''
<section class="sec"><div class="wrap">
 <span class="eyebrow" data-reveal>{t('Pourquoi Multi Comptoirs', 'Why Multi Comptoirs')}</span><h2 data-split style="margin-top:18px;max-width:16ch">{t('Tout pour <em>vos chantiers.</em>', 'Everything <em>for your jobs.</em>')}</h2>
 <div class="wgrid">{wy}</div>
</div></section>
<section class="sec tline-sec"><div class="wrap">
 <div class="hwhead"><div><span class="eyebrow" data-reveal>{t('Commander', 'Ordering')}</span><h2 data-split style="margin-top:18px">{t('Trois étapes, <em>zéro casse-tête.</em>', 'Three steps, <em>zero hassle.</em>')}</h2></div>
 <a class="btn ghost" data-reveal href="mailto:{MAIL}?subject={t('Plan%20de%20commande', 'Order%20form')}">{t('Demander le plan de commande', 'Request the order form')}</a></div>
 <div class="tline"><div class="tbar"><i id="tbar"></i></div>{sp}</div>
</div></section>
<section class="sec" style="padding-top:0"><div class="wrap">
 <span class="eyebrow" data-reveal>{t('Ce qu’on fournit', 'What we supply')}</span><h2 data-split style="margin-top:18px">{t('Un seul fournisseur, <em>tous les matériaux.</em>', 'One supplier, <em>every material.</em>')}</h2>
 <div class="mtgrid">{mg}</div>
</div></section>
<section class="sec" style="padding-top:0"><div class="wrap pickup">
 <div class="pkcard dark" data-reveal><span class="eyebrow">{t('Ramassage', 'Pick-up')}</span><h3>{t('Prêt quand <em>vous l’êtes.</em>', 'Ready when <em>you are.</em>')}</h3>{hours(p, True)}<p class="muted">{ADDR}, Sherbrooke</p></div>
 <div class="pkimg" data-reveal><img src="{a}img/atelier-dalles.jpg" alt="" data-par></div>
</div></section>
<section class="sec" id="compte" style="padding-top:0"><div class="wrap pform">
 <div><span class="eyebrow" data-reveal>{t('Compte pro', 'Trade account')}</span><h2 data-split style="margin:18px 0 22px">{t('Travaillons <em>ensemble.</em>', 'Let’s work <em>together.</em>')}</h2>
  <p class="lead" data-reveal>{t('Ouvrez votre compte et recevez vos soumissions plus rapidement.', 'Open your account and get your quotes faster.')}</p>
  <div class="faq">{fq}</div></div>
 {form}
</div></section>'''
    return doc(p, 'pros', t('Services aux entrepreneurs et revendeurs · Multi Comptoirs', 'Trade services for contractors & dealers · Multi Comptoirs'),
               t('Centre de coupe à Sherbrooke pour entrepreneurs, revendeurs et fabricants d’armoires : coupe sur plan, tous les matériaux, ramassage en semaine.', 'Sherbrooke cutting centre for contractors, dealers and cabinet makers: cut-to-plan, every material, weekday pick-up.'), body)

# ===================== LIQUIDATIONS =====================
def page_liquidations(p):
    t = p.t; a = p.a
    floats = ''.join(f'<div class="lqf f{i}" style="{tex_bg(k, a)}" data-float></div>' for i, k in enumerate(['calacatta', 'granit-dore', 'dekton-noir', 'chene', 'carrara']))
    hero = f'''<section class="lqhero"><div class="wrap lqin">
 <div><div class="crumbs" data-reveal><a href="{p.u('index')}">{t('Accueil', 'Home')}</a> / {t('Liquidations', 'Clearance')}</div>
  <span class="eyebrow" data-reveal style="margin-top:26px">{t('Quantités limitées', 'Limited quantities')}</span>
  <h1 class="lqtitle" data-split>{t('Liquida<em>tion</em>', 'Clear<em>ance</em>')}</h1>
  <p class="lead" data-reveal>{t('Pour vos comptoirs de cuisine ou de salle de bain, nous avons plusieurs matériaux à petits prix. L’inventaire change souvent : premier arrivé, premier servi.', 'For your kitchen or bathroom countertops, we have plenty of materials at low prices. Stock changes often: first come, first served.')}</p>
  <div class="ctas" data-reveal style="display:flex;gap:12px;flex-wrap:wrap"><a class="btn" href="#stock">{t('Voir les catégories', 'See categories')} {ARROW}</a><a class="btn ghost" href="{FB}" target="_blank" rel="noopener">{t('Arrivages sur Facebook', 'New arrivals on Facebook')}</a></div></div>
 <div class="lqart">{floats}<div class="lqtag"><span>{t('Petits', 'Low')}</span><b>{t('prix', 'prices')}</b></div></div>
</div>{outline_marquee([t('Petits prix', 'Low prices'), t('Quantités limitées', 'Limited quantities'), t('Premier arrivé, premier servi', 'First come, first served'), t('Nouveaux arrivages', 'New arrivals')], 'accent')}</section>'''
    items = [
        ('quartz', 'quartz-sable', t('Retailles de quartz', 'Quartz offcuts'), t('Parfaites pour une vanité, une salle de lavage ou un petit îlot.', 'Perfect for a vanity, laundry room or small island.'), [t('Vanité', 'Vanity'), t('Salle de lavage', 'Laundry')]),
        ('quartz', 'granit-blanc', t('Retailles de granit', 'Granite offcuts'), t('Pierre naturelle polie, plusieurs couleurs et formats.', 'Polished natural stone, assorted colours and sizes.'), [t('Couleurs variées', 'Assorted colours'), t('Pierre naturelle', 'Natural stone')]),
        ('strat', 'stratifie', t('Stratifié en fin de série', 'End-of-line laminate'), t('Couleurs discontinuées à petits prix, prêtes à couper.', 'Discontinued colours at small prices, ready to cut.'), [t('Prêt à couper', 'Ready to cut'), t('Économique', 'Budget')]),
        ('strat', 'acrylique', t('Comptoirs moulés', 'Post-formed tops'), t('Comptoirs Prémoulé en surplus, longueurs variées.', 'Surplus Prémoulé tops, assorted lengths.'), ['Prémoulé', t('Longueurs variées', 'Assorted lengths')]),
        ('portes', 'chene', t('Portes en surplus', 'Surplus doors'), t('Portes d’armoires en quantités limitées, plusieurs styles.', 'Cabinet doors in limited quantities, several styles.'), [t('Plusieurs styles', 'Several styles')]),
        ('portes', 'dekton-noir', t('Quincaillerie et éviers', 'Hardware & sinks'), t('Poignées, accessoires et éviers en fin de série.', 'End-of-line pulls, accessories and sinks.'), [t('Poignées', 'Pulls'), t('Éviers', 'Sinks')]),
    ]
    cats = [('all', t('Tout', 'All')), ('quartz', t('Quartz et granit', 'Quartz & granite')), ('strat', t('Stratifié', 'Laminate')), ('portes', t('Portes et quincaillerie', 'Doors & hardware'))]
    fl = ''.join(f'<button class="{"on" if k == "all" else ""}" data-lf="{k}">{n}</button>' for k, n in cats)
    def mailto(n): return f'mailto:{MAIL}?subject=' + (t('Liquidation%20%E2%80%93%20', 'Clearance%20%E2%80%93%20')) + n.replace(' ', '%20')
    cards = ''.join(f'''<article class="lqcard" data-cat="{c}"><div class="lqph"><div class="lqtx" style="{tex_bg(k, a)}"></div><span class="lqbadge">{t('Quantité limitée', 'Limited')}</span></div>
  <div class="lqbd"><h3>{n}</h3><p>{d}</p><div class="pills">{"".join(f"<span>{x}</span>" for x in tags)}</div>
  <a class="link" href="{mailto(n)}">{t('Demander la disponibilité', 'Ask about availability')} {ARROW}</a></div></article>''' for c, k, n, d, tags in items)
    how = [('fb', t('Voyez l’arrivage', 'Spot the arrival'), t('Les nouveautés sont publiées sur notre page Facebook.', 'New items are posted on our Facebook page.')),
           ('phone', t('Réservez', 'Reserve'), t('Appelez-nous ou écrivez-nous pour la disponibilité.', 'Call or email us about availability.')),
           ('store', t('Ramassez', 'Pick up'), t('Passez en salle de montre, au 4035, boul. Industriel.', 'Come by the showroom at 4035 boul. Industriel.'))]
    hw = ''.join(f'<div class="lqstep" data-reveal>{ico(i)}<span>0{k + 1}</span><h3>{h}</h3><p>{d}</p></div>' for k, (i, h, d) in enumerate(how))
    body = hero + f'''
<section class="sec" id="stock"><div class="wrap">
 <div class="hwhead"><div><span class="eyebrow" data-reveal>{t('En ce moment', 'Right now')}</span><h2 data-split style="margin-top:18px">{t('À saisir <em>rapidement.</em>', 'Grab them <em>fast.</em>')}</h2></div>
 <div class="filters lqf-bar" data-reveal>{fl}</div></div>
 <div class="lqgrid">{cards}</div>
 <span class="note-ex">{t('Catégories d’exemple : l’inventaire réel peut être mis à jour par Multi Comptoirs.', 'Sample categories: real stock can be updated by Multi Comptoirs.')}</span>
</div></section>
<section class="sec" style="padding-top:0"><div class="wrap">
 <span class="eyebrow" data-reveal>{t('Comment ça marche', 'How it works')}</span><h2 data-split style="margin-top:18px">{t('Simple <em>comme bonjour.</em>', 'Simple <em>as that.</em>')}</h2>
 <div class="lqsteps">{hw}</div>
</div></section>
<section class="lqfb dark"><div class="wrap lqfbin">
 <div><span class="eyebrow">Facebook</span><h2 data-split style="margin:18px 0 18px">{t('Les arrivages, <em>en premier.</em>', 'New arrivals, <em>first.</em>')}</h2>
 <p class="lead">{t('Abonnez-vous à notre page pour voir les liquidations dès qu’elles arrivent.', 'Follow our page to see clearance items as soon as they arrive.')}</p></div>
 <a class="btn light" href="{FB}" target="_blank" rel="noopener">{t('Suivre Multi Comptoirs', 'Follow Multi Comptoirs')} {ARROW}</a>
</div></section>'''
    return doc(p, 'liquidations', t('Liquidations de comptoirs à Sherbrooke · Multi Comptoirs', 'Countertop clearance in Sherbrooke · Multi Comptoirs'),
               t('Retailles de quartz et granit, stratifié en fin de série, portes et quincaillerie à petits prix chez Multi Comptoirs, Sherbrooke.', 'Quartz and granite offcuts, end-of-line laminate, doors and hardware at low prices at Multi Comptoirs, Sherbrooke.'), body)

# ===================== SOUMISSION =====================
def page_soumission(p):
    t = p.t; a = p.a
    types = [('cuisine', 'kitchen', t('Cuisine', 'Kitchen'), t('Comptoirs, îlot, dosseret', 'Counters, island, backsplash')), ('sdb', 'bath', t('Salle de bain', 'Bathroom'), t('Vanité, lavabo', 'Vanity, basin')),
             ('lavage', 'wash', t('Salle de lavage', 'Laundry room'), t('Comptoir, évier', 'Counter, sink')), ('commercial', 'store', t('Commercial', 'Commercial'), t('Restaurant, bureau, santé', 'Restaurant, office, healthcare')),
             ('portes', 'door', t('Portes d’armoires', 'Cabinet doors'), t('Rafraîchir la cuisine', 'Refresh the kitchen')), ('pro', 'helmet', t('Je suis un pro', 'I’m in the trade'), t('Entrepreneur, revendeur', 'Contractor, dealer'))]
    to = ''.join(f'<label class="opt big"><input type="radio" name="type" value="{k}"{" checked" if i == 0 else ""}><span>{ico(ic)}<b>{n}</b><small>{d}</small></span></label>' for i, (k, ic, n, d) in enumerate(types))
    mats = [('quartz', 'Quartz', 'calacatta'), ('granit', t('Granit', 'Granite'), 'granit-blanc'), ('marbre', t('Marbre', 'Marble'), 'carrara'), ('dekton', 'Dekton', 'dekton-noir'),
            ('bois', t('Bois', 'Wood'), 'chene'), ('acrylique', t('Acrylique', 'Acrylic'), 'acrylique'), ('stratifie', t('Stratifié', 'Laminate'), 'stratifie'), ('nsp', t('Je ne sais pas encore', 'Not sure yet'), None)]
    def sws(k):
        if not k: return 'background:conic-gradient(from 90deg,#e9e5df,#cfc6ba,#e9e5df)'
        return tex_bg(k, a, True)
    mo = ''.join(f'<label class="opt mat"><input type="radio" name="mat" value="{k}"{" checked" if k == "nsp" else ""}><span><i class="sw" style="{sws(tx)}"></i><b>{n}</b></span></label>' for k, n, tx in mats)
    SH = {'droit': '<rect x="3" y="10" width="18" height="5" rx="1"/>', 'l': '<path d="M4 4h5v11h11v5H4z"/>', 'u': '<path d="M3 4h5v11h8V4h5v16H3z"/>', 'ilot': '<rect x="3" y="4" width="18" height="4" rx="1"/><rect x="7" y="13" width="10" height="6" rx="1"/>'}
    def shp(k): return f'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round">{SH[k]}</svg>'
    what = [t('Comptoir de cuisine', 'Kitchen counter'), t('Îlot', 'Island'), t('Dosseret', 'Backsplash'), t('Comptoir lunch', 'Breakfast bar'), t('Vanité', 'Vanity'), t('Autre', 'Other')]
    chips = ''.join(f'<label class="chip"><input type="checkbox" name="quoi" value="{esc(w)}"{" checked" if i == 0 else ""}><span>{w}</span></label>' for i, w in enumerate(what))
    shapes = [('droit', t('Droit', 'Straight')), ('l', t('En L', 'L-shaped')), ('u', t('En U', 'U-shaped')), ('ilot', t('Avec îlot', 'With island')), ('nsp', t('Je ne sais pas', 'Not sure'))]
    so = ''.join(f'<label class="opt shp"><input type="radio" name="forme" value="{esc(n)}"{" checked" if k == "nsp" else ""}><span>{shp(k) if k in SH else ico("chat")}<b>{n}</b></span></label>' for k, n in shapes)
    sizes = [(t('Petit', 'Small'), t('Vanité, salle de lavage', 'Vanity, laundry')), (t('Moyen', 'Medium'), t('Cuisine standard', 'Standard kitchen')), (t('Grand', 'Large'), t('Grande cuisine ou avec îlot', 'Large kitchen or with island')), (t('Je ne sais pas', 'Not sure'), t('On vérifie sur place', 'We’ll check on site'))]
    sz = ''.join(f'<label class="opt sz"><input type="radio" name="taille" value="{esc(n)}"{" checked" if i == 3 else ""}><span><b>{n}</b><small>{d}</small></span></label>' for i, (n, d) in enumerate(sizes))
    sinks = [t('Sous le comptoir', 'Undermount'), t('Posé sur le comptoir', 'Drop-in'), t('Pas d’évier', 'No sink'), t('Je ne sais pas', 'Not sure')]
    sk = ''.join(f'<label class="chip"><input type="radio" name="evier" value="{esc(n)}"{" checked" if i == 3 else ""}><span>{n}</span></label>' for i, n in enumerate(sinks))
    old = [t('Oui, à enlever', 'Yes, remove it'), t('Non, construction neuve', 'No, new build'), t('Je ne sais pas', 'Not sure')]
    ol = ''.join(f'<label class="chip"><input type="radio" name="ancien" value="{esc(n)}"{" checked" if i == 2 else ""}><span>{n}</span></label>' for i, n in enumerate(old))
    details = f'''<div class="dq"><h4>{t('Qu’est-ce qu’on fait?', 'What are we doing?')} <small>{t('plusieurs choix possibles', 'choose any')}</small></h4><div class="chips">{chips}</div></div>
   <div class="dq"><h4>{t('Forme du comptoir', 'Counter shape')}</h4><div class="opts shapes">{so}</div></div>
   <div class="dq"><h4>{t('Grandeur approximative', 'Approximate size')}</h4><div class="opts sizes">{sz}</div></div>
   <div class="dq two"><div><h4>{t('Évier', 'Sink')}</h4><div class="chips">{sk}</div></div><div><h4>{t('Un ancien comptoir à enlever?', 'Old counter to remove?')}</h4><div class="chips">{ol}</div></div></div>'''
    names = [t('Projet', 'Project'), t('Matériau', 'Material'), t('Détails', 'Details'), t('Coordonnées', 'Contact')]
    steps = ''.join(f'<li class="{"on" if i == 0 else ""}"><i>{i + 1}</i><span>{n}</span></li>' for i, n in enumerate(names))
    body = f'''<section class="qhero"><div class="wrap"><div class="crumbs" data-reveal><a href="{p.u('index')}">{t('Accueil', 'Home')}</a> / {t('Soumission', 'Quote')}</div>
 <div class="qhtop"><h1 data-split>{t('Votre soumission, <em>gratuite.</em>', 'Your quote, <em>free.</em>')}</h1>
 <div class="qbadges" data-reveal><span>{ico('clock')}{t('Moins de 2 minutes', 'Under 2 minutes')}</span><span>{ico('check')}{t('Sans engagement', 'No obligation')}</span><span>{ico('chat')}{t('Réponse rapide', 'Quick reply')}</span></div></div></div></section>
<section class="sec-sm" style="padding-top:30px"><div class="wrap qgrid">
 <form class="qform" id="qform" novalidate>
  <ol class="qnames">{steps}</ol>
  <div class="qsteps"><i class="on"></i><i></i><i></i><i></i></div>
  <div class="qpane on" data-q="0"><h3>{t('Quel est votre projet?', 'What’s your project?')}</h3><p class="muted">{t('Choisissez ce qui décrit le mieux votre demande.', 'Pick what best describes your request.')}</p><div class="opts big">{to}</div></div>
  <div class="qpane" data-q="1"><h3>{t('Un matériau en tête?', 'A material in mind?')}</h3><p class="muted">{t('Aucun souci si vous hésitez : on vous conseille en salle de montre.', 'No worries if you’re unsure: we’ll guide you in the showroom.')}</p><div class="opts mats">{mo}</div>
   <div class="fld" style="margin-top:18px"><label for="combo">{t('Combinaison du visualiseur', 'Visualizer combination')}</label><input id="combo" name="combo" placeholder="{t('Ex. : Quartz Calacatta, portes vert sauge', 'E.g. Calacatta quartz, sage green doors')}"></div>
   <a class="link" href="{p.u('comptoirs')}" style="margin-top:14px">{t('Essayer le visualiseur 3D', 'Try the 3D visualizer')} {ARROW}</a></div>
  <div class="qpane" data-q="2"><h3>{t('Parlez-nous du projet', 'Tell us about the project')}</h3><p class="muted">{t('Pas besoin de mesures : on les prend sur place, gratuitement. Cochez simplement ce qui s’applique.', 'No measurements needed: we take them on site, free. Just tick what applies.')}</p>
   {details}
   <div class="fields" style="margin-top:6px"><div class="fld"><label for="quand">{t('Quand aimeriez-vous que ce soit fait?', 'When would you like it done?')}</label><select id="quand" name="quand"><option>{t('Dès que possible', 'As soon as possible')}</option><option>{t('D’ici 1 à 3 mois', 'Within 1–3 months')}</option><option>{t('Plus tard cette année', 'Later this year')}</option><option>{t('Je magasine', 'Just browsing')}</option></select></div>
   <div class="fld"><label for="ville0">{t('Où est le projet?', 'Where is the project?')}</label><input id="ville0" name="lieu" placeholder="{t('Ex. : Sherbrooke, Magog…', 'E.g. Sherbrooke, Magog…')}"></div>
   <div class="fld full"><label for="msg">{t('Autre chose à nous dire? (facultatif)', 'Anything else? (optional)')}</label><textarea id="msg" name="msg" placeholder="{t('Ex. : on veut un îlot plus grand, on hésite entre deux couleurs…', 'E.g. we want a bigger island, torn between two colours…')}"></textarea></div>
   <p class="small full" style="margin:0">{t('Vous avez un plan ou des photos de votre cuisine? Vous pourrez les joindre au courriel qui s’ouvrira à la fin.', 'Have a plan or photos of your kitchen? You can attach them to the email that opens at the end.')}</p></div></div>
  <div class="qpane" data-q="3"><h3>{t('Vos coordonnées', 'Your details')}</h3><p class="muted">{t('Pour vous envoyer votre soumission.', 'So we can send your quote.')}</p>
   <div class="fields"><div class="fld full"><label for="nom">{t('Nom complet', 'Full name')} *</label><input id="nom" name="nom" autocomplete="name" required><div class="err">{t('Votre nom, s’il vous plaît.', 'Your name, please.')}</div></div>
   <div class="fld"><label for="tel">{t('Téléphone', 'Phone')} *</label><input id="tel" name="tel" type="tel" autocomplete="tel" required><div class="err">{t('Un numéro valide, s’il vous plaît.', 'A valid number, please.')}</div></div>
   <div class="fld"><label for="cour">{t('Courriel', 'Email')} *</label><input id="cour" name="cour" type="email" autocomplete="email" required><div class="err">{t('Un courriel valide, s’il vous plaît.', 'A valid email, please.')}</div></div>
   <div class="fld full"><label for="ville">{t('Ville', 'City')}</label><input id="ville" name="ville" autocomplete="address-level2" placeholder="Sherbrooke"></div></div></div>
  <div class="qpane qdone" data-q="4"><div class="ck">✓</div><h3>{t('Merci!', 'Thank you!')}</h3><p class="muted" style="max-width:42ch;margin:12px auto 0">{t('Votre courriel est prêt à être envoyé à Multi Comptoirs. Un conseiller vous répondra rapidement.', 'Your email is ready to send to Multi Comptoirs. An advisor will reply shortly.')}</p></div>
  <div class="qnav"><button type="button" class="btn ghost" id="qprev" style="visibility:hidden">{t('Retour', 'Back')}</button><button type="button" class="btn" id="qnext">{t('Continuer', 'Continue')} {ARROW}</button></div>
 </form>
 <aside class="qside">
  <div class="recap" id="recap"><div class="rcbg" id="rcbg"></div><div class="rcin"><span class="eyebrow">{t('Votre demande', 'Your request')}</span>
   <dl><div><dt>{t('Projet', 'Project')}</dt><dd id="rc-type">—</dd></div><div><dt>{t('Matériau', 'Material')}</dt><dd id="rc-mat">—</dd></div><div><dt>{t('Éléments', 'Items')}</dt><dd id="rc-quoi">—</dd></div><div><dt>{t('Forme', 'Shape')}</dt><dd id="rc-forme">—</dd></div><div><dt>{t('Grandeur', 'Size')}</dt><dd id="rc-taille">—</dd></div><div><dt>{t('Échéancier', 'Timeline')}</dt><dd id="rc-quand">—</dd></div></dl></div></div>
  <div class="cbox"><h4>{t('Et ensuite?', 'What’s next?')}</h4><ol class="next"><li><b>{t('On vous répond', 'We reply')}</b>{t('avec des questions ou un premier prix.', 'with questions or a first price.')}</li><li><b>{t('Visite en salle de montre', 'Showroom visit')}</b>{t('pour choisir la couleur exacte.', 'to pick the exact colour.')}</li><li><b>{t('Mesure et installation', 'Measuring & installation')}</b>{t('par notre équipe.', 'by our team.')}</li></ol></div>
  <div class="cbox"><h4>{t('Salle de montre', 'Showroom')}</h4><p><b>Multi Comptoirs</b></p><p>{ADDR}<br>{CITY}</p><p style="margin-top:12px"><a class="link" href="{TELH}">{TEL}</a></p><p style="margin-top:8px"><a class="link" href="mailto:{MAIL}">{MAIL}</a></p></div>
  <div class="cbox"><h4>{t('Heures d’ouverture', 'Opening hours')}</h4>{hours(p)}</div>
 </aside>
</div></section>
<section class="sec-sm" style="padding-top:0"><div class="wrap"><div class="mapw big" data-reveal><iframe src="{MAPQ}" loading="lazy" title="{t('Carte', 'Map')}" referrerpolicy="no-referrer-when-downgrade"></iframe></div></div></section>'''
    return doc(p, 'soumission', t('Soumission gratuite et nous joindre · Multi Comptoirs Sherbrooke', 'Free quote & contact · Multi Comptoirs Sherbrooke'),
               t('Demandez une soumission gratuite pour vos comptoirs ou portes d’armoires. 4035, boul. Industriel, Sherbrooke · 819 564-0008.', 'Request a free quote for your countertops or cabinet doors. 4035 boul. Industriel, Sherbrooke · 819 564-0008.'), body)


# ======== v10 : page Portes et quincaillerie refaite ========
def page_portes(p):
    t = p.t; a = p.a
    sw = ''.join(f'<button class="dsw{" on" if i == 0 else ""}" data-c="{g if not g.startswith("tex:") else ""}" data-tex="{a + "tex/" + g[4:] + ".jpg" if g.startswith("tex:") else ""}" data-n="{t(fr, en)}" data-d="{t(dfr, den)}" style="{("background:" + g) if not g.startswith("tex:") else ("background-image:url(" + a + "tex/" + g[4:] + "-s.jpg)")}" aria-label="{t(fr, en)}"></button>' for i, (k, fr, en, dfr, den, g) in enumerate(DOORS))
    hs = ''.join(f'<button class="hsw{" on" if i == 0 else ""}" data-h="{g}" data-n="{t(fr, en)}" style="background:{g}" aria-label="{t(fr, en)}"></button>' for i, (k, fr, en, g) in enumerate(HANDLES))
    ranges = [
        (t('Bois massif', 'Solid wood'), t('Conçue selon vos besoins, avec un vaste choix de moulures. Brut, vernis, teint ou huilé.', 'Built to your needs with a wide choice of mouldings. Raw, varnished, stained or oiled.'),
         [t('Chêne', 'Oak'), t('Érable', 'Maple'), t('Merisier', 'Birch'), t('Frêne blanc', 'White ash'), t('Cerisier', 'Cherry'), t('Noyer noir', 'Black walnut')], 'img/cuisine-chaude.jpg'),
        (t('Thermoplastique', 'Thermofoil'), t('Porte monocoque sans joint. Toutes les couleurs dans tous les modèles, garantie exclusive de 10 ans.', 'Seamless one-piece door. Every colour in every style, exclusive 10-year warranty.'),
         ['Karisma', 'Velour Touch', t('Garantie 10 ans', '10-year warranty')], 'img/cuisine-blanche.jpg'),
        (t('Polyester PurTflex', 'PurTflex polyester'), t('Porte 5 morceaux qui résiste à la chaleur, à l’abrasion et aux produits chimiques. Verrières et moulures assorties.', '5-piece door that resists heat, abrasion and chemicals. Matching glass inserts and mouldings.'),
         [t('4 modèles', '4 styles'), t('Verrières', 'Glass inserts'), t('Facile d’entretien', 'Easy care')], 'img/portes-sombres.jpg'),
        (t('Polyester et mélamine Avanti', 'Avanti polyester & melamine'), t('Portes 5 pièces de première qualité, couleurs et textures tendance, à prix abordable.', 'Premium 5-piece doors in on-trend colours and textures, at an affordable price.'),
         ['Allegra', 'Delfino', 'Fusion', 'Shaker 90°', t('Panneau uni', 'Flat panel')], 'img/cuisine-lumiere.jpg'),
    ]
    rg = ''.join(f'''<li class="prow"><i class="ln"></i><span class="pn">0{i + 1}</span><div class="pt"><h3>{n}</h3><p>{d}</p><div class="pills">{"".join(f"<span>{x}</span>" for x in tags)}</div></div>
  <div class="pimg"><img src="{a}{im}" alt="" loading="lazy"></div></li>''' for i, (n, d, tags, im) in enumerate(ranges))
    hw = [
        ('poignees', t('Poignées et quincaillerie', 'Pulls & hardware'), t('Poignées Richelieu et Rocheleau, charnières et coulisses à fermeture douce.', 'Richelieu and Rocheleau pulls, soft-close hinges and slides.'), ['Richelieu', 'Rocheleau', t('Fermeture douce', 'Soft close')]),
        ('salle-bain', t('Éviers et robinets', 'Sinks & faucets'), t('Éviers sous-plan, semi-encastrés ou vasques, coupés et installés avec votre comptoir.', 'Undermount, semi-recessed or vessel sinks, cut and installed with your countertop.'), ['Blanco', 'Bristol', 'Gemini']),
        ('echantillons', t('Et plus encore', 'And more'), t('Poubelles intégrées, accessoires d’armoires et petites touches qui changent le quotidien.', 'Built-in bins, cabinet accessories and small touches that change everyday life.'), [t('Accessoires', 'Accessories'), t('Rangement', 'Storage')]),
    ]
    hc = ''.join(f'<a class="hwc" href="{p.u("soumission")}"><div class="hwi"><img src="{a}img/{im}.jpg" alt="" loading="lazy"></div><div class="hwb"><h3>{n}</h3><p>{d}</p><div class="pills">{"".join(f"<span>{x}</span>" for x in tags)}</div></div></a>' for im, n, d, tags in hw)
    d0 = DOORS[0]; h0 = HANDLES[0]
    body = f'''<section class="phd"><div class="wrap phdgrid">
 <div class="phdtx"><span class="eyebrow" data-reveal>{t('Portes et quincaillerie', 'Doors & hardware')}</span>
  <h1 data-split style="margin:20px 0 24px">{t('Portes, poignées <em>et éviers.</em>', 'Doors, pulls <em>and sinks.</em>')}</h1>
  <p class="lead" data-reveal>{t('Rafraîchir une cuisine sans tout refaire : changez les portes, la quincaillerie et l’évier, et agencez-les à votre nouveau comptoir.', 'Refresh a kitchen without starting over: change the doors, hardware and sink, and match them to your new countertop.')}</p>
  <div class="cfg" data-reveal>
   <div class="cfr"><small>{t('Couleur de porte', 'Door colour')}</small><div class="dsws">{sw}</div></div>
   <div class="cfr"><small>{t('Poignées', 'Pulls')}</small><div class="hsws">{hs}</div></div>
   <div class="cfn"><b id="dn">{t(d0[1], d0[2])}</b> · <span id="hn">{t(h0[1], h0[2])}</span><p id="dd">{t(d0[3], d0[4])}</p></div>
  </div></div>
 <div class="dstage" id="dstage"><div class="cab">
   <div class="door l" style="--c:{d0[5]};--h:{h0[3]}"><i class="pn"></i><i class="hd"></i></div>
   <div class="door r" style="--c:{d0[5]};--h:{h0[3]}"><i class="pn"></i><i class="hd"></i></div>
  </div><div class="dtop"></div><div class="dshadow"></div></div>
</div></section>
<section class="sec-sm"><div class="wrap">
 <div class="hwhead"><div><span class="eyebrow" data-reveal>{t('Quatre gammes de portes', 'Four door ranges')}</span><h2 data-split style="margin-top:18px">{t('Du bois massif <em>au polyester.</em>', 'From solid wood <em>to polyester.</em>')}</h2></div>
 <a class="btn ghost" data-reveal href="{p.u('comptoirs')}#visualiseur">{t('Essayer dans le visualiseur 3D', 'Try them in the 3D visualizer')} {ARROW}</a></div>
 <ol class="prows">{rg}</ol>
</div></section>
<section class="sec-sm" style="padding-bottom:120px"><div class="wrap">
 <span class="eyebrow" data-reveal>{t('Quincaillerie', 'Hardware')}</span><h2 data-split style="margin-top:18px">{t('Les détails <em>qui finissent tout.</em>', 'The details <em>that finish it all.</em>')}</h2>
 <div class="hwgrid">{hc}</div>
</div></section>
{cta(p)}'''
    return doc(p, 'portes', t('Portes d’armoires, quincaillerie et éviers · Multi Comptoirs Sherbrooke', 'Cabinet doors, hardware & sinks · Multi Comptoirs Sherbrooke'),
               t('Portes d’armoires en bois, thermoplastique, polyester PurTflex et Avanti; poignées Richelieu, éviers Blanco. Salle de montre à Sherbrooke.', 'Wood, thermofoil, PurTflex and Avanti polyester cabinet doors; Richelieu pulls, Blanco sinks. Showroom in Sherbrooke.'), body)
