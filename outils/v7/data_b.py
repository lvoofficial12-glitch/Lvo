import json, os
D = []
def add(**k): D.append(k)

add(slug='beaute-par-zoey', ig='beaute_par_zoey', name='Beauté par Zoey', mono='Z', what='Rehaussement de cils', city='Sherbrooke', pal='rose', font='bodoni', art='cils',
    book='https://calendly.com/beauteparzoey/lash-lift', h1=['Des cils qui', '*ouvrent', 'le regard.'],
    lead="Rehaussement de cils à Sherbrooke : vos vrais cils, courbés et teintés, pour un regard réveillé sans mascara.",
    pills=[('pin', 'Sherbrooke'), ('cal', 'Réservation en ligne'), ('heart', 'Résultat naturel')], tag='Lash lift',
    mq=['Lash lift', 'Teinture', 'Regard naturel', 'Sherbrooke', 'Sans mascara'],
    manifest="Un rehaussement, c’est le geste beauté le plus simple : vos propres cils, mieux courbés, plus foncés, et rien à faire le matin.",
    svc=['lashlift', 'teinture', 'brow'], sig_h='Vos cils, <em>en mieux</em>', sig_p="Pas d’extensions, pas d’entretien : on travaille vos cils naturels pour qu’ils montrent leur meilleure courbe.",
    stats=[('100 %', 'vos vrais cils'), ('0', 'mascara requis'), ('En ligne', 'réservation')], pic='detente',
    ftr="Rehaussement de cils à Sherbrooke. Réservation en ligne.")

add(slug='frederique-douce-esthetique', ig='frederique_douce_esthetique', name='Frédérique Douce Esthétique', mono='FD', what='Extensions de cils', city='Sherbrooke', addr='rue Antoine-Lafleur', pal='nude', font='instrument', art='cils',
    h1=['La douceur', 'd’un regard', '*bien fait.'],
    lead="Extensions de cils UV/LED à Sherbrooke, par une technicienne qui pose des cils depuis plus de 5 ans.",
    pills=[('star', '5+ ans d’expérience'), ('spark', 'Technique UV/LED'), ('pin', 'Sherbrooke')], tag='Extensions UV/LED',
    mq=['Extensions UV/LED', 'Classique', 'Hybride', 'Volume', 'Remplissages'],
    manifest="Chaque pose est pensée pour vos yeux : la forme, la longueur et la densité sont choisies pour un résultat qui vous ressemble.",
    svc=['extuv', 'ext', 'lashlift'], sig_h='Plus de <em>5 ans</em> de poses', sig_p="La technique UV/LED fait sécher la colle à la lumière en quelques secondes : une tenue solide et un confort que vos clientes remarquent.",
    stats=[('5+', 'ans d’expérience'), ('UV/LED', 'technique de pose'), ('1 à 1', 'cil par cil')], pic='lumiere',
    faq=[('Qu’est-ce que la pose UV/LED?', 'La colle sèche sous une lumière UV/LED. La pose est plus rapide et la tenue plus solide.')],
    ftr="Extensions de cils UV/LED à Sherbrooke.")

add(slug='evoria-esthetique', ig='evoria_esthetique', name='Evoria Esthétique', mono='E', what='Studio esthétique', city='Sherbrooke', pal='lilas', font='fraunces', art='sourcils',
    h1=['Cils, sourcils', 'et *ongles', 'au même endroit.'],
    lead="Un studio maison à Sherbrooke, plus de 7 ans d’expérience : cils, sourcils, maquillage permanent, Gel-X et soins.",
    pills=[('star', '7+ ans d’expérience'), ('home', 'Studio maison'), ('pin', 'Sherbrooke')], tag='Studio maison',
    mq=['Cils', 'Sourcils', 'Maquillage permanent', 'Gel-X', 'Soins'],
    manifest="Un seul rendez-vous peut tout régler : un regard défini, des ongles impeccables et une peau qui respire, dans un studio calme.",
    svc=['ext', 'brow', 'pmu', 'gelx', 'soin'], sig_h='Plus de <em>7 ans</em> de métier', sig_p="Un studio à la maison, sans la course d’un grand salon. Vous prenez votre temps, on prend le nôtre.",
    stats=[('7+', 'ans d’expérience'), ('5', 'expertises'), ('1', 'studio calme')], pic='studio',
    ftr="Studio esthétique à Sherbrooke : cils, sourcils, maquillage permanent, Gel-X et soins.")

