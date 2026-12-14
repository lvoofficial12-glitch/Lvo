#!/usr/bin/env python3
"""Génère art-of-photography/index.html (LVO — The Art of Photography)."""
from html import escape
from pathlib import Path
from PIL import Image

HERE = Path(__file__).resolve().parent
OUT = HERE.parent.parent / 'art-of-photography'
IMG = OUT / 'img'
URL = 'https://lvoofficial12-glitch.github.io/Lvo/art-of-photography/'
EMAIL = 'lvo.official12@gmail.com'

CAT = {'mode': 'Mode', 'portrait': 'Portrait', 'paysage': 'Paysage', 'auto': 'Automobile',
       'archi': 'Architecture', 'mariage': 'Mariage', 'rue': 'Rue', 'luxe': 'Luxe'}

# nom : (photographe, @utilisateur Unsplash, texte alternatif)
P = {
    'mode-1': ('Lauro Rodríguez', 'lgrt', 'Femme en robe de satin et longs gants noirs, lunettes de soleil, en studio'),
    'mode-2': ('Ben Scott', 'ben_scott_photography', 'Mannequin à la coiffure sculpturale, en noir et blanc'),
    'mode-3': ('Ethan Haddox', 'ethanhaddox', 'Femme de dos aux cheveux blonds et aux lunettes jaunes'),
    'mode-4': ('Igor Rand', 'igorrand', 'Femme en robe verte tenant une pomme, éclairage coloré'),
    'mode-5': ('Anni Peng', 'aplab', 'Femme en tailleur bleu sur fond turquoise'),
    'mode-6': ('Onur Senay', 'onurssenay', 'Femme en long manteau beige, en studio'),
    'portrait-1': ('see plus', 'seeplus', 'Portrait d’une jeune femme blonde dans une lumière bleutée'),
    'portrait-2': ('Danie Franco', 'dani_franco', 'Portrait d’une femme drapée d’un tissu ocre'),
    'portrait-3': ('Christian Holzinger', 'pixelatelier', 'Profil de femme sculpté par la lumière sur fond noir'),
    'portrait-4': ('Moein Razavi', 'moein_mra', 'Jeune homme aux cheveux bouclés dans une lumière jaune'),
    'portrait-5': ('Richard Jaimes', 'richardconr', 'Portrait en noir et blanc, visage traversé par l’ombre'),
    'portrait-6': ('Olena Bohovyk', 'olenkasergienko', 'Femme regardant par-dessus son épaule sur fond brun'),
    'paysage-1': ('Sven Pieren', 'sven_pieren', 'Chaînes de montagnes au coucher du soleil'),
    'paysage-2': ('Alessio Soggetti', 'asoggetti', 'Sommet enneigé sous un ciel sombre'),
    'paysage-3': ('Alessio Soggetti', 'asoggetti', 'Crêtes de montagnes sous un ciel d’orage bleuté'),
    'paysage-4': ('Fabrizio Conti', 'conti_photos', 'Montagnes enneigées sous les nuages'),
    'auto-1': ('Samuele Errico Piccarini', 'samuele_piccarini', 'Voiture sport aux phares allumés dans le brouillard, la nuit'),
    'auto-2': ('Thomas De Giorgio', 'ilnevischio', 'Voiture de course filée en mouvement sur la piste'),
    'auto-3': ('Mohammad Alizade', 'mohamadaz', 'Voiture sous un lampadaire bleu, la nuit'),
    'archi-1': ('Leo Manjarrez', 'liogo', 'Architecture blanche minimaliste et silhouette au bord de l’eau'),
    'archi-2': ('Eduardo Gorghetto', 'egorghetto', 'Escalier et murs blancs sous un ciel bleu'),
    'archi-3': ('Victor', 'victor_g', 'Bâtiment de béton aux lignes géométriques'),
    'archi-4': ('Miguel Joya', 'migueljoya', 'Courbes architecturales blanches et lumière zénithale'),
    'mariage-1': ('Jeremy Wong Weddings', 'jeremywongweddings', 'Mariés se tenant la main, leurs ombres sur l’herbe'),
    'mariage-2': ('Foto Pettine', 'fotopettine', 'Mariés marchant dans les collines au soleil couchant'),
    'mariage-3': ('Karsten Winegeart', '_karsten', 'Mariés sous une galerie à colonnes'),
    'mariage-4': ('Nathan Dumlao', 'nate_dumlao', 'Bouquet de mariée dans une lumière dorée'),
    'rue-1': ('lf.Franciz', 'lffranciz', 'Rue de ville la nuit, enseignes néon'),
    'rue-2': ('Filip Mroz', 'mroz', 'Carrefour urbain sous la pluie, la nuit'),
    'rue-3': ('Takashi Watanabe', 'hasu_has', 'Avenue bordée de gratte-ciel illuminés'),
    'rue-4': ('Filip Mroz', 'mroz', 'Tramway rouge sur une rue mouillée, la nuit'),
    'rue-5': ('Patrick Tomasso', 'impatrickt', 'Rue déserte aux rails mouillés, la nuit'),
    'luxe-1': ('Pat Taylor', 'ptaylor_', 'Montre de luxe et son reflet sur fond noir'),
    'luxe-2': ('Laurenz Heymann', 'lagommedia', 'Montre au cadran bleu sur fond sombre'),
    'luxe-3': ('Suhas Hanjar', 'suhashanjar', 'Flacon de parfum sur un velours bleu'),
    'luxe-4': ('Andrey Soldatov', 'andrilliardbond', 'Pièce d’échecs noire sculptée par la lumière'),
}
DIM = {k: Image.open(IMG / f'{k}-900.webp').size for k in P}


