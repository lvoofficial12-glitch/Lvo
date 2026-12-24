# -*- coding: utf-8 -*-
"""LVO v10 · générateur gâteaux « Plateau tournant » (m110). Usage : python3 gen_g.py [slug …]"""
import sys, os, json, html, re, unicodedata, urllib.parse
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gateaux import CL, F
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); E = lambda s: html.escape(s, quote=True)
VER = '4'
def slugify(s): return re.sub(r'[^a-z0-9]+', '-', unicodedata.normalize('NFKD', s.replace('’', '')).encode('ascii', 'ignore').decode().lower().replace("'", '')).strip('-')
def nb(s): return re.sub(r' ([:?!»])', '\u202f\\1', s)
COL = [('Blanc cassé','#fdf6ec'),('Rose','#f9b8c6'),('Rouge cerise','#cf2138'),('Beurre','#fbe08f'),('Pistache','#bcd8a5'),('Bleu ciel','#b5d6f2'),('Lilas','#c9b6f2'),('Pêche','#f9c3a0'),('Chocolat','#5b3223')]
DET = [('Blanc','#ffffff'),('Rose vif','#f25c86'),('Rouge','#cf2138'),('Or pâle','#e9b44c'),('Vert','#7fb069'),('Bleu','#4d7df2'),('Chocolat','#4a1f14')]
NOMS = {'#fffaf0':'Blanc naturel','#ffd3e6':'Rose bonbon','#e8388f':'Fuchsia','#fff8ea':'Crème','#f2a65a':'Orange doux','#fff6ec':'Crème','#26123b':'Aubergine','#fff2d8':'Vanille','#7fd1cf':'Turquoise','#a9c4ea':'Bleu poudre','#d9a86c':'Caramel','#5b1f14':'Chocolat','#ff7aa0':'Rose bonbon','#d8a7a0':'Vieux rose','#f79ab8':'Rose','#d6336c':'Framboise','#fff3df':'Crème','#e0ae69':'Miel'}
TY = {'gateau':'Gâteau','coeur':'Gâteau cœur','bento':'Bento cake','cupcakes':'Cupcakes','pops':'Cake pops','biscuits':'Biscuits','miel':'Gâteau au miel','coupe':'Layer cake'}
FIN = [('lisse','Lisse'),('vintage','Vintage'),('coulis','Coulis'),('rosettes','Rosettes'),('peigne','Peigné'),('nu','Nu')]
GAR = [('cerises','Cerises'),('fraises','Fraises'),('framboises','Framboises'),('bleuets','Bleuets'),('fleurs','Fleurs en crème'),('perles','Perles')]
FM = {
 'perso':('Gâteaux personnalisés','Votre thème, vos couleurs, votre message.',['vin_29558580','bir_27195940','pip_3983575','vin_20623777']),
 'anniv':('Gâteaux d’anniversaire','Du premier au centième, avec la place pour les bougies.',['bir_12065625','bir_3831788','bir_7099977','bir_15419197']),
 'mariage':('Gâteaux de mariage','Un, deux ou trois étages, assortis à votre journée.',['wed_11712500','wed_28259731','wed_30233153','wed_7711168']),
 'vintage':('Gâteaux vintage','Des guirlandes de crème pochées une à une.',['vin_32223762','vin_33243730','vin_29192489']),
 'theme':('Gâteaux thématiques','Son personnage, son sport ou sa passion, en version sucrée.',['ben_31667145','bir_27176374','bir_27195940']),
 'bento':('Bento cakes','Un petit gâteau, un petit mot, dans sa boîte.',['ben_16966131','ben_34348532','ben_29617083','ben_32164758','ben_18411610']),
 'cup':('Cupcakes','Un tourbillon de crème chacun, aux couleurs de la fête.',['cup_1028704','cup_4887831','cup_10699891','cup_9045540','cup_8964308','cup_9501359']),
 'pops':('Cake pops','Une bouchée, un bâton, zéro assiette.',['pop_10171572','pop_6785796']),
 'smash':('Smash cakes','Celui qu’on a le droit de démolir.',['bir_7099977','vin_27540603']),
 'biscuits':('Biscuits décorés','Glacés et dessinés à la main.',['coo_7067131','coo_7184200']),
 'kits':('Trousses de biscuits','Le plaisir de décorer, sans le ménage.',['coo_29226701','coo_41565461']),
 'boites':('Boîtes de gâteries','Un assortiment prêt à offrir.',['bri_36571072','bri_9285188']),
 'coupe':('Layer cakes','Le plus beau est caché jusqu’à la première part.',['sli_2144112','sli_19651067','sli_39212264']),
 'carotte':('Carrot cake','Épicé, moelleux, avec ce qu’il faut de glaçage.',['sli_5594491']),
 'tiramisu':('Tiramisu','Café, crème et cacao, en couches.',['sli_34159027']),
 'choco':('Gâteaux au chocolat','Pour ceux qui ne regardent même pas les autres.',['sli_39212264','bir_7330772']),
 'cheese':('Cheesecakes','Léger ou dense, nature ou aux fruits.',['che_37678304','che_1126359','che_17429510']),
 'brig':('Brigadeiros','La petite bouchée au chocolat des fêtes brésiliennes.',['bri_39216525']),
 'naked':('Gâteaux nus','Peu de crème sur les côtés : on voit le gâteau.',['vin_20623777']),
 'brownies':('Brownies','Fondants, coupés en carrés généreux.',['bro_7157867']),
 'tarte':('Tartes','Des fruits, une pâte, rien à cacher.',['che_9008661']),
 'miel':('Gâteau au miel','De fines couches de biscuit au miel et de crème.',['sli_37719223']),
 'napoleon':('Napoléon','Le feuilleté qu’on entend craquer.',['sli_33469315']),
 'tablee':('Tables sucrées','Plusieurs desserts, un même décor.',['tab_12876498','tab_5420705','tab_11981166']),
 'entreprise':('Événements d’entreprise','De quoi faire lever une réunion.',['tab_11981166']),
 'fianc':('Fiançailles','Pour fêter le oui avant le grand oui.',['wed_24838552']),
 'bapteme':('Baptêmes','Des tons doux pour une première grande fête.',['bir_27176374']),
 'minimal':('Gâteaux minimalistes','Une couleur, une ligne, rien de trop.',['ben_17463185','wed_11198097']),
 'coeurs':('Gâteaux en cœur','La forme dit déjà presque tout.',['vin_28983261','ben_30564644']),
 'enfants':('Fêtes d’enfants','Des couleurs, des animaux et beaucoup de doigts dans la crème.',['ben_31667145']),
}
STEP = {
 'gateau':[('Le gâteau','Les étages sont cuits, refroidis, puis empilés avec leur garniture.'),('La crème','Le plateau tourne, la spatule reste droite. C’est là que les côtés deviennent lisses.'),('La poche','Une douille, une pression, un geste répété tout autour.'),('La touche finale','%s, et votre message si vous en voulez un.')],
 'bento':[('Le gâteau','Le même gâteau que les grands, en format pour une ou deux personnes.'),('La crème','Une seule couleur, étalée pendant que le plateau tourne.'),('Le petit mot','La bordure est pochée, puis votre message est écrit à la main.'),('La boîte','On le dépose dans sa boîte, on referme, et il est prêt à offrir.')],
 'cupcakes':[('La caissette','Une par cupcake, pour qu’il se tienne et se transporte bien.'),('Le petit gâteau','Il gonfle juste assez pour recevoir la crème.'),('Le tourbillon','La crème monte en spirale, d’un seul geste.'),('La touche finale','%s sur le dessus, et c’est prêt.')],
 'pops':[('La boule','Du gâteau et de la crème, roulés ensemble à la main.'),('Le bâton','Chaque boule est montée, puis refroidie pour bien tenir.'),('L’enrobage','Un bain de chocolat coloré, qui durcit en quelques instants.'),('Les décorations','Filets, petits bonbons : chacun a le sien.')],
 'biscuits':[('La forme','La pâte est abaissée, puis découpée selon votre thème.'),('La cuisson','Dorés juste ce qu’il faut, pour rester bien plats.'),('Le glaçage','Une couche lisse qui sèche lentement.'),('Les détails','Points, fleurs et prénoms, tracés un par un.')],
 'miel':[('Les couches','De fins biscuits au miel, cuits un par un.'),('La crème','Elle attendrit chaque couche pendant le repos.'),('La poche','De petits nuages de crème tout autour.'),('Les fruits','%s sur le dessus, puis on coupe la première part.')],
 'coupe':[('Les couches','Gâteau, garniture, gâteau, garniture : bien droit.'),('La crème','Le plateau tourne, la spatule lisse les côtés.'),('La poche','Une rosace par part, pour couper juste.'),('La touche finale','%s sur chaque rosace.')],
}
GN = {'cerises':'Des cerises','fraises':'Des fraises','framboises':'Des framboises','bleuets':'Des bleuets','fleurs':'Des fleurs en crème','perles':'Des perles en sucre','brigadeiros':'Des brigadeiros','couleurs':'Des bouchées colorées','paquerettes':'Des pâquerettes en crème','':'Une touche de décor'}
FABT = ['Comment naît un gâteau','Du four à la boîte','Le gâteau, étape par étape','Voyez comment ça se fait','Tout se passe sur le plateau']
WHT = ['Faites tourner le plateau','Servez-vous','Lequel pour vous?','Sur le plateau','Le choix du moment']
CPT = ['Composez votre gâteau','Dessinez-le, on le fait','Votre gâteau, vos règles','Essayez vos couleurs']
IFT = ['Bon à savoir','Avant de commander','Tout est sur le bon','La commande, simplement']
ARR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12c0-3 4-5 9-5s9 2 9 5-4 5-9 5"/><path d="m15 14-3 3 3 3"/></svg>'
def lum(h): return int(h[1:3],16)*.3+int(h[3:5],16)*.59+int(h[5:7],16)*.11
def radios(name, opts, sel, co=False):
    o = []
    for v, l in ([(b, a) for a, b in opts] if co else opts):
        ck = ' checked' if v == sel else ''
        if co: o.append('<label><input type="radio" name="%s" value="%s" data-l="%s" aria-label="%s"%s><span style="--k:%s" title="%s"></span></label>' % (name, v, E(l), E(l), ck, v, E(l)))
        else: o.append('<label><input type="radio" name="%s" value="%s"%s><span>%s</span></label>' % (name, v, ck, E(l)))
    return '<div class="ch%s">%s</div>' % (' co' if co else '', ''.join(o))
