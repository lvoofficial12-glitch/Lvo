#!/usr/bin/env python3
"""Génère les 30 maquettes LVO du 9 déc. 2026 dans /home/claude/lvo/<slug>/index.html."""
import os, html, json

ROOT = '/home/claude/lvo'
E = html.escape

ICONS = {
 'home':'<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',
 'hammer':'<path d="m14 7 5 5"/><path d="M13 8 4.5 16.5a2.1 2.1 0 0 0 3 3L16 11"/><path d="m15 5 2-2 4 4-2 2"/>',
 'ruler':'<path d="M3 17 17 3l4 4L7 21z"/><path d="m7 13 2 2M10 10l2 2M13 7l2 2"/>',
 'layers':'<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
 'zap':'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
 'plug':'<path d="M9 2v5M15 2v5"/><path d="M6 7h12v4a6 6 0 0 1-12 0z"/><path d="M12 17v5"/>',
 'bulb':'<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V16h8v-1.3A7 7 0 0 0 12 2z"/>',
 'shield':'<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
 'roller':'<rect x="3" y="3" width="15" height="6" rx="1.5"/><path d="M18 6h3v5h-9v3"/><rect x="10" y="14" width="4" height="7" rx="1"/>',
 'brush':'<path d="M18 3 9 12"/><path d="M9 12c-3 0-5 2-5 5 0 2-1 3-2 4 4 0 7-1 8-4 1-2 0-3-1-5z"/>',
 'drop':'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
 'grid':'<rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="8" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/>',
 'stairs':'<path d="M3 21h5v-5h5v-5h5V6h3"/><path d="M3 21V3"/>',
 'flame':'<path d="M12 2c1 4 5 5.5 5 11a5 5 0 0 1-10 0c0-3 2-4.5 2-7 2 1 3 3 3 5"/>',
 'wrench':'<path d="M15 6a4 4 0 0 0 5 5L11 20a2.1 2.1 0 0 1-3-3l9-9a4 4 0 0 1-2-2z"/>',
 'helmet':'<path d="M3 17h18"/><path d="M5 17a7 7 0 0 1 14 0"/><path d="M10 10V6h4v4"/><path d="M3 17v2h18v-2"/>',
 'bath':'<path d="M3 12h18v3a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5z"/><path d="M6 12V5a2 2 0 0 1 4 0"/><path d="M7 20l-1 2M17 20l1 2"/>',
 'kitchen':'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 10h18"/><path d="M7 6.5h2M7 14v3"/>',
 'brick':'<rect x="3" y="4" width="18" height="16" rx="1"/><path d="M3 9.3h18M3 14.6h18M9 4v5.3M15 4v5.3M6 9.3v5.3M12 9.3v5.3M18 9.3v5.3M9 14.6V20M15 14.6V20"/>',
 'roof':'<path d="m2 12 10-8 10 8"/><path d="m5 10 7-5.5 7 5.5"/><path d="M6 12v8h12v-8"/>',
 'gutter':'<path d="M3 6h18v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M17 11v6a3 3 0 0 0 3 3"/><path d="M8 15v1M12 15v3"/>',
 'snow':'<path d="M12 2v20M4 7l16 10M20 7 4 17"/>',
 'fence':'<path d="M4 21V7l2-3 2 3v14M16 21V7l2-3 2 3v14M10 21V7l2-3 2 3v14"/><path d="M2 11h20M2 17h20"/>',
 'phone':'<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2"/>',
 'mail':'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
 'pin':'<path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
 'check':'<path d="m5 12 5 5 9-10"/>',
 'badge':'<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 8 5-3 5 3-1.5-8"/>',
 'arrow':'<path d="M5 12h14M13 6l6 6-6 6"/>',
}
def ico(n): return f'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{ICONS[n]}</svg>'

