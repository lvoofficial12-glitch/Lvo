# -*- coding: utf-8 -*-
"""LVO — génère la maquette Multi Comptoirs (FR à la racine de multi/, EN dans multi/en/).
Usage : python3 outils/multi/build.py  (depuis la racine du dépôt)"""
import json, os, html

ROOT = os.path.join(os.path.dirname(__file__), '..', '..', 'multi')
UP = 'https://multicomptoirs.com/wp-content/uploads/'
TEL = '819 564-0008'; TELH = 'tel:+18195640008'; MAIL = 'info@multicomptoirs.com'
ADDR = '4035, boul. Industriel'; CITY = 'Sherbrooke (QC) J1L 2S7'
FB = 'https://www.facebook.com/Multicomptoirs/'
MAPQ = 'https://maps.google.com/maps?q=4035+Boulevard+Industriel+Sherbrooke+QC+J1L+2S7&z=15&output=embed'
MAPL = 'https://maps.google.com/?q=4035+Boulevard+Industriel+Sherbrooke+QC+J1L+2S7'

def esc(s): return html.escape(s, quote=True)

# ---------- Données ----------
COUNTERS = [  # clé, FR, EN, description FR, description EN, groupe
 ('calacatta', 'Quartz Calacatta', 'Calacatta quartz', 'Blanc éclatant, veinage gris doux. Non poreux, aucun scellant.', 'Bright white with soft grey veining. Non-porous, no sealing.', 'quartz'),
 ('statuario', 'Quartz Statuario', 'Statuario quartz', 'Le look marbre, sans l’entretien. Un classique de nos réalisations.', 'The marble look without the upkeep. A favourite in our projects.', 'quartz'),
 ('quartz-sable', 'Quartz sable', 'Sand quartz', 'Moucheté chaud et discret, pardonne les miettes et les traces.', 'Warm, discreet speckle that hides crumbs and smudges.', 'quartz'),
 ('carrara', 'Marbre Bianco Carrara', 'Bianco Carrara marble', 'Pierre naturelle italienne au veinage délicat. Chaque dalle est unique.', 'Italian natural stone with delicate veining. Every slab is unique.', 'marbre'),
 ('granit-blanc', 'Granit poivre et sel', 'Salt & pepper granite', 'Pierre naturelle polie, résiste à la chaleur, aux UV et aux rayures.', 'Polished natural stone that resists heat, UV and scratches.', 'granit'),
 ('granit-dore', 'Granit doré', 'Golden granite', 'Mouvements chauds et dorés, une pièce maîtresse pour un îlot.', 'Warm golden movement, a statement piece for an island.', 'granit'),
 ('granit-brun', 'Granit brun', 'Brown granite', 'Teintes terreuses profondes, très tolérant au quotidien.', 'Deep earthy tones, very forgiving day to day.', 'granit'),
 ('dekton-noir', 'Dekton noir veiné', 'Veined black Dekton', 'Surface ultra-compacte : feu, gel, rayures. Même à l’extérieur.', 'Ultra-compact surface: fire, frost and scratch resistant. Even outdoors.', 'dekton'),
 ('dekton-beton', 'Dekton béton', 'Concrete Dekton', 'L’allure du béton, sans ses défauts. Idéal commercial.', 'The look of concrete without its flaws. Great for commercial use.', 'dekton'),
 ('chene', 'Bois — érable', 'Wood — maple', 'Chaleureux et réparable, parfait pour préparer les repas.', 'Warm and repairable, perfect for food prep.', 'bois'),
 ('noyer', 'Bois — noyer', 'Wood — walnut', 'Essence riche et foncée, se marie au quartz ou au granit.', 'Rich dark species that pairs with quartz or granite.', 'bois'),
 ('acrylique', 'Acrylique (surface solide)', 'Acrylic (solid surface)', 'Sans joints apparents, antibactérien, réparable.', 'No visible seams, antibacterial, repairable.', 'acrylique'),
 ('stratifie', 'Stratifié blanc', 'White laminate', 'L’option économique, facile d’entretien, mille couleurs.', 'The budget-friendly option, easy care, endless colours.', 'stratifie'),
]
DOORS = [
 ('blanc', 'Blanc mat', 'Matte white', 'Thermoplastique monocoque, sans joint, garantie 10 ans.', 'Seamless one-piece thermofoil, 10-year warranty.', '#f1efea'),
 ('greige', 'Greige', 'Greige', 'Polyester PurTflex : résiste à la chaleur et à l’abrasion.', 'PurTflex polyester: heat and abrasion resistant.', '#cdc5ba'),
 ('sauge', 'Vert sauge', 'Sage green', 'Couleur tendance offerte en polyester et mélamine Avanti.', 'On-trend colour available in Avanti polyester & melamine.', '#a3ae9c'),
 ('marine', 'Bleu marine', 'Navy blue', 'Contraste chic avec un comptoir blanc ou marbré.', 'A chic contrast with white or marble counters.', '#27354a'),
 ('noir', 'Noir mat', 'Matte black', 'Fini Velour Touch, doux au toucher, anti-traces.', 'Velour Touch finish, soft and fingerprint-resistant.', '#252628'),
 ('chene', 'Bois clair', 'Light wood', 'Porte en bois massif : érable, merisier, chêne, frêne…', 'Solid wood door: maple, birch, oak, ash…', 'tex:chene'),
 ('noyer', 'Bois foncé', 'Dark wood', 'Noyer noir, acajou ou cerisier, teint ou huilé.', 'Black walnut, mahogany or cherry, stained or oiled.', 'tex:noyer'),
]
HANDLES = [
 ('noir', 'Noir mat', 'Matte black', '#1b1b1c'), ('laiton', 'Laiton brossé', 'Brushed brass', 'linear-gradient(135deg,#e2c98f,#a9874a)'), ('inox', 'Inox', 'Stainless', 'linear-gradient(135deg,#eef0f2,#a9adb2)')
]
CINFO = {k: (fr, en, dfr, den) for k, fr, en, dfr, den, g in COUNTERS}

REAL = [  # fichier, miniature?, titre FR, titre EN, catégorie, étiquette FR, EN
 ('2018/10/Quartz_Statuario1.jpg', False, 'Comptoirs de quartz', 'Quartz countertops', 'quartz', 'Quartz', 'Quartz'),
 ('2018/09/realisation_Ilot.jpg', False, 'Îlot Eternal Statuario', 'Eternal Statuario island', 'quartz', 'Quartz', 'Quartz'),
 ('2018/09/realisation_bois.jpg', False, 'Comptoir de bois', 'Wood countertop', 'bois', 'Bois', 'Wood'),
 ('2018/10/quartz4.jpg', False, 'Cuisine tout en blanc', 'All-white kitchen', 'quartz', 'Quartz', 'Quartz'),
 ('2018/09/realisation_resto2.jpg', False, 'Comptoir en chêne', 'Oak countertop', 'bois', 'Bois · commercial', 'Wood · commercial'),
 ('2018/10/Marbre3.jpeg', True, 'Marbre Bianco Carrara', 'Bianco Carrara marble', 'granit', 'Marbre', 'Marble'),
 ('2018/09/realisation_Projet_On_efface_et_on-recommence.jpg', True, 'Quartz Calypso', 'Calypso quartz', 'quartz', 'Quartz', 'Quartz'),
 ('2018/11/dekton-2304380.jpg', True, 'Dekton Trilium', 'Dekton Trilium', 'dekton', 'Dekton', 'Dekton'),
 ('2018/11/Granite_6.jpg', True, 'Comptoir lunch', 'Breakfast bar', 'granit', 'Granit', 'Granite'),
 ('2018/10/Granite-8.jpg', True, 'Bloc de boucher', 'Butcher block', 'details', 'Détail', 'Detail'),
 ('2018/09/realisation_sdl-1.jpg', True, 'Salle de lavage', 'Laundry room', 'sdb', 'Salle de lavage', 'Laundry room'),
 ('2018/10/43137301_532982337130360_3528796541152133120_n.jpg', True, 'Lavabo semi-encastré', 'Semi-recessed basin', 'sdb', 'Salle de bain', 'Bathroom'),
 ('2018/10/25317271_10155855903138360_1812769645_o.jpg', True, 'Lavabo vasque', 'Vessel sink', 'sdb', 'Salle de bain', 'Bathroom'),
 ('2018/11/patte45.jpg', True, 'Patte à 45°', '45° leg', 'details', 'Détail', 'Detail'),
 ('2018/10/43113657_390508081488856_38090415680782336_n.jpg', True, 'Patte à 90°', '90° leg', 'details', 'Détail', 'Detail'),
]
def thumb(f):
    b, e = f.rsplit('.', 1); return f'{UP}{b}-460x295.{e}'

PAGES = [('index', 'Accueil', 'Home'), ('comptoirs', 'Comptoirs', 'Countertops'), ('portes', 'Portes & quincaillerie', 'Doors & hardware'),
         ('realisations', 'Réalisations', 'Projects'), ('pros', 'Pros', 'Trade'), ('liquidations', 'Liquidations', 'Clearance'), ('soumission', 'Nous joindre', 'Contact')]

ARROW = '<svg class="ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12h15M13 6l6 6-6 6"/></svg>'

class P:
    def __init__(s, lang): s.L = lang; s.a = '' if lang == 'fr' else '../'
    def t(s, fr, en): return fr if s.L == 'fr' else en
    def u(s, page): return f'{page}.html' if page != 'index' else ('./' if s.L == 'fr' else './')

