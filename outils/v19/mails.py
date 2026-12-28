import json
P={p['slug']:p for p in json.load(open('pages.json'))}
M={
'granite-lacroix':('Une idée de site pour Granite Lacroix','Votre père et votre grand-père, ou ceux de vos collègues, ont gravé des dizaines de milliers de monuments depuis 1952. Cette histoire commencée à Lac-Drolet est ce qui rassure une famille, et je trouvais qu’elle pouvait se sentir dès la première seconde sur votre site.','Dans la maquette, on écrit un mot et il se grave dans le granite de son choix. Plus bas, on frotte une vieille pierre pour voir ce qu’une restauration peut faire.','mot gravé dans le granite, lumière qui glisse','nettoyage d’une pierre'),
'artisans-du-vitrail':('Une idée de site pour Les Artisans du Vitrail','Quatre étages de verre, des cours, une Économusée : il y a tout ça chez vous, mais votre site s’ouvre directement sur la boutique, avec encore la vente de novembre à l’accueil. J’ai voulu essayer un accueil qui parle d’abord du verre.','Dans la maquette, on tient une feuille de verre devant un jardin, en cinq textures et cinq couleurs, et la vue se déforme comme en vrai. On choisit ensuite son cours.','feuille de verre qui déforme le jardin','soleil derrière une verrière'),
'marina-gosselin':('Une idée de site pour la Marina Gosselin','Comme la marina est fermée jusqu’au 15 février, c’est peut-être le bon moment pour penser au site. Quais, ateliers, pièces, entreposage : vous faites beaucoup de choses, et un nouveau client devrait le comprendre d’un coup d’œil.','Dans la maquette, un curseur fait monter l’eau dans la cour d’hiver et les voiliers se retrouvent à flot. On donne ensuite la longueur et le type de bateau pour demander une place.','eau qui monte sous les voiliers','longueur du bateau'),
'menuiserie-delisle':('Une idée de site pour la Menuiserie Delisle','Des fenêtres de bois faites à Québec depuis 1945, à crémone ou à guillotine, ça ne se trouve pas à chaque coin de rue. Je voulais montrer ce qu’elles changent dans une pièce, plutôt que de seulement les énumérer.','Dans la maquette, on choisit une fenêtre et une heure, et le soleil traverse les carreaux jusqu’au plancher. Un outil simple permet aussi d’envoyer ses mesures.','soleil à travers la fenêtre choisie','mesures de l’ouverture'),
'cidrerie-bilodeau':('Une idée de site pour la Cidrerie Verger Bilodeau','Plus de 650 avis à 4,7 sur Google et 3 000 pommiers à l’île d’Orléans : vos visiteurs repartent contents. La question qu’ils se posent avant, c’est « qu’est-ce qui est ouvert quand on y va? », et j’ai voulu y répondre simplement.','Dans la maquette, on cueille des pommes dans l’arbre et elles tombent dans l’herbe. Ensuite, on touche un mois pour voir ce qui se passe au verger.','pommes à cueillir une par une','12 mois au verger'),
'roc-gyms':('Une idée de site pour Roc Gyms','Premier centre d’escalade de Québec, en 1993 : c’est une belle carte de visite. J’ai imaginé un accueil pour quelqu’un qui n’a jamais grimpé et qui hésite encore.','Dans la maquette, on choisit une couleur de prises, le reste du mur s’éteint et on monte jusqu’à 13 mètres. Un calculateur compare aussi l’entrée à la visite et l’abonnement, avec vos tarifs.','voie de couleur jusqu’à 13 m','visite ou abonnement'),
'imprimerie-bergemont':('Une idée de site pour l’Imprimerie Bergemont','Vous faites de l’estampage, de l’embossage et de la reliure en plus de l’impression, et « La plus rapide de la Galaxie » est un slogan difficile à oublier. Je trouvais que votre site pouvait en profiter davantage.','Dans la maquette, on retire une encre pour voir ce qu’elle faisait, et une loupe montre les points de trame. Plus bas, on écrit son nom et il apparaît en dorure.','quatre encres et loupe','dorure avec son nom'),
'canots-rheaume':('Une idée de site pour Canots Rhéaume','J’ai lu que tout avait recommencé à Saint-Tite en 2017, après l’incendie. Plus de vingt modèles plus tard, votre travail mérite un site aussi soigné que vos canots.','Dans la maquette, on est assis dans le canot : on pagaie à gauche ou à droite et le lac avance. Un curseur aide ensuite à choisir un modèle selon la longueur.','canot vu de l’intérieur, on pagaie','choix du modèle'),
'midbec':('Une idée de site pour Midbec','Quand un frigo lâche, la première difficulté, c’est de trouver le numéro de modèle. Avec plus de 10 000 pièces en stock, vous avez sans doute la réponse, encore faut-il que le client sache quoi vous demander.','Dans la maquette, le curseur est un aimant qui ramasse de vraies pièces de métal. Ensuite, on choisit son appareil et le site dit où regarder pour trouver le modèle.','aimant qui attire les pièces','où trouver le numéro de modèle'),
'camping-plage-mckenzie':('Une idée de site pour le Camping Plage McKenzie','Je suis de Sherbrooke, à quinze minutes de votre plage. Vos réservations pour l’été 2027 sont ouvertes, et je trouvais que votre site pouvait mieux donner envie de réserver en plein mois de décembre.','Dans la maquette, on écrit dans le sable avec le doigt et une vague vient tout effacer. Un compte à rebours mène au 7 mai, puis on choisit son type de site.','écrire dans le sable, la vague efface','compte à rebours du 7 mai'),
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
M['granite-lacroix']=(M['granite-lacroix'][0],'Des dizaines de milliers de monuments gravés depuis 1952, et une histoire qui commence avec un tailleur de pierre de Lac-Drolet : c’est ce qui rassure une famille. Je trouvais que ça pouvait se sentir dès la première seconde sur votre site.')+M['granite-lacroix'][2:]
M['cidrerie-bilodeau']=M['cidrerie-bilodeau'][:2]+('Dans la maquette, on cueille des pommes dans l’arbre, elles tombent et le poids s’additionne. Ensuite, on touche un mois pour voir ce qui se passe au verger.',)+M['cidrerie-bilodeau'][3:]
if __name__=='__main__':
    assert set(M)==set(P)
    T='# 10 maquettes par courriel, commerces établis, 28 déc. 2026 (2e lot)\n\n**Statut : 10 maquettes en ligne. COURRIELS PAS ENVOYÉS, en attente de l’accord de Zack.**\n\nDemande de Zack : « fait en 10 autres mais les site dois etre PARFAIT ».\n\nLien : `https://lvoofficial12-glitch.github.io/Lvo/<dossier>/`\n\n| # | Entreprise | Ville | Courriel | Téléphone | Dossier | Signature | Deuxième moment |\n|---|---|---|---|---|---|---|---|\n'
    for i,(s,q) in enumerate(M.items(),1): p=P[s];T+=f"| {i} | {p['nom']} | {p['ville']} | {p['mail']} | {p['tel']} | {s} | {q[3]} | {q[4]} |\n"
    T+='''
## Vérifié le 28 déc.
- Courriels lus sur le site officiel de chaque entreprise, ouvert en direct. Aucun avis contre la sollicitation vu sur les pages lues.
- Jamais contactées : aucun échange dans Gmail avec ces domaines, aucune trace dans les docs du projet ni dans les anciennes maquettes. Facebook et Instagram pas vérifiés un par un.
- Maquettes regardées à 320, 390, 768, 1024, 1366, 1440 et 1920 px, outils et formulaires essayés, animations réduites essayées.

## À confirmer avec chaque client
Photos d’ambiance libres de droits. Services et réponses aux questions à valider. Artisans du Vitrail : prix de cinq cours non trouvés. Midbec : adresse à confirmer. Canots Rhéaume : usages suggérés pour chaque modèle. Marina Gosselin : places d’entreposage.

## Espace
Le dépôt pèse environ 1,08 Go, un peu au-dessus de la limite recommandée de 1 Go de GitHub Pages. Le dossier `lvo-site` (vidéos surtout) en prend près de 290 Mo. Faire le ménage avant le prochain lot.

## Réserve
Centre équestre Des Sables (centreequestredessables@hotmail.ca), Coteau Rougemont (info@coteaurougemont.ca).

## Écartées
Sites récents : Érablière Charbonneau, Piano Héritage, Atmosphair, Vergers Petit. Pas de courriel publié : Érablière Meunier, Marine Daniel Masson.

## Technique
Sources : `outils/v19` du dépôt (b19.py, y1 à y4, bake19.py, m1b à m7). Nouvelles briques : `G2` (shader avec canvas comme texture), `WT` (texte mis en page en masque), `PHY` (corps ronds qui tombent et s’empilent).

## Textes des courriels
Début et fin communs (voir le modèle complet), les deux paragraphes du milieu sont propres à chacune.

### Modèle complet (Granite Lacroix)

'''+body('granite-lacroix')+'\n'
    for s,q in M.items(): T+=f"\n### {P[s]['nom']}\nObjet : {q[0]}\n\n{q[1]}\n\n{q[2]}\n"
    open('/home/claude/lvo/../w19/suivi-10.md','w').write(T);json.dump([dict(to=P[s]['mail'],subject=q[0],body=body(s)) for s,q in M.items()],open('envoi.json','w'),ensure_ascii=False,indent=1);print(len(T))
