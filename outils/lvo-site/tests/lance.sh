A=electricien,neige,plomberie,design,toilettage,construction,paysagiste,garage,spa,barbier,boulangerie,peinture,pizzeria,menage,photo,massage,burger,immobilier,gym,bain,ebeniste,piscine,esthauto,bureau,evenement,cuisine,excavation,camping,autre
B=tresses,resto,fleuriste,soudure,glace,coiffure,toiture,cafe,patisserie,esthetique,renovation,ongles,plancher,demenagement,arbres,transport,macon,video,bar,yoga,clinique,traiteur,boucherie,couture,ferme,chevaux,info,usinage,artisan
cd /home/claude/work
python3 /home/claude/lvo/outils/lvo-site/films.py $A > fa.log 2>&1 &
python3 /home/claude/lvo/outils/lvo-site/films.py $B > fb.log 2>&1 &
wait