def header(p, cur):
    t = p.t
    nav = ''.join(f'<a href="{p.u(k)}"{" class=on" if k == cur else ""}>{t(fr, en)}</a>' for k, fr, en in PAGES[1:])
    other = (f'en/{cur}.html' if cur != 'index' else 'en/') if p.L == 'fr' else (f'../{cur}.html' if cur != 'index' else '../')
    mnav = ''.join(f'<a class="big" href="{p.u(k)}">{t(fr, en)}</a>' for k, fr, en in PAGES)
    return f'''<a class="skip" href="#main">{t('Aller au contenu', 'Skip to content')}</a>
<header class="hdr" id="hdr"><div class="in">
 <a class="logo" href="{p.u('index')}" aria-label="Multi Comptoirs"><span class="mk"><i></i><i></i><i></i><i></i></span><span class="tx"><b>MULTI COMPTOIRS</b><small>{t('Centre de coupe', 'Cutting centre')}</small></span></a>
 <nav class="nav" aria-label="{t('Navigation principale', 'Main navigation')}">{nav}</nav>
 <div class="act"><a class="tel" href="{TELH}">{TEL}</a><a class="lang" href="{other}" hreflang="{t('en', 'fr')}">{t('EN', 'FR')}</a>
 <a class="btn" href="{p.u('soumission')}">{t('Soumission gratuite', 'Free quote')} {ARROW}</a>
 <button class="burger" id="burger" aria-label="Menu" aria-expanded="false"><i></i><i></i></button></div>
</div></header>
<div class="mnav" id="mnav">{mnav}<div class="foot"><a href="{TELH}">{TEL}</a><a href="mailto:{MAIL}">{MAIL}</a><span>{ADDR}, Sherbrooke</span></div></div>'''

def hours(p, pickup=False):
    t = p.t
    if pickup:
        rows = [(t('Lundi au jeudi', 'Monday to Thursday'), '8 h – 16 h' if p.L == 'fr' else '8 am – 4 pm', ''), (t('Vendredi', 'Friday'), '8 h – 11 h' if p.L == 'fr' else '8 – 11 am', ''), (t('Samedi et dimanche', 'Weekend'), t('Fermé', 'Closed'), '')]
    else:
        rows = [(t('Lundi au mercredi', 'Monday to Wednesday'), t('8 h – 16 h', '8 am – 4 pm'), ''), (t('Jeudi et vendredi', 'Thursday & Friday'), t('8 h – 20 h', '8 am – 8 pm'), ' class="hl"'), (t('Samedi', 'Saturday'), t('9 h – 12 h', '9 am – noon'), ''), (t('Dimanche', 'Sunday'), t('Fermé', 'Closed'), '')]
    return '<div class="hours">' + ''.join(f'<div{c}><span>{a}</span><span>{b}</span></div>' for a, b, c in rows) + '</div>'

def footer(p):
    t = p.t
    links = ''.join(f'<a href="{p.u(k)}">{t(fr, en)}</a>' for k, fr, en in PAGES)
    return f'''<footer class="ftr"><div class="wrap">
 <div class="big" data-reveal>{t('Venez toucher <em>la pierre.</em>', 'Come and touch <em>the stone.</em>')}</div>
 <div class="cols">
  <div><a class="logo" href="{p.u('index')}"><span class="mk"><i></i><i></i><i></i><i></i></span><span class="tx"><b>MULTI COMPTOIRS</b><small>{t('Centre de coupe · depuis 2008', 'Cutting centre · since 2008')}</small></span></a>
   <p style="margin-top:22px;max-width:34ch;color:rgba(245,242,237,.6)">{t('Comptoirs, portes d’armoires et quincaillerie pour particuliers, entrepreneurs et revendeurs de l’Estrie.', 'Countertops, cabinet doors and hardware for homeowners, contractors and dealers across the Eastern Townships.')}</p></div>
  <div><h4>{t('Salle de montre', 'Showroom')}</h4><a href="{MAPL}" target="_blank" rel="noopener">{ADDR}<br>{CITY}</a><a href="{TELH}">{TEL}</a><a href="mailto:{MAIL}">{MAIL}</a><a href="{FB}" target="_blank" rel="noopener">Facebook</a></div>
  <div><h4>{t('Heures', 'Hours')}</h4><p>{t('Lun. – mer. : 8 h – 16 h', 'Mon – Wed: 8 am – 4 pm')}</p><p>{t('Jeu. – ven. : 8 h – 20 h', 'Thu – Fri: 8 am – 8 pm')}</p><p>{t('Sam. : 9 h – 12 h', 'Sat: 9 am – noon')}</p><p>{t('Dim. : fermé', 'Sun: closed')}</p></div>
  <div><h4>{t('Explorer', 'Explore')}</h4>{links}</div>
 </div>
 <div class="bot"><span>© 2026 Multi Comptoirs · {t('Membre APCHQ · Licence RBQ 56805682', 'APCHQ member · RBQ licence 56805682')}</span><span class="credit">{t('Maquette conçue par LVO · Sherbrooke', 'Concept by LVO · Sherbrooke')}</span></div>
</div></footer>'''

def doc(p, cur, title, desc, body, extra_js=''):
    t = p.t
    data = {
        'lang': p.L, 'base': p.a,
        'counters': {k: {'n': (fr if p.L == 'fr' else en), 'd': (dfr if p.L == 'fr' else den)} for k, fr, en, dfr, den, g in COUNTERS},
        'doors': {k: {'n': (fr if p.L == 'fr' else en), 'd': (dfr if p.L == 'fr' else den), 'c': c} for k, fr, en, dfr, den, c in DOORS},
        'handles': {k: {'n': (fr if p.L == 'fr' else en), 'c': c} for k, fr, en, c in HANDLES},
        'mail': MAIL,
    }
    alt = (f'en/{cur}.html' if cur != 'index' else 'en/') if p.L == 'fr' else (f'../{cur}.html' if cur != 'index' else '../')
    return f'''<!doctype html>
<html lang="{p.L}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{esc(title)}</title><meta name="description" content="{esc(desc)}">
<meta name="theme-color" content="#f5f2ed"><meta property="og:title" content="{esc(title)}"><meta property="og:description" content="{esc(desc)}">
<meta property="og:image" content="{p.a}img/hero-ilot.jpg"><link rel="alternate" hreflang="{t('en', 'fr')}" href="{alt}">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cg transform='rotate(45 16 16)'%3E%3Crect x='6' y='6' width='9' height='9' rx='1.5' fill='%2317191c'/%3E%3Crect x='17' y='6' width='9' height='9' rx='1.5' fill='%231f4f8f'/%3E%3Crect x='6' y='17' width='9' height='9' rx='1.5' fill='%2317191c'/%3E%3Crect x='17' y='17' width='9' height='9' rx='1.5' fill='%2317191c'/%3E%3C/g%3E%3C/svg%3E">
<link rel="preload" href="{p.a}fonts/serif.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{p.a}style.css">
<script>document.documentElement.classList.add('js');if(/[?&]calme/.test(location.search))document.documentElement.classList.add('calme');window.MC={json.dumps(data, ensure_ascii=False)};</script>
</head><body data-page="{cur}">
{header(p, cur)}
<main id="main">
{body}
</main>
{footer(p)}
<div class="curtain" id="curtain"></div>
<script src="{p.a}vendor/gsap.min.js" defer></script><script src="{p.a}vendor/ScrollTrigger.min.js" defer></script><script src="{p.a}vendor/lenis.min.js" defer></script>
{extra_js}<script src="{p.a}app.js" defer></script>
</body></html>'''

def split(text): return f'<span data-split>{text}</span>'

def cta(p, h=None, lead=None):
    t = p.t
    return f'''<section class="sec cta"><div class="wrap">
 <span class="eyebrow" data-reveal>{t('Soumission gratuite', 'Free quote')}</span>
 <h2 data-split>{h or t('Parlons de <em>votre</em> projet.', 'Let’s talk about <em>your</em> project.')}</h2>
 <p class="lead" data-reveal>{lead or t('Envoyez-nous vos mesures ou un plan : on vous revient avec une soumission claire. Ou passez nous voir, la salle de montre est ouverte jusqu’à 20 h le jeudi et le vendredi.', 'Send us your measurements or a plan and we’ll get back to you with a clear quote. Or drop by — the showroom is open until 8 pm on Thursdays and Fridays.')}</p>
 <div class="ctas" data-reveal><a class="btn" href="{p.u('soumission')}">{t('Demander ma soumission', 'Get my quote')} {ARROW}</a><a class="btn ghost" href="{TELH}">{TEL}</a></div>
</div></section>'''

def phero(p, eyebrow, h1, lead, img, crumb):
    t = p.t
    return f'''<section class="phero"><div class="wrap">
 <div class="top"><div><div class="crumbs" data-reveal><a href="{p.u('index')}">{t('Accueil', 'Home')}</a> / {crumb}</div><h1 data-split>{h1}</h1></div>
 <div><span class="eyebrow" data-reveal>{eyebrow}</span><p class="lead" data-reveal style="margin-top:16px">{lead}</p></div></div>
 <div class="ban" data-reveal><img src="{p.a}img/{img}.jpg" alt="" data-par></div>
</div></section>'''