add(slug='griffee-ongles', ig='posedonglesgriffee', name='Griffée', mono='G', what='Onglerie', city='Sherbrooke', addr='1194 rue du Conseil', pal='bordeaux', font='dmserif', art='ongles',
    h1=['Des ongles', 'qui ont du', '*caractère.'],
    lead="Manucure et pédicure à Sherbrooke depuis 2015, rue du Conseil. Des ongles soignés qui durent.",
    pills=[('star', 'Depuis 2015'), ('pin', '1194 rue du Conseil'), ('heart', 'Manucure et pédicure')], tag='Depuis 2015',
    mq=['Manucure', 'Pédicure', 'Nail art', 'Gel', 'Depuis 2015'],
    manifest="Depuis 2015, on prend soin des mains et des pieds de Sherbrooke. Des poses solides, des couleurs franches et un moment pour vous.",
    svc=['manu', 'pedi', 'nailart', 'builder'], sig_h='Plus de <em>10 ans</em> de griffes', sig_p="Une onglerie de quartier où l’on vous reconnaît, avec le savoir-faire de dix ans de poses.",
    stats=[('2015', 'depuis'), ('Mains', 'et pieds'), ('Rue', 'du Conseil')], pic='creme', gal=['creme', 'fleurs', 'mains', 'cadeau'],
    ftr="Onglerie à Sherbrooke depuis 2015 : manucure, pédicure et nail art.")

add(slug='alashea-cils', ig='alashea.cils', name='Alashea Cils', mono='A', what='Lash tech', city='Granby', pal='peche', font='bodoni', art='cils',
    book='https://alashea.setmore.com', h1=['Un nouveau', 'studio de *cils', 'à Granby.'],
    lead="Alashea ouvre ses portes le 1er janvier 2027 à Granby. Réservez déjà votre première pose de cils.",
    pills=[('cal', 'Ouverture 1er janvier 2027'), ('pin', 'Granby'), ('cal', 'Réservation en ligne')], tag='Ouverture 2027',
    mq=['Extensions de cils', 'Classique', 'Volume', 'Granby', 'Janvier 2027'],
    manifest="Une nouvelle adresse pour vos cils à Granby. Une pose soignée, un studio pensé pour la détente et une technicienne passionnée.",
    svc=['ext', 'lashlift'], sig_e='Bientôt ouvert', sig_h='On ouvre le <em>1er janvier</em>', sig_p="Les premières plages de l’année se réservent déjà en ligne. Soyez parmi les premières clientes.",
    stats=[('1er', 'janvier 2027'), ('Granby', 'nouveau studio'), ('En ligne', 'réservation')], pic='fleurs',
    book_h='Réservez votre <em>première pose</em>', ftr="Extensions de cils à Granby, dès janvier 2027.")

add(slug='ariglow-cils', ig='ariglow.cils', name='Ariglow Cils', mono='AG', what='Cils et sourcils', city='Granby', pal='peche', font='fraunces', art='cils',
    h1=['Un regard', 'qui *brille', 'naturellement.'],
    lead="Bientôt à Granby : extensions de cils, rehaussement et lamination des sourcils pour un regard lumineux.",
    pills=[('spark', 'Ouverture bientôt'), ('pin', 'Granby'), ('chat', 'Réservation par message')], tag='Glow',
    mq=['Extensions', 'Lash lift', 'Lamination', 'Sourcils', 'Granby'],
    manifest="Ariglow, c’est l’idée d’un regard qui s’illumine. Des cils bien posés, des sourcils disciplinés et une routine allégée.",
    svc=['ext', 'lashlift', 'brow'], sig_e='Bientôt ouvert', sig_h='Le <em>glow</em> arrive à Granby', sig_p="Écrivez-nous dès maintenant pour réserver votre place à l’ouverture.",
    stats=[('3', 'services'), ('Granby', 'bientôt'), ('DM', 'pour réserver')], pic='lumiere',
    ftr="Extensions de cils, lash lift et lamination des sourcils à Granby.")