# ---------- métiers ----------
TRADES = {
 'general': dict(label='Construction et rénovation', h1='Vos projets de <em>rénovation</em>, bien bâtis.',
   lead='Rénovation intérieure, agrandissements, salles de bain, cuisines et travaux de structure : une équipe qui planifie, construit et livre un chantier propre.',
   services=[('home','Rénovation intérieure','Murs, plafonds, divisions et finition : on transforme les pièces que vous habitez au quotidien.'),
             ('kitchen','Cuisines','Démolition, plomberie et électricité coordonnées, armoires et comptoirs installés avec soin.'),
             ('bath','Salles de bain','Douche en céramique, vanité, ventilation : une salle de bain moderne et durable.'),
             ('layers','Sous-sols','Isolation, gypse, planchers et éclairage pour gagner un étage habitable.'),
             ('ruler','Agrandissements','Garage, étage ou nouvelle pièce, du plan jusqu\'à la finition.'),
             ('hammer','Charpente et structure','Murs porteurs, poutres et ouvertures faits selon les règles de l\'art.')],
   band=['Rénovation','Cuisines','Salles de bain','Sous-sols','Agrandissements','Charpente'],
   gal=[('maison-2','Maison unifamiliale'),('cuisine','Cuisine rénovée'),('sdb-1','Salle de bain'),('escalier-2','Aire ouverte'),('reno-2','Finition intérieure')],
   approach='reno-1'),
 'plancher': dict(label='Planchers', h1='Des planchers qui <em>changent</em> toute la maison.',
   lead='Pose de bois franc, flottant et ingénierie, sablage et vernis : un travail précis, pièce par pièce, avec des finitions nettes.',
   services=[('grid','Bois franc','Pose cloué ou collé, coupes nettes et transitions bien faites.'),
             ('layers','Plancher flottant','Planchers de vinyle et de stratifié posés droit, sur une base préparée.'),
             ('brush','Sablage et vernis','On redonne vie aux vieux planchers : sablage, teinture et finition.'),
             ('stairs','Escaliers','Recouvrement de marches et contremarches assorti au plancher.'),
             ('ruler','Préparation du sous-plancher','Mise à niveau et correction avant la pose, pour un plancher qui dure.'),
             ('home','Projets complets','Une pièce ou toute la maison, avec un échéancier clair.')],
   band=['Bois franc','Flottant','Sablage','Vernis','Escaliers','Finition'],
   gal=[('salon','Salon, bois clair'),('escalier-4','Plancher et escalier'),('escalier-1','Aire ouverte'),('cuisine','Cuisine'),('escalier-3','Hall d\'entrée')],
   approach='escalier-2'),
 'electricite': dict(label='Électricité', h1='Une électricité <em>sûre</em>, faite par des pros.',
   lead='Entrées électriques, panneaux, éclairage et bornes de recharge : des installations conformes, pour la maison comme pour le commerce.',
   services=[('zap','Entrées et panneaux','Remplacement et mise à niveau de panneaux électriques.'),
             ('bulb','Éclairage','Encastrés, extérieur, éclairage d\'ambiance et commandes.'),
             ('plug','Bornes de recharge','Installation de bornes pour véhicules électriques à la maison.'),
             ('home','Rénovation et construction','Filage complet pour sous-sols, agrandissements et maisons neuves.'),
             ('shield','Mise aux normes','Correction d\'anciennes installations et inspection avant achat.'),
             ('wrench','Dépannage','Disjoncteurs qui sautent, prises mortes : on trouve et on règle.')],
   band=['Panneaux','Éclairage','Bornes de recharge','Rénovation','Mise aux normes','Dépannage'],
   gal=[('elec-1','Panneau électrique'),('cuisine','Éclairage de cuisine'),('elec-2','Boîte de distribution'),('escalier-1','Éclairage intérieur'),('maison-3','Éclairage extérieur')],
   approach='elec-1'),
 'escalier': dict(label='Escaliers sur mesure', h1='L\'escalier, la <em>pièce maîtresse</em> de la maison.',
   lead='Escaliers en bois sur mesure, marches, contremarches et rampes : conçus pour votre espace et fabriqués avec précision.',
   services=[('stairs','Escaliers sur mesure','Droits, en L, tournants ou flottants, dessinés pour votre maison.'),
             ('layers','Marches et contremarches','Recouvrement d\'escaliers existants en bois franc.'),
             ('fence','Rampes et barreaux','Bois, métal ou verre, assortis au style de la maison.'),
             ('ruler','Prise de mesures','Relevé précis sur place avant la fabrication.'),
             ('brush','Teinture et finition','Une couleur assortie au plancher, appliquée en atelier.'),
             ('hammer','Installation','Pose propre et solide, par l\'équipe qui fabrique.')],
   band=['Escaliers','Marches','Rampes','Barreaux','Finition','Sur mesure'],
   gal=[('escalier-1','Escalier flottant'),('escalier-4','Escalier en bois'),('escalier-3','Rampe en verre'),('escalier-2','Aire ouverte'),('menuiserie-3','En atelier')],
   approach='menuiserie-1'),
 'fer': dict(label='Ferronnerie et soudure', h1='Le métal, <em>travaillé</em> sur mesure.',
   lead='Rampes, garde-corps, escaliers et pièces de métal fabriqués à la main, pour l\'intérieur comme pour l\'extérieur.',
   services=[('fence','Rampes et garde-corps','Balcons, galeries et escaliers, en acier ou en aluminium.'),
             ('stairs','Escaliers de métal','Escaliers intérieurs et extérieurs fabriqués sur mesure.'),
             ('flame','Soudure','Réparation et fabrication de pièces, en atelier ou sur place.'),
             ('home','Clôtures et portails','Des clôtures solides qui donnent du caractère à la propriété.'),
             ('ruler','Conception sur mesure','On part de votre idée et de vos mesures.'),
             ('shield','Finition durable','Peinture et protection contre la rouille, pensées pour nos hivers.')],
   band=['Rampes','Garde-corps','Escaliers','Soudure','Clôtures','Sur mesure'],
   gal=[('soudure-1','Soudure en atelier'),('escalier-3','Rampe intérieure'),('meuleuse','Fabrication'),('escalier-1','Escalier'),('soudeur','En atelier')],
   approach='soudure-2'),
 'ceramique': dict(label='Céramique', h1='La céramique, <em>posée</em> au millimètre.',
   lead='Douches, planchers, dosserets et murs : une pose précise, des joints droits et une étanchéité faite comme il faut.',
   services=[('bath','Douches en céramique','Base, murs et niches, avec membrane d\'étanchéité.'),
             ('grid','Planchers','Grands formats, motifs et plancher chauffant.'),
             ('kitchen','Dosserets de cuisine','Le détail qui change toute la cuisine.'),
             ('drop','Étanchéité','Membranes et préparation pour une douche qui dure.'),
             ('layers','Murs et foyers','Céramique et pierre murale, à l\'intérieur.'),
             ('brush','Joints et réparation','Remplacement de joints et de tuiles abîmées.')],
   band=['Douches','Planchers','Dosserets','Étanchéité','Grands formats','Finition'],
   gal=[('sdb-1','Douche vitrée'),('sdb-3','Salle de bain'),('cuisine','Dosseret'),('sdb-4','Douche en céramique'),('sdb-2','Plancher et murs')],
   approach='plans'),
 'gouttiere': dict(label='Gouttières', h1='L\'eau, <em>loin</em> de vos fondations.',
   lead='Gouttières sans joint, protège-gouttières, fascias et soffites : une installation propre qui protège la maison, saison après saison.',
   services=[('gutter','Gouttières sans joint','Fabriquées sur place, à la longueur exacte de la maison.'),
             ('shield','Protège-gouttières','Moins de feuilles, moins d\'entretien.'),
             ('roof','Fascias et soffites','Revêtement d\'aluminium qui protège le bois du toit.'),
             ('drop','Descentes pluviales','Placées pour éloigner l\'eau des fondations.'),
             ('wrench','Réparation et nettoyage','Gouttières qui débordent ou qui fuient.'),
             ('snow','Pensé pour l\'hiver','Fixations solides pour la neige et la glace.')],
   band=['Gouttières','Protège-gouttières','Fascias','Soffites','Descentes','Réparation'],
   gal=[('maison-1','Maison unifamiliale'),('toit-1','Lucarne et toiture'),('maison-6','Maison à deux étages'),('maison-hiver','Maison en hiver'),('maison-4','Résidence')],
   approach='maison-2'),
 'maconnerie': dict(label='Maçonnerie', h1='Brique et pierre, <em>bâties</em> pour durer.',
   lead='Brique, pierre, blocs et réparations de joints : de la maçonnerie solide, faite pour le climat d\'ici.',
   services=[('brick','Pose de brique','Revêtement de brique pour maisons neuves et rénovations.'),
             ('layers','Pierre naturelle et de culture','Façades, murets et foyers en pierre.'),
             ('wrench','Rejointoiement','On refait les joints usés avant que l\'eau s\'infiltre.'),
             ('flame','Cheminées et foyers','Réparation et reconstruction de cheminées.'),
             ('home','Fondations et blocs','Murs de blocs et travaux de fondation.'),
             ('shield','Réparations','Briques fissurées, allèges et linteaux.')],
   band=['Brique','Pierre','Rejointoiement','Cheminées','Blocs','Réparations'],
   gal=[('maison-brique','Façade de brique'),('brique','Bâtiment en brique'),('maison-5','Façade de pierre'),('maison-4','Brique et parement'),('maison-6','Résidence')],
   approach='plans'),
 'toiture': dict(label='Toiture', h1='Un toit <em>solide</em> au-dessus de votre tête.',
   lead='Réfection de toitures en bardeaux, toits plats, ventilation et réparations : un travail soigné, pensé pour nos hivers.',
   services=[('roof','Bardeaux d\'asphalte','Réfection complète ou partielle, avec membranes.'),
             ('layers','Toits plats','Membranes pour toits plats et bâtiments commerciaux.'),
             ('wrench','Réparations','Fuites, bardeaux arrachés et solins abîmés.'),
             ('snow','Ventilation et isolation','Moins de glace l\'hiver, moins de chaleur l\'été.'),
             ('shield','Inspection','État de la toiture avant achat ou après une tempête.'),
             ('gutter','Gouttières et solins','Les détails qui gardent l\'eau dehors.')],
   band=['Bardeaux','Toits plats','Réparations','Ventilation','Inspection','Solins'],
   gal=[('toit-1','Toiture et lucarne'),('maison-1','Maison unifamiliale'),('toit-2','Toiture en pente'),('maison-hiver','Maison en hiver'),('maison-2','Résidence')],
   approach='maison-3'),
 'peinture': dict(label='Peinture', h1='Une peinture <em>impeccable</em>, sans le stress.',
   lead='Peinture intérieure et extérieure, préparation des surfaces et finition soignée : un chantier propre, des lignes nettes.',
   services=[('roller','Peinture intérieure','Murs, plafonds, boiseries et portes.'),
             ('home','Peinture extérieure','Revêtements, galeries et balcons.'),
             ('brush','Préparation','Réparations de gypse, sablage et apprêt avant la peinture.'),
             ('layers','Armoires','Repeindre les armoires de cuisine pour un look neuf.'),
             ('shield','Protection des lieux','Meubles et planchers protégés, nettoyage chaque jour.'),
             ('check','Conseils de couleurs','On vous aide à choisir les teintes et les finis.')],
   band=['Intérieur','Extérieur','Plafonds','Boiseries','Armoires','Finition'],
   gal=[('reno-1','Peinture intérieure'),('rouleau','Préparation des murs'),('salon','Pièce terminée'),('peinture-2','Murs blancs'),('peintre','Couleur d\'accent')],
   approach='reno-2'),
 'joints': dict(label='Gypse et tirage de joints', h1='Des murs <em>lisses</em>, prêts à peindre.',
   lead='Pose de gypse, tirage de joints et finition de plafonds : des surfaces nettes pour la rénovation comme pour la construction neuve.',
   services=[('layers','Pose de gypse','Murs et plafonds, résidentiel et commercial.'),
             ('brush','Tirage de joints','Joints, coins et vis finis pour une surface uniforme.'),
             ('home','Sous-sols','Finition complète des murs et plafonds.'),
             ('wrench','Réparations','Trous, fissures et dégâts d\'eau réparés sans trace.'),
             ('ruler','Plafonds','Plafonds lisses et retrait de crépi.'),
             ('roller','Prêt à peindre','Une surface poncée, prête pour la peinture.')],
   band=['Gypse','Tirage de joints','Plafonds','Sous-sols','Réparations','Finition'],
   gal=[('reno-3','Finition des murs'),('rouleau-mur','Surface prête'),('salon','Pièce terminée'),('reno-2','Rénovation'),('escalier-2','Aire ouverte')],
   approach='reno-1'),
 'charpente': dict(label='Charpente et rénovation', h1='Une charpente <em>solide</em>, des projets bien faits.',
   lead='Charpente de bois, modification de structure, rénovation complète, balcons et cabanons : un menuisier d\'expérience, du début à la fin.',
   services=[('hammer','Charpente de bois','Murs, planchers et toits pour la construction résidentielle.'),
             ('ruler','Modification de structure','Ouvertures, poutres et murs porteurs.'),
             ('home','Rénovation complète','De la démolition à la finition.'),
             ('fence','Balcons et galeries','Des balcons solides, pensés pour durer.'),
             ('layers','Cabanons','Cabanons construits sur mesure.'),
             ('wrench','Démolition','Démolition contrôlée avant les travaux.')],
   band=['Charpente','Structure','Rénovation','Balcons','Cabanons','Démolition'],
   gal=[('menuiserie-1','Travail du bois'),('maison-4','Maison unifamiliale'),('perceuse','Assemblage'),('maison-2','Résidence'),('menuiserie-2','Charpente')],
   approach='menuiserie-3'),
}