def a(s):
    return escape(s, quote=True)


def cat(k):
    return CAT[k.split('-')[0]]


def credit(k):
    return f'{cat(k)} — Photo : {P[k][0]} / Unsplash'


def img(k, sizes='50vw', cls='', lazy=True, alt=None):
    w, h = DIM[k]
    alt = P[k][2] if alt is None else alt
    c = f' class="{cls}"' if cls else ''
    load = ' loading="lazy"' if lazy else ''
    return (f'<img{c} src="img/{k}-900.webp" srcset="img/{k}-900.webp 900w, img/{k}-1800.webp 1800w" '
            f'sizes="{sizes}" width="{w}" height="{h}" alt="{a(alt)}"{load} decoding="async">')


def lb(k):
    """Attributs pour ouvrir la photo dans la visionneuse."""
    return f'data-lb="img/{k}-1800.webp" data-alt="{a(P[k][2])}" data-cap="{a(credit(k))}"'


def orient(k):
    w, h = DIM[k]
    return 'land' if w > h else 'port'


# ---------- Héros : tunnel de photos ----------
TUNNEL = [('mode-4', -24, -6), ('paysage-1', 26, 14), ('auto-1', -30, 18), ('portrait-2', 22, -18),
          ('archi-1', -18, -20), ('rue-1', 30, -4), ('mariage-3', -28, 4), ('luxe-4', 18, 20),
          ('mode-5', -14, 22), ('paysage-4', 28, -16), ('portrait-4', -30, -12), ('rue-4', 14, 6),
          ('archi-4', -22, 16), ('luxe-3', 26, 2)]


def tunnel():
    out = []
    for k, x, y in TUNNEL:
        out.append(f'<div class="tunnel-item {orient(k)}" data-x="{x}" data-y="{y}">{img(k, "30vw", alt="")}</div>')
    return '\n'.join(out)


# ---------- Galerie « Beyond the frame » ----------
EXPO = ['mode-2', 'paysage-3', 'portrait-3', 'auto-2', 'mariage-1', 'archi-2', 'rue-2', 'luxe-1',
        'mode-6', 'rue-3', 'portrait-6', 'mariage-2']
SPEED = [0.15, 0.45, 0.3, 0.6, 0, 0.2, 0.5, 0.8, 0.25, 0.55, 0.35, 0.7]