add(slug='gs-esthetique', ig='gsesthetique', name='GS Esthétique', mono='GS', what='Maître technicienne en cils', city='Sherbrooke', addr='610 rue Galt Ouest', pal='noir', font='bodoni', art='cils',
    h1=['Dix ans', 'de cils, une', '*signature.'],
    lead="Maître technicienne en extensions de cils depuis plus de 10 ans, maquillage permanent et formations, rue Galt Ouest à Sherbrooke.",
    pills=[('star', '10+ ans d’expérience'), ('spark', 'Maître technicienne'), ('pin', '610 rue Galt Ouest')], tag='Maître technicienne',
    mq=['Extensions de cils', 'Maquillage permanent', 'Formations', 'Sherbrooke', '10 ans'],
    manifest="Dix ans de poses, ça se voit dans les détails : une symétrie parfaite, des cils qui respectent les vôtres et un résultat qui dure.",
    svc=['ext', 'pmu', 'formation'], sig_h='Une <em>maître</em> technicienne', sig_p="Au-delà des poses, GS Esthétique forme aussi les techniciennes de demain.",
    stats=[('10+', 'ans d’expérience'), ('Maître', 'technicienne'), ('Formation', 'offerte')], pic='studio',
    faq=[('Offrez-vous des formations?', 'Oui. Écrivez-nous pour connaître les prochaines dates et le contenu.')],
    ftr="Extensions de cils, maquillage permanent et formations à Sherbrooke.")

add(slug='glow-par-stephxnie', ig='glow.by.stephxnie', name='Glow par Stéphxnie', mono='S', what='Cils et sourcils', city='Drummondville', addr='1575 boul. Lemire', pal='rose', font='instrument', art='sourcils',
    h1=['Lift coréen,', 'sourcils *nets,', 'regard frais.'],
    lead="Lash lift coréen, lamination des sourcils, teinture et épilation au 1575 boul. Lemire à Drummondville.",
    pills=[('spark', 'Lash lift coréen'), ('pin', '1575 boul. Lemire'), ('heart', 'Drummondville')], tag='Lash lift coréen',
    mq=['Lash lift coréen', 'Lamination', 'Teinture', 'Épilation', 'Drummondville'],
    manifest="Un regard frais sans effort : des cils relevés à la coréenne et des sourcils disciplinés qui tiennent en place toute la journée.",
    svc=['lashcor', 'brow', 'teinture', 'epil'], sig_h='La méthode <em>coréenne</em>', sig_p="Une courbe douce qui part de la racine pour ouvrir l’œil sans l’effet « recourbé ».",
    stats=[('4', 'services'), ('Lemire', 'boulevard'), ('Drummond', 'ville')], pic='profil',
    ftr="Lash lift coréen, sourcils, teinture et épilation à Drummondville.")

add(slug='eclat-de-luxe', ig='eclat_de_luxe', name='Éclat de Luxe', mono='ÉL', what='Esthétique', city='Drummondville', pal='noir', font='dmserif', art='cils',
    h1=['Un éclat', 'qui se voit', '*de loin.'],
    lead="Cils LED, rehaussement de cils et de sourcils et pédicure à Drummondville, dans une ambiance soignée.",
    pills=[('spark', 'Cils LED'), ('heart', 'Pédicure'), ('pin', 'Drummondville')], tag='Cils LED',
    mq=['Cils LED', 'Lash lift', 'Brow lift', 'Pédicure', 'Éclat'],
    manifest="Le luxe, c’est d’avoir du temps pour soi. On vous offre un regard éclatant et des pieds doux, sans compromis sur les détails.",
    svc=['extuv', 'lashlift', 'brow', 'pedi'], sig_h='Le <em>luxe</em> du détail', sig_p="Des cils posés à la lumière LED pour une tenue durable, et un soin des pieds pour finir en douceur.",
    stats=[('LED', 'pose de cils'), ('4', 'services'), ('Drummond', 'ville')], pic='bougies',
    ftr="Cils LED, rehaussement et pédicure à Drummondville.")