SPARES = {
 '*':[('maison-4','Résidence'),('maison-6','Maison à deux étages'),('maison-hiver','Maison en hiver'),('salon','Pièce terminée')],
 'general':[('sdb-3','Salle de bain'),('maison-1','Maison unifamiliale')],
 'plancher':[('escalier-2','Aire ouverte')],
 'electricite':[('elec-2','Boîte de distribution')],
 'escalier':[('escalier-2','Aire ouverte')],
 'fer':[('soudure-2','Soudure')],
 'ceramique':[('sdb-2','Salle de bain')],
 'gouttiere':[('maison-3','Résidence')],
 'maconnerie':[('maison-5','Façade de pierre')],
 'toiture':[('maison-6','Maison à deux étages')],
 'peinture':[('reno-3','Peinture intérieure')],
 'joints':[('reno-1','Finition des murs')],
 'charpente':[('menuiserie-3','Travail du bois')],
}

STEPS = [('Appel et visite','On écoute votre projet et on vient voir les lieux.'),
         ('Soumission claire','Les travaux, les matériaux et l\'échéancier, par écrit.'),
         ('Réalisation','Un chantier propre, et vous savez où on en est.'),
         ('Inspection finale','On fait le tour avec vous avant de fermer le dossier.')]

AREAS = {
 'Blainville':['Sainte-Thérèse','Boisbriand','Rosemère','Mirabel','Lorraine'],
 'Chambly':['Carignan','Richelieu','Saint-Basile-le-Grand','Marieville','Saint-Jean-sur-Richelieu'],
 'Beloeil':['Mont-Saint-Hilaire','McMasterville','Otterburn Park','Saint-Basile-le-Grand','Saint-Mathieu-de-Beloeil'],
 "Val-d'Or":['Malartic','Senneterre','Louvicourt','Rivière-Héva','Amos'],
 'Amos':['Val-d\'Or','La Sarre','Barraute','Landrienne','Saint-Marc-de-Figuery'],
 'Vaudreuil-Dorion':['L\'Île-Perrot','Pincourt','Saint-Lazare','Hudson','Les Cèdres'],
 'Lachute':['Brownsburg-Chatham','Saint-André-d\'Argenteuil','Mirabel','Gore','Saint-Colomban'],
 'Matane':['Sainte-Félicité','Saint-Ulric','Baie-des-Sables','Les Méchins','Amqui'],
 'Mashteuiatsh':['Roberval','Saint-Prime','Saint-Félicien','Chambord','Lac-Saint-Jean'],
}
REGION = {'Blainville':'les Basses-Laurentides','Chambly':'la Vallée-du-Richelieu','Beloeil':'la Vallée-du-Richelieu',
 "Val-d'Or":'l\'Abitibi','Amos':'l\'Abitibi','Vaudreuil-Dorion':'Vaudreuil-Soulanges','Lachute':'Argenteuil',
 'Matane':'la région de Matane','Mashteuiatsh':'le Lac-Saint-Jean'}

