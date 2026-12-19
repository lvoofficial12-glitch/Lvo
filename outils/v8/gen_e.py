# -*- coding: utf-8 -*-
"""LVO v8 · générateur électricien « Plan lumière » (m70). Usage : python3 gen_e.py electriciens.tsv"""
import sys, os, json, html, re, unicodedata, hashlib, random

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
E = lambda s: html.escape(s, quote=True)

def slugify(s):
    s = unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode()
    s = re.sub(r"[^a-zA-Z0-9]+", '-', s.lower()).strip('-')
    return re.sub(r'-(inc|ltee)$', '', s)

def mono(name):
    stop = {'de', 'du', 'la', 'le', 'les', 'et', '&', 'entreprise', 'entreprises', 'inc.', 'inc', 'électrique', 'électriques', 'électricité', 'électricien', 'electrique', 'l\'entrepreneur', 'services', 'groupe', 'installations', 'fils', 'énergie', 'entrepreneur'}
    w = [x for x in re.split(r"[\s\-]+", name) if x.lower() not in stop and x[:1].isalnum()]
    if not w: w = name.split()
    if len(w) == 1:
        t = re.sub(r'[^A-Za-zÀ-ÿ0-9]', '', w[0])
        return (t[:2] if not re.match(r'^[A-Z.]+$', w[0]) else t[:3]).upper()
    return ''.join(x[0] for x in w[:2]).upper()

REG = {
 'Centre-du-Québec': ['Drummondville', 'Victoriaville', 'Warwick', 'Princeville', "Saint-Norbert-d'Arthabaska", "Saint-Léonard-d'Aston"],
 'Montérégie': ['Saint-Hyacinthe', 'Sorel-Tracy', 'Sainte-Anne-de-Sorel', 'Saint-Robert'],
 'Haute-Yamaska': ['Granby'],
 'Lanaudière': ['Joliette', 'Saint-Charles-Borromée', 'Saint-Thomas', 'Saint-Paul', 'Crabtree', 'Saint-Pierre', 'Lanoraie'],
 'Mauricie': ['Shawinigan', 'Saint-Mathieu-du-Parc', 'Trois-Rivières', 'Notre-Dame-du-Mont-Carmel', 'Saint-Boniface'],
 'Bas-Saint-Laurent': ['Rimouski', 'Saint-Valérien', 'Mont-Joli', 'Sainte-Luce', 'Trois-Pistoles', 'Rivière-du-Loup'],
 'Saguenay–Lac-Saint-Jean': ['Chicoutimi', 'Saguenay'],
 'Outaouais': ['Gatineau'], 'Côte-Nord': ['Forestville'], 'Estrie': ['Sherbrooke'],
}
def region(c):
    for r, l in REG.items():
        if c in l: return r
    return 'Québec'