add(slug='cils-sandy-cabana', ig='lescilssandycabana', name='Les Cils Sandy Cabana', mono='SC', what='Extensions de cils', city='Drummondville', addr='2560 rue Saint-Pierre', pal='sauge', font='bodoni', art='cils',
    book='https://site.booxi.com/lescilssandycabana', h1=['Des cils posés', 'avec *soin,', 'formée à l’Académie.'],
    lead="Extensions de cils au 2560 rue Saint-Pierre à Drummondville, par une technicienne formée à l’Académie Roselisa.",
    pills=[('star', 'Formée Académie Roselisa'), ('pin', '2560 rue Saint-Pierre'), ('cal', 'Réservation en ligne')], tag='Académie Roselisa',
    mq=['Extensions de cils', 'Classique', 'Hybride', 'Volume', 'Drummondville'],
    manifest="Une formation sérieuse, des gestes précis et le souci de garder vos cils naturels en santé : c’est la base de chaque pose.",
    svc=['ext', 'lashlift'], sig_h='Une formation <em>reconnue</em>', sig_p="Formée à l’Académie Roselisa, Sandy applique des techniques qui respectent la santé de vos cils.",
    stats=[('Roselisa', 'académie'), ('Saint-Pierre', 'rue'), ('En ligne', 'réservation')], pic='serviettes',
    ftr="Extensions de cils à Drummondville.")

add(slug='bk-esthetique', ig='studio.bkesthetique', name='BK Esthétique', mono='BK', what='Studio esthétique', city='Drummondville', pal='fuchsia', font='fraunces', art='ongles',
    h1=['Ongles, cils,', 'sourcils:', 'on fait *tout.'],
    lead="Ongles, pédicure, cils, sourcils et épilation à Drummondville : un seul studio pour toute votre routine beauté.",
    pills=[('heart', 'Ongles et pédicure'), ('spark', 'Cils et sourcils'), ('pin', 'Drummondville')], tag='Studio complet',
    mq=['Ongles', 'Pédicure', 'Cils', 'Sourcils', 'Épilation'],
    manifest="Pourquoi courir d’un salon à l’autre? Chez BK, vos ongles, votre regard et votre peau sont pris en charge au même endroit.",
    svc=['manu', 'pedi', 'ext', 'brow', 'epil'], sig_h='Tout au <em>même endroit</em>', sig_p="Un studio pensé pour vous simplifier la vie, avec la même attention pour chaque service.",
    stats=[('5', 'services'), ('1', 'studio'), ('Drummond', 'ville')], pic='mains', gal=['mains', 'fleurs', 'creme', 'cadeau'],
    ftr="Studio esthétique à Drummondville : ongles, cils, sourcils et épilation.")

add(slug='ad-esthetique', ig='ad.esthetique', name='AD Esthétique', mono='AD', what='Nail tech', city='Drummondville', pal='lilas', font='dmserif', art='ongles',
    book='https://slayedbyd.setmore.com/akck3v', h1=['Des ongles', 'qui *slayent', 'à chaque fois.'],
    lead="Nail tech à Drummondville : poses, remplissages et nail art, avec réservation en ligne.",
    pills=[('heart', 'Nail tech'), ('cal', 'Réservation en ligne'), ('pin', 'Drummondville')], tag='Slayed',
    mq=['Gel', 'Nail art', 'Remplissages', 'Chrome', 'Drummondville'],
    manifest="Vos ongles sont un accessoire. On les pense comme tel : la bonne forme, la bonne couleur et des détails qui font tourner les têtes.",
    svc=['gelx', 'builder', 'nailart'], sig_h='Des poses qui <em>durent</em>', sig_p="Une préparation soignée de l’ongle naturel, c’est le secret d’une pose qui ne lève pas.",
    stats=[('En ligne', 'réservation'), ('3', 'services'), ('Drummond', 'ville')], pic='mains', gal=['mains', 'fleurs', 'cadeau', 'creme'],
    ftr="Nail tech à Drummondville.")

