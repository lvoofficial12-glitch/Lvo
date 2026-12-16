import json
D=json.load(open('beaute.json'))
N=[]
def add(**k): N.append(k)
add(slug='ongles-saguenay', ig='onglessaguenay', name='Ongles Saguenay', mono='OS', what='Ongles, cils et maquillage permanent', city='Saguenay', addr='Place du Saguenay, 1324 boul. Talbot, local 290', pal='fuchsia', font='dmserif', art='ongles', lvl=5,
 h1=['Ongles, cils', 'et regard', '*signés Saguenay.'], lead="Pose d’ongles en acrylique, extensions de cils et maquillage permanent à la Place du Saguenay, boulevard Talbot.",
 pills=[('pin','Place du Saguenay'),('heart','Acrylique'),('spark','Cils et maquillage permanent')], tag='Boul. Talbot',
 mq=['Acrylique','Extensions de cils','Maquillage permanent','Nail art','Saguenay'],
 manifest="Trois expertises sous un même toit, en plein cœur de la Place du Saguenay : vos ongles, votre regard et vos sourcils, faits avec soin.",
 svc=['acryl','nailart','ext','pmu'], sig_h='Trois <em>expertises</em>', sig_p="Des mains soignées, un regard ouvert et des sourcils définis, sans courir d’un salon à l’autre.",
 stats=[('3','expertises'),('Talbot','boulevard'),('Local','290')], pic='mains', gal=['mains','fleurs','studio','creme'],
 zoom='Saguenay', zoom_cap='Au cœur de la Place du Saguenay', ftr="Ongles, cils et maquillage permanent à Saguenay.")
add(slug='mademoiselle-nailz', ig='mademoiselle.nailz', name='Mademoiselle Nailz', mono='M', what='Artiste ongulaire', city='Saguenay', addr='rue Racine', pal='lilas', font='bodoni', art='ongles', lvl=6,
 h1=['XL, bling,', 'charms et', '*nail art.'], lead="Artiste ongulaire diplômée en technique acrylique, rue Racine à Saguenay : ongles XL, nail art, bling, charms, pédicure, strass dentaires et cils.",
 pills=[('star','Diplômée en acrylique'),('spark','XL et bling'),('pin','Rue Racine')], tag='Artiste ongulaire',
 mq=['Ongles XL','Nail art','Bling','Charms','Pédicure','Strass dentaires'],
 manifest="Plus c’est audacieux, plus on aime : des ongles longs, brillants et décorés à la main, pensés comme de petits bijoux.",
 svc=['acryl','nailart','pedi','ext'], sig_h='De vrais <em>bijoux</em>', sig_p="Strass, charms et dessins faits à la main : chaque pose est une petite œuvre que vous portez partout.",
 stats=[('XL','spécialité'),('Bling','et charms'),('Racine','rue')], pic='cadeau', gal=['cadeau','mains','fleurs','creme'],
 zoom='Bling', zoom_cap='Des ongles qui brillent de loin', ftr="Artiste ongulaire à Saguenay : ongles XL, nail art, pédicure et cils.")
add(slug='jtardif-beaute', ig='jtardif_beaute', name='Jtardif Beauté', mono='JT', what='Ongles, lash et brow', city='Saguenay (Chicoutimi)', addr='400, rue Racine Est', pal='nude', font='instrument', art='ongles', lvl=6,
 h1=['Ongles et', 'regard, par', '*Justine.'], lead="Justine Tardif pose ongles et nail art, et s’occupe des cils et des sourcils au 400, rue Racine Est à Chicoutimi. Réservations par message.",
 pills=[('pin','400, rue Racine Est'),('heart','Ongles et nail art'),('spark','Lash et brow')], tag='Chicoutimi',
 mq=['Ongles','Nail art','Lash','Brow','Chicoutimi'],
 manifest="Un studio au centre-ville de Chicoutimi où l’on prend le temps : des ongles nets, un regard ouvert, un moment pour soi.",
 svc=['gelx','nailart','lashlift','brow'], sig_h='Le centre-ville, <em>en beauté</em>', sig_p="Ongles, cils et sourcils dans un même rendez-vous, rue Racine.",
 stats=[('4','services'),('Racine Est','rue'),('DM','pour réserver')], pic='studio', gal=['studio','mains','fleurs','creme'],
 zoom='Justine', zoom_cap='Ongles, lash et brow à Chicoutimi', ftr="Ongles, nail art, cils et sourcils à Chicoutimi.")