def expo():
    out = []
    for i, k in enumerate(EXPO, 1):
        if i == 5:  # image pleine largeur
            out.append(f'''<figure class="ex ex-{i} ex-full">
  <div class="ph" data-reveal {lb(k)} data-cursor="Agrandir">{img(k, "100vw")}</div>
  <figcaption class="ex-quote"><span class="eyebrow">N°{i:02d} — {cat(k)}</span><span class="ex-q">Une image ne se regarde pas.<br><em>Elle se vit.</em></span><span class="ex-by">{a(P[k][0])}</span></figcaption>
</figure>''')
            continue
        sz = '(max-width: 760px) 90vw, 45vw' if orient(k) == 'land' else '(max-width: 760px) 80vw, 34vw'
        out.append(f'''<figure class="ex ex-{i} {orient(k)}" data-speed="{SPEED[i-1]}">
  <div class="ph" data-reveal {lb(k)} data-cursor="Agrandir">{img(k, sz)}</div>
  <figcaption><span>N°{i:02d}</span>{cat(k)} <i>—</i> {a(P[k][0])}</figcaption>
</figure>''')
    return '\n'.join(out)


# ---------- Planche-contact ----------
FILM = ['portrait-1', 'auto-3', 'mode-3', 'archi-3', 'mariage-4', 'portrait-5', 'rue-5', 'luxe-2', 'mode-1', 'paysage-4']


def film():
    out = []
    for i, k in enumerate(FILM):
        n = 12 + i
        out.append(f'''<figure class="frame {orient(k)}">
  <div class="frame-ph" {lb(k)} data-cursor="Agrandir">{img(k, "(max-width: 900px) 70vw, 40vw")}</div>
  <figcaption><span>{n}A</span><span>{cat(k)}</span><span>▸ {n + 1}</span></figcaption>
</figure>''')
    return '\n'.join(out)


# ---------- Services ----------
SERVICES = [
    ('Portfolio professionnel', 'Portfolio', 'archi-1',
     'Vos meilleures séries mises en scène comme une exposition. Des images nettes et rapides à charger, même en haute résolution.',
     ['Séries par projet', 'Images haute résolution']),
    ('Site web sur mesure', 'Sur mesure', 'mode-4',
     'Une identité construite autour de votre regard. Aucun gabarit recyclé : votre site ne ressemble qu’à vous.',
     ['Direction artistique', 'Animations', 'Cellulaire d’abord']),
    ('Galerie photographique', 'Galerie', 'rue-4',
     'Des galeries plein écran, classées par projet, qui s’ouvrent d’un clic et se parcourent au doigt sur cellulaire.',
     ['Plein écran', 'Balayage tactile']),
    ('Réservation de séances', 'Réservation', 'mariage-3',
     'Vos clients choisissent leur forfait et leur date en ligne. Moins d’allers-retours par courriel, plus de séances au calendrier.',
     ['Formulaire de réservation', 'Calendrier en ligne']),
    ('Services et tarifs', 'Tarifs', 'luxe-4',
     'Des forfaits clairs qui répondent aux questions avant l’appel et attirent les clients qui correspondent à votre budget.',
     ['Forfaits', 'Questions fréquentes']),
    ('Contact professionnel', 'Contact', 'portrait-2',
     'Un formulaire court et un bouton d’appel visibles partout, pour qu’un visiteur ébloui devienne une demande concrète.',
     ['Formulaire court', 'Bouton d’appel']),
]


def services():
    out = []
    for i, (t, short, k, d, tags) in enumerate(SERVICES, 1):
        tg = ''.join(f'<li>{a(x)}</li>' for x in tags)
        out.append(f'''<li class="svc" data-img="img/{k}-900.webp" data-short="{a(short)}">
  <span class="svc-n">{i:02d}</span>
  <div class="svc-body"><h3>{a(t)}</h3><p>{a(d)}</p><ul class="svc-tags">{tg}</ul></div>
  <div class="svc-thumb">{img(k, "(max-width: 900px) 40vw, 1px", alt="")}</div>
</li>''')
    return '\n'.join(out)


def dial():
    stops = ['1.4', '2', '2.8', '4', '5.6', '8', '11', '16', '22']
    ticks, labels = [], []
    for i in range(72):
        ang = i * 5
        long = i % 8 == 0
        ticks.append(f'<line x1="200" y1="{14 if long else 20}" x2="200" y2="30" transform="rotate({ang} 200 200)"/>')
    for i, s in enumerate(stops):
        ang = i * 40
        labels.append(f'<text x="200" y="58" transform="rotate({ang} 200 200)">{s}</text>')
    return (f'<svg viewBox="0 0 400 400" class="dial-svg"><circle cx="200" cy="200" r="196" class="dial-o"/>'
            f'<circle cx="200" cy="200" r="150" class="dial-i"/><g class="dial-ticks">{"".join(ticks)}</g>'
            f'<g class="dial-labels">{"".join(labels)}</g></svg>')


