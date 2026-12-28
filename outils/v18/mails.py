import json
P={p['slug']:p for p in json.load(open('pages.json'))}
M={
'la-sirene-reception':('Une idée de site pour La Sirène','Votre site date de 2022 et on n’y voit pas à quel point une salle change selon l’éclairage. Avec près de 3 700 avis sur Google, La Sirène mérite que les futurs mariés s’y projettent avant même la visite.','Dans la maquette, on touche une couleur et la salle s’habille. Un outil prépare aussi la demande : nombre d’invités, moment, menu classique, halal ou brunch.','couleur d’éclairage de la salle','Mariages, 1985, 30 à 160 convives'),
'chateau-taillefer-lafon':('Une idée de site pour le Château Taillefer Lafon','Peu de gens peuvent dire « premier château vignoble du Québec ». Sur votre site actuel, cette histoire et celle de Merched se trouvent, mais il faut les chercher.','Dans la maquette, on fait défiler les douze mois du rang de vigne, de la neige aux vendanges, puis on réserve sa visite.','12 mois dans le rang de vigne',''),
'demenagement-gareau':('Une idée de site pour Déménagement Gareau','Vous déménagez des Montréalais depuis 1977 et vos avis sont à 4,9 sur Google. Votre site, lui, affiche encore 2016.','Dans la maquette, on touche un meuble et il quitte la pièce pendant que le volume s’additionne. La demande de soumission arrive déjà à moitié remplie.','pièce qui se vide, volume en pi³',''),
'location-langlois':('Une idée de site pour Location Langlois','Plus de 2 000 articles, une histoire qui commence en 1971 avec Richard et Nicole : il y a beaucoup de matière chez vous, et je trouvais que l’accueil de votre site pouvait en montrer davantage.','Dans la maquette, on tient la gâchette d’une scie à chaîne, puis on choisit l’outil et la durée : jour, fin de semaine, semaine ou mois de 28 jours.','gâchette de scie à chaîne',''),
'meubles-bernard-tanguay':('Une idée de site pour Meubles Bernard Tanguay','Une famille, des employés là depuis plus de trente ans, un magasin ouvert depuis 1973 : votre site actuel ressemble à un modèle standard et ça ne paraît pas assez.','Dans la maquette, un divan s’allonge d’une à quatre places et on change la couleur du mur, avant de prendre rendez-vous au magasin.','divan qui s’allonge',''),
'paradis-jardin':('Une idée de site pour Paradis Jardin','Douze serres, une fleuristerie, une pépinière et même une remorque prêtée : on ne devine pas tout ça en arrivant sur votre site.','Dans la maquette, on avance d’une serre à l’autre comme dans l’allée, puis on décrit son terrain pour obtenir un conseil.','marche dans 12 serres',''),
'luminaires-paul-gregoire':('Une idée de site pour Luminaires Paul Grégoire','La question que tout le monde se pose devant une ampoule, c’est « quelle couleur de lumière? ». C’est difficile à montrer sur un site, et je voulais essayer pour vous.','Dans la maquette, on glisse le doigt et la même pièce passe de 2200 à 5000 K. La réparation sur place est aussi mise en avant.','température de la lumière',''),
'ateliers-nelson':('Une idée de site pour Ateliers Nelson','Trois générations de réparateurs depuis 1958, ça inspire confiance. Je trouvais que votre site pouvait le dire dès la première seconde, surtout à quelqu’un dont la laveuse vient de lâcher.','Dans la maquette, une cuve tourne selon le cycle choisi, et un petit diagnostic (appareil et symptôme) prépare l’appel.','cuve de laveuse qui tourne',''),
'chapiteaux-maska':('Une idée de site pour Les Chapiteaux Maska','Cinq étoiles sur Google et plus de 120 unités en location : le travail que Joël a commencé et qu’Alexis poursuit mérite une vitrine aussi solide.','Dans la maquette, le vent se lève et la toile respire. Ensuite, on indique l’événement, le nombre d’invités et le type de sol.','vent dans la toile',''),
'l-villeneuve':('Une idée de site pour L. Villeneuve & Cie','« Le plus petit mais le plus fort » : votre camion-grue est une belle histoire, et 140 ans d’existence aussi. Votre site affiche 2015 et n’a pas encore la connexion sécurisée (https), ce que certains navigateurs signalent aux visiteurs.','Dans la maquette, on monte une palette de bois jusqu’à 55 pieds, étage par étage, puis on prépare sa livraison.','grue jusqu’à 55 pieds',''),
'fromagerie-bellechasse':('Une idée de site pour la Fromagerie du Terroir de Bellechasse','35 producteurs, des fromages qui portent les noms du coin et plus de 850 avis Google : je voulais un accueil qui donne faim.','Dans la maquette, on coupe une tranche à la fois et le plateau se compose selon le nombre d’invités.','tranches de fromage à couper',''),
'excursions-tewkesbury':('Une idée de site pour Excursions Tewkesbury','Rafting, chevaux, glissades, camping : vous faites tout ça au même endroit depuis 1984, et je trouvais que votre site pouvait mieux faire sentir la rivière.','Dans la maquette, l’eau coule vraiment sous le raft et on choisit la force du courant avant de réserver.','rivière qui coule',''),
'edgar-blondeau':('Une idée de site pour Edgar Blondeau','Une forge sur place et des camions lourds depuis 1944, ça ne se trouve presque plus. C’est le genre de chose qu’un transporteur devrait voir en premier sur votre site.','Dans la maquette, on pèse sur le camion et la suspension s’écrase puis rebondit. Un diagnostic prépare ensuite l’évaluation.','suspension qui rebondit',''),
'joseph-ponton-costumes':('Une idée de site pour Joseph Ponton Costumes','Une maison fondée en 1865 par un barbier, avec 15 000 costumes : l’histoire est extraordinaire. J’ai aussi remarqué que la carte Google de votre site affiche un message d’erreur, au cas où vous ne l’auriez pas vu.','Dans la maquette, on mélange la tête, le buste et les jambes de six costumes, puis on réserve un essayage.','tête, buste, jambes à mélanger','carte Google brisée sur leur site'),
'cine-parc-orford':('Une idée de site pour le Ciné-Parc Orford','Comme vous rouvrez en mai 2027, l’hiver est un bon moment pour penser au site. Je suis de Sherbrooke, moi aussi.','Dans la maquette, la nuit tombe, l’écran s’allume avec le texte du visiteur, et un calculateur compare le tarif par véhicule et l’entrée individuelle.','nuit qui tombe et écran','calculateur véhicule ou individuel'),
'mont-gleason':('Une idée de site pour le Mont Gleason','Le ski de soirée jusqu’à 21 h 30 est un gros avantage pour les familles du Centre-du-Québec, et je voulais que ça se voie en une seconde.','Dans la maquette, les lampadaires de la piste s’allument un par un quand on avance l’heure, puis on choisit son billet.','lampadaires qui s’allument',''),
'auberge-lac-saint-pierre':('Une idée de site pour l’Auberge du Lac Saint-Pierre','Trente chambres rénovées et un chef copropriétaire : j’ai imaginé ce que serait un site qui commence comme un matin chez vous.','Dans la maquette, on tire les rideaux et le lac apparaît. On choisit ensuite le forfait et la vue.','rideaux sur le lac',''),
'karting-orford':('Une idée de site pour Karting Orford','Deux circuits, le laser tag, les quilles, les fêtes : il y en a pour tout le monde chez vous, et je voulais un site qui donne envie de partir en premier.','Dans la maquette, les cinq feux s’éteignent et on mesure le temps de réaction du visiteur. Le reste mène à la réservation de groupe.','feux de départ, temps de réaction',''),
'bijouterie-langlois':('Une idée de site pour la Bijouterie Langlois','Des bagues fabriquées dans votre atelier de Québec depuis 1953, c’est un argument que les grandes chaînes n’ont pas. Il gagnerait à être plus visible sur votre site.','Dans la maquette, le mois de naissance change la pierre de la bague, puis on décrit le bijou qu’on a en tête.','pierre du mois de naissance',''),
'tissus-roger':('Une idée de site pour Tissus Roger & Fils','En préparant ceci, j’ai remarqué que votre page d’accueil montre encore l’avis de fermeture de décembre 2023. Je me suis dit que ça valait la peine de vous le signaler, et de vous proposer une idée.','Dans la maquette, on déroule le tissu et les mètres se comptent. La longueur et le tissu choisis arrivent dans la demande.','rouleau de tissu, mètres comptés','avis de fermeture de 2023 sur l’accueil'),
'aquarium-du-nord':('Une idée de site pour l’Aquarium du Nord','Votre site montre encore quelques blocs d’exemple du thème, alors que vous avez plus de 250 espèces et une histoire qui remonte à 1961.','Dans la maquette, de vrais combattants suivent le doigt et viennent manger quand on touche l’eau.','bettas qui suivent le doigt','adresse à confirmer : Montréal ou Sainte-Thérèse'),
'serres-st-elie':('Une idée de site pour les Serres St-Élie','Je suis de Sherbrooke. Vous produisez ici depuis 1978, poinsettias compris, et je pense que beaucoup de gens d’ici ne le savent pas.','Dans la maquette, les tomates mûrissent quand on avance la saison, puis on décrit son jardin pour le printemps.','tomates qui mûrissent',''),
'twigg-musique':('Une idée de site pour Twigg Musique','Trois générations d’atelier depuis 1958, à Montréal et à Québec : j’ai voulu un site qu’on entend, pas seulement qu’on regarde.','Dans la maquette, on enfonce les trois pistons d’une trompette et la bonne note sort, avec le vrai doigté. Une fiche d’atelier suit pour les réparations.','pistons de trompette jouables',''),
'clotures-cambrek':('Une idée de site pour Inter Clôtures Cambrek','Vous fabriquez votre maille et vos tuyaux à Trois-Rivières depuis les années 1970. C’est rare, et on devrait l’apprendre dès l’accueil de votre site.','Dans la maquette, on glisse des lattes dans la clôture et le pourcentage d’intimité monte.','lattes d’intimité',''),
'golf-venise':('Une idée de site pour le Club de golf Venise','Les adhésions 2027 sont ouvertes et le terrain dort : c’est le moment où les golfeurs regardent les sites. Le vôtre pourrait mieux montrer le lac Magog et vos 36 trous.','Dans la maquette, la brume du matin se lève selon l’heure de départ choisie.','brume selon l’heure de départ',''),
}
def body(s):
    q=M[s];return f"""Bonjour,

Je m’appelle Zack. Avec mon cousin, je crée des sites web pour des entreprises du Québec, à Sherbrooke, sous le nom de LVO.

{q[1]}

J’ai donc préparé une maquette, gratuite et sans engagement :
https://lvoofficial12-glitch.github.io/Lvo/{s}/

{q[2]}

C’est un aperçu, pas le résultat final. Les photos sont des images d’ambiance, à remplacer par les vôtres, et les textes sont à valider avec vous.

Est-ce que je peux vous la présenter en 15 minutes, au téléphone ou sur Zoom, au début de janvier? Si une autre personne s’occupe du site, je lui écrirai avec plaisir.

Merci et joyeuses Fêtes,

Zack
LVO, création de sites web
515, chemin Duplessis, Sherbrooke
lvo.official12@gmail.com

Si vous préférez ne plus recevoir de message de ma part, répondez simplement « non merci »."""
if __name__=='__main__':
    assert set(M)==set(P),set(P)^set(M)
    o="# 25 maquettes par courriel, grosses entreprises, 28 déc. 2026\n\n**Statut : 25 maquettes en ligne. AUCUN courriel envoyé : en attente du oui de Zack.**\n\nDemande : 25 commerces jamais contactés, assez gros mais pas des Walmart, maquettes parfaites, par courriel.\n\nLien : `https://lvoofficial12-glitch.github.io/Lvo/<dossier>/`\n\n| # | Entreprise | Ville | Courriel | Téléphone | Dossier | Signature | Note |\n|---|---|---|---|---|---|---|---|\n"
    for i,(s,q) in enumerate(M.items(),1): p=P[s];o+=f"| {i} | {p['nom']} | {p['ville']} | {p['mail']} | {p['tel']} | {s} | {q[3]} | {q[4] if s in('joseph-ponton-costumes','tissus-roger','aquarium-du-nord','cine-parc-orford') else ''} |\n"
    o+="""
## Vérifié le 28 déc.
- Courriels : lus sur le site officiel de chaque entreprise, ouvert en direct.
- Jamais contactées : aucun échange dans Gmail avec ces 25 domaines, aucune trace dans les docs du projet ni dans les anciennes maquettes. Facebook et Instagram n'ont pas été vérifiés un par un.
- Aucun avis contre la sollicitation vu sur les pages lues.
- Maquettes regardées à 320, 390, 768, 1024, 1366, 1440 et 1920 px, outils et formulaires essayés.

## À confirmer avec chaque client
Photos d'ambiance libres de droits. Détails des services et réponses aux questions : proposés, à valider. Aquarium du Nord : deux adresses différentes (site : 6366, rue Saint-Hubert; Google : 11, boul. Curé-Labelle, Sainte-Thérèse).

## Espace
Le site GitHub approche 1 Go, la limite recommandée. Prévoir un nettoyage avant le prochain gros lot.

## Réserve
Camping Plage McKenzie (info@campingplagemckenzie.com), Midbec (info@midbec.com), Coteau Rougemont (info@coteaurougemont.ca).

## Écartées
Sites récents ou modernes : Fromagerie Proulx, Vergers Charbonneau, Quillorama, Maisons Côté. Pas de courriel publié ou site moderne : Cowie, Hydravion, Épices Anatol, Profab, Demers, Bédard Blouin, Rémillard. Sher-Mont prépare déjà son nouveau site.

## Technique
Sources : `outils/v18` du dépôt (b18.py, z1 à z5, bake18.py). Shaders sur vraies photos, sans 3D.

## Textes des courriels
Le début et la fin sont communs, les deux paragraphes du milieu sont propres à chaque entreprise.

"""
    o+="### Modèle complet (La Sirène)\n\n"+body('la-sirene-reception')+"\n\n"
    for i,(s,q) in enumerate(M.items(),1): o+=f"### {i}. {P[s]['nom']}\nÀ : {P[s]['mail']}\nObjet : {q[0]}\n\n{q[1]}\n\n{q[2]}\n\n"
    open('/home/claude/lvo/suivi-28.md','w').write(o)