TOWNS = {
 'Drummondville': ['Saint-Cyrille-de-Wendover', 'Saint-Germain-de-Grantham', 'Saint-Majorique', 'Wickham', "L'Avenir"],
 'Victoriaville': ['Princeville', 'Warwick', 'Plessisville', 'Kingsey Falls', 'Daveluyville'],
 'Warwick': ['Victoriaville', 'Kingsey Falls', 'Tingwick', 'Saint-Albert', 'Danville'],
 'Princeville': ['Victoriaville', 'Plessisville', "Saint-Norbert-d'Arthabaska", 'Warwick', 'Daveluyville'],
 "Saint-Norbert-d'Arthabaska": ['Victoriaville', 'Princeville', 'Chesterville', 'Plessisville', 'Warwick'],
 'Saint-Hyacinthe': ['Sainte-Madeleine', 'Saint-Dominique', 'La Présentation', 'Saint-Pie', 'Saint-Liboire'],
 'Joliette': ['Saint-Charles-Borromée', 'Notre-Dame-des-Prairies', 'Saint-Paul', 'Saint-Thomas', 'Crabtree'],
 'Saint-Charles-Borromée': ['Joliette', 'Notre-Dame-des-Prairies', 'Saint-Ambroise-de-Kildare', 'Sainte-Mélanie', 'Saint-Paul'],
 'Saint-Thomas': ['Joliette', 'Lanoraie', 'Saint-Paul', 'Lavaltrie', 'Saint-Charles-Borromée'],
 'Saint-Paul': ['Joliette', 'Crabtree', 'Saint-Thomas', 'Lavaltrie', 'Saint-Jacques'],
 'Crabtree': ['Joliette', 'Sainte-Marie-Salomé', 'Saint-Paul', 'Saint-Jacques', 'Sainte-Julienne'],
 'Saint-Pierre': ['Joliette', 'Saint-Thomas', 'Saint-Paul', 'Lanoraie', 'Saint-Charles-Borromée'],
 'Shawinigan': ['Grand-Mère', 'Saint-Boniface', 'Saint-Étienne-des-Grès', 'Notre-Dame-du-Mont-Carmel', 'Saint-Mathieu-du-Parc'],
 'Saint-Mathieu-du-Parc': ['Shawinigan', 'Saint-Boniface', 'Saint-Élie-de-Caxton', 'Saint-Alexis-des-Monts', 'Charette'],
 'Saint-Valérien': ['Rimouski', 'Saint-Fabien', 'Le Bic', 'Saint-Anaclet-de-Lessard', 'Saint-Narcisse-de-Rimouski'],
 'Rimouski': ['Le Bic', 'Saint-Anaclet-de-Lessard', 'Sainte-Luce', 'Mont-Joli', 'Saint-Valérien'],
 'Trois-Rivières': ['Cap-de-la-Madeleine', 'Bécancour', 'Pointe-du-Lac', 'Saint-Louis-de-France', 'Shawinigan'],
 'Notre-Dame-du-Mont-Carmel': ['Shawinigan', 'Trois-Rivières', 'Saint-Maurice', 'Saint-Narcisse', 'Champlain'],
 'Saint-Boniface': ['Shawinigan', 'Saint-Étienne-des-Grès', 'Saint-Mathieu-du-Parc', 'Charette', 'Trois-Rivières'],
 'Trois-Pistoles': ['Rivière-du-Loup', 'Notre-Dame-des-Neiges', 'Saint-Jean-de-Dieu', 'Saint-Simon', "L'Isle-Verte"],
 'Chicoutimi': ['Jonquière', 'La Baie', 'Saint-Honoré', 'Shipshaw', 'Laterrière'],
 'Saguenay': ['Chicoutimi', 'Jonquière', 'La Baie', 'Saint-Honoré', 'Saint-Fulgence'],
 'Gatineau': ['Hull', 'Aylmer', 'Buckingham', 'Chelsea', 'Cantley'],
 'Mont-Joli': ['Sainte-Flavie', 'Sainte-Luce', 'Rimouski', 'Price', 'Métis-sur-Mer'],
 'Sainte-Luce': ['Mont-Joli', 'Rimouski', 'Sainte-Flavie', 'Saint-Anaclet-de-Lessard', 'Price'],
 'Forestville': ['Les Escoumins', 'Portneuf-sur-Mer', 'Longue-Rive', 'Colombier', 'Baie-Comeau'],
 'Saint-Robert': ['Sorel-Tracy', 'Saint-Aimé', 'Yamaska', 'Massueville', 'Sainte-Victoire-de-Sorel'],
 'Sorel-Tracy': ['Sainte-Anne-de-Sorel', 'Saint-Joseph-de-Sorel', 'Contrecœur', 'Saint-Ours', 'Saint-Roch-de-Richelieu'],
 'Sainte-Anne-de-Sorel': ['Sorel-Tracy', 'Saint-Robert', 'Yamaska', 'Saint-Joseph-de-Sorel', 'Sainte-Victoire-de-Sorel'],
 'Lanoraie': ['Lavaltrie', 'Berthierville', 'Saint-Thomas', 'Sainte-Élisabeth', 'Joliette'],
 'Granby': ['Bromont', 'Waterloo', 'Saint-Alphonse-de-Granby', 'Roxton Pond', 'Shefford'],
 'Sherbrooke': ['Magog', 'Lennoxville', 'Fleurimont', 'North Hatley', 'Ascot Corner'],
 'Rivière-du-Loup': ['Cacouna', 'Saint-Antonin', 'Notre-Dame-du-Portage', 'Saint-Modeste', "L'Isle-Verte"],
 "Saint-Léonard-d'Aston": ['Nicolet', 'Saint-Wenceslas', 'Sainte-Perpétue', 'Drummondville', 'Bécancour'],
}