add(slug='extensions-cils-may', ig='extensionscilsmay', name='Extensions Cils May', mono='M', what='Lash artist', city='Gatineau', pal='rose', font='bodoni', art='cils', lvl=7, book='https://linktr.ee/Extensionscilsmay',
 h1=['Des cils', 'qui disent', '*bonjour.'], lead="Lash artist à Gatineau et Hull depuis plus de 3 ans. Réservez en ligne ou par message.",
 pills=[('star','3+ ans d’expérience'),('pin','Gatineau / Hull'),('cal','Réservation en ligne')], tag='Lash artist',
 mq=['Extensions de cils','Classique','Hybride','Volume','Gatineau'],
 manifest="Un regard qui dit bonjour avant vous : des cils posés un à un, à la longueur et à la courbe qui vous vont.",
 svc=['ext','lashlift'], sig_h='Plus de <em>3 ans</em> de cils', sig_p="Chaque pose commence par vos yeux : la forme, l’écart et la courbe décident du style.",
 stats=[('3+','ans d’expérience'),('Hull','et Gatineau'),('En ligne','réservation')], pic='profil',
 zoom='May', zoom_cap='Votre regard, en mieux', ftr="Extensions de cils à Gatineau et Hull.")
add(slug='lashanova', ig='lashanova.cils', name='Lashanova', mono='L', what='Lash artist', city='Gatineau et Montréal', pal='noir', font='dmserif', art='cils', lvl=7,
 h1=['Des cils', 'à *votre', 'style.'], lead="Lash artist à Gatineau et Montréal : des poses adaptées à votre style et des formations pour apprendre le métier.",
 pills=[('pin','Gatineau et Montréal'),('star','Formations offertes'),('chat','Réservation par message')], tag='Lashanova',
 mq=['Lash sets','Formations','Gatineau','Montréal','Sur mesure'],
 manifest="Naturel, glamour ou dramatique : chaque pose suit votre style, pas une recette toute faite.",
 svc=['ext','formation'], sig_h='Elle <em>forme</em> aussi', sig_p="Lashanova partage son savoir-faire avec des formations pour les futures techniciennes.",
 stats=[('2','villes'),('Formation','offerte'),('DM','pour réserver')], pic='lumiere',
 zoom='Nova', zoom_cap='Des cils qui vous ressemblent', ftr="Extensions de cils et formations à Gatineau et Montréal.")
add(slug='zaphey-esthetique', ig='zaphey_esthetique_', name='Zaphey Esthétique', mono='Z', what='Extensions de cils', city='Gatineau', pal='sauge', font='fraunces', art='cils', lvl=8, book='https://squareup.com/appointments/book/2ks7r3kvzahb4o/LWH182VKWVQRV/services',
 h1=['Volume russe,', 'du naturel', 'au *dramatique.'], lead="Spécialiste en extensions de cils à Gatineau, lash artist certifiée : du volume russe à l’effet naturel.",
 pills=[('star','Lash artist certifiée'),('spark','Volume russe'),('cal','Réservation en ligne')], tag='Volume russe',
 mq=['Volume russe','Effet naturel','Effet dramatique','Certifiée','Gatineau'],
 manifest="Du plus doux au plus intense, on choisit ensemble l’effet qui vous ressemble, puis on le pose cil par cil.",
 svc=['ext','lashlift'], sig_h='Du naturel au <em>dramatique</em>', sig_p="Le volume russe permet des éventails légers qui donnent de la densité sans alourdir vos cils.",
 stats=[('Certifiée','lash artist'),('Russe','volume'),('En ligne','réservation')], pic='detente',
 zoom='Zaphey', zoom_cap='Un regard intense, en douceur', ftr="Extensions de cils à Gatineau.")