# ---------- Accueil ----------
def page_index(p):
    t = p.t; a = p.a
    steps = [
        (t('Sherbrooke · depuis 2008', 'Sherbrooke · since 2008'), f'<h1 data-split>{t("Le comptoir de vos rêves, <em>coupé sur mesure.</em>", "Your dream countertop, <em>cut to measure.</em>")}</h1>',
         t('Quartz, granit, marbre, Dekton, bois : le centre de coupe de l’Estrie conçoit, façonne et installe vos comptoirs de cuisine et de salle de bain.', 'Quartz, granite, marble, Dekton, wood: the Eastern Townships’ cutting centre designs, fabricates and installs your kitchen and bathroom countertops.'),
         f'<div class="ctas"><a class="btn" href="{p.u("soumission")}">{t("Soumission gratuite", "Free quote")} {ARROW}</a><a class="btn ghost" href="{p.u("comptoirs")}#visualiseur">{t("Essayer le visualiseur 3D", "Try the 3D visualizer")}</a></div>'),
        (t('Plus de 500 échantillons', '500+ samples'), f'<h2>{t("Touchez, comparez, <em>choisissez.</em>", "Touch, compare, <em>choose.</em>")}</h2>',
         t('Notre salle de montre est ouverte au public. Des conseillers qualifiés vous guident parmi des centaines de couleurs, selon vos besoins et votre budget.', 'Our showroom is open to the public. Qualified advisors guide you through hundreds of colours to fit your needs and budget.'), ''),
        (t('Coupe · finition · pose', 'Cutting · finishing · install'), f'<h2>{t("Chaque chant, <em>chaque joint.</em>", "Every edge, <em>every seam.</em>")}</h2>',
         t('Îlot en cascade, chant droit ou arrondi, découpe d’évier : on s’occupe de tout, de la prise de mesure jusqu’à l’installation.', 'Waterfall islands, square or rounded edges, sink cut-outs: we handle it all, from measuring to installation.'), ''),
        (t('Tout au même endroit', 'All under one roof'), f'<h2>{t("Portes, poignées, éviers : <em>l’ensemble.</em>", "Doors, pulls, sinks: <em>the full picture.</em>")}</h2>',
         t('Portes d’armoires en bois, thermoplastique ou polyester, quincaillerie Richelieu, éviers Blanco. Agencez toute la cuisine en une seule visite.', 'Wood, thermofoil or polyester cabinet doors, Richelieu hardware, Blanco sinks. Coordinate the whole kitchen in a single visit.'),
         f'<div class="ctas"><a class="btn" href="{p.u("comptoirs")}#visualiseur">{t("Créer ma combinaison", "Build my combination")} {ARROW}</a></div>'),
    ]
    sh = ''.join(f'<div class="step{" on" if i == 0 else ""}" data-step="{i}"><span class="eyebrow">{e}</span>{h}<p class="lead">{l}</p>{c}</div>' for i, (e, h, l, c) in enumerate(steps))
    trust = [
        ('<path d="M12 3v18M3 12h18" />', t('Depuis 2008', 'Since 2008'), t('Entreprise sherbrookoise', 'Sherbrooke-owned')),
        ('<path d="M4 20V9l8-5 8 5v11M9 20v-6h6v6"/>', t('Membre APCHQ', 'APCHQ member'), t('Licence RBQ 56805682', 'RBQ licence 56805682')),
        ('<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>', t('Ouvert le jeudi et vendredi soir', 'Open Thu & Fri evenings'), t('Jusqu’à 20 h', 'Until 8 pm')),
        ('<path d="M5 12l5 5L20 7"/>', t('Soumission gratuite', 'Free quote'), t('Mesure et installation', 'Measuring & installation')),
    ]
    tr = ''.join(f'<div class="ti"><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">{ic}</svg></span><div><b>{b}</b><span>{s}</span></div></div>' for ic, b, s in trust)
    stmt = t('Depuis 2008, on coupe, on façonne et on installe des comptoirs pour les cuisines et les salles de bain de l’Estrie. Pour les particuliers comme pour les pros.',
             'Since 2008, we’ve been cutting, shaping and installing countertops for kitchens and bathrooms across the Eastern Townships. For homeowners and pros alike.')
    stats = [('500', '+', t('échantillons de couleurs en salle de montre', 'colour samples in the showroom')), ('18', '', t('ans d’expérience à Sherbrooke', 'years in Sherbrooke')),
             ('7', '', t('familles de comptoirs, du stratifié au Dekton', 'countertop families, from laminate to Dekton')), ('4', '', t('gammes de portes d’armoires', 'cabinet door ranges'))]
    st = ''.join(f'<div class="stat" data-reveal><div class="n"><span data-count="{n}">0</span>{s}</div><div class="l">{l}</div></div>' for n, s, l in stats)
    mats = [
        ('calacatta', 'Quartz', t('Non poreux, couleur uniforme et zéro scellant. Le choix numéro un des cuisines d’aujourd’hui.', 'Non-porous, consistent colour, zero sealing. Today’s number-one kitchen choice.'), ['Silestone', 'Caesarstone', 'Hanstone', 'Viatera'], 'quartz'),
        ('granit-dore', t('Granit', 'Granite'), t('Pierre naturelle polie, chaque pièce est unique. Gamme Sensa® garantie 15 ans contre les taches.', 'Polished natural stone, every piece unique. Sensa® range with a 15-year stain warranty.'), ['Sensa®', 'Cosentino', t('Résiste à la chaleur', 'Heat resistant')], 'granit'),
        ('carrara', t('Marbre', 'Marble'), t('Le luxe intemporel du veinage naturel, pour un îlot ou une vanité qui fait tourner les têtes.', 'Timeless natural veining for an island or vanity that turns heads.'), ['Bianco Carrara', t('Pièce unique', 'One of a kind')], 'marbre'),
        ('dekton-noir', 'Dekton®', t('Surface ultra-compacte : résiste au feu, au gel et aux rayures. Même dehors, même au restaurant.', 'Ultra-compact surface: fire, frost and scratch resistant. Even outdoors, even in restaurants.'), [t('Intérieur / extérieur', 'Indoor / outdoor'), t('Commercial', 'Commercial')], 'dekton'),
        ('chene', t('Bois', 'Wood'), t('Six essences, brut, huilé ou verni. Se jumelle au quartz ou au granit. Distributeur Slabica.', 'Six species, raw, oiled or varnished. Pairs with quartz or granite. Slabica dealer.'), [t('Érable', 'Maple'), t('Noyer', 'Walnut'), t('Merisier', 'Birch'), t('Caryer', 'Hickory')], 'bois'),
        ('acrylique', t('Acrylique', 'Acrylic'), t('Surface solide sans joints apparents, antibactérienne : idéale en milieu de santé.', 'Seamless solid surface, antibacterial: ideal for healthcare settings.'), [t('Réparable', 'Repairable'), t('Sans entretien', 'Low upkeep')], 'acrylique'),
        ('stratifie', t('Stratifié', 'Laminate'), t('Moulé ou plaqué carré, bordure acrylique ou bois. Imite le marbre, le granit, le ciment.', 'Post-formed or square-edged with acrylic or wood edging. Mimics marble, granite or concrete.'), ['Prémoulé', t('Économique', 'Budget-friendly')], 'stratifie'),
    ]
    def sw(k):
        return f'background-image:url({a}tex/{k}.jpg)' if k not in ('acrylique', 'stratifie') else ('background:linear-gradient(135deg,#fbfaf8,#e9e6e1)' if k == 'acrylique' else 'background:repeating-linear-gradient(90deg,#ebe8e3 0 2px,#e4e0da 2px 4px)')
    mc = ''.join(f'<article class="mcard"><div class="tx" style="{sw(k)}"><span class="num">0{i+1}</span></div><div class="bd"><h3>{n}</h3><p>{d}</p><ul>{"".join(f"<li>{x}</li>" for x in tags)}</ul><a class="link" href="{p.u("comptoirs")}#{anc}">{t("En savoir plus", "Learn more")} {ARROW}</a></div></article>' for i, (k, n, d, tags, anc) in enumerate(mats))
    proc = [
        (t('Consultation', 'Consultation'), t('On écoute votre projet, vos goûts et votre budget, en personne ou au téléphone.', 'We listen to your project, taste and budget, in person or by phone.')),
        (t('Choix en salle de montre', 'Showroom selection'), t('Plus de 500 échantillons à toucher, sous un vrai éclairage de cuisine.', '500+ samples to touch, under real kitchen lighting.')),
        (t('Prise de mesure', 'Measuring'), t('Nos techniciens mesurent sur place pour une coupe au millimètre.', 'Our technicians measure on site for a millimetre-perfect cut.')),
        (t('Installation', 'Installation'), t('Coupe et pose par notre équipe. Vous n’avez qu’à profiter.', 'Cut and installed by our team. All you do is enjoy it.')),
    ]
    pr = ''.join(f'<div class="pstep" data-reveal><div class="dot">{i+1}</div><h3>{h}</h3><p>{d}</p></div>' for i, (h, d) in enumerate(proc))
    home_real = REAL[:5]
    cls = ['a', 'b', 'c', 'd', 'e']
    rg = ''.join(f'<a class="ritem {cls[i]}" data-reveal href="{p.u("realisations")}"><img loading="lazy" src="{UP}{f}" alt="{esc(t(tf, te))}"><span class="cap"><span><small>{t(lf, le)}</small>{t(tf, te)}</span></span></a>' for i, (f, th, tf, te, c, lf, le) in enumerate(home_real))
    brands = ['<span class="u">Prémoulé</span>', '<span>Silestone</span>', '<span class="s">Caesarstone</span>', '<span class="u">Dekton</span>', '<span>Hanstone</span>', '<span class="s">Viatera</span>', '<span>Vicostone</span>', '<span class="u">Technistone</span>', '<span class="s">Quantra</span>', '<span>Richelieu</span>', '<span class="u">Blanco</span>', '<span class="s">Slabica</span>', '<span>Cosentino</span>']
    br = ''.join(brands)
    revs = [
        (t('Service impeccable du début à la fin. Le quartz est encore plus beau que l’échantillon.', 'Flawless service from start to finish. The quartz looks even better than the sample.'), 'M. L.', t('Cuisine · Fleurimont', 'Kitchen · Fleurimont')),
        (t('Conseils honnêtes en salle de montre et installation rapide. On recommande sans hésiter.', 'Honest advice in the showroom and a fast install. We recommend them without hesitation.'), 'S. B.', t('Salle de bain · Rock Forest', 'Bathroom · Rock Forest')),
        (t('Comme entrepreneur, je fais couper toutes mes pièces ici. Fiable et précis, à chaque fois.', 'As a contractor, I get all my tops cut here. Reliable and precise, every time.'), 'J.-F. R.', t('Entrepreneur · Magog', 'Contractor · Magog')),
    ]
    rv = ''.join(f'<div class="rev" data-reveal><div class="st">★★★★★</div><q>{q}</q><div class="who"><i>{w[0]}</i><span><b style="color:var(--ink);font-weight:600">{w}</b><br>{d}</span></div></div>' for q, w, d in revs)
    body = f'''
<section class="hero3d" id="hero3d"><div class="stick">
 <canvas id="k3d" aria-label="{t('Cuisine 3D dont les matériaux changent au défilement', '3D kitchen whose materials change as you scroll')}"></canvas>
 <div class="grad"></div>
 <div class="steps">{sh}</div>
 <div class="chip3d" id="chip3d"><span class="sw" id="chipsw"></span><div><b id="chipc"></b><span id="chipd"></span></div></div>
 <div class="hprog" id="hprog"><i><b></b></i><i><b></b></i><i><b></b></i><i><b></b></i></div>
 <div class="scrollhint" id="shint">{t('Défiler', 'Scroll')}<i></i></div>
</div></section>
<section class="trust"><div class="wrap"><div class="in">{tr}</div></div></section>
<section class="sec statement"><div class="wrap">
 <span class="eyebrow" data-reveal>{t('Multi Comptoirs', 'Multi Comptoirs')}</span>
 <p data-words>{stmt}</p>
 <div class="stats">{st}</div>
</div></section>
<section class="sec mats" id="mats"><div class="wrap head">
 <div><span class="eyebrow" data-reveal>{t('Nos matériaux', 'Our materials')}</span><h2 data-split style="margin-top:18px">{t('Sept familles,<br><em>une seule adresse.</em>', 'Seven families,<br><em>one address.</em>')}</h2></div>
 <a class="btn ghost" data-reveal href="{p.u('comptoirs')}">{t('Tous les comptoirs', 'All countertops')} {ARROW}</a>
</div><div class="mtrack" id="mtrack">{mc}</div></section>
<section class="sec"><div class="wrap">
 <span class="eyebrow" data-reveal>{t('Comment ça marche', 'How it works')}</span>
 <h2 data-split style="margin-top:18px;max-width:16ch">{t('De l’idée à la pose, <em>en quatre étapes.</em>', 'From idea to install, <em>in four steps.</em>')}</h2>
 <div class="process"><div class="bar"><i id="pbar"></i></div>{pr}</div>
</div></section>
<section class="sec" style="padding-top:0"><div class="wrap split">
 <div class="media" data-reveal><img src="{a}img/hero-ilot.jpg" alt="{t('Îlot de cuisine moderne au comptoir blanc', 'Modern kitchen island with white countertop')}" data-par><span class="tag">{t('Salle de montre · 4035, boul. Industriel', 'Showroom · 4035 boul. Industriel')}</span></div>
 <div><span class="eyebrow" data-reveal>{t('Salle de montre', 'Showroom')}</span><h2 data-split style="margin:18px 0 22px">{t('Ouverte au public, <em>même le soir.</em>', 'Open to the public, <em>even evenings.</em>')}</h2>
 <p class="lead" data-reveal>{t('Venez voir les dalles en vrai, comparer les couleurs côte à côte et repartir avec une idée claire de votre projet.', 'See the slabs in person, compare colours side by side and leave with a clear plan for your project.')}</p>
 <div data-reveal>{hours(p)}</div>
 <div data-reveal style="display:flex;gap:12px;flex-wrap:wrap"><a class="btn" href="{MAPL}" target="_blank" rel="noopener">{t('Itinéraire', 'Directions')} {ARROW}</a><a class="btn ghost" href="{TELH}">{TEL}</a></div></div>
</div></section>
<section class="sec" style="padding-top:0"><div class="wrap">
 <div style="display:flex;justify-content:space-between;align-items:flex-end;gap:20px;flex-wrap:wrap"><div><span class="eyebrow" data-reveal>{t('Réalisations', 'Projects')}</span><h2 data-split style="margin-top:18px">{t('Des cuisines <em>bien de chez nous.</em>', 'Kitchens <em>made right here.</em>')}</h2></div>
 <a class="btn ghost" data-reveal href="{p.u('realisations')}">{t('Voir toutes les réalisations', 'See all projects')} {ARROW}</a></div>
 <div class="rgrid">{rg}</div>
</div></section>
<section class="sec dark prosban"><div class="bgimg" style="background-image:url({a}img/atelier-cnc.jpg)" data-par></div><div class="wrap in">
 <div><span class="eyebrow" data-reveal>{t('Pour les pros', 'For the trade')}</span><h2 data-split style="margin:18px 0 22px">{t('Entrepreneurs, revendeurs, <em>fabricants d’armoires.</em>', 'Contractors, dealers, <em>cabinet makers.</em>')}</h2>
 <p class="lead" data-reveal>{t('Nous fournissons les fabricants d’armoires et les centres de rénovation de la région. Coupe sur plan, ramassage en semaine et un service qui suit votre rythme de chantier.', 'We supply the region’s cabinet makers and renovation centres. Cut-to-plan, weekday pick-up and service that keeps up with your job site.')}</p>
 <a class="btn" data-reveal href="{p.u('pros')}">{t('Espace pros', 'Trade services')} {ARROW}</a></div>
 <ul data-reveal><li><i>01</i>{t('Centre de coupe sur plan', 'Cut-to-plan centre')}</li><li><i>02</i>{t('Comptoirs moulés Prémoulé', 'Prémoulé post-formed tops')}</li><li><i>03</i>{t('Ramassage lun. – jeu. 8 h – 16 h', 'Pick-up Mon – Thu 8 am – 4 pm')}</li><li><i>04</i>{t('Portes et quincaillerie en volume', 'Doors and hardware in volume')}</li></ul>
</div></section>
<div class="brands" aria-label="{t('Marques offertes', 'Brands we carry')}"><div class="row">{br}</div><div class="row" aria-hidden="true">{br}</div></div>
<section class="sec"><div class="wrap">
 <span class="eyebrow" data-reveal>{t('Avis clients', 'Reviews')}</span><h2 data-split style="margin-top:18px">{t('Ce qu’on dit <em>de nous.</em>', 'What people <em>say.</em>')}</h2>
 <div class="reviews">{rv}</div>
 <span class="note-ex">{t('Avis d’exemple : vos vrais avis Google et Facebook s’afficheront ici.', 'Sample reviews: your real Google and Facebook reviews will appear here.')}</span>
</div></section>
{cta(p)}'''
    js = f'<script src="{a}kitchen.min.js" defer></script>\n'
    return doc(p, 'index', t('Multi Comptoirs · Comptoirs de quartz, granit et Dekton à Sherbrooke', 'Multi Comptoirs · Quartz, granite & Dekton countertops in Sherbrooke'),
               t('Centre de coupe et salle de montre à Sherbrooke depuis 2008 : comptoirs de quartz, granit, marbre, Dekton, bois et stratifié, portes d’armoires et quincaillerie. Soumission gratuite.', 'Cutting centre and showroom in Sherbrooke since 2008: quartz, granite, marble, Dekton, wood and laminate countertops, cabinet doors and hardware. Free quote.'), body, js)