# ---------- Artistes (profils fictifs) ----------
ARTISTS = [
    ('Léa Marchand', 'Mode & éditorial', 'mode-1', ['mode-5', 'mode-4'],
     'Elle construit chaque image comme une couverture de magazine : lumière dure, poses franches, couleurs assumées.'),
    ('Samuel Okafor', 'Paysage', 'paysage-2', ['paysage-1', 'paysage-4'],
     'Il attend la bonne lumière pendant des heures pour un seul cliché. Ses paysages respirent le silence.'),
    ('Inès Duval', 'Mariage', 'mariage-3', ['mariage-4', 'mariage-1'],
     'Elle raconte les mariages comme un film : les regards, les gestes, les instants que personne n’a vus.'),
    ('Marco Bellini', 'Automobile', 'auto-1', ['auto-3', 'auto-2'],
     'Phares, reflets, nuit : il photographie les voitures comme des personnages.'),
]


def artists():
    out = []
    for i, (name, spec, k, thumbs, bio) in enumerate(ARTISTS, 1):
        th = ''.join(f'<div class="spread-th" {lb(t)} data-cursor="Agrandir">{img(t, "160px")}</div>' for t in thumbs)
        out.append(f'''<article class="spread spread-{i}">
  <div class="spread-inner">
    <div class="spread-photo {orient(k)}" {lb(k)} data-cursor="Agrandir">{img(k, "(max-width: 900px) 100vw, 50vw")}</div>
    <div class="spread-meta">
      <p class="spread-idx"><span>Vol. {i:02d}</span><span>{a(spec)}</span></p>
      <h3 class="spread-name">{a(name)}</h3>
      <p class="spread-spec">{a(spec)}</p>
      <p class="spread-bio">{a(bio)}</p>
      <div class="spread-thumbs">{th}</div>
      <button class="spread-link" type="button" data-lb-open="img/{k}-1800.webp">Voir le portfolio <span aria-hidden="true">→</span></button>
    </div>
    <span class="spread-num" aria-hidden="true">{i:02d}</span>
  </div>
</article>''')
    return '\n'.join(out)


def credits():
    seen = {}
    for k, (n, u, _) in P.items():
        seen.setdefault((n, u), []).append(cat(k))
    li = ''.join(
        f'<li><a href="https://unsplash.com/@{u}?utm_source=lvo&amp;utm_medium=referral" target="_blank" rel="noopener">{a(n)}</a> <span>{a(", ".join(dict.fromkeys(c)))}</span></li>'
        for (n, u), c in seen.items())
    return f'<ul>{li}</ul>'


BAND = [['Portrait', 'Mode', 'Paysage', 'Architecture'], ['Mariage', 'Automobile', 'Rue', 'Luxe']]


def band():
    rows = []
    for r, words in enumerate(BAND):
        seq = ''
        for _ in range(2):
            for j, w in enumerate(words):
                cls = 'o' if (j + r) % 2 else 'f'
                seq += f'<span class="{cls}">{w}</span><span class="sep">✦</span>'
        rows.append(f'<div class="band-row" aria-hidden="true">{seq}</div>')
    return '\n'.join(rows)


PILLS = {k: img(k, '160px', alt='') for k in ['portrait-6', 'auto-3', 'archi-4']}

JSONLD = '''{
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "LVO",
  "description": "Création de sites web immersifs pour photographes, studios photo et artistes visuels.",
  "url": "%s",
  "email": "%s",
  "image": "%sog.jpg",
  "areaServed": "Québec",
  "address": {"@type": "PostalAddress", "addressLocality": "Sherbrooke", "addressRegion": "QC", "addressCountry": "CA"}
}''' % (URL, EMAIL, URL)