PAL = [  # paper, ink, accent, ac-ink, night, nom
 ('#f2efe8', '#0d1b2a', '#1f5eff', '#ffffff', '#0b1220', 'bleu de plan'),
 ('#f4efe9', '#1d1712', '#c4501b', '#ffffff', '#140f0c', 'cuivre'),
 ('#f3f2ec', '#111316', '#d99a00', '#111316', '#0e1013', 'signal'),
 ('#eef1ec', '#0f1c17', '#0f8a5f', '#ffffff', '#0a1410', 'vert terre'),
 ('#f1f0f5', '#15132a', '#5b3df5', '#ffffff', '#0e0c1c', 'violet'),
 ('#f4f1ee', '#1a1414', '#d4382c', '#ffffff', '#130e0e', 'rouge'),
 ('#eef3f3', '#0c1d1f', '#0e8f8a', '#ffffff', '#081314', 'sarcelle'),
 ('#f1f3f6', '#10151d', '#ff5a1f', '#ffffff', '#0b0f16', 'orange'),
]
FONTS = [  # famille, graisse, interlettrage, échelle
 ('Instrument,Georgia,serif', 400, '-.02em', 1.12),
 ('Fraunces,Georgia,serif', 600, '-.035em', .9),
 ('SpaceG,system-ui,sans-serif', 700, '-.045em', .9),
 ('Bricolage,system-ui,sans-serif', 700, '-.045em', .88),
 ('Unbounded,system-ui,sans-serif', 600, '-.045em', .72),
 ('Syne,system-ui,sans-serif', 700, '-.035em', .86),
]
TITLES = [  # lignes, mots en couleur "ligne:index"
 (['Du plan', 'à la lumière.'], {1: '2'}),
 (['Chaque fil', 'à sa place.'], {1: '2'}),
 (['Votre maison,', 'bien branchée.'], {1: '1'}),
 (["L'électricité,", 'faite avec', 'rigueur.'], {2: '0'}),
 (['On allume', '{city}.'], {1: '0'}),
 (['Des circuits', 'pensés', 'pour durer.'], {2: '1'}),
 (['Branchés sur', 'vos projets.'], {1: '1'}),
 (['Le courant', 'passe par', '{city}.'], {2: '0'}),
]
LEADS = [
 "{name} conçoit, installe et répare vos installations électriques à {city} et dans les environs. Du panneau jusqu'au dernier luminaire, un travail propre et fait selon les normes.",
 "Maître électricien à {city}, {name} s'occupe de vos projets résidentiels : rénovation, éclairage, panneau, borne de recharge. On vous explique tout, simplement.",
 "Une installation électrique sûre, claire et bien documentée. {name} accompagne les propriétaires de {region}, de la première visite à la mise sous tension.",
 "Rénovation, éclairage ou nouvelle borne : {name} planifie chaque circuit avant de toucher à un fil. Basé à {city}, au service de toute la région.",
]
CAPS = [
 [('Le plan', "Tout commence sur papier : chaque prise, chaque luminaire et chaque circuit à sa place."),
  ('La structure', "Les murs se lèvent. On prévoit les passages avant que tout soit refermé."),
  ('Le filage', "Du panneau jusqu'à chaque pièce, des circuits bien calculés et bien identifiés."),
  ('La lumière', "Mise sous tension. Pièce par pièce, la maison s'allume.")],
 [('On dessine', "Avant de percer, on trace votre plan électrique avec vous, pièce par pièce."),
  ('On prépare', "Les cloisons montent; les boîtes et les passages sont prévus au bon endroit."),
  ('On câble', "Chaque circuit part du panneau, avec le bon calibre et une identification claire."),
  ('On allume', "Les vérifications sont faites. Il ne reste qu'à appuyer sur l'interrupteur.")],
]
MANIF = [
 ("Un bon travail d'électricité, ça ne se voit pas. Ça se sent : une maison sûre, bien éclairée, qui ne vous laisse jamais tomber.", 'sûre,éclairée'),
 ("Derrière chaque interrupteur, il y a un plan, des calculs et des normes à respecter. C'est là que {name} fait la différence.", 'plan,normes,différence'),
 ("On ne fait pas que passer des fils. On planifie, on explique, puis on laisse les lieux propres, et la lumière allumée.", 'planifie,propres,lumière'),
 ("Votre sécurité passe avant tout. Ensuite viennent le confort, la belle lumière et la tranquillité d'esprit.", 'sécurité,lumière,tranquillité'),
]
SVG = {
 'panel': '<rect x="14" y="8" width="28" height="40" rx="3"/><path class="ac" d="M20 16h6M30 16h6M20 24h6M30 24h6M20 32h6M30 32h6"/><path d="M28 40v4"/>',
 'light': '<circle cx="28" cy="28" r="15"/><path class="ac" d="M17.4 17.4l21.2 21.2M38.6 17.4 17.4 38.6"/>',
 'ev': '<rect x="16" y="8" width="20" height="36" rx="4"/><path class="ac" d="M28 16l-5 9h6l-4 9"/><path d="M36 22h4a3 3 0 0 1 3 3v12a3 3 0 0 0 6 0V24"/>',
 'outlet': '<rect x="12" y="12" width="32" height="32" rx="7"/><path class="ac" d="M23 22v6M33 22v6"/><path d="M24 36a4 4 0 0 1 8 0"/>',
 'plan': '<path d="M8 26 28 10l20 16v20H8z"/><path class="ac" d="M16 46V32h10v14M32 30h8"/>',
 'ext': '<path d="M28 48V22"/><path d="M20 22h16l-3-10H23z"/><path class="ac" d="M16 30l-4 3M40 30l4 3M28 6V2"/>',
 'fix': '<rect x="14" y="8" width="28" height="40" rx="4"/><rect x="19" y="13" width="18" height="10" rx="1"/><path class="ac" d="M20 34l4-6 4 10 4-6 4 2"/>',
}
SERV = [
 ('Panneau électrique', "Remplacement ou mise à niveau à 200 A, disjoncteurs, mise à la terre et identification claire.", 'panneau-residentiel.jpg', 'panel'),
 ('Éclairage intérieur', "Encastrés DEL, suspensions, gradateurs et éclairage d'ambiance, pensés pour chaque pièce.", 'cuisine-encastres.jpg', 'light'),
 ('Borne de recharge', "Installation de bornes de niveau 2 pour véhicule électrique, avec circuit dédié.", 'borne-ve.jpg', 'ev'),
 ('Rénovation', "Filage refait, nouvelles prises et nouveaux circuits pendant vos travaux.", 'perceuse-mur.jpg', 'outlet'),
 ('Construction neuve', "Plan électrique et installation complète, du chantier jusqu'à la mise sous tension.", 'luminaire-install.jpg', 'plan'),
 ('Éclairage extérieur', "Façade, terrasse, allée : un éclairage sûr, durable et bien orienté.", 'maison-soir.jpg', 'ext'),
 ('Dépannage', "Disjoncteur qui saute, prise morte, panne partielle : on trouve la cause et on règle le problème.", 'panneau-multimetre.jpg', 'fix'),
]
CHIPSVG = {'panel': SVG['panel'], 'ev': SVG['ev'], 'reno': SVG['outlet'], 'led': SVG['light'], 'neuf': SVG['plan']}
CFG = [
 ('panel', 'Panneau 200 A', 'Plus de capacité pour la maison', 'Passer à un panneau de 200 ampères',
  ['Évaluation de la charge', 'Nouveau panneau', 'Mise à la terre', 'Coordination avec Hydro-Québec'],
  [('Visite et évaluation', "On regarde votre panneau actuel et vos besoins."), ('Soumission écrite', "Matériel, étapes et échéancier, noir sur blanc."), ('Installation', "Coupure planifiée avec Hydro-Québec, remplacement du panneau."), ('Vérification', "Essais, identification des circuits et déclaration des travaux.")]),
 ('ev', 'Borne de recharge', 'Pour votre véhicule électrique', 'Installer une borne de niveau 2',
  ['Circuit dédié 240 V', 'Vérification du panneau', 'Choix de la borne', 'Mise en service'],
  [("Vérification du panneau", "On s'assure qu'il reste de la capacité pour la borne."), ("Emplacement", "Garage, entrée ou stationnement : on choisit le meilleur trajet."), ("Installation", "Circuit dédié et borne fixée solidement."), ("Mise en service", "Essai de recharge avec vous avant de partir.")]),
 ('reno', 'Rénovation', 'Cuisine, sous-sol, salle de bain', 'Refaire l’électricité d’une pièce',
  ['Nouveaux circuits', 'Prises DDFT', 'Éclairage encastré', 'Filage aux normes'],
  [('Plan de la pièce', "On place prises, luminaires et interrupteurs avec vous."), ('Pré-filage', "Les fils passent avant le gypse, au bon endroit."), ('Finition', "Appareils, plaques et luminaires installés."), ('Vérification', "Chaque circuit est testé et identifié au panneau.")]),
 ('led', 'Éclairage DEL', 'Ambiance, économies, confort', 'Repenser l’éclairage de la maison',
  ['Encastrés DEL', 'Gradateurs', 'Sous les armoires', 'Extérieur'],
  [("Visite", "On observe la lumière de chaque pièce, le jour comme le soir."), ("Proposition", "Types de luminaires, emplacements et température de couleur."), ("Installation", "Travail propre, sans dégâts inutiles au plafond."), ("Réglages", "Gradateurs et scénarios ajustés avec vous.")]),
 ('neuf', 'Construction neuve', 'Une maison, de zéro', 'Toute l’électricité d’une maison neuve',
  ['Plan électrique', 'Entrée électrique', 'Filage complet', 'Mise sous tension'],
  [('Plan électrique', "On dessine les circuits avec vous et votre entrepreneur."), ('Entrée et panneau', "Installation de l'entrée électrique et du panneau."), ('Filage', "Tous les circuits, pièce par pièce, selon le plan."), ('Mise sous tension', "Inspection, essais et remise des documents.")]),
]
FAQ = [
 ("Est-ce que vous êtes membre de la CMEQ?", "Oui. {name} est membre de la Corporation des maîtres électriciens du Québec et détient une licence d'entrepreneur valide de la RBQ. C'est obligatoire pour faire des travaux d'électricité au Québec."),
 ("Est-ce que je peux faire moi-même mes travaux d'électricité?", "Au Québec, les travaux d'électricité dans une maison doivent être faits par un entrepreneur électricien qui détient une licence. C'est une question de sécurité, et aussi d'assurances."),
 ("Combien de temps pour remplacer un panneau?", "La plupart du temps, une journée de travail. On planifie la coupure avec Hydro-Québec à l'avance pour limiter le temps sans courant."),
 ("Est-ce que vous donnez des soumissions écrites?", "Oui, toujours. Vous savez à l'avance ce qui sera fait, avec quel matériel, et quand."),
 ("Est-ce que vous vous déplacez en dehors de {city}?", "Oui. On se déplace dans {city} et dans les municipalités voisines. Écrivez-nous pour vérifier votre secteur."),
 ("Pouvez-vous installer une borne pour mon auto électrique?", "Oui. On vérifie d'abord la capacité de votre panneau, puis on installe un circuit dédié et la borne de votre choix."),
]
IMGS = ['cuisine-suspensions.jpg', 'salon-eclaire.jpg', 'escalier-led.jpg', 'maison-crepuscule.jpg', 'borne-ve-2.jpg', 'panneau-fils.jpg', 'plafond-lineaire.jpg', 'ambiance-led.jpg', 'cuisine-bois.jpg', 'pendants-1.jpg', 'maison-nuit.jpg', 'chalet-neige.jpg', 'luminaire-install.jpg', 'pendant-globe.jpg']
FIGCAP = {'cuisine-suspensions.jpg': 'Cuisine · suspensions', 'salon-eclaire.jpg': 'Salon · éclairage d’ambiance', 'escalier-led.jpg': 'Escalier · DEL intégrées', 'maison-crepuscule.jpg': 'Façade · éclairage extérieur', 'borne-ve-2.jpg': 'Garage · borne niveau 2', 'panneau-fils.jpg': 'Panneau · filage identifié', 'plafond-lineaire.jpg': 'Bureau · éclairage linéaire', 'ambiance-led.jpg': 'Sous-sol · ambiance DEL', 'cuisine-bois.jpg': 'Cuisine · encastrés', 'pendants-1.jpg': 'Îlot · luminaires suspendus', 'maison-nuit.jpg': 'Résidence · soirée', 'chalet-neige.jpg': 'Chalet · éclairage d’hiver', 'luminaire-install.jpg': 'Installation · luminaire', 'pendant-globe.jpg': 'Entrée · globe suspendu'}
ARROW = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 8h11M9 4l4 4-4 4"/></svg>'