# ---------- Comptoirs ----------
def page_comptoirs(p):
    t = p.t; a = p.a
    def swc(k):
        if k == 'acrylique': return 'background:linear-gradient(135deg,#fbfaf8,#e9e6e1)'
        if k == 'stratifie': return 'background:repeating-linear-gradient(90deg,#ebe8e3 0 2px,#e4e0da 2px 4px)'
        return f'background-image:url({a}tex/{k}-s.jpg)'
    cs = ''.join(f'<button class="swatch{" on" if k == "calacatta" else ""}" data-c="{k}"><i style="{swc(k)}"></i>{t(fr, en)}</button>' for k, fr, en, dfr, den, g in COUNTERS)
    def swd(c): return f'background-image:url({a}tex/{c[4:]}-s.jpg)' if c.startswith('tex:') else f'background:{c}'
    ds = ''.join(f'<button class="swatch{" on" if k == "blanc" else ""}" data-d="{k}"><i style="{swd(c)}"></i>{t(fr, en)}</button>' for k, fr, en, dfr, den, c in DOORS)
    hs = ''.join(f'<button class="swatch{" on" if k == "noir" else ""}" data-h="{k}"><i style="background:{c}"></i>{t(fr, en)}</button>' for k, fr, en, c in HANDLES)
    viz = f'''<section class="sec-sm" id="visualiseur"><div class="wrap">
 <span class="eyebrow" data-reveal>{t('Visualiseur 3D', '3D visualizer')}</span>
 <h2 data-split style="margin-top:18px;max-width:17ch">{t('Essayez avant <em>de choisir.</em>', 'Try it before <em>you choose.</em>')}</h2>
 <p class="lead" data-reveal style="margin-top:20px">{t('Changez le comptoir, les portes et les poignées, puis faites pivoter la cuisine. Votre combinaison suit dans la demande de soumission.', 'Swap the countertop, doors and pulls, then rotate the kitchen. Your combination carries over to your quote request.')}</p>
 <div class="viz" data-reveal>
  <div class="stage"><canvas id="viz3d" aria-label="{t('Cuisine 3D interactive', 'Interactive 3D kitchen')}"></canvas>
   <div class="hint"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3M18 3v4h-4M6 21v-4h4"/></svg>{t('Glissez pour pivoter · molette pour zoomer', 'Drag to rotate · scroll to zoom')}</div>
   <div class="now"><span>{t('Comptoir', 'Counter')} : <b id="nowc"></b></span><span>{t('Portes', 'Doors')} : <b id="nowd"></b></span><span>{t('Poignées', 'Pulls')} : <b id="nowh"></b></span></div></div>
  <div class="panel">
   <div class="tabs" role="tablist"><button class="on" data-tab="c">{t('Comptoir', 'Counter')}</button><button data-tab="d">{t('Portes', 'Doors')}</button><button data-tab="h">{t('Poignées', 'Pulls')}</button></div>
   <div class="swgrp on" data-grp="c"><h5>{t('Matériau du comptoir', 'Countertop material')}</h5><div class="swatches">{cs}</div></div>
   <div class="swgrp" data-grp="d"><h5>{t('Portes d’armoires', 'Cabinet doors')}</h5><div class="swatches">{ds}</div></div>
   <div class="swgrp" data-grp="h"><h5>{t('Poignées', 'Pulls')}</h5><div class="swatches">{hs}</div></div>
   <div class="desc" id="vizdesc"></div>
   <a class="btn" id="vizcta" href="{p.u('soumission')}">{t('Soumission pour cette combinaison', 'Quote this combination')} {ARROW}</a>
  </div>
 </div>
</div></section>'''
    rows = [
        ('quartz', 'Quartz', t('Surface solide d’ingénierie', 'Engineered solid surface'), ['calacatta', 'statuario'],
         t('Composé d’environ 93 à 97 % de pierre et de résine, le quartz est fabriqué en usine : la couleur est uniforme d’une dalle à l’autre.', 'Made of roughly 93 to 97% stone bound with resin, quartz is factory-made, so colour stays consistent from slab to slab.'),
         [t('Non poreux, résiste aux taches et aux rayures', 'Non-porous, stain and scratch resistant'), t('Aucun scellant à appliquer', 'No sealing needed'), t('Immense choix de couleurs et de veinages', 'Huge range of colours and veining')],
         ['Hanstone', 'Silestone', 'Viatera', 'Quantra', 'Caesarstone', 'Technistone', 'Vicostone'], ''),
        ('granit', t('Granit', 'Granite'), t('Pierre naturelle polie', 'Polished natural stone'), ['granit-dore', 'granit-blanc'],
         t('Chaque pièce est unique : le granit est taillé dans la pierre puis poli. Une surface de caractère qui traverse les décennies.', 'Every piece is unique: granite is cut from natural stone, then polished. A surface with character that lasts for decades.'),
         [t('Excellente résistance à la chaleur', 'Excellent heat resistance'), t('Résiste aux rayons UV et aux rayures', 'UV and scratch resistant'), t('Couleurs Cosentino', 'Cosentino colours')],
         ['Sensa®', 'Cosentino'], t('Sensa® : garantie 15 ans contre les taches', 'Sensa®: 15-year stain warranty')),
        ('marbre', t('Marbre', 'Marble'), t('Le luxe du veinage naturel', 'The luxury of natural veining'), ['carrara'],
         t('Le marbre Bianco Carrara apporte une élégance intemporelle aux îlots, vanités et dosserets. Une pierre vivante qui se patine avec le temps.', 'Bianco Carrara marble brings timeless elegance to islands, vanities and backsplashes. A living stone that develops a patina over time.'),
         [t('Pièce unique, veinage naturel', 'One-of-a-kind natural veining'), t('Idéal pour vanités et dosserets', 'Ideal for vanities and backsplashes'), t('Conseils d’entretien inclus', 'Care guidance included')], ['Bianco Carrara'], ''),
        ('dekton', 'Dekton®', t('Surface ultra-compacte', 'Ultra-compact surface'), ['dekton-noir', 'dekton-beton'],
         t('Un mélange de matières premières proches du verre et de la porcelaine, pressé à très haute pression. Le plus résistant de nos matériaux.', 'A blend of raw materials similar to glass and porcelain, pressed at extreme pressure. The toughest material we carry.'),
         [t('Résiste au feu, au gel et aux rayures', 'Fire, frost and scratch resistant'), t('Convient à l’extérieur et au commercial', 'Suitable outdoors and commercially'), t('Aussi en revêtement mural ou plancher', 'Also for walls or floors')], ['Cosentino', 'Trilium'], ''),
        ('bois', t('Bois', 'Wood'), t('Chaleureux et réparable', 'Warm and repairable'), ['chene', 'noyer'],
         t('Idéal pour la préparation des repas, le bois peut rester brut, être huilé ou verni, et se jumeler au quartz ou au granit. Multi Comptoirs est distributeur Slabica.', 'Ideal for food prep, wood can stay raw, be oiled or varnished, and pairs with quartz or granite. Multi Comptoirs is a Slabica dealer.'),
         [t('Six essences : érable, merisier, noyer, noyer antique, cerisier, caryer', 'Six species: maple, birch, walnut, antique walnut, cherry, hickory'), t('Réparable, se ponce et se rafraîchit', 'Repairable, can be sanded and refreshed'), t('À huiler régulièrement', 'Needs regular oiling')], ['Slabica'], ''),
        ('acrylique', t('Acrylique', 'Acrylic'), t('Surface solide sans joints', 'Seamless solid surface'), ['acrylique'],
         t('Environ un tiers de résine et deux tiers de minéraux naturels : une surface continue, sans joints apparents, réparable.', 'About one-third resin and two-thirds natural minerals: a continuous surface with no visible seams, fully repairable.'),
         [t('Antibactérien : santé et alimentation', 'Antibacterial: healthcare and food service'), t('Non poreux, se nettoie facilement', 'Non-porous, easy to clean'), t('Aucun entretien annuel', 'No yearly maintenance')], [t('Couleurs de type Corian', 'Corian-type colours')], ''),
        ('stratifie', t('Stratifié', 'Laminate'), t('L’option économique', 'The budget-friendly option'), ['stratifie'],
         t('Moulé ou plaqué carré, avec bordure d’acrylique ou de bois. Le plaqué carré réduit les joints et permet des mesures hors standards.', 'Post-formed or square-edged with acrylic or wood edging. Square-edged tops reduce seams and allow custom sizes.'),
         [t('Imite le marbre, le granit et le ciment', 'Mimics marble, granite and concrete'), t('Facile d’entretien', 'Easy care'), t('Livraison rapide', 'Quick turnaround')], ['Prémoulé'], ''),
    ]
    def sqstyle(keys):
        if len(keys) == 2: return 'class="sq duo"', ''.join(f'<i style="background-image:url({a}tex/{k}.jpg)"></i>' for k in keys)
        k = keys[0]
        st = {'acrylique': 'background:linear-gradient(135deg,#fbfaf8,#e5e1db)', 'stratifie': 'background:repeating-linear-gradient(90deg,#ece9e4 0 3px,#e3dfd8 3px 6px)'}.get(k, f'background-image:url({a}tex/{k}.jpg)')
        return f'class="sq" style="{st}"', ''
    mr = ''
    for anc, name, sub, keys, intro, pts, brands, badge in rows:
        c, inner = sqstyle(keys)
        mr += f'''<div class="mrow" id="{anc}"><div {c} data-reveal>{inner}</div>
 <div data-reveal><p class="k">{sub}</p><h3>{name}</h3><p class="muted">{intro}</p>{f'<span class="badge">{badge}</span>' if badge else ''}</div>
 <div data-reveal><p class="k">{t('Points forts', 'Highlights')}</p><ul>{''.join(f'<li>{x}</li>' for x in pts)}</ul><p class="k">{t('Marques et gammes', 'Brands & ranges')}</p><div class="pills">{''.join(f'<span>{b}</span>' for b in brands)}</div></div></div>'''
    def d(n): return '●' * n + f'<i>{"●" * (5 - n)}</i>'
    cmp = [(t('Stratifié', 'Laminate'), 1, 3, 2, 3, t('Non', 'No')), (t('Acrylique', 'Acrylic'), 2, 4, 2, 4, t('Non', 'No')), (t('Bois', 'Wood'), 2, 2, 2, 2, t('Non', 'No')),
           ('Quartz', 3, 5, 3, 5, t('Non', 'No')), (t('Granit', 'Granite'), 3, 4, 5, 4, t('Oui', 'Yes')), (t('Marbre', 'Marble'), 4, 2, 4, 2, t('Non', 'No')), ('Dekton®', 4, 5, 5, 5, t('Oui', 'Yes'))]
    ct = ''.join(f'<tr><td>{n}</td><td class="dots">{"$" * pr}<i>{"$" * (5 - pr)}</i></td><td class="dots">{d(e)}</td><td class="dots">{d(h)}</td><td class="dots">{d(s)}</td><td>{o}</td></tr>' for n, pr, e, h, s, o in cmp)
    body = phero(p, t('Comptoirs sur mesure', 'Custom countertops'), t('Comptoirs <em>sur mesure.</em>', 'Custom <em>countertops.</em>'),
                 t('Stratifié, acrylique, bois, quartz, granit, marbre ou Dekton : on vous aide à choisir la surface qui convient à votre cuisine, votre salle de bain et votre budget.', 'Laminate, acrylic, wood, quartz, granite, marble or Dekton: we help you pick the right surface for your kitchen, bathroom and budget.'), 'cascade', t('Comptoirs', 'Countertops')) + viz + f'''
<section class="sec-sm"><div class="wrap">
 <span class="eyebrow" data-reveal>{t('Les matériaux', 'The materials')}</span><h2 data-split style="margin:18px 0 50px">{t('Trouver <em>la bonne surface.</em>', 'Find <em>the right surface.</em>')}</h2>
 {mr}
</div></section>
<section class="sec-sm"><div class="wrap">
 <span class="eyebrow" data-reveal>{t('Comparatif', 'Comparison')}</span><h2 data-split style="margin-top:18px">{t('En un coup d’œil.', 'At a glance.')}</h2>
 <div class="cmpwrap" data-reveal><table class="cmp"><thead><tr><th>{t('Matériau', 'Material')}</th><th>{t('Budget', 'Budget')}</th><th>{t('Entretien facile', 'Easy care')}</th><th>{t('Chaleur', 'Heat')}</th><th>{t('Taches', 'Stains')}</th><th>{t('Extérieur', 'Outdoor')}</th></tr></thead><tbody>{ct}</tbody></table></div>
 <p class="small">{t('Indications générales. Nos conseillers précisent selon la couleur et la gamme choisies.', 'General guidance only. Our advisors will confirm based on the colour and range you choose.')}</p>
</div></section>
{cta(p)}'''
    js = f'<script src="{a}kitchen.min.js" defer></script>\n'
    return doc(p, 'comptoirs', t('Comptoirs de quartz, granit, marbre, Dekton et bois · Multi Comptoirs Sherbrooke', 'Quartz, granite, marble, Dekton & wood countertops · Multi Comptoirs Sherbrooke'),
               t('Visualiseur 3D et guide des matériaux : quartz, granit Sensa, marbre, Dekton, bois Slabica, acrylique et stratifié Prémoulé. Centre de coupe à Sherbrooke.', '3D visualizer and materials guide: quartz, Sensa granite, marble, Dekton, Slabica wood, acrylic and Prémoulé laminate. Cutting centre in Sherbrooke.'), body, js)