add(slug='ongles-art-granby', ig='onglesart_granby', name='Ongles Art Granby', mono='OA', what='Onglerie', city='Granby', pal='ciel', font='bodoni', art='ongles',
    h1=['L’art', 'au bout', 'des *doigts.'],
    lead="Onglerie à Granby : poses, manucure, pédicure et nail art, avec réservation en ligne.",
    pills=[('heart', 'Nail art'), ('cal', 'Réservation en ligne'), ('pin', 'Granby')], tag='Nail art',
    mq=['Nail art', 'Manucure', 'Pédicure', 'Acrylique', 'Granby'],
    manifest="Chaque ongle est une petite toile. On y met la même précision, que ce soit un vernis uni ou un motif fait à la main.",
    svc=['acryl', 'manu', 'pedi', 'nailart'], sig_h='Un vrai <em>art</em>', sig_p="Des motifs dessinés à la main et des poses solides, pour des mains dont vous êtes fière.",
    stats=[('4', 'services'), ('Art', 'fait main'), ('Granby', '')], pic='fleurs', gal=['fleurs', 'mains', 'creme', 'cadeau'],
    ftr="Onglerie à Granby : poses, manucure, pédicure et nail art.")

add(slug='maribeauty', ig='maribeauty_mt', name='Mari Beauty', mono='M', what='Nail tech', city='Drummondville', book='https://linktr.ee/maribeauty.tech', pal='fuchsia', font='instrument', art='ongles',
    h1=['Acrylique,', 'rubber, Gel-X:', 'à *vous de choisir.'],
    lead="Nail tech à Drummondville depuis 2021 : acrylique, rubber gel et Gel-X, dans la forme et la couleur de vos rêves.",
    pills=[('star', 'Depuis 2021'), ('heart', '3 techniques'), ('pin', 'Drummondville')], tag='Depuis 2021',
    mq=['Acrylique', 'Rubber gel', 'Gel-X', 'Nail art', 'Depuis 2021'],
    manifest="Trois techniques, un seul objectif : des ongles qui vous ressemblent et qui tiennent jusqu’au prochain rendez-vous.",
    svc=['acryl', 'rubber', 'gelx', 'nailart'], sig_h='Trois <em>techniques</em>', sig_p="On vous aide à choisir celle qui convient à vos ongles naturels et à votre quotidien.",
    stats=[('2021', 'depuis'), ('3', 'techniques'), ('Drummond', 'ville')], pic='mains', gal=['mains', 'cadeau', 'fleurs', 'creme'],
    ftr="Nail tech à Drummondville : acrylique, rubber gel et Gel-X.")

add(slug='zazaaa-studio', ig='zazaaa_studio', name='Zazaaa Studio', mono='Z', what='Ongles', city='Drummondville', pal='peche', font='fraunces', art='ongles',
    h1=['Gel-X, hard gel', 'et *press-on', 'faits main.'],
    lead="Studio d’ongles maison à Drummondville : Gel-X, hard gel et press-on sur mesure à poser chez vous.",
    pills=[('home', 'Studio maison'), ('heart', 'Press-on sur mesure'), ('pin', 'Drummondville')], tag='Fait main',
    mq=['Gel-X', 'Hard gel', 'Press-on', 'Sur mesure', 'Drummondville'],
    manifest="Au studio ou chez vous : réservez une pose Gel-X ou hard gel, ou commandez des press-on faits à vos mesures.",
    svc=['gelx', 'hardgel', 'presson'], sig_h='Des <em>press-on</em> sur mesure', sig_p="Des ongles réutilisables, faits à la main à vos mesures, à poser vous-même en quelques minutes.",
    stats=[('3', 'services'), ('Maison', 'studio'), ('Sur', 'mesure')], pic='cadeau', gal=['cadeau', 'mains', 'fleurs', 'creme'],
    faq=[('Comment commander des press-on?', 'Écrivez-nous sur Instagram. On vous explique comment prendre vos mesures.')],
    ftr="Studio d’ongles à Drummondville : Gel-X, hard gel et press-on.")

add(slug='pro-ongles', ig='pro_ongles', name='Pro Ongles', mono='PO', what='Onglerie', city='Drummondville', book='https://pro-ongles.square.site', pal='bordeaux', font='dmserif', art='ongles',
    h1=['La première', 'onglerie de', '*Drummondville.'],
    lead="Pro Ongles, la première onglerie de Drummondville : acrylique, nail art et réservation en ligne.",
    pills=[('star', '1re onglerie de Drummondville'), ('cal', 'Réservation en ligne'), ('heart', 'Nail art')], tag='La 1re',
    mq=['Acrylique', 'Nail art', 'Manucure', 'Pédicure', 'Drummondville'],
    manifest="Être la première onglerie de la ville, c’est une responsabilité : la qualité, l’accueil et la constance à chaque rendez-vous.",
    svc=['acryl', 'nailart', 'manu', 'pedi'], sig_h='La <em>première</em> en ville', sig_p="Une adresse que plusieurs générations de clientes connaissent déjà.",
    stats=[('1re', 'onglerie en ville'), ('4', 'services'), ('En ligne', 'réservation')], pic='mains', gal=['mains', 'fleurs', 'creme', 'cadeau'],
    ftr="La première onglerie de Drummondville.")

