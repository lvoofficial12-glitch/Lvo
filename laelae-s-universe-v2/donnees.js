// Prix et durées : page Acuity de Laelae's Universe, relevés le 23 décembre 2026.
window.LAE = {
  // une photo par service, dans le même ordre : [fichier, légende fr, légende en, 1 = exactement ce service, 0 = style proche] ; légendes tirées de ses publications
  photos: {"k": [["i45-0", "Petites knotless, peekaboo brun", "Small knotless, brown peekaboo", 1], ["i65-0", "Knotless petites-moyennes, mèches miel", "Smedium knotless, honey highlights", 1], ["u10", "Twists sénégalais, noir et rose", "Senegalese twists, black and pink", 0], ["i48-1", "Knotless jumbo", "Jumbo knotless", 1], ["i62-1", "Fulani, flip over", "Fulani, flip over", 1], ["u02", "Goddess braids blondes", "Blonde goddess braids", 0], ["i58-1", "Goddess knotless, bouts bouclés", "Goddess knotless, curly ends", 0], ["i16-1", "Knotless boho, bouts bouclés", "Boho knotless, curly ends", 0], ["u01", "Boho couleur 350", "Boho, colour 350", 0]], "l": [["i73-2", "Micro twists pour commencer des locs", "Micro twists to start locs", 1], ["i77-2", "Micro twists", "Micro twists", 0], ["u18", "Soft locs extra longues", "Extra long soft locs", 0], ["i74-2", "Soft locs miel", "Honey soft locs", 0], ["u15", "Butterfly locs bourgogne", "Burgundy butterfly locs", 0], ["i77-2", "Micro twists", "Micro twists", 0], ["i59-0", "Invisible locs", "Invisible locs", 1], ["i41-0", "Retwist", "Retwist", 1], ["i46-1", "Retwist coiffé", "Styled retwist", 0]], "c": [["u47", "Queue de cheval tressée", "Braided ponytail", 1], ["u31", "Cornrows Alicia Keys, sans gel", "Alicia Keys cornrows, no gel", 0], ["i75-0", "Cornrows sur cheveux très courts", "Cornrows on really short hair", 1], ["i81-1", "Cornrows avec design", "Designed cornrows", 1], ["i3-0", "8 cornrows et plus", "8+ cornrows", 1]], "n": [["i78-0", "Twists sur cheveux naturels", "Twists on natural hair", 1], ["u39", "Twists, raies en triangles", "Twists, triangle parts", 1], ["u41", "Twists deux brins", "Two-strand twists", 1], ["u36", "Barrel twists sur afro", "Barrel twists on afro", 0], ["u35", "Flat twists sur afro", "Flat twists on afro", 0], ["i33-2", "Cornrows zigzag", "Zigzag cornrows", 1], ["u40", "Retwist et coiffure", "Retwist and style", 0], ["u29", "Cornrows avec design", "Designed cornrows", 0]], "w": [["u45", "Quick weave croisé", "Criss-cross quick weave", 1]]},
  looks: [{"id": "01", "fr": "Boho ginger", "en": "Ginger boho", "d": {"fr": "Couleur 350, bouts bouclés", "en": "Colour 350, curly ends"}, "w": 0.94, "h": 0.15, "x": 0, "r": 0.7965}, {"id": "c-bleu", "fr": "Peekaboo bleu", "en": "Blue peekaboo", "d": {"fr": "Du bleu vif entre les tresses noires", "en": "Bright blue between black braids"}, "w": 0.98, "h": 0.13, "x": 0, "r": 0.8451}, {"id": "16-1", "fr": "Knotless boho", "en": "Boho knotless", "d": {"fr": "Longues, bouts bouclés", "en": "Long, curly ends"}, "w": 0.98, "h": 0.17, "x": 0, "r": 0.8162}, {"id": "47", "fr": "Queue de cheval", "en": "Ponytail", "d": {"fr": "Lisse devant, tressée derrière", "en": "Sleek front, braided back"}, "w": 1.04, "h": 0.06, "x": -0.055, "r": 0.9833}, {"id": "59-0", "fr": "Invisible locs", "en": "Invisible locs", "d": {"fr": "Noir et bourgogne", "en": "Black and burgundy"}, "w": 1.02, "h": 0.13, "x": 0, "r": 0.8797}, {"id": "62-1", "fr": "Fulani", "en": "Fulani", "d": {"fr": "Flip over, tresses fines sur le côté", "en": "Flip over, thin side braids"}, "w": 1.02, "h": 0.13, "x": 0.02, "r": 0.8792}, {"id": "05", "fr": "Noir et vanille", "en": "Black and vanilla", "d": {"fr": "Knotless, deux couleurs", "en": "Knotless, two colours"}, "w": 0.84, "h": 0.14, "x": 0, "r": 0.7182}, {"id": "41-0", "fr": "Retwist", "en": "Retwist", "d": {"fr": "Net et propre", "en": "Neat and clean"}, "w": 1.04, "h": 0.12, "x": 0, "r": 0.9043}, {"id": "04", "fr": "Blond sur blond", "en": "Blonde on blonde", "d": {"fr": "Boho, deux blonds mélangés", "en": "Boho, two blondes blended"}, "w": 0.9, "h": 0.13, "x": 0, "r": 0.776}, {"id": "74-2", "fr": "Soft locs", "en": "Soft locs", "d": {"fr": "Extra longues, couleur miel", "en": "Extra long, honey colour"}, "w": 0.86, "h": 0.16, "x": -0.02, "r": 0.7224}],
  services: {
    k: { fr: 'Knotless', en: 'Knotless', l: [
      ['Knotless ou twists, petites', 'Knotless braids / twists, small', '6 h', 85],
      ['Knotless ou twists, moyennes', 'Knotless braids / twists, medium', '4 h', 70],
      ['Knotless ou twists, grosses', 'Knotless braids / twists, large', '3 h 30', 65],
      ['Knotless jumbo', 'Knotless braids, jumbo', '2 h 15', 60],
      ['Fulani braids', 'Fulani braids', '4 h 30', 85],
      ['Diva braids', 'Diva braids', '4 h 30', 90],
      ['French curls, petites', 'French curls, small', '4 h 30', 180],
      ['French curls, moyennes', 'French curls, medium', '4 h 15', 160],
      ['French curls, grosses', 'French curls, large', '3 h', 140]] },
    l: { fr: 'Locs', en: 'Locs', l: [
      ['Starter locs, petites (85 à 100)', 'Starter locs, small (85 to 100)', '3 h 30', 80],
      ['Starter locs, moyennes (70 à 85)', 'Starter locs, medium (70 to 85)', '3 h', 70],
      ['Faux locs, petites', 'Faux locs, small', '7 h', 120],
      ['Faux locs, moyennes', 'Faux locs, medium', '6 h', 110],
      ['Faux locs, grosses', 'Faux locs, large', '5 h', 100],
      ['Micro locs', 'Micro locs', '10 h', 225],
      ['Invisible locs', 'Invisible locs', '4 h 45', 70],
      ['Retwist', 'Retwist', '2 h', 70],
      ['Interlocs', 'Interlocs', '3 h 30', 100]] },
    c: { fr: 'Cornrows', en: 'Cornrows', l: [
      ['Queue de cheval tressée', 'Ponytail braids', '3 h', 65],
      ['2 ou 3 cornrows', '2-3 cornrows', '1 h', 40],
      ['4 ou 5 cornrows', '4-5 cornrows', '1 h 30', 50],
      ['6 ou 7 cornrows', '6-7 cornrows', '2 h', 60],
      ['8 cornrows et plus', '8+ cornrows', '2 h 30', 70]] },
    n: { fr: 'Naturel', en: 'Natural hair', l: [
      ['Twists ou tresses, grosses', 'Twists / braids, large', '2 h', 50],
      ['Twists ou tresses, moyennes', 'Twists / braids, medium', '2 h 30', 60],
      ['Twists ou tresses, petites', 'Twists / braids, small', '3 h', 70],
      ['2 ou 3 cornrows', '2-3 cornrows', '1 h', 30],
      ['4 ou 5 cornrows', '4-5 cornrows', '1 h 30', 50],
      ['6 cornrows et plus', '6+ cornrows', '2 h', 65],
      ['Miracle knots', 'Miracle knots', '5 h', 140],
      ['Fulani', 'Fulani', '2 h', 50]] },
    w: { fr: 'Weaves', en: 'Weaves', l: [
      ['Quick weave', 'Quick weave', '3 h 30', 100]] }
  },
  couleurs: [
    { id: 'cuivre', fr: 'Cuivre 350', en: 'Copper 350', pal: { c: ['#B5431C', '#D25E2C', '#86290F'], k: [.45, .8] } },
    { id: 'noir', fr: 'Noir', en: 'Black', pal: { c: ['#2A211C', '#3A2E27', '#1A1411'], k: [.4, .8] } },
    { id: 'blond', fr: 'Blond', en: 'Blonde', pal: { c: ['#E2B064', '#F6D79C', '#B27A3A'], k: [.45, .8] } },
    { id: 'bourgogne', fr: 'Bourgogne', en: 'Burgundy', pal: { c: ['#6B1636', '#8A2249', '#420B22'], k: [.45, .8] } },
    { id: 'bleu', fr: 'Bleu', en: 'Blue', pal: { c: ['#1C1B22', '#1C1B22', '#2346DD'], k: [.4, .66] } },
    { id: 'rose', fr: 'Rose', en: 'Pink', pal: { c: ['#201820', '#201820', '#F2508F'], k: [.4, .62] } },
    { id: 'brun', fr: 'Brun', en: 'Brown', pal: { c: ['#5E3521', '#77492E', '#40240F'], k: [.45, .8] } },
    { id: 'vanille', fr: 'Choco-vanille', en: 'Choco-vanilla', pal: { c: ['#5F3524', '#6E4230', '#F8DFB0'], k: [.35, .58] } }
  ],
  raies: [
    { id: 'quadrille', fr: 'Quadrillé', en: 'Grid', dansFr: 'quadrillées', dansEn: 'grid parts' },
    { id: 'briques', fr: 'Briques', en: 'Bricks', dansFr: 'en briques', dansEn: 'brick parts' },
    { id: 'triangles', fr: 'Triangles', en: 'Triangles', dansFr: 'en triangles', dansEn: 'triangle parts' },
    { id: 'motif', fr: 'Motif', en: 'Design', dansFr: 'à motif', dansEn: 'designed parts' },
    { id: 'eventail', fr: 'Éventail', en: 'Fan', dansFr: 'en éventail', dansEn: 'fan parts' },
    { id: 'coeur', fr: 'Cœur', en: 'Heart', dansFr: 'avec un cœur', dansEn: 'a heart' }
  ],
  jours: [
    { j: 3, fr: 'Mercredi', en: 'Wednesday', de: 8.5, a: 14 },
    { j: 5, fr: 'Vendredi', en: 'Friday', de: 14, a: 22 },
    { j: 6, fr: 'Samedi', en: 'Saturday', de: 8.5, a: 22 }
  ]
};