# ---------- Portes ----------
def page_portes(p):
    t = p.t; a = p.a
    doors = [
        (t('Bois', 'Wood'), t('Conçue selon vos besoins, avec un vaste choix de moulures et d’accessoires. Bois brut, vernis, teint ou huilé.', 'Built to your needs with a wide choice of mouldings and accessories. Raw, varnished, stained or oiled.'),
         [t('Pin clair', 'Clear pine'), t('Peuplier', 'Poplar'), t('Pin noueux', 'Knotty pine'), t('Chêne', 'Oak'), t('Frêne blanc', 'White ash'), t('Merisier', 'Birch'), t('Érable', 'Maple'), t('Cerisier', 'Cherry'), t('Acajou', 'Mahogany'), t('Noyer noir', 'Black walnut')]),
        (t('Thermoplastique', 'Thermofoil'), t('Porte monocoque sans joint. Toutes les couleurs sont offertes dans tous les modèles, avec une garantie exclusive de 10 ans.', 'Seamless one-piece door. Every colour comes in every style, with an exclusive 10-year warranty.'),
         [t('Nouveau : Karisma', 'New: Karisma'), t('Nouveau : Velour Touch', 'New: Velour Touch'), t('Garantie 10 ans', '10-year warranty')]),
        (t('Polyester PurTflex Évolution', 'PurTflex Évolution polyester'), t('Porte 5 morceaux à la technologie novatrice : résiste à la chaleur, à l’abrasion et aux produits chimiques. Quatre modèles, verrières et moulures assorties.', '5-piece door with innovative technology: resists heat, abrasion and chemicals. Four styles with matching glass inserts and mouldings.'),
         [t('4 modèles', '4 styles'), t('Verrières', 'Glass inserts'), t('Facile d’entretien', 'Easy care')]),
        (t('Polyester et mélamine Avanti', 'Avanti polyester & melamine'), t('Portes 5 pièces de première qualité, offertes dans une variété de couleurs et de textures tendance, à prix abordable.', 'Premium 5-piece doors in a variety of on-trend colours and textures, at an affordable price.'),
         ['Allegra', 'Delfino', 'Dolce', 'Fascination', 'Fusion', t('Panneau uni', 'Flat panel'), 'Shaker 90°', t('Tendance 45° et 90°', 'Tendance 45° & 90°')]),
    ]
    dc = ''.join(f'<div class="card" data-reveal><div class="num">0{i+1}</div><h3>{n}</h3><p>{d}</p><div class="pills">{"".join(f"<span>{x}</span>" for x in tags)}</div></div>' for i, (n, d, tags) in enumerate(doors))
    hw = [
        ('poignees', t('Poignées et quincaillerie', 'Pulls & hardware'), t('Poignées Richelieu et Rocheleau, charnières et coulisses à fermeture douce pour finir le look.', 'Richelieu and Rocheleau pulls, soft-close hinges and slides to finish the look.'), ['Richelieu', 'Rocheleau', t('Charnières', 'Hinges'), t('Coulisses', 'Slides')]),
        ('salle-bain', t('Éviers et robinets', 'Sinks & faucets'), t('Éviers sous-plan, semi-encastrés ou vasques, et robinetterie assortie, coupés et installés avec votre comptoir.', 'Undermount, semi-recessed or vessel sinks and matching faucets, cut and installed with your countertop.'), ['Blanco', 'Bristol', 'Gemini']),
        ('echantillons', t('Et plus encore', 'And more'), t('Poubelles intégrées, accessoires d’armoires et petites touches qui changent tout au quotidien.', 'Built-in bins, cabinet accessories and small touches that make all the difference every day.'), [t('Accessoires', 'Accessories'), t('Rangement', 'Storage')]),
    ]
    hc = ''.join(f'<div class="card img" data-reveal><div class="ph" style="background-image:url({a}img/{im}.jpg)"></div><div class="bd"><h3>{n}</h3><p>{d}</p><div class="pills">{"".join(f"<span>{x}</span>" for x in tags)}</div></div></div>' for im, n, d, tags in hw)
    body = phero(p, t('Portes d’armoires', 'Cabinet doors'), t('Portes, poignées <em>et éviers.</em>', 'Doors, pulls <em>and sinks.</em>'),
                 t('Rafraîchir une cuisine sans tout refaire : changez les portes, la quincaillerie et l’évier, et agencez-les à votre nouveau comptoir.', 'Refresh a kitchen without starting over: change the doors, hardware and sink, and match them to your new countertop.'), 'portes-sombres', t('Portes & quincaillerie', 'Doors & hardware')) + f'''
<section class="sec-sm"><div class="wrap">
 <span class="eyebrow" data-reveal>{t('Quatre gammes de portes', 'Four door ranges')}</span><h2 data-split style="margin-top:18px;max-width:18ch">{t('Du bois massif <em>au polyester.</em>', 'From solid wood <em>to polyester.</em>')}</h2>
 <div class="cards">{dc}</div>
</div></section>
<section class="sec-sm"><div class="wrap split flip">
 <div class="media wide" data-reveal><img src="{a}img/portes-sombres.jpg" alt="" data-par></div>
 <div><span class="eyebrow" data-reveal>{t('Visualiseur 3D', '3D visualizer')}</span><h2 data-split style="margin:18px 0 22px">{t('Agencez portes <em>et comptoir.</em>', 'Match doors <em>and counter.</em>')}</h2>
 <p class="lead" data-reveal>{t('Essayez le blanc mat, le vert sauge, le bleu marine ou le bois sur notre cuisine 3D, avec le comptoir de votre choix.', 'Try matte white, sage green, navy or wood on our 3D kitchen, with the countertop of your choice.')}</p>
 <a class="btn" data-reveal href="{p.u('comptoirs')}#visualiseur">{t('Ouvrir le visualiseur', 'Open the visualizer')} {ARROW}</a></div>
</div></section>
<section class="sec-sm"><div class="wrap">
 <span class="eyebrow" data-reveal>{t('Quincaillerie', 'Hardware')}</span><h2 data-split style="margin-top:18px">{t('Les détails <em>qui finissent tout.</em>', 'The details <em>that finish it all.</em>')}</h2>
 <div class="cards three">{hc}</div>
</div></section>
{cta(p)}'''
    return doc(p, 'portes', t('Portes d’armoires, quincaillerie et éviers · Multi Comptoirs Sherbrooke', 'Cabinet doors, hardware & sinks · Multi Comptoirs Sherbrooke'),
               t('Portes d’armoires en bois, thermoplastique, polyester PurTflex et Avanti; poignées Richelieu, éviers Blanco. Salle de montre à Sherbrooke.', 'Wood, thermofoil, PurTflex and Avanti polyester cabinet doors; Richelieu pulls, Blanco sinks. Showroom in Sherbrooke.'), body)