def uni_svg(city, towns):
    W, n = 560, len(towns)
    s = ['<svg class="uni" viewBox="0 0 %d 330" role="img" aria-label="Secteur desservi : %s et environs">' % (W, E(city))]
    s.append('<path class="bus dr" d="M40 60H%d"/>' % (W - 30))
    s.append('<path class="flow" d="M40 60H%d"/>' % (W - 30))
    s.append('<circle class="hub" cx="40" cy="60" r="10"/><text x="58" y="44">%s</text><text class="mono" x="58" y="92">SOURCE · PANNEAU</text>' % E(city))
    step = (W - 140) / max(1, n)
    for i, t in enumerate(towns):
        x = int(120 + step * i + step / 2); y = 150 + (i % 2) * 90
        s.append('<path class="br dr" d="M%d 60V%d"/>' % (x, y - 12))
        s.append('<circle cx="%d" cy="%d" r="7"/>' % (x, y))
        s.append('<text x="%d" y="%d" text-anchor="middle">%s</text>' % (x, y + 28, E(t)))
        s.append('<text class="mono" x="%d" y="%d" text-anchor="middle">CIRCUIT %02d</text>' % (x, y + 44, i + 1))
    s.append('</svg>')
    return ''.join(s)

def build(i, row, out_dir):
    name, city, first, email = row[0], row[1], row[2], row[3]
    slug = slugify(name)
    h = int(hashlib.md5(slug.encode()).hexdigest(), 16)
    rnd = random.Random(h)
    pal = PAL[i % len(PAL)]
    font = FONTS[(i * 5 + 1) % len(FONTS)]
    reg = region(city)
    towns = TOWNS.get(city, [])[:5]
    fmt = lambda s: s.replace('{name}', name).replace('{city}', city).replace('{region}', reg)
    tl, em = TITLES[(i * 3) % len(TITLES)]
    title_lines = [fmt(x) for x in tl]
    lead = fmt(LEADS[i % len(LEADS)])
    caps = CAPS[i % 2]
    mtxt, hot = MANIF[(i + 1) % len(MANIF)]
    serv = SERV[:]; rnd.shuffle(serv); serv = serv[:5]
    cfg = CFG[:]; rnd.shuffle(cfg); cfg = cfg[:4]
    faq = [FAQ[0]] + rnd.sample(FAQ[1:], 3)
    imgs = rnd.sample(IMGS, 5)
    seed = h % 100000 + 11
    w = round(rnd.uniform(11.5, 14.5) * 2) / 2; d = round(rnd.uniform(8.5, 10.5) * 2) / 2
    lvo = {'seed': seed, 'w': w, 'd': d, 'az': rnd.choice([32, 38, -34, -40, 44]), 'shift': 3.4,
           'ac': pal[2], 'ink': pal[1], 'paper': pal[0], 'night': pal[4], 'name': name}
    cfgjs = [{'t': c[1], 'h': c[3], 'inc': c[4], 'steps': c[5]} for c in cfg]
    mono_ = mono(name)
    T = []
    a = T.append
    a('<!DOCTYPE html>\n<html lang="fr-CA">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">')
    a('<title>%s · Électricien à %s</title>' % (E(name), E(city)))
    desc = '%s : maître électricien à %s (%s). Membre de la CMEQ. Rénovation, éclairage, panneau, borne de recharge.' % (name, city, reg)
    a('<meta name="description" content="%s">\n<meta name="robots" content="noindex">' % E(desc))
    a('<link rel="icon" href="data:image/svg+xml,%%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 32 32\'%%3E%%3Crect width=\'32\' height=\'32\' rx=\'8\' fill=\'%%23%s\'/%%3E%%3Ccircle cx=\'16\' cy=\'16\' r=\'8\' fill=\'none\' stroke=\'%%23fff\' stroke-width=\'2\'/%%3E%%3Cpath d=\'M10.5 10.5l11 11M21.5 10.5l-11 11\' stroke=\'%%23fff\' stroke-width=\'2\'/%%3E%%3C/svg%%3E">' % pal[2][1:])
    a('<meta name="theme-color" content="%s">' % pal[0])
    a('<meta property="og:title" content="%s · Électricien à %s">\n<meta property="og:image" content="https://lvoofficial12-glitch.github.io/Lvo/m40/img/%s">' % (E(name), E(city), imgs[0]))
    a('<link rel="preload" href="../m40/fonts/manrope-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>')
    a('<link rel="stylesheet" href="../m70/site.css">')
    a('<style>:root{--paper:%s;--ink:%s;--ac:%s;--ac-ink:%s;--night:%s;--fd:%s;--fdw:%d;--fdt:%s;--fds:%s;--line:color-mix(in srgb,%s 14%%,transparent);--mute:color-mix(in srgb,%s 64%%,%s)}</style>' % (pal[0], pal[1], pal[2], pal[3], pal[4], font[0], font[1], font[2], font[3], pal[1], pal[1], pal[0]))
    a('<script>window.LVO=%s;window.LVO_CFG=%s</script>' % (json.dumps(lvo, ensure_ascii=False), json.dumps(cfgjs, ensure_ascii=False)))
    a('</head>\n<body>')
    a('<a class="skip" href="#services">Aller au contenu</a>')
    a('<header class="hdr"><div class="wrap"><a class="logo" href="#top"><span class="logo-m">%s</span><span class="logo-t"><span>%s</span><small>Maître électricien · %s</small></span></a>' % (E(mono_), E(name), E(city)))
    a('<nav class="nav" aria-label="Menu principal"><a href="#services">Services</a><a href="#projet">Votre projet</a><a href="#realisations">Réalisations</a><a href="#secteur">Secteur</a><a href="#faq">Questions</a></nav>')
    a('<a class="btn btn-ac" href="#contact">Soumission %s</a><button class="burger" aria-label="Menu" aria-expanded="false"><i></i></button></div></header>' % ARROW)
    a('<nav class="sheet" aria-label="Menu cellulaire"><a href="#services">Services</a><a href="#projet">Votre projet</a><a href="#realisations">Réalisations</a><a href="#secteur">Secteur</a><a href="#contact">Soumission</a><span class="mono">%s · %s</span></nav>' % (E(name), E(city)))
    a('<main id="top">')
    # scène
    a('<section class="stage hero" data-s="0" aria-label="Présentation"><div class="stage-in" data-plan>')
    a('<div class="hero-txt"><div class="wrap"><div class="hero-copy">')
    a('<p class="eyebrow mono"><b></b>%s · %s</p>' % (E(city), E(reg)))
    a('<h1 class="disp">' + ''.join('<span class="ln"%s>%s</span>' % ((' data-em="%s"' % em[k]) if k in em else '', E(l)) for k, l in enumerate(title_lines)) + '</h1>')
    a('<p class="lead">%s</p>' % E(lead))
    a('<div class="cta-row"><a class="btn btn-ac" href="#contact">Demander une soumission %s</a><a class="btn btn-ghost" href="#services">Nos services</a></div>' % ARROW)
    a('<div class="meta mono"><span>Membre CMEQ</span><span>Licence RBQ</span><span>Résidentiel</span></div>')
    a('</div></div></div>')
    a('<div class="steps-ui"><div class="wrap"><div class="cap">' + ''.join('<div data-c="%d"><span class="n mono">%02d / 04</span><h2 class="disp">%s</h2><p>%s</p></div>' % (k + 1, k + 1, E(c[0]), E(c[1])) for k, c in enumerate(caps)) + '</div>')
    a('<div class="rail mono"><i><b></b></i><i><b></b></i><i><b></b></i><i><b></b></i></div></div></div>')
    a('<div class="scroll-hint mono"><span>Défilez</span><i></i></div>')
    a('</div></section>')
    # manifeste
    a('<section class="manif"><div class="wrap"><p data-hot="%s">%s</p>' % (E(hot), E(fmt(mtxt))))
    a('<div class="facts rv"><div><b>CMEQ</b><span>Membre de la Corporation des maîtres électriciens</span></div><div><b>RBQ</b><span>Licence d’entrepreneur valide</span></div><div><b>%s</b><span>Au service de %s</span></div></div></div></section>' % (E(reg if len(reg) < 18 else city), E(city + ' et des environs')))
    # services
    a('<section class="sec" id="services" style="padding-top:clamp(40px,6vw,80px)"><div class="wrap"><div class="sec-h rv"><div><span class="mono">Légende</span><h2 class="disp">Ce qu’on<br>installe.</h2></div><p>Chaque symbole d’un plan électrique correspond à un travail précis. Voici ceux qu’on fait le plus souvent pour nos clients.</p></div>')
    a('<div class="legend">')
    for s in serv:
        a('<div class="lg"><svg viewBox="0 0 56 56" aria-hidden="true">%s</svg><h3>%s</h3><p>%s</p><span class="ar">%s</span><img class="thumb" src="../m40/img/%s" alt="%s" loading="lazy"></div>' % (SVG[s[3]], E(s[0]), E(s[1]), ARROW, s[2].replace('.jpg', '-s.jpg'), E(s[0])))
    a('</div></div><div class="peek" aria-hidden="true">' + ''.join('<img src="../m40/img/%s" alt="" loading="lazy">' % s[2].replace('.jpg', '-s.jpg') for s in serv) + '</div></section>')
    # configurateur
    a('<section class="sec cfg" id="projet"><div class="wrap"><div class="sec-h rv"><div><span class="mono">Votre projet</span><h2 class="disp">Choisissez,<br>on vous guide.</h2></div><p>Sélectionnez votre type de projet pour voir comment ça se passe, étape par étape. Aucune surprise.</p></div>')
    a('<div class="cfg-grid"><div class="chips" role="group" aria-label="Type de projet">')
    for c in cfg:
        a('<button class="chip" aria-pressed="false"><svg viewBox="0 0 56 56" aria-hidden="true">%s</svg><span><b>%s</b><small>%s</small></span></button>' % (CHIPSVG[c[0]], E(c[1]), E(c[2])))
    a('</div><div class="plan-out" aria-live="polite"></div></div></div></section>')
    # réalisations
    alt = ' alt' if i % 2 else ''
    a('<section class="sec" id="realisations"><div class="wrap"><div class="sec-h rv"><div><span class="mono">Réalisations</span><h2 class="disp">La lumière,<br>une fois installée.</h2></div><p>Quelques exemples du genre de projets qu’on réalise. Dans votre vrai site, ce seront vos propres photos de chantier.</p></div>')
    a('<div class="figs%s">' % alt + ''.join('<figure class="fig f%d"><img src="../m40/img/%s" alt="%s" loading="lazy"><figcaption class="mono"><span>Fig. %02d</span><span>%s</span></figcaption></figure>' % (k + 1, im, E(FIGCAP[im]), k + 1, E(FIGCAP[im])) for k, im in enumerate(imgs)) + '</div></div></section>')
    # zone
    if towns:
        a('<section class="sec" id="secteur" style="padding-top:0"><div class="wrap zone-grid"><div class="rv"><span class="mono" style="color:var(--ac)">Secteur desservi</span><h2 class="disp">%s<br>et les environs.</h2><p>Notre « panneau » est à %s. De là, on dessert les municipalités voisines, comme sur un schéma électrique.</p></div>%s</div></section>' % (E(city), E(city), uni_svg(city, towns)))
    # faq
    a('<section class="sec" id="faq" style="padding-top:0"><div class="wrap"><div class="sec-h rv"><div><span class="mono">Questions</span><h2 class="disp">Bon à savoir.</h2></div><p>Les questions qu’on nous pose le plus souvent avant un projet.</p></div><div class="faq">')
    for q, r in faq:
        a('<details><summary>%s<i></i></summary><div class="ans"><p>%s</p></div></details>' % (E(fmt(q)), E(fmt(r))))
    a('</div></div></section>')
    # soirée
    a('<section class="sec night" id="contact"><div class="cord" aria-hidden="false"><span class="wire"></span><span class="bulb"></span><span class="chain"></span><span class="knob"></span></div><span class="cord-hint mono">Tirez le cordon</span>')
    a('<div class="wrap"><div class="rv"><span class="mono">Soumission gratuite</span><h2 class="disp">On allume<br>votre projet?</h2><p>Décrivez-nous vos travaux. %s vous répond rapidement avec les prochaines étapes.</p><ul class="contact-l"><li>%s et les environs</li><li>Membre de la CMEQ · licence RBQ</li><li>Soumission écrite et détaillée</li></ul></div>' % (E(name), E(city)))
    a('<form class="form rv" novalidate><div class="row2"><label>Nom<input name="n" autocomplete="name"></label><label>Téléphone<input name="t" type="tel" autocomplete="tel"></label></div><label>Courriel<input name="c" type="email" autocomplete="email"></label><label>Votre projet<textarea id="msg" name="m" placeholder="Ex. : remplacer mon panneau, ajouter des encastrés au salon…"></textarea></label><button class="btn btn-ac" type="submit">Envoyer la demande %s</button><p class="ok" role="status"></p></form></div></section>' % ARROW)
    a('</main>')
    a('<footer class="ftr"><div class="wrap"><div class="big" aria-hidden="true">%s</div><div class="row"><span>© 2026 %s · %s, %s</span><span>Site préparé par LVO, création de sites web · Sherbrooke</span></div></div></footer>' % (E(name), E(name), E(city), E(reg)))
    a('<div class="badge">Maquette préparée par LVO · aperçu, pas le résultat final</div>')
    a('<script src="../m30/vendor/lenis.min.js" defer></script><script src="../m60/three.min.js" defer></script><script src="../m70/plan.js" defer></script><script src="../m70/site.js" defer></script>')
    a('</body>\n</html>\n')
    os.makedirs(os.path.join(out_dir, slug), exist_ok=True)
    with open(os.path.join(out_dir, slug, 'index.html'), 'w', encoding='utf-8') as f:
        f.write('\n'.join(T))
    return {'slug': slug, 'name': name, 'city': city, 'first': first, 'email': email, 'region': reg, 'palette': pal[5], 'font': font[0].split(',')[0], 'title': ' '.join(title_lines)}

if __name__ == '__main__':
    rows = [l.rstrip('\n').split('\t') for l in open(sys.argv[1], encoding='utf-8') if l.strip()]
    meta = [build(i, r, ROOT) for i, r in enumerate(rows)]
    json.dump(meta, open(os.path.join(os.path.dirname(sys.argv[1]), 'meta.json'), 'w'), ensure_ascii=False, indent=1)
    print(len(meta), 'pages')