add(slug='esthetique-kayla', ig='esthetique.kayla', name='Esthétique Kayla', mono='K', what='Esthétique', city='Drummondville', addr='200 A 18e avenue', pal='sauge', font='instrument', art='ongles',
    h1=['Ongles et regard,', '*en harmonie.'],
    lead="Gel-X, builder gel, rehaussement de cils et de sourcils au 200 A 18e avenue à Drummondville.",
    pills=[('heart', 'Gel-X et builder'), ('spark', 'Lash et brow lift'), ('pin', '200 A 18e avenue')], tag='Harmonie',
    mq=['Gel-X', 'Builder gel', 'Lash lift', 'Brow lift', 'Drummondville'],
    manifest="Des ongles soignés et un regard défini : deux détails qui changent tout, réunis dans un même rendez-vous.",
    svc=['gelx', 'builder', 'lashlift', 'brow'], sig_h='Deux expertises, <em>un studio</em>', sig_p="Combinez vos services pour sauver du temps et repartir prête pour la semaine.",
    stats=[('4', 'services'), ('18e', 'avenue'), ('Drummond', 'ville')], pic='serums', gal=['serums', 'mains', 'detente', 'fleurs'],
    ftr="Ongles, cils et sourcils à Drummondville.")

add(slug='luxoria', ig='coralie.luxoria', name='Luxoria', mono='L', what='Ongles et cils', city='Sherbrooke', addr='1341 rue King Est, porte 102', pal='noir', font='bodoni', art='ongles',
    h1=['Le luxe', 'du *détail,', 'rue King Est.'],
    lead="Ongles, rehaussement de cils et de sourcils au 1341 rue King Est à Sherbrooke. Service en français et en anglais.",
    pills=[('pin', '1341 rue King Est'), ('chat', 'Français et anglais'), ('heart', 'Ongles et cils')], tag='FR / EN',
    mq=['Ongles', 'Lash lift', 'Brow lift', 'King Est', 'FR / EN'],
    manifest="Un studio chic et accueillant, où chaque détail compte, de la forme de l’ongle à la courbe du cil.",
    svc=['gelx', 'manu', 'lashlift', 'brow'], sig_h='Bilingue, <em>bienvenue</em>', sig_p="Service offert en français et en anglais, dans un studio au cœur de l’Est de Sherbrooke.",
    stats=[('FR/EN', 'service'), ('4', 'services'), ('King Est', 'Sherbrooke')], pic='bougies', gal=['bougies', 'mains', 'fleurs', 'creme'],
    faq=[('Do you speak English?', 'Yes. Services are offered in French and English.')],
    ftr="Ongles, cils et sourcils à Sherbrooke. Service bilingue.")

add(slug='ongles-ad', ig='ongles.ad', name='Ongles par Audrey', mono='A', what='Gel-X', city='Sherbrooke', book='https://linktr.ee/ongles.ad', pal='rose', font='fraunces', art='ongles',
    h1=['Gel-X', 'à Sherbrooke,', '*par Audrey.'],
    lead="Audrey pose des ongles Gel-X à Sherbrooke : légers, naturels et solides jusqu’au prochain rendez-vous.",
    pills=[('heart', 'Spécialiste Gel-X'), ('cal', 'Réservation en ligne'), ('pin', 'Sherbrooke')], tag='Gel-X',
    mq=['Gel-X', 'Nail art', 'Chrome', 'French', 'Sherbrooke'],
    manifest="Le Gel-X, c’est la longueur sans la lourdeur. Audrey s’y consacre pour vous offrir des poses fines et durables.",
    svc=['gelx', 'nailart', 'manu'], sig_h='Une <em>spécialiste</em>', sig_p="En se concentrant sur une technique, on la maîtrise mieux. Résultat : des poses régulières, rendez-vous après rendez-vous.",
    stats=[('Gel-X', 'spécialité'), ('3', 'services'), ('En ligne', 'réservation')], pic='mains', gal=['mains', 'fleurs', 'cadeau', 'creme'],
    ftr="Ongles Gel-X à Sherbrooke.")