# ---------- Réalisations ----------
def page_realisations(p):
    t = p.t
    cats = [('all', t('Tout', 'All')), ('quartz', 'Quartz'), ('granit', t('Granit et marbre', 'Granite & marble')), ('bois', t('Bois', 'Wood')), ('dekton', 'Dekton'), ('sdb', t('Salle de bain', 'Bathroom')), ('details', t('Détails', 'Details'))]
    fl = ''.join(f'<button class="{"on" if k == "all" else ""}" data-f="{k}">{n}</button>' for k, n in cats)
    items = ''
    for i, (f, th, tf, te, c, lf, le) in enumerate(REAL):
        src = thumb(f) if th else UP + f
        items += f'<a class="ritem" data-cat="{c}" href="{UP}{f}" data-full="{UP}{f}" data-cap="{esc(t(tf, te))}"><img loading="lazy" src="{src}" alt="{esc(t(tf, te))}"><span class="cap"><span><small>{t(lf, le)}</small>{t(tf, te)}</span></span></a>'
    body = phero(p, t('Réalisations', 'Projects'), t('Nos <em>réalisations.</em>', 'Our <em>projects.</em>'),
                 t('Quartz, granit, bois, Dekton, salles de bain et petits détails de finition : un aperçu de projets réalisés pour nos clients de l’Estrie.', 'Quartz, granite, wood, Dekton, bathrooms and finishing details: a glimpse of projects completed for our Eastern Townships clients.'), 'cuisine-luxe', t('Réalisations', 'Projects')) + f'''
<section class="sec-sm"><div class="wrap">
 <div class="filters" data-reveal>{fl}</div>
 <div class="gal" id="gal">{items}</div>
 <p class="small">{t('Photos : réalisations Multi Comptoirs.', 'Photos: Multi Comptoirs projects.')}</p>
</div></section>
<div class="lb" id="lb" role="dialog" aria-modal="true"><button class="x" aria-label="{t('Fermer', 'Close')}">×</button><button class="pv" aria-label="{t('Précédente', 'Previous')}">←</button><button class="nx" aria-label="{t('Suivante', 'Next')}">→</button><div><img alt=""><div class="cp"></div></div></div>
{cta(p, t('Votre cuisine, <em>la prochaine?</em>', 'Your kitchen, <em>next?</em>'))}'''
    return doc(p, 'realisations', t('Réalisations · Multi Comptoirs Sherbrooke', 'Projects · Multi Comptoirs Sherbrooke'),
               t('Galerie de comptoirs de quartz, granit, marbre, bois et Dekton réalisés par Multi Comptoirs à Sherbrooke.', 'Gallery of quartz, granite, marble, wood and Dekton countertops by Multi Comptoirs in Sherbrooke.'), body)