def build(i, c):
    sl = c.get('slug') or slugify(c['n']); f = F[c['f']]; bg, ink, a, ai, b, bi, nuit, apres, f2 = c['pal']; s = dict(c['spec']); dark = c.get('dark')
    ig = 'https://www.instagram.com/%s/' % c['ig']; img = lambda k, x='': '../m110/img/%s%s.webp' % (k, x)
    shape = 'coeur' if s.get('forme') == 'coeur' else s['type']; ty = c['ty']
    if s['type'] in ('gateau', 'bento') and 'msg' not in s and s.get('fini') not in ('coulis', 'nu', 'rosettes') and s.get('etages', 1) == 1: s['msg'] = c['msg']
    if s.get('forme') == 'coeur': s['msg'] = c['msg'] if s.get('etages', 1) == 1 else ''
    cols = COL[:]; det = DET[:]
    if s['c1'] not in [x[1] for x in cols]: cols.insert(0, (NOMS.get(s['c1'], 'Couleur maison'), s['c1']))
    if s['c2'] not in [x[1] for x in det]: det.insert(0, (NOMS.get(s['c2'], dict((v, k) for k, v in COL).get(s['c2'], 'Teinte maison')), s['c2']))
    gar = GAR[:]
    if s['garni'] and s['garni'] not in [g[0] for g in gar]: gar.insert(0, (s['garni'], {'brigadeiros':'Brigadeiros','couleurs':'Bouchées colorées','paquerettes':'Pâquerettes'}[s['garni']]))
    used = set(); items = []
    for j, k in enumerate(c['fm']):
        nm, ds, ph = FM[k]; ph = ph[i % len(ph):] + ph[:i % len(ph)]; p = next((x for x in ph if x not in used), ph[0]); used.add(p); items.append((nm, ds, p))
    n = len(items); pas = 38; dec = 2
    order = [(j - dec) % n for j in range(n + 4)]
    pls = ''.join('<div class="pl" style="--i:%d"><figure><img src="%s" alt="%s" loading="lazy" width="640" height="640"></figure></div>' % (j - dec, img(items[k][2]), E(items[k][0]) if dec <= j < dec + n else '') for j, k in enumerate(order))
    txs = ''.join('<div%s><h3>%s</h3><p>%s</p></div>' % (' class="on"' if j == 0 else '', E(x[0]), E(nb(x[1]))) for j, x in enumerate(items))
    st = STEP['gateau' if s['type'] == 'gateau' else s['type']]; steps = ''.join('<li%s><h3>%s</h3><p><span><i>%s</i></span></p></li>' % (' class="on"' if j == 0 else '', E(h), E(nb(p % GN[s['garni']] if '%s' in p else p))) for j, (h, p) in enumerate(st))
    inf = ''.join('<div><dt>%s</dt><dd>%s</dd></div>' % (E(k), E(nb(v))) for k, v in c['inf'])
    rt = i % 2; pip = ['pip_6996363','pip_3983710','pip_7966101','pip_8477965','pip_3983575','pip_6996366'][i % 6]
    big = c.get('big'); foot = nuit
    lvo = dict(ig=c['ig'], lay=c['lay'], spec=s, stand=c.get('stand') or ('#f3e2bd' if dark else '#fbf6f0'), encre=s.get('encre', '#a3162e'), poche=['#ffffff', '#fdf1d6', '#e8f1fb'][i % 3], bgs=dict(hero=bg, fab=f2, comp=f2 if not dark else bg, nuit=nuit, apres=apres), pas=pas, dec=dec, fin2=nb(c['fin2']))
    css = ":root{--bg:%s;--ink:%s;--a:%s;--ai:%s;--b:%s;--bi:%s;--card:%s;--cink:%s;--ink2:%s;--foot:%s;--footi:%s;--fd:%s;--fw:%d;--fi:%s;--fl:%s;--ft:%s;--hmax:%dpx;--mh:%svw}" % (bg, ink, a, ai, b, bi, '#ffffff' if not dark else '#fff9ec', ink if not dark else '#1d1a2b', nuit, foot, '#fff', f[0], f[1], f[2], f[3], f[4], f[5], f[6])
    if dark: css += '.pan :focus-visible{outline-color:#1d1a2b}'
    lead = '<p class="l">%s</p>' % E(nb(c['l'])); cta = '<div class="cta"><a class="btn" href="#composer">Composer le mien</a><a class="btn o" href="%s" target="_blank" rel="noopener">Instagram</a></div>' % ig
    h1 = '<h1>%s</h1>' % re.sub(r'(\w+(?:-\w+)+)', r'<span class="nw">\1</span>', E(nb(c['t'])))
    hero = {'la': h1 + '<div class="r" style="display:grid;gap:26px;justify-items:start">' + lead + cta + '</div>', 'ld': h1 + '<div class="r" style="display:grid;gap:26px;justify-items:start">' + lead + cta + '</div>', 'lb': h1 + '<div class="r">' + lead + cta + '</div>', 'lc': h1 + '<div class="r">' + lead + cta + '</div>'}[c['lay']]
    letter = re.sub(r'[^A-Za-z]', '', unicodedata.normalize('NFKD', (big or c['n'])).encode('ascii', 'ignore').decode())[0]
    ico = "data:image/svg+xml," + urllib.parse.quote('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="16" fill="%s"/><text x="16" y="22.5" font-size="18" text-anchor="middle" font-family="Georgia" font-weight="700" fill="%s">%s</text></svg>' % (a, ai, letter))
    v = '?v=' + VER
    T = '''<!DOCTYPE html>
<html lang="fr-CA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>%(n)s | Gâteaux à %(v)s</title><meta name="description" content="%(l)s"><meta name="robots" content="noindex"><meta name="theme-color" content="%(bg)s">
<meta property="og:title" content="%(n)s"><meta property="og:description" content="%(l)s"><meta property="og:image" content="https://lvoofficial12-glitch.github.io/Lvo/%(sl)s/apercu.jpg">
<link rel="icon" href="%(ico)s"><link rel="stylesheet" href="../m110/style.css%(ver)s"><style>%(css)s</style>
<script>window.LVO=%(lvo)s</script></head><body class="p%(lay)s">
<div class="lvo">Maquette par LVO</div>
<a class="skip" href="#composer">Aller au composeur</a><canvas id="c" aria-hidden="true"></canvas>
<header><div class="w"><a class="logo" href="#accueil">%(n)s</a><nav aria-label="Menu"><a href="#fabrication">Fabrication</a><a href="#choix">Au menu</a><a href="#infos">Commander</a><a class="btn" href="#composer">Composer</a></nav></div></header>
<main><section class="hero %(lay)s" id="accueil"><div class="bgd" aria-hidden="true">%(big)s</div><img class="fb" src="%(fb)s" alt="" style="right:6vw;top:22vh"><div class="grab" aria-hidden="true"></div><div class="w t">%(hero)s</div><p class="hint">%(arr)s Faites tourner le plateau</p></section>
<section class="fab%(rt)s" id="fabrication"><div class="st"><div class="w"><div class="box"><h2>%(fabt)s</h2><ol>%(steps)s</ol></div></div></div></section>
<section class="wheel" id="choix" style="--st:%(pas)d;height:%(wh)dvh"><div class="feston" aria-hidden="true"></div><div class="st"><div class="hd"><h2>%(wht)s</h2></div><div class="disc"><div class="rim"></div>%(pls)s</div><div class="tx">%(txs)s</div></div></section>
<section class="comp%(rt2)s" id="composer"><div class="grab" aria-hidden="true"></div><div class="w"><form class="pan" id="compo"><h2>%(cpt)s</h2><p>Il change sous vos yeux.</p>
<fieldset><legend>Format</legend>%(ty)s</fieldset><fieldset id="f-et"><legend>Étages</legend>%(et)s</fieldset><fieldset id="f-fini"><legend>Finition</legend>%(fini)s</fieldset>
<fieldset id="f-col"><legend>Couleur</legend>%(col)s</fieldset><fieldset><legend>Détails</legend>%(col2)s</fieldset><fieldset id="f-garni"><legend>Garniture</legend>%(gar)s</fieldset>
<fieldset id="f-msg"><legend><label for="msg">Votre message</label></legend><input type="text" id="msg" name="msg" maxlength="22" value="%(msg)s" autocomplete="off"></fieldset>
<button class="btn" type="submit">Envoyer sur Instagram</button><p class="ok" role="status"></p></form></div></section>
<section class="info" id="infos"><div class="feston" style="--fc:var(--b)" aria-hidden="true"></div><div class="w"><div><h2>%(ift)s</h2><p class="ls">Composez votre gâteau, envoyez-le par message, puis confirmez les détails avec %(n)s.</p><div class="ph"><img src="%(pip)s" alt="Décoration à la poche" loading="lazy" width="1200" height="800"></div></div>
<div class="slot"><div class="tk"><h3>%(n)s</h3><dl>%(inf)s<div><dt>Instagram</dt><dd><a href="%(ig)s" target="_blank" rel="noopener">@%(h)s</a></dd></div></dl><p class="yo"><b>Votre gâteau</b><span></span></p></div></div></div></section>
<section class="fin" id="fin"><div class="st"><h2>%(fin)s</h2><div><button class="btn" type="button" id="souffle">Souffler les bougies</button></div></div></section></main>
<footer><div class="w"><b>%(n)s, %(v)s</b><a href="%(ig)s" target="_blank" rel="noopener">@%(h)s sur Instagram</a><span>Maquette par LVO : un aperçu, pas le résultat final. Photos d’illustration (Pexels), à remplacer par vos vraies créations.</span></div></footer>
<div class="dock"><a class="btn" href="#composer">Composer</a><a class="btn o" href="%(ig)s" target="_blank" rel="noopener">Instagram</a></div>
<script src="../m60/three.min.js"></script><script src="../m30/vendor/lenis.min.js"></script><script src="../m110/cake3d.js%(ver)s"></script><script src="../m110/app.js%(ver)s"></script></body></html>
''' % dict(n=E(c['n']), v=E(c['v']), l=E(nb(c['l'])), bg=bg, sl=sl, ico=ico, ver=v, css=css, lvo=json.dumps(lvo, ensure_ascii=False), lay=c['lay'], big='<span class="big">%s</span>' % E(big) if big else '', fb=img(items[0][2]), hero=hero, arr=ARR, rt=' rt' if rt else '', rt2=' rt' if not rt else '', fabt=FABT[i % 5], steps=steps, pas=pas, wh=100 + n * 70, wht=E(WHT[i % 5]), pls=pls, txs=txs, cpt=E(CPT[i % 4]), ty=radios('type', [(t, TY[t]) for t in ty], shape if shape in ty else ty[0]), et=radios('et', [('1','1'),('2','2'),('3','3')], str(s.get('etages', 1))), fini=radios('fini', FIN, s.get('fini', 'lisse')), col=radios('col', cols, s['c1'], True), col2=radios('col2', det, s['c2'], True), gar=radios('garni', gar, s['garni'] or 'cerises'), msg=E(c['msg']), ift=E(IFT[i % 4]), pip=img(pip), inf=inf, ig=ig, h=E(c['ig']), fin=E(nb(c['fin'])))
    os.makedirs(os.path.join(ROOT, sl), exist_ok=True); open(os.path.join(ROOT, sl, 'index.html'), 'w', encoding='utf-8').write(T); return sl
if __name__ == '__main__':
    ex = set(sys.argv[1:]); out = [build(i, c) for i, c in enumerate(CL)]; assert len(set(out)) == len(out) == 30, len(out); print('\n'.join(out))