add(slug='ongles-ivy', ig='ongles.ivy', name='Ongles Ivy', mono='I', what='Pose d’ongles', city='Jonquière, Saguenay', pal='ciel', font='instrument', art='ongles', lvl=8,
 h1=['Résine, poudre', 'et gel UV,', 'à *Jonquière.'], lead="Technicienne en pose d’ongles à Jonquière : résine et poudre, gel UV, avec des disponibilités publiées sur Instagram.",
 pills=[('heart','Résine et poudre'),('spark','Gel UV'),('pin','Jonquière')], tag='Jonquière',
 mq=['Résine et poudre','Gel UV','Nail art','Jonquière','Saguenay'],
 manifest="Deux techniques solides pour des ongles qui tiennent : on choisit celle qui convient à vos ongles naturels.",
 svc=['acryl','hardgel','nailart'], sig_h='Deux <em>techniques</em>', sig_p="Résine et poudre pour la solidité, gel UV pour la brillance : vous repartez avec la bonne pose.",
 stats=[('2','techniques'),('Jonquière',''),('DM','pour réserver')], pic='fleurs', gal=['fleurs','mains','cadeau','creme'],
 zoom='Ivy', zoom_cap='Des ongles qui tiennent', ftr="Pose d’ongles à Jonquière.")
add(slug='elena-ongles-studio', ig='elenaongles', name='Elena Ongles Studio', mono='E', what='Manucure russe', city='Lévis', addr='Saint-Jean-Chrysostome', pal='peche', font='bodoni', art='ongles', lvl=9, book='https://dikidi.net/1151384',
 h1=['La manucure', '*russe,', 'à Lévis.'], lead="Manucure russe et pédicure smart à Saint-Jean-Chrysostome, Lévis. Prenez rendez-vous en ligne.",
 pills=[('spark','Manucure russe'),('heart','Pédicure smart'),('cal','Réservation en ligne')], tag='Manucure russe',
 mq=['Manucure russe','Pédicure smart','Cuticules nettes','Lévis','Saint-Jean-Chrysostome'],
 manifest="La manucure russe, c’est la précision : des cuticules nettes, un vernis posé au plus près, une pose qui pousse sans se voir.",
 svc=['manu','pedi','builder'], sig_h='La <em>précision</em> russe', sig_p="Une préparation minutieuse de l’ongle, à la fraise, pour un résultat net qui dure plus longtemps.",
 stats=[('Russe','manucure'),('Smart','pédicure'),('En ligne','réservation')], pic='creme', gal=['creme','mains','serviettes','fleurs'],
 zoom='Elena', zoom_cap='Des mains nettes, longtemps', ftr="Manucure russe et pédicure smart à Lévis.",
 faq=[('Qu’est-ce que la manucure russe?','Une technique précise qui nettoie les cuticules à la fraise pour un vernis posé au ras de la peau. Le résultat reste beau plus longtemps.')])
add(slug='esthetique-johanny-mercier', ig='esthetiquejohannymercier', name='Esthétique Johanny Mercier', mono='JM', what='Ongles et soin des pieds', city='Lévis', pal='sauge', font='instrument', art='ongles', lvl=9,
 h1=['Ton moment', 'de *douceur', 'commence ici.'], lead="Spécialiste en ongles naturels et élégants, podologue multidiplômée avec 19 ans d’expérience, à Lévis.",
 pills=[('star','19 ans d’expérience'),('heart','Podologue multidiplômée'),('pin','Lévis')], tag='19 ans',
 mq=['Ongles naturels','Soin des pieds','Pose d’ongles','Lévis','19 ans'],
 manifest="Des ongles naturels et élégants, des pieds soignés par une podologue : 19 ans de gestes précis au service de votre bien-être.",
 svc=['manu','builder','pedi'], sig_h='<em>19 ans</em> de soins', sig_p="Une podologue multidiplômée prend soin de vos pieds avec la même douceur que de vos mains.",
 stats=[('19','ans d’expérience'),('Podo','logue'),('Lévis','')], pic='serviettes', gal=['serviettes','creme','mains','fleurs'],
 zoom='Douceur', zoom_cap='Ton moment de douceur', ftr="Ongles naturels et soin des pieds à Lévis.")
slugs={b['slug'] for b in D}
D+= [b for b in N if b['slug'] not in slugs]
json.dump(D,open('beaute.json','w'),ensure_ascii=False,indent=1)
print(len(N))