# ---------- Pros ----------
def page_pros(p):
    t = p.t; a = p.a
    sv = [
        (t('Centre de coupe', 'Cutting centre'), t('Envoyez votre plan : on coupe vos comptoirs au millimètre, prêts à poser ou installés par notre équipe.', 'Send your plan: we cut your tops to the millimetre, ready to install or installed by our team.')),
        (t('Fabricants d’armoires', 'Cabinet makers'), t('Comptoirs moulés et carrés Prémoulé, portes 5 morceaux et thermoplastiques pour vos projets clés en main.', 'Prémoulé post-formed and square tops, 5-piece and thermofoil doors for your turnkey projects.')),
        (t('Centres de rénovation', 'Renovation centres'), t('Nous fournissons les centres de rénovation de la région en comptoirs et en portes.', 'We supply the region’s renovation centres with countertops and doors.')),
        (t('Plan de commande', 'Order form'), t('Un plan recto verso simple pour commander sans erreur : mesures, chants, découpes et dosserets.', 'A simple two-sided form to order error-free: measurements, edges, cut-outs and backsplashes.')),
    ]
    sc = ''.join(f'<div class="card" data-reveal><div class="num">0{i+1}</div><h3>{h}</h3><p>{d}</p></div>' for i, (h, d) in enumerate(sv))
    body = phero(p, t('Entrepreneurs · revendeurs', 'Contractors · dealers'), t('Le centre de coupe <em>des pros.</em>', 'The pros’ <em>cutting centre.</em>'),
                 t('Entrepreneurs, revendeurs et fabricants d’armoires : un partenaire local, précis et fiable, qui comprend vos échéanciers de chantier.', 'Contractors, dealers and cabinet makers: a precise, reliable local partner that understands your job-site schedules.'), 'atelier-cnc', 'Pros') + f'''
<section class="sec-sm"><div class="wrap">
 <span class="eyebrow" data-reveal>{t('Services aux pros', 'Trade services')}</span><h2 data-split style="margin-top:18px;max-width:16ch">{t('Tout pour <em>vos chantiers.</em>', 'Everything <em>for your jobs.</em>')}</h2>
 <div class="cards">{sc}</div>
</div></section>
<section class="sec-sm"><div class="wrap split">
 <div class="media" data-reveal><img src="{a}img/atelier-dalles.jpg" alt="" data-par></div>
 <div><span class="eyebrow" data-reveal>{t('Ramassage', 'Pick-up')}</span><h2 data-split style="margin:18px 0 22px">{t('Prêt quand <em>vous l’êtes.</em>', 'Ready when <em>you are.</em>')}</h2>
 <p class="lead" data-reveal>{t('Votre commande est prête? Passez la prendre au 4035, boul. Industriel.', 'Order ready? Pick it up at 4035 boul. Industriel.')}</p>
 <div data-reveal>{hours(p, True)}</div>
 <div data-reveal style="display:flex;gap:12px;flex-wrap:wrap"><a class="btn" href="{p.u('soumission')}?type=pro">{t('Ouvrir un compte pro', 'Open a trade account')} {ARROW}</a><a class="btn ghost" href="mailto:{MAIL}?subject={t('Plan%20de%20commande', 'Order%20form')}">{t('Demander le plan de commande', 'Request the order form')}</a></div></div>
</div></section>
{cta(p, t('Un projet <em>à soumissionner?</em>', 'A job <em>to quote?</em>'), t('Envoyez vos plans et vos quantités : nous vous revenons rapidement avec un prix.', 'Send your plans and quantities and we’ll get back to you quickly with pricing.'))}'''
    return doc(p, 'pros', t('Services aux entrepreneurs et revendeurs · Multi Comptoirs', 'Trade services for contractors & dealers · Multi Comptoirs'),
               t('Centre de coupe à Sherbrooke pour entrepreneurs, revendeurs et fabricants d’armoires : comptoirs Prémoulé, coupe sur plan, ramassage en semaine.', 'Sherbrooke cutting centre for contractors, dealers and cabinet makers: Prémoulé tops, cut-to-plan, weekday pick-up.'), body)

# ---------- Liquidations ----------
def page_liquidations(p):
    t = p.t; a = p.a
    it = [
        ('quartz-sable', t('Retailles de quartz et de granit', 'Quartz & granite offcuts'), t('Parfaites pour une vanité, un comptoir de salle de lavage ou un petit îlot. Couleurs et formats variés.', 'Perfect for a vanity, laundry counter or small island. Assorted colours and sizes.')),
        ('stratifie', t('Stratifié en fin de série', 'End-of-line laminate'), t('Comptoirs moulés et couleurs discontinuées à petits prix, prêts à couper.', 'Post-formed tops and discontinued colours at small prices, ready to cut.')),
        ('chene', t('Portes et quincaillerie en surplus', 'Surplus doors & hardware'), t('Portes, poignées et accessoires en quantités limitées. Premier arrivé, premier servi.', 'Doors, pulls and accessories in limited quantities. First come, first served.')),
    ]
    def bg(k): return 'background:repeating-linear-gradient(90deg,#ece9e4 0 3px,#e3dfd8 3px 6px)' if k == 'stratifie' else f'background-image:url({a}tex/{k}.jpg)'
    cards = ''.join(f'<div class="card img" data-reveal><div class="ph" style="{bg(k)}"></div><div class="bd"><span class="tagl">{t("Petits prix", "Low prices")}</span><h3>{h}</h3><p>{d}</p><div class="pills"><span>{t("Quantités limitées", "Limited quantities")}</span><span>{t("En salle de montre", "In the showroom")}</span></div></div></div>' for k, h, d in it)
    body = phero(p, t('Liquidations', 'Clearance'), t('Bonnes affaires <em>en pierre.</em>', 'Great deals <em>in stone.</em>'),
                 t('Pour vos comptoirs de cuisine ou de salle de bain, nous avons plusieurs matériaux à petits prix. L’inventaire change souvent : passez nous voir.', 'For your kitchen or bathroom countertops, we have plenty of materials at low prices. Stock changes often, so come by.'), 'entrepot-pierre', t('Liquidations', 'Clearance')) + f'''
<section class="sec-sm liq"><div class="wrap">
 <span class="eyebrow" data-reveal>{t('En ce moment', 'Right now')}</span><h2 data-split style="margin-top:18px">{t('À saisir <em>rapidement.</em>', 'Grab them <em>fast.</em>')}</h2>
 <div class="cards three">{cards}</div>
 <span class="note-ex">{t('Catégories d’exemple : l’inventaire réel peut être mis à jour par Multi Comptoirs.', 'Sample categories: real stock can be updated by Multi Comptoirs.')}</span>
</div></section>
<section class="sec-sm"><div class="wrap split flip">
 <div class="media wide" data-reveal><img src="{a}img/echantillons.jpg" alt="" data-par></div>
 <div><span class="eyebrow" data-reveal>Facebook</span><h2 data-split style="margin:18px 0 22px">{t('Les arrivages, <em>en premier.</em>', 'New arrivals, <em>first.</em>')}</h2>
 <p class="lead" data-reveal>{t('Nous publions nos liquidations sur Facebook dès qu’elles arrivent. Abonnez-vous pour ne rien manquer.', 'We post clearance items on Facebook as soon as they come in. Follow us so you never miss one.')}</p>
 <a class="btn blue" data-reveal href="{FB}" target="_blank" rel="noopener">{t('Suivre Multi Comptoirs', 'Follow Multi Comptoirs')} {ARROW}</a></div>
</div></section>
{cta(p)}'''
    return doc(p, 'liquidations', t('Liquidations de comptoirs à Sherbrooke · Multi Comptoirs', 'Countertop clearance in Sherbrooke · Multi Comptoirs'),
               t('Retailles de quartz et granit, stratifié en fin de série, portes et quincaillerie à petits prix chez Multi Comptoirs, Sherbrooke.', 'Quartz and granite offcuts, end-of-line laminate, doors and hardware at low prices at Multi Comptoirs, Sherbrooke.'), body)