add(slug='ame-cils', ig='rehaussement_amecils', name='Âme Cils', mono='ÂC', what='Extensions de cils', city='Saint-Hyacinthe', pal='nude', font='dmserif', art='cils',
    h1=['Des cils', 'qui ont', 'de l’*âme.'],
    lead="Extensions et rehaussement de cils à Saint-Hyacinthe. Réservez par message sur Instagram.",
    pills=[('spark', 'Extensions de cils'), ('pin', 'Saint-Hyacinthe'), ('chat', 'Réservation par message')], tag='Saint-Hyacinthe',
    mq=['Extensions', 'Rehaussement', 'Classique', 'Volume', 'Saint-Hyacinthe'],
    manifest="Un regard, c’est ce qu’on remarque en premier. On le sublime avec des cils posés un à un, adaptés à votre visage.",
    svc=['ext', 'lashlift'], sig_h='Un regard <em>sur mesure</em>', sig_p="Avant chaque pose, on choisit avec vous la longueur et la courbe qui conviennent à vos yeux.",
    stats=[('1 à 1', 'cil par cil'), ('2', 'services'), ('St-Hya', 'cinthe')], pic='profil',
    ftr="Extensions et rehaussement de cils à Saint-Hyacinthe.")

add(slug='ongles-par-tiffany', ig='onglespartiffany', name='Ongles par Tiffany', mono='T', what='Gel-X', city='Victoriaville', pal='ciel', font='instrument', art='ongles',
    h1=['Gel-X', 'à *Victo,', 'avec Tiffany.'],
    lead="Ongles Gel-X dans le secteur Terre des jeunes à Victoriaville. Réservez par message.",
    pills=[('heart', 'Gel-X'), ('pin', 'Secteur Terre des jeunes'), ('chat', 'Réservation par message')], tag='Victoriaville',
    mq=['Gel-X', 'Nail art', 'French', 'Couleurs', 'Victoriaville'],
    manifest="Des ongles qui tiennent, des couleurs qui font plaisir et un rendez-vous près de chez vous, à Victo.",
    svc=['gelx', 'nailart', 'manu'], sig_h='Près de <em>chez vous</em>', sig_p="Un petit studio de quartier, secteur Terre des jeunes, où l’on prend le temps de bien faire.",
    stats=[('Gel-X', 'spécialité'), ('Victo', 'riaville'), ('DM', 'pour réserver')], pic='fleurs', gal=['fleurs', 'mains', 'creme', 'cadeau'],
    ftr="Ongles Gel-X à Victoriaville.")

add(slug='ton-instant-cils', ig='anastasia_cils_sherbrooke', name='Ton Instant', mono='TI', what='Extensions de cils correctives', city='Fleurimont, Sherbrooke', pal='lilas', font='bodoni', art='cils',
    h1=['Ton instant,', 'ton *regard,', 'enfin réparé.'],
    lead="7 ans d’extensions de cils correctives à Fleurimont : on reprend les poses abîmées pour retrouver des cils en santé.",
    pills=[('star', '7 ans d’expérience'), ('spark', 'Extensions correctives'), ('pin', 'Fleurimont')], tag='Correctif',
    mq=['Extensions correctives', 'Classique', 'Volume', 'Fleurimont', '7 ans'],
    manifest="Une pose ratée, ça arrive. Notre spécialité : la corriger avec patience pour que vos cils retrouvent leur force et leur beauté.",
    svc=['correct', 'ext', 'lashlift'], sig_h='Sept ans de <em>corrections</em>', sig_p="Des cils lourds, collés ou abîmés? On évalue, on retire avec soin et on repart sur une base saine.",
    stats=[('7', 'ans d’expérience'), ('Correctif', 'spécialité'), ('Fleuri', 'mont')], pic='detente',
    ftr="Extensions de cils correctives à Fleurimont, Sherbrooke.")