# couleurs : (accent, texte sur accent, accent pâle)
PAL = {
 'orange':('#e2711d','#fff','#fbeee3'),'rouge':('#c8372d','#fff','#f8e6e4'),'bleu':('#1f5fbf','#fff','#e5edf9'),
 'vert':('#2f7d4f','#fff','#e3f1e8'),'jaune':('#f2b31b','#16181d','#fdf3d9'),'sarcelle':('#0f7c80','#fff','#dff0f0'),
 'cuivre':('#b5652f','#fff','#f6e9df'),'marine':('#24407a','#fff','#e4e9f3'),'olive':('#6b7a2a','#fff','#eef1df'),
 'brique':('#a2432e','#fff','#f5e5e1'),'ardoise':('#3d5a73','#fff','#e3eaf0'),'corail':('#e0573f','#fff','#fbe6e2'),
}

# ---------- les 30 entreprises ----------
# slug, nom, sous-titre (vide = libellé du métier), contact, ville, tél, courriel, RBQ, métier, palette, héros, photo du héros, initiales
B = [
 ('jonathan-leblanc','Construction Jonathan Leblanc','', 'Jonathan Leblanc','Blainville','', 'jonat0157@hotmail.com','5617-1937','general','orange','a','maison-2','JL'),
 ('plancher-classique-2000','Plancher Classique 2000','', 'José Tremblay','Blainville','450 419-8546','josetremblay41@hotmail.com','','plancher','cuivre','b','salon','PC'),
 ('electricite-michel-bouchard','Électricité Michel Bouchard','', 'Michel Bouchard','Blainville','450 437-2060','electricitemichelbouchard@hotmail.com','5636-8053','electricite','jaune','a','elec-1','MB'),
 ('entreprises-miracle','Les Entreprises Miracle','', 'Pier-Luc Babin','Blainville','514 502-4667','lesentreprisesmiracle.inc@hotmail.com','','general','bleu','b','maison-1','EM'),
 ('escalier-sur-mesure','Escalier Sur Mesure','', 'Marc-André Audet','Blainville','514 757-7111','escalier.marcandre@hotmail.com','','escalier','cuivre','a','escalier-1','ES'),
 ('constructions-rjm','Les Constructions RJM','', 'Maxime Morin Maheux','Blainville','514 758-1501','lesconstructionsrjm@hotmail.com','5747-1336','general','rouge','a','maison-3','RJM'),
 ('devsar','Devsar Construction','Devsar Construction · Devsar Rénovation','Xavier Sarrasin','Blainville','438 837-9344','devsarconstruction@hotmail.com','','general','sarcelle','b','cuisine','DV'),
 ('ferrouart','Ferrouart','', 'Steve Tremblay','Chambly','514 926-4082','ferronart@hotmail.com','5684-6751','fer','corail','a','soudure-1','FA'),
 ('carrelage-beloeil','Carrelage Beloeil','', 'Stéphane Gagnon','Beloeil','514 386-4547','carrelagebeloeil@gmail.com','5808-5259','ceramique','sarcelle','b','sdb-1','CB'),
 ('habitations-mainville','Les Habitations Mainville','', 'Marc-André Mainville','Chambly','', 'leshabitationsmainville@hotmail.com','5804-6194','charpente','vert','a','menuiserie-1','HM'),
 ('gestion-renovation-sc','Gestion et Rénovation SC','', 'Sébastien Courchesne','Beloeil','', 'gestionrenovationsc@gmail.com','','general','marine','b','reno-2','SC'),
 ('construction-ms','Construction M.S.','', 'Marc Boucher','Val-d\'Or','819 856-9376','marceline97@hotmail.com','8358-9580','general','ardoise','a','maison-hiver','MS'),
 ('pro-gouttiere-amos','Pro Gouttière Amos','', 'Carl Charrois','Amos','819 727-6376','progouttiereamos@hotmail.com','','gouttiere','bleu','a','maison-1','PG'),
 ('construction-gl','Construction GL','Construction et rénovation, résidentiel et commercial','Gaétan Lapointe','Val-d\'Or','819 825-6466','gate.l@hotmail.com','5636-1488','general','olive','b','maison-4','GL'),
 ('maconnerie-amos','Maçonnerie Amos','', 'Benoît Deshaies','Amos','819 732-8777','maconnerie.amos@hotmail.com','','maconnerie','brique','a','maison-brique','MA'),
 ('reno-vision-val-dor','Réno-Vision Val-d\'Or','', 'Maxime Cloutier','Val-d\'Or','819 527-3434','renovision.vd@gmail.com','','general','corail','b','sdb-4','RV'),
 ('dar-renoplus','DAR-Rénoplus','', 'Vladimir Stoian','Vaudreuil-Dorion','514 622-5460','vladimirstoian73@gmail.com','5818-0944','general','marine','a','maison-6','DR'),
 ('entreprises-jsc','Les Entreprises J.S.C.','', 'Jean-Sébastien Charlebois','Vaudreuil-Dorion','514 240-4205','entjsc@hotmail.ca','8195-1840','general','vert','b','escalier-2','JSC'),
 ('toitures-deslauriers','Les Toitures Deslauriers','', 'Stéphane Deslauriers','Vaudreuil-Dorion','514 886-9501','lestoituresdeslauriersinc@gmail.com','5646-8952','toiture','rouge','a','toit-1','TD'),
 ('renovations-nicolas-rose','Les Rénovations Nicolas Rose','Peinture et rénovation','Nicolas Rose','Vaudreuil-Dorion','514 884-8431','lespeinturesnrj@hotmail.com','','peinture','corail','b','reno-1','NR'),
 ('legros-et-fils','Legros et Fils Peintres','', 'Francis Legros','Vaudreuil-Dorion','450 510-4444','legrosetfils@gmail.com','5822-0963','peinture','bleu','a','peintre','LF'),
 ('renovation-andre-provencal','Rénovation André Provençal','', 'André Provençal','Lachute','', 'provencal02@gmail.com','','general','cuivre','b','salon','AP'),
 ('construction-r-bedard','Construction R. Bédard','', 'Richard Bédard','Lachute','', 'rbedardinc@gmail.com','8305-0120','general','ardoise','a','maison-5','RB'),
 ('constructions-theoret','Les Constructions Théoret','', 'Jean-François Théoret','Lachute','514 755-3423','constructions.theoret@gmail.com','','general','orange','b','maison-2','CT'),
 ('entreprise-jointek','Entreprise Jointek','', 'Ian Lefebvre','Lachute','514 823-8397','entreprisejointek@gmail.com','5665-3165','joints','sarcelle','a','reno-3','JK'),
 ('construction-maxime-brunet','Construction Maxime Brunet','', 'Maxime Brunet','Lachute','450 512-4702','max_brunet@hotmail.com','5755-6722','general','jaune','a','maison-1','MB'),
 ('renovation-nouvelle-jeunesse','Rénovation Nouvelle Jeunesse','', 'Martin Girard','Matane','418 429-9080','martingirardpersonnel@gmail.com','5720-7276','general','vert','b','cuisine','NJ'),
 ('equipe-renovation-2018','L\'Équipe Rénovation (2018)','', 'Patrick St-Gelais','Matane','418 562-7130','patstgelais@outlook.com','2972-1248','general','marine','a','maison-hiver','ÉR'),
 ('construction-4m','Construction 4M','', 'Luc Plamondon','Mashteuiatsh','', 'construction4m@outlook.com','5701-4805','general','olive','a','maison-4','4M'),
 ('constructions-charmi','Les Constructions Charmi','', 'Jacques Charland','Vaudreuil-Dorion','450 370-9552','constructioncharmi@hotmail.com','','general','brique','b','maison-6','CH'),
]