# ---------- Soumission / Nous joindre ----------
def page_soumission(p):
    t = p.t; a = p.a
    types = [('cuisine', t('Cuisine', 'Kitchen'), t('Comptoirs, îlot, dosseret', 'Counters, island, backsplash')), ('sdb', t('Salle de bain', 'Bathroom'), t('Vanité, lavabo', 'Vanity, basin')),
             ('lavage', t('Salle de lavage', 'Laundry room'), t('Comptoir, évier', 'Counter, sink')), ('commercial', t('Commercial', 'Commercial'), t('Restaurant, bureau, santé', 'Restaurant, office, healthcare')),
             ('portes', t('Portes d’armoires', 'Cabinet doors'), t('Rafraîchir la cuisine', 'Refresh the kitchen')), ('pro', t('Je suis un pro', 'I’m in the trade'), t('Entrepreneur, revendeur', 'Contractor, dealer'))]
    to = ''.join(f'<label class="opt"><input type="radio" name="type" value="{k}"{" checked" if i == 0 else ""}><span>{n}<small>{d}</small></span></label>' for i, (k, n, d) in enumerate(types))
    mats = [('quartz', 'Quartz', 'calacatta'), ('granit', t('Granit', 'Granite'), 'granit-dore'), ('marbre', t('Marbre', 'Marble'), 'carrara'), ('dekton', 'Dekton', 'dekton-noir'),
            ('bois', t('Bois', 'Wood'), 'chene'), ('acrylique', t('Acrylique', 'Acrylic'), None), ('stratifie', t('Stratifié', 'Laminate'), None), ('nsp', t('Je ne sais pas encore', 'Not sure yet'), None)]
    def sws(k): return f'background-image:url({a}tex/{k}-s.jpg)' if k else 'background:linear-gradient(135deg,#fbfaf8,#e1ddd6)'
    mo = ''.join(f'<label class="opt"><input type="radio" name="mat" value="{k}"{" checked" if k == "nsp" else ""}><span><i class="sw" style="{sws(tx)}"></i>{n}</span></label>' for k, n, tx in mats)
    body = f'''<section class="phero" style="padding-bottom:20px"><div class="wrap"><div class="top">
 <div><div class="crumbs" data-reveal><a href="{p.u('index')}">{t('Accueil', 'Home')}</a> / {t('Nous joindre', 'Contact')}</div><h1 data-split>{t('Votre soumission, <em>gratuite.</em>', 'Your quote, <em>free.</em>')}</h1></div>
 <div><p class="lead" data-reveal>{t('Quatre petites étapes, moins de deux minutes. Un conseiller vous revient avec une soumission claire.', 'Four quick steps, under two minutes. An advisor will get back to you with a clear quote.')}</p></div></div></div></section>
<section class="sec-sm" style="padding-top:40px"><div class="wrap contactgrid">
 <form class="qform" id="qform" novalidate data-reveal>
  <div class="qsteps"><i class="on"></i><i></i><i></i><i></i></div>
  <div class="qpane on" data-q="0"><h3>{t('Quel est votre projet?', 'What’s your project?')}</h3><p class="muted">{t('Choisissez ce qui décrit le mieux votre demande.', 'Pick what best describes your request.')}</p><div class="opts">{to}</div></div>
  <div class="qpane" data-q="1"><h3>{t('Un matériau en tête?', 'A material in mind?')}</h3><p class="muted">{t('Aucun souci si vous hésitez : on vous conseille en salle de montre.', 'No worries if you’re unsure: we’ll guide you in the showroom.')}</p><div class="opts">{mo}</div>
   <div class="fld" style="margin-top:18px"><label for="combo">{t('Combinaison du visualiseur', 'Visualizer combination')}</label><input id="combo" name="combo" placeholder="{t('Ex. : Quartz Calacatta, portes vert sauge', 'E.g. Calacatta quartz, sage green doors')}"></div></div>
  <div class="qpane" data-q="2"><h3>{t('Les détails', 'The details')}</h3><p class="muted">{t('Mesures approximatives, forme, évier, dosseret… Tout aide.', 'Approximate measurements, shape, sink, backsplash… Everything helps.')}</p>
   <div class="fields"><div class="fld"><label for="pi">{t('Surface approximative (pi²)', 'Approx. area (sq ft)')}</label><input id="pi" name="pi" inputmode="numeric" placeholder="{t('Ex. : 45', 'E.g. 45')}"></div>
   <div class="fld"><label for="quand">{t('Échéancier', 'Timeline')}</label><select id="quand" name="quand"><option>{t('Dès que possible', 'As soon as possible')}</option><option>{t('D’ici 1 à 3 mois', 'Within 1–3 months')}</option><option>{t('Plus tard cette année', 'Later this year')}</option><option>{t('Je magasine', 'Just browsing')}</option></select></div>
   <div class="fld full"><label for="msg">{t('Décrivez votre projet', 'Describe your project')}</label><textarea id="msg" name="msg" placeholder="{t('Ex. : comptoir en L de 10 pi + îlot de 7 pi, évier sous-plan, chant droit…', 'E.g. 10 ft L-shaped counter + 7 ft island, undermount sink, square edge…')}"></textarea></div>
   <p class="small full" style="margin:0">{t('Vous avez un plan ou des photos? Vous pourrez les joindre au courriel qui s’ouvrira à la fin.', 'Have a plan or photos? You can attach them to the email that opens at the end.')}</p></div></div>
  <div class="qpane" data-q="3"><h3>{t('Vos coordonnées', 'Your details')}</h3><p class="muted">{t('Pour vous envoyer votre soumission.', 'So we can send your quote.')}</p>
   <div class="fields"><div class="fld full"><label for="nom">{t('Nom complet', 'Full name')} *</label><input id="nom" name="nom" autocomplete="name" required><div class="err">{t('Votre nom, s’il vous plaît.', 'Your name, please.')}</div></div>
   <div class="fld"><label for="tel">{t('Téléphone', 'Phone')} *</label><input id="tel" name="tel" type="tel" autocomplete="tel" required><div class="err">{t('Un numéro valide, s’il vous plaît.', 'A valid number, please.')}</div></div>
   <div class="fld"><label for="cour">{t('Courriel', 'Email')} *</label><input id="cour" name="cour" type="email" autocomplete="email" required><div class="err">{t('Un courriel valide, s’il vous plaît.', 'A valid email, please.')}</div></div>
   <div class="fld full"><label for="ville">{t('Ville', 'City')}</label><input id="ville" name="ville" autocomplete="address-level2" placeholder="Sherbrooke"></div></div></div>
  <div class="qpane qdone" data-q="4"><div class="ck">✓</div><h3>{t('Merci!', 'Thank you!')}</h3><p class="muted" style="max-width:42ch;margin:12px auto 0">{t('Votre courriel est prêt à être envoyé à Multi Comptoirs. Un conseiller vous répondra rapidement.', 'Your email is ready to send to Multi Comptoirs. An advisor will reply shortly.')}</p></div>
  <div class="qnav"><button type="button" class="btn ghost" id="qprev" style="visibility:hidden">{t('Retour', 'Back')}</button><button type="button" class="btn" id="qnext">{t('Continuer', 'Continue')} {ARROW}</button></div>
 </form>
 <aside class="cinfo">
  <div class="cbox" data-reveal><h4>{t('Salle de montre', 'Showroom')}</h4><p><b>Multi Comptoirs</b></p><p>{ADDR}<br>{CITY}</p><p style="margin-top:12px"><a class="link" href="{TELH}">{TEL}</a></p><p style="margin-top:8px"><a class="link" href="mailto:{MAIL}">{MAIL}</a></p></div>
  <div class="cbox" data-reveal><h4>{t('Heures d’ouverture', 'Opening hours')}</h4>{hours(p)}</div>
  <div class="mapw" data-reveal><iframe src="{MAPQ}" loading="lazy" title="{t('Carte', 'Map')}" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
 </aside>
</div></section>'''
    return doc(p, 'soumission', t('Soumission gratuite et nous joindre · Multi Comptoirs Sherbrooke', 'Free quote & contact · Multi Comptoirs Sherbrooke'),
               t('Demandez une soumission gratuite pour vos comptoirs ou portes d’armoires. 4035, boul. Industriel, Sherbrooke · 819 564-0008.', 'Request a free quote for your countertops or cabinet doors. 4035 boul. Industriel, Sherbrooke · 819 564-0008.'), body)

BUILD = {'index': page_index, 'comptoirs': page_comptoirs, 'portes': page_portes, 'realisations': page_realisations, 'pros': page_pros, 'liquidations': page_liquidations, 'soumission': page_soumission}
for lang in ('fr', 'en'):
    p = P(lang)
    out = ROOT if lang == 'fr' else os.path.join(ROOT, 'en')
    os.makedirs(out, exist_ok=True)
    for k, fn in BUILD.items():
        with open(os.path.join(out, f'{k}.html'), 'w', encoding='utf-8') as fh: fh.write(fn(p))
print('ok')