HTML = f'''<!DOCTYPE html>
<html lang="fr-CA" class="is-loading">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Sites web pour photographes et studios | LVO — The Art of Photography</title>
<meta name="claude:search" content="Site web immersif et cinématographique pour photographes, studios photo et artistes visuels. On fait défiler la page pour entrer dans un appareil photo 3D, traverser son objectif et découvrir galeries, services, artistes et contact. Ambiance noire de magazine haut de gamme, typographie éditoriale et accent bleu néon. Vitrine d’agence web, portfolio de photographe.">
<meta name="description" content="LVO conçoit des sites web immersifs pour photographes, studios photo et artistes visuels : portfolio, galeries plein écran, réservation de séances. Sherbrooke, Québec.">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#050505">
<link rel="canonical" href="{URL}">
<meta property="og:type" content="website">
<meta property="og:locale" content="fr_CA">
<meta property="og:title" content="LVO — The Art of Photography">
<meta property="og:description" content="Des sites web où chaque photo est vécue, pas seulement vue. Pour photographes, studios et artistes visuels.">
<meta property="og:url" content="{URL}">
<meta property="og:image" content="{URL}og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%23050505'/%3E%3Ccircle cx='32' cy='32' r='17' fill='none' stroke='%23d9dce1' stroke-width='4'/%3E%3Ccircle cx='32' cy='32' r='7' fill='%235bd8ff'/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&amp;family=Inter:wght@400;500;600&amp;display=swap" rel="stylesheet">
<link rel="preload" as="image" href="img/camera-hero.webp">
<link rel="stylesheet" href="style.css">
<script>if(matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('rm')</script>
<noscript><style>.loader{{display:none}}html.is-loading{{overflow:auto}}</style></noscript>
<script type="application/ld+json">{JSONLD}</script>
</head>
<body>
<a class="skip" href="#galerie">Aller au contenu</a>

<div class="loader" aria-hidden="true">
  <div class="loader-bg"></div>
  <canvas class="loader-iris"></canvas>
  <p class="loader-note">LVO Studio — Sherbrooke, Québec</p>
  <div class="loader-word"><span>L</span><span>V</span><span>O</span></div>
  <p class="loader-tag">The art of photography</p>
  <span class="loader-count">000</span>
</div>

<div class="progress" aria-hidden="true"><span></span></div>
<div class="grain" aria-hidden="true"></div>
<div class="cursor" aria-hidden="true"><span class="cursor-label"></span></div>

<header class="hdr">
  <a class="brand" href="#top" aria-label="LVO — retour en haut"><b>LVO</b><small>The art of<br>photography</small></a>
  <nav class="nav" aria-label="Navigation principale">
    <a href="#galerie">Galerie</a><a href="#services">Services</a><a href="#artistes">Artistes</a><a href="#contact">Contact</a>
  </nav>
  <a class="btn btn-sm hdr-cta" href="#contact">Démarrer mon site</a>
  <button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu" aria-label="Menu"><span></span><span></span></button>
</header>
<div class="menu" id="menu">
  <nav aria-label="Menu mobile">
    <a href="#galerie"><span>01</span>Galerie</a><a href="#services"><span>02</span>Services</a><a href="#artistes"><span>03</span>Artistes</a><a href="#contact"><span>04</span>Contact</a>
  </nav>
  <p>Sites web pour photographes, studios et artistes visuels.</p>
</div>

<main>
<section class="hero" id="top" aria-label="L’objectif">
  <div class="hero-stage">
    <div class="hero-bg" aria-hidden="true"></div>
    <h1 class="hero-title"><span class="l1">See the world</span> <span class="l2"><em>differently.</em></span></h1>
    <img class="hero-fallback" src="img/camera-hero.webp" width="1344" height="756" alt="" aria-hidden="true">
    <canvas class="lens-canvas" aria-hidden="true"></canvas>
    <div class="hud" aria-hidden="true">
      <i class="hud-c tl"></i><i class="hud-c tr"></i><i class="hud-c bl"></i><i class="hud-c br"></i>
      <span class="hud-in hud-rec"><b></b>REC</span>
      <span class="hud-in hud-exp">ISO 100 <i>·</i> 1/250 <i>·</i> ƒ/<b data-fnum>16</b></span>
      <span class="hud-in hud-focus">Mise au point <b data-focus>∞</b></span>
      <span class="hud-in hud-frame"><b data-frame>00</b>/36</span>
      <i class="hud-cross"></i>
    </div>
    <div class="hero-meta">
      <p class="hero-sub">Every frame tells a story.</p>
      <p class="hero-pitch">LVO conçoit des sites web immersifs pour photographes, studios et artistes visuels.</p>
      <div class="hero-ctas"><a class="btn" href="#contact">Recevoir ma maquette</a><a class="btn btn-ghost" href="#galerie">Voir la galerie</a></div>
    </div>
    <div class="scroll-cue" aria-hidden="true"><span>Défilez — entrez dans l’objectif</span><i></i></div>
    <div class="flash" aria-hidden="true"></div>
    <div class="portal">
      <div class="tunnel" aria-hidden="true">
{tunnel()}
      </div>
      <div class="portal-title">
        <p class="eyebrow">Immersion</p>
        <h2>The world <em>through a lens</em></h2>
      </div>
      <p class="portal-cue" aria-hidden="true">↓</p>
    </div>
  </div>
</section>

<div class="after">
<svg class="trail" aria-hidden="true" preserveAspectRatio="none"><path pathLength="1" vector-effect="non-scaling-stroke"/></svg>

<section class="manifesto" aria-label="Manifeste">
  <p class="eyebrow">N°00 — Manifeste</p>
  <p class="manifesto-text">Vos photos méritent mieux qu’une grille de vignettes. Nous créons des sites <span class="pill">{PILLS['portrait-6']}</span> où chaque image est vécue, pas seulement vue <span class="pill">{PILLS['auto-3']}</span> — et où chaque visiteur devient <span class="pill">{PILLS['archi-4']}</span> un client.</p>
</section>

<section class="expo" id="galerie">
  <header class="sec-head">
    <p class="eyebrow">N°01 — Galerie</p>
    <h2 data-split>Beyond <em>the frame</em></h2>
    <p class="sec-lead" data-fade>Une exposition, pas une grille. Des formats variés, des respirations, et chaque photo s’ouvre en plein écran d’un clic.</p>
  </header>
  <div class="expo-grid">
{expo()}
  </div>
</section>

<section class="band" aria-label="Spécialités">
{band()}
</section>

<section class="film" aria-label="Planche-contact">
  <div class="film-head">
    <div><p class="eyebrow">N°02 — Planche-contact</p><h2 data-split>Every frame <em>tells a story</em></h2></div>
    <div class="film-nav"><button class="film-prev" type="button" aria-label="Images précédentes">←</button><button class="film-next" type="button" aria-label="Images suivantes">→</button></div>
  </div>
  <div class="film-scroller" tabindex="0" aria-label="Planche-contact : faites défiler horizontalement">
    <div class="film-track">
{film()}
    </div>
  </div>
</section>

<section class="services" id="services">
  <header class="sec-head">
    <p class="eyebrow">N°03 — Services</p>
    <h2 data-split>Your vision, <em>our canvas</em></h2>
    <p class="sec-lead" data-fade>Tout ce qu’un photographe attend de son site, pensé pour transformer l’émerveillement en réservations.</p>
  </header>
  <div class="svc-wrap">
    <aside class="dial" aria-hidden="true">
      <div class="dial-ring">{dial()}</div>
      <div class="dial-center"><span class="dial-f">ƒ</span><span class="dial-num">01</span><span class="dial-name">Portfolio</span></div>
      <i class="dial-mark"></i>
    </aside>
    <ol class="svc-list">
{services()}
    </ol>
  </div>
  <div class="svc-float" aria-hidden="true"><img src="img/archi-1-900.webp" alt="" width="900" height="1350"></div>
  <div class="svc-cta" data-fade><a class="btn" href="#contact">Recevoir ma maquette</a><p>Une première maquette avec vos photos, sans engagement.</p></div>
</section>

<section class="artists" id="artistes">
  <header class="sec-head">
    <p class="eyebrow">N°04 — Artistes</p>
    <h2 data-split>The people <em>behind the lens</em></h2>
    <p class="sec-lead" data-fade>Une page par artiste, mise en page comme un magazine. <span class="note">Profils fictifs présentés à titre d’exemple : votre site mettrait en scène vos propres photographes.</span></p>
  </header>
  <div class="spreads">
{artists()}
  </div>
</section>

<section class="contact" id="contact">
  <div class="contact-l">
    <p class="eyebrow">N°05 — Contact</p>
    <h2 data-split>Montrez votre travail <em>comme il le mérite.</em></h2>
    <p class="contact-lead" data-fade>Envoyez-nous le lien de votre portfolio ou de votre Instagram. On vous montre à quoi pourrait ressembler votre site, avec vos propres images.</p>
    <ol class="steps" data-fade>
      <li><b>01</b><span><strong>Appel découverte</strong>Votre style, vos clients, vos objectifs.</span></li>
      <li><b>02</b><span><strong>Maquette de votre site</strong>Avec vos vraies photos, avant tout engagement.</span></li>
      <li><b>03</b><span><strong>Lancement</strong>Un site rapide sur cellulaire, prêt à recevoir des demandes.</span></li>
    </ol>
  </div>
  <form class="contact-form" data-to="{EMAIL}" novalidate>
    <div class="field"><label for="f-nom">Nom</label><input id="f-nom" name="nom" type="text" autocomplete="name" required><span class="field-err">Indiquez votre nom.</span></div>
    <div class="field"><label for="f-mail">Courriel</label><input id="f-mail" name="courriel" type="email" autocomplete="email" required><span class="field-err">Indiquez un courriel valide.</span></div>
    <div class="field"><label for="f-lien">Portfolio ou Instagram <small>(facultatif)</small></label><input id="f-lien" name="lien" type="text" inputmode="url" placeholder="instagram.com/votrestudio"></div>
    <div class="field"><label for="f-msg">Votre projet</label><textarea id="f-msg" name="message" rows="3" placeholder="Portraits, mariages, studio… dites-nous ce que vous photographiez."></textarea></div>
    <button class="btn btn-lg" type="submit">Recevoir ma maquette <span aria-hidden="true">→</span></button>
    <p class="form-ok" role="status" hidden>Merci ! Votre logiciel de courriel s’ouvre avec le message prérempli : il ne reste qu’à l’envoyer.</p>
    <p class="form-alt">Ou écrivez-nous directement : <a href="mailto:{EMAIL}">{EMAIL}</a></p>
  </form>
</section>
</div>
</main>

<footer class="last-frame">
  <div class="lf-bg">{img('paysage-3', '100vw', alt='')}</div>
  <canvas class="lf-iris" aria-hidden="true"></canvas>
  <div class="lf-content">
    <p class="eyebrow">The last frame</p>
    <h2 class="lf-title"><span>The world is full of stories.</span> <em>Capture yours.</em></h2>
    <a class="btn" href="#contact">Démarrer mon site</a>
  </div>
  <div class="lf-info">
    <div class="lf-col lf-brand"><b>LVO</b><p>Création de sites web pour photographes, studios et artistes visuels. Sherbrooke, Québec.</p></div>
    <div class="lf-col"><h3>Contact</h3><a href="mailto:{EMAIL}">{EMAIL}</a><span class="ph-todo">Téléphone : à ajouter</span></div>
    <div class="lf-col"><h3>Réseaux</h3><a href="#" class="todo">Instagram</a><a href="#" class="todo">TikTok</a><a href="#" class="todo">Facebook</a><a href="#" class="todo">LinkedIn</a></div>
    <div class="lf-col"><h3>Navigation</h3><a href="#galerie">Galerie</a><a href="#services">Services</a><a href="#artistes">Artistes</a><a href="#contact">Contact</a></div>
  </div>
  <details class="credits"><summary>Crédits photo — Unsplash</summary>{credits()}</details>
  <p class="lf-bottom"><span>© 2026 LVO</span><span>Site de démonstration — photos de stock à remplacer par celles du client</span></p>
</footer>

<a class="m-cta" href="#contact">Recevoir ma maquette</a>

<div class="lightbox" hidden role="dialog" aria-modal="true" aria-label="Visionneuse photo">
  <div class="lb-stage"><img class="lb-img" alt=""></div>
  <div class="lb-bar">
    <span class="lb-idx"></span><p class="lb-cap"></p>
    <div class="lb-btns"><button class="lb-prev" type="button" aria-label="Photo précédente">←</button><button class="lb-next" type="button" aria-label="Photo suivante">→</button><button class="lb-close" type="button" aria-label="Fermer">✕</button></div>
  </div>
</div>

<script src="app.js" defer></script>
</body>
</html>
'''

(OUT / 'index.html').write_text(HTML, encoding='utf-8')
print('index.html :', len(HTML) // 1024, 'Ko')