def lighten(hx, k=None):
    r,g,b=[int(hx[i:i+2],16) for i in (1,3,5)]
    lum=(0.2126*r+0.7152*g+0.0722*b)/255
    k = 0 if lum>0.55 else (0.55 if lum<0.3 else 0.35)
    r,g,b=[round(c+(255-c)*k) for c in (r,g,b)]
    return '#%02x%02x%02x'%(r,g,b)

H1ALT = {
 'general':['Vos projets de <em>rénovation</em>, bien bâtis.',
            'Rénover à {city}, <em>sans</em> mauvaise surprise.',
            'Du plan à la <em>finition</em>, un seul entrepreneur.',
            'Votre maison, <em>rénovée</em> avec soin.',
            'Construire et rénover, <em>comme il faut</em>.',
            'Des travaux <em>bien faits</em>, du premier coup.',
            'La rénovation, <em>sans</em> le casse-tête.',
            'On bâtit, on <em>rénove</em>, on livre.'],
 'peinture':['Une peinture <em>impeccable</em>, sans le stress.','Des murs qui ont <em>fière allure</em>.'],
}

def rbq_fmt(r):
    return r  # déjà formaté XXXX-XXXX

def page(b, idx=0):
    slug,name,sub,owner,city,tel,mail,rbq,trade,pal,hv,hero,ini = b
    T = TRADES[trade]
    ac,aci,acs = PAL[pal]
    achi = lighten(ac)
    h1 = H1ALT.get(trade, [T['h1']])[idx % len(H1ALT.get(trade, [T['h1']]))].replace('{city}', E(city))
    sub = sub or T['label']
    region = REGION[city]
    towns = AREAS[city]
    tel_href = 'tel:+1' + tel.replace(' ','').replace('-','') if tel else ''
    first = owner.split()[0]
    hero_alt = T['gal'][0][1]

    chips = [f'<span class="chip">{ico("pin")}{E(city)} et environs</span>',
             f'<span class="chip">{ico("badge")}Membre APCHQ</span>']
    if rbq: chips.append(f'<span class="chip">{ico("shield")}Licence RBQ {E(rbq)}</span>')
    chips = ''.join(chips)

    cta_main = (f'<a class="btn btn-ac" href="#soumission">Demander une soumission {ico("arrow")}</a>')
    cta_2 = (f'<a class="btn btn-ghost" href="{tel_href}">{ico("phone")}{E(tel)}</a>' if tel
             else f'<a class="btn btn-ghost" href="#services">Nos services</a>')

    if hv == 'a':
        hero_html = f'''<section class="hero" id="top">
  <div class="hero-bg"><img src="../m30/img/{hero}.jpg" alt="" fetchpriority="high"></div>
  <div class="wrap">
    <span class="eyebrow rv">{E(sub)} · {E(city)}</span>
    <h1 class="rv d1">{h1}</h1>
    <p class="lead rv d2">{E(T["lead"])}</p>
    <div class="cta-row rv d3">{cta_main}{cta_2}</div>
    <div class="chips rv d3">{chips}</div>
  </div>
</section>'''
    else:
        hero_html = f'''<section class="hero hero-b" id="top">
  <div class="wrap">
    <div>
      <span class="eyebrow rv">{E(sub)} · {E(city)}</span>
      <h1 class="rv d1">{h1}</h1>
      <p class="lead rv d2">{E(T["lead"])}</p>
      <div class="cta-row rv d3">{cta_main}{cta_2}</div>
      <div class="chips rv d3">{chips}</div>
    </div>
    <div class="hero-pic rv d2">
      <img src="../m30/img/{hero}.jpg" alt="" fetchpriority="high">
      <div class="hero-tag"><span class="dot">{ico("helmet")}</span><span><b>{E(name)}</b>{E(T["label"])} à {E(city)} et dans {E(region)}</span></div>
    </div>
  </div>
</section>'''

    band = ''.join(f'<span>{E(x)}</span>' for x in T['band']*2)
    svc = ''.join(f'''<article class="card rv d{i%3}"><span class="num">0{i+1}</span><div class="ico">{ico(ic)}</div><h3>{E(t)}</h3><p>{E(p)}</p></article>''' for i,(ic,t,p) in enumerate(T['services']))
    steps = ''.join(f'<div class="step rv"><i>0{i+1}</i><div><h3>{E(t)}</h3><p>{E(p)}</p></div></div>' for i,(t,p) in enumerate(STEPS))
    used = {im for im,_ in T['gal']} | {hero, T['approach']}
    spares = [x for x in SPARES.get(trade, []) + SPARES['*'] if x[0] not in used]
    galitems = []
    for im,c in T['gal']:
        if im == hero:
            im,c = spares.pop(0)
        galitems.append((im,c))
    approach = T['approach'] if T['approach'] != hero else spares.pop(0)[0]
    gal = ''.join(f'<button type="button" class="rv" aria-label="Agrandir : {E(c)}"><img src="../m30/img/{im}.jpg" alt="{E(c)}" loading="lazy"><figcaption>{E(c)}</figcaption></button>' for im,c in galitems)
    towns_html = f'<span class="main">{E(city)}</span>' + ''.join(f'<span>{E(t)}</span>' for t in towns)
    facts = [f'<div class="fact"><b>Membre APCHQ</b><span>Association des professionnels de la construction et de l\'habitation du Québec</span></div>']
    facts.append(f'<div class="fact"><b>{"RBQ " + E(rbq) if rbq else "Licence RBQ"}</b><span>{"Licence de la Régie du bâtiment du Québec" if rbq else "Numéro de licence à afficher ici"}</span></div>')
    facts.append(f'<div class="fact wide"><b>Responsable : {E(owner)}</b><span>Vous parlez directement à la personne qui s\'occupe de votre projet.</span></div>')
    facts = ''.join(facts)

    contact = []
    if tel: contact.append(f'<a href="{tel_href}"><i>{ico("phone")}</i>{E(tel)}</a>')
    contact.append(f'<a href="mailto:{E(mail)}"><i>{ico("mail")}</i>{E(mail)}</a>')
    contact.append(f'<div><i>{ico("pin")}</i>{E(city)} et {E(region)}</div>')
    contact = ''.join(contact)

    options = ''.join(f'<option>{E(t)}</option>' for _,t,_ in T['services']) + '<option>Autre projet</option>'

    nav_cta = (f'<a class="btn btn-ac" href="{tel_href}">{ico("phone")}Appeler</a>' if tel
               else f'<a class="btn btn-ac" href="#soumission">Soumission</a>')
    mbar = (f'<div class="mbar"><a class="btn btn-dark" href="{tel_href}">{ico("phone")}Appeler</a><a class="btn btn-ac" href="#soumission">Soumission</a></div>' if tel
            else f'<div class="mbar solo"><a class="btn btn-ac" href="#soumission">Demander une soumission</a></div>')

    ftr_contact = (f'<li><a href="{tel_href}">{E(tel)}</a></li>' if tel else '') + f'<li><a href="mailto:{E(mail)}">{E(mail)}</a></li><li>{E(city)} (Québec)</li>'
    svc_list = ''.join(f'<li><a href="#services">{E(t)}</a></li>' for _,t,_ in T['services'][:5])

    title = f'{name} · {T["label"]} à {city}'
    desc = f'{name} : {T["label"].lower()} à {city} et dans {region}. Demandez une soumission.'

    return f'''<!DOCTYPE html>
<html lang="fr-CA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{E(title)}</title>
<meta name="description" content="{E(desc)}">
<meta name="robots" content="noindex">
<meta name="theme-color" content="{ac}">
<meta property="og:title" content="{E(title)}">
<meta property="og:description" content="{E(desc)}">
<meta property="og:image" content="https://lvoofficial12-glitch.github.io/Lvo/m30/img/{hero}.jpg">
<link rel="preload" href="../m30/fonts/archivo.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="../m30/style.css">
<style>:root{{--ac:{ac};--ac-ink:{aci};--ac-soft:{acs};--ac-hi:{achi}}}</style>
<script>document.documentElement.classList.add('js')</script>
</head>
<body>
<a class="skip" href="#services">Aller au contenu</a>
<div class="demo">Maquette préparée par <b>LVO</b> pour <b>{E(name)}</b> · aperçu, pas encore en ligne<button type="button" aria-label="Fermer">×</button></div>
<header class="hdr">
  <div class="wrap">
    <a class="logo" href="#top"><span class="mono">{E(ini)}</span><span class="logo-t">{E(name)}<small>{E(T["label"])} · {E(city)}</small></span></a>
    <nav class="nav" aria-label="Menu principal">
      <a href="#services">Services</a><a href="#approche">Approche</a><a href="#realisations">Réalisations</a><a href="#secteur">Secteur</a>{nav_cta}
    </nav>
    <button class="burger" type="button" aria-label="Menu" aria-expanded="false"><span></span></button>
  </div>
</header>
<main>
{hero_html}
<div class="band" aria-hidden="true"><div class="band-in">{band}</div></div>

<section class="sec" id="services">
  <div class="wrap">
    <div class="sec-head">
      <div><span class="eyebrow rv">Services</span><h2 class="rv d1">Ce qu'on fait pour vous</h2></div>
      <p class="lead rv d2">Chaque projet commence par une visite et une soumission claire. Voici nos principaux travaux à {E(city)} et dans les environs.</p>
    </div>
    <div class="svc">{svc}</div>
  </div>
</section>

<section class="sec" id="approche" style="padding-top:0">
  <div class="wrap split">
    <div class="split-pic rv">
      <img src="../m30/img/{approach}.jpg" alt="{E(T["label"])} en cours" loading="lazy">
      <div class="badge"><b>{E(first)}</b><span>s'occupe de votre projet, de la visite à l'inspection finale.</span></div>
    </div>
    <div>
      <span class="eyebrow rv">Notre approche</span>
      <h2 class="rv d1" style="margin-top:14px">Simple, clair, sans surprise.</h2>
      <p class="lead rv d2" style="margin-top:18px">Vous savez ce qui sera fait, avec quels matériaux et quand. Et vous avez un seul interlocuteur du début à la fin.</p>
      <div class="steps">{steps}</div>
    </div>
  </div>
</section>

<section class="sec dark" id="realisations">
  <div class="wrap">
    <div class="sec-head">
      <div><span class="eyebrow rv">Réalisations</span><h2 class="rv d1">Le genre de projets qu'on réalise</h2></div>
      <p class="lead rv d2">Appuyez sur une photo pour l'agrandir.</p>
    </div>
    <div class="gal">{gal}</div>
    <p class="note">Photos d'illustration pour la maquette : elles seront remplacées par vos propres projets.</p>
  </div>
</section>

<section class="sec" id="secteur">
  <div class="wrap zone">
    <div>
      <span class="eyebrow rv">Secteur desservi</span>
      <h2 class="rv d1" style="margin-top:14px">{E(city)} et {E(region)}</h2>
      <p class="lead rv d2" style="margin-top:18px">Basés à {E(city)}, on se déplace dans les villes voisines. Votre ville n'est pas dans la liste? Appelez-nous quand même.</p>
      <div class="towns rv d3">{towns_html}</div>
    </div>
    <div class="facts rv d2">{facts}</div>
  </div>
</section>

<section class="sec" id="soumission" style="padding-top:0">
  <div class="wrap">
    <div class="quote rv">
      <div class="quote-side">
        <span class="eyebrow">Soumission</span>
        <h2>Parlez-nous de votre projet.</h2>
        <p class="lead">Quelques détails suffisent. On vous revient pour planifier une visite.</p>
        <div class="contact">{contact}</div>
      </div>
      <form novalidate>
        <div class="f"><label for="n">Nom</label><input id="n" name="nom" autocomplete="name" placeholder="Votre nom"></div>
        <div class="f"><label for="t">Téléphone</label><input id="t" name="tel" type="tel" autocomplete="tel" placeholder="514 555-0000"></div>
        <div class="f"><label for="c">Courriel</label><input id="c" name="courriel" type="email" autocomplete="email" placeholder="vous@exemple.com"></div>
        <div class="f"><label for="p">Type de projet</label><select id="p" name="projet">{options}</select></div>
        <div class="f full"><label for="m">Votre projet</label><textarea id="m" name="message" placeholder="Décrivez les travaux, la ville et le moment souhaité."></textarea></div>
        <button class="btn btn-ac" type="submit">Envoyer ma demande {ico("arrow")}</button>
        <p class="ok" role="status">Merci! Dans le vrai site, votre demande serait envoyée directement à {E(name.rstrip('.'))}. Ici, c'est une maquette : rien n'a été envoyé.</p>
      </form>
    </div>
  </div>
</section>
</main>

<footer class="ftr">
  <div class="wrap">
    <div class="ftr-grid">
      <div>
        <a class="logo" href="#top"><span class="mono">{E(ini)}</span><span class="logo-t">{E(name)}<small>{E(T["label"])} · {E(city)}</small></span></a>
        <p style="margin-top:18px;max-width:38ch">{E(T["label"])} à {E(city)} et dans {E(region)}. Membre APCHQ{(" · Licence RBQ " + E(rbq)) if rbq else ""}.</p>
      </div>
      <div><h4>Services</h4><ul>{svc_list}</ul></div>
      <div><h4>Contact</h4><ul>{ftr_contact}</ul></div>
    </div>
    <div class="ftr-bot"><span>© <span id="yr">2026</span> {E(name)}</span><span>Site conçu par LVO, Sherbrooke</span></div>
  </div>
</footer>
{mbar}
<div class="lb" role="dialog" aria-modal="true" aria-label="Photo agrandie"><button type="button" aria-label="Fermer">×</button><img src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" alt=""></div>
<script src="../m30/app.js" defer></script>
</body>
</html>'''

if __name__ == '__main__':
    out = []
    seen = {}
    for b in B:
        idx = seen.get(b[8], 0); seen[b[8]] = idx + 1
        slug = b[0]
        os.makedirs(os.path.join(ROOT, slug), exist_ok=True)
        with open(os.path.join(ROOT, slug, 'index.html'), 'w') as f:
            f.write(page(b, idx))
        out.append({'slug':slug,'nom':b[1],'contact':b[3],'ville':b[4],'tel':b[5],'courriel':b[6],'metier':b[8]})
    with open(os.path.join(ROOT,'m30','liste.json'),'w') as f:
        json.dump(out,f,ensure_ascii=False,indent=1)
    print(len(out),'maquettes')