add(slug='jjune-studio', ig='jjune.studio', name='JJune Studio', mono='JJ', what='Extensions de cils', city='Sherbrooke', pal='sauge', font='fraunces', art='cils',
    h1=['Le studio', 'des *cils', 'à Sherbrooke.'],
    lead="Extensions de cils à Sherbrooke, dans un studio calme et lumineux. Réservez par message sur Instagram.",
    pills=[('spark', 'Extensions de cils'), ('pin', 'Sherbrooke'), ('chat', 'Réservation par message')], tag='Studio',
    mq=['Classique', 'Hybride', 'Volume', 'Remplissage', 'Sherbrooke'],
    manifest="Une heure pour vous, les yeux fermés, et un regard transformé en vous relevant. C’est l’idée derrière chaque rendez-vous.",
    svc=['ext', 'lashlift'], sig_h='Une heure <em>pour vous</em>', sig_p="Le studio est pensé pour la détente : lumière douce, musique calme et aucune course.",
    stats=[('1 à 1', 'cil par cil'), ('Calme', 'studio'), ('DM', 'pour réserver')], pic='serviettes',
    ftr="Extensions de cils à Sherbrooke.")

add(slug='beaute-par-sonya', ig='beauteparsonya', name='Beauté par Sonya', mono='S', what='Maquillage', city='Shawinigan et Trois-Rivières', pal='bordeaux', font='dmserif', art='maquillage',
    h1=['Le maquillage', 'de vos *grands', 'jours.'],
    lead="Maquilleuse depuis plus de 10 ans en Mauricie : mariages, galas et photos, plus des ongles impeccables.",
    pills=[('star', '10+ ans d’expérience'), ('heart', 'Mariages et événements'), ('pin', 'Shawinigan et Trois-Rivières')], tag='10+ ans',
    mq=['Maquillage', 'Mariages', 'Galas', 'Ongles', 'Mauricie'],
    manifest="Le jour J, vous voulez être vous, en plus lumineuse. Un maquillage qui tient de la cérémonie à la dernière danse.",
    svc=['maq', 'manu', 'gelx'], sig_h='Plus de <em>10 ans</em> de pinceaux', sig_p="Mariées, invitées, photos : chaque maquillage est adapté à la lumière, à l’heure et à votre style.",
    stats=[('10+', 'ans d’expérience'), ('Mauricie', 'secteur'), ('Jour J', 'spécialité')], pic='pinceau', gal=['pinceau', 'fleurs', 'bougies', 'creme'],
    book_h='Réservez votre <em>date</em>', book_p="Les samedis d’été partent vite. Écrivez-nous avec la date de votre événement.",
    ftr="Maquillage et ongles à Shawinigan et Trois-Rivières.")

add(slug='les-parfaites-esthetique', ig='lesparfaites.esthetique', name='Les Parfaites Esthétique', mono='LP', what='Esthétique et formation', city='Trois-Rivières', addr='6570 rue Amyot', pal='peche', font='instrument', art='cils',
    h1=['Parfaites,', 'jusqu’au *bout', 'des cils.'],
    lead="Cils, lash lift sans colle et ongles Gel-X au 6570 rue Amyot à Trois-Rivières. Formations offertes.",
    pills=[('spark', 'Lash lift sans colle'), ('star', 'Formatrice'), ('pin', '6570 rue Amyot')], tag='Formatrice',
    mq=['Cils', 'Lash lift glueless', 'Gel-X', 'Formations', 'Trois-Rivières'],
    manifest="Une technicienne qui forme les autres, c’est une technicienne qui connaît chaque geste. Vous en profitez à chaque rendez-vous.",
    svc=['ext', 'glueless', 'gelx', 'formation'], sig_h='Elle <em>forme</em> les pros', sig_p="La technique glueless rehausse vos cils sans colle sur la peau, pour plus de douceur.",
    stats=[('Glueless', 'lash lift'), ('Formatrice', 'certifiée'), ('Amyot', 'rue')], pic='studio',
    faq=[('Qu’est-ce que le lash lift glueless?', 'C’est un rehaussement qui se fait sans colle, plus doux pour vos cils et vos paupières.')],
    ftr="Cils, lash lift glueless, Gel-X et formations à Trois-Rivières.")

json.dump(D, open(os.path.join(os.path.dirname(__file__), 'beaute.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(len(D))
