#!/usr/bin/env python3
"""Générateur des maquettes beauté (gabarit m50)."""
import os, html, json
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
E = html.escape

ICON = {
 'arrow': '<path d="M5 12h14M13 6l6 6-6 6"/>',
 'cal': '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/>',
 'pin': '<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
 'ig': '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>',
 'star': '<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>',
 'heart': '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
 'home': '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>',
 'chat': '<path d="M4 5h16v11H8l-4 4z"/>',
 'spark': '<path d="M12 3v6M12 15v6M3 12h6M15 12h6"/>',
}
def ic(n): return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[n] + '</svg>'
SPARK = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c.9 6.4 5.6 11.1 12 12-6.4.9-11.1 5.6-12 12-.9-6.4-5.6-11.1-12-12C6.4 11.1 11.1 6.4 12 0z"/></svg>'

DEFS = '<defs><radialGradient id="g1" cx="50%" cy="45%" r="55%"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>'
# Illustrations au trait (viewBox 0 0 400 500), dessinées au défilement
def lashes(x0, x1, y, n, up=True, L=38):
    out = []
    for i in range(n):
        t = i / (n - 1)
        x = x0 + (x1 - x0) * t
        yy = y - 46 * (1 - (2 * t - 1) ** 2)
        ang = -1 + 2 * t
        dx = ang * 22; dy = -(L - 10 * abs(ang)) if up else (L - 14 * abs(ang)) * .7
        out.append(f'<path class="t" d="M{x:.0f} {yy:.0f} q{dx*.3:.0f} {dy*.7:.0f} {dx:.0f} {dy:.0f}"/>')
    return ''.join(out)
ART = {
 'cils': DEFS + '<circle class="g" cx="200" cy="250" r="190"/>'
   '<path class="s" d="M70 262 Q200 150 330 262"/><path class="s" d="M70 262 Q200 330 330 262"/>'
   '<circle class="s" cx="200" cy="258" r="44"/><circle class="f" cx="200" cy="258" r="20"/><circle cx="214" cy="244" r="7" fill="#fff" class="f"/>'
   + lashes(84, 316, 230, 17) +
   '<path class="t" d="M110 160 Q200 118 300 150"/><path class="t" d="M300 380 l8 -18 8 18 -18 -8 18 -8" />',
 'ongles': DEFS + '<circle class="g" cx="200" cy="250" r="190"/>' + '<path class="s" d="M138 360 L138 269 Q138 250 157 250 Q176 250 176 269 L176 340"/><path class="f" d="M145 289 L145 267 Q145 258 157 258 Q169 258 169 267 L169 289 Q157 299 145 289 Z"/><path class="s" d="M182 360 L182 198 Q182 178 202 178 Q222 178 222 198 L222 340"/><path class="f" d="M189 218 L189 196 Q189 186 202 186 Q215 186 215 196 L215 218 Q202 228 189 218 Z"/><path class="s" d="M228 360 L228 172 Q228 152 248 152 Q268 152 268 172 L268 340"/><path class="f" d="M235 192 L235 170 Q235 160 248 160 Q261 160 261 170 L261 192 Q248 202 235 192 Z"/><path class="s" d="M274 360 L274 215 Q274 196 293 196 Q312 196 312 215 L312 340"/><path class="f" d="M281 235 L281 213 Q281 204 293 204 Q305 204 305 213 L305 235 Q293 245 281 235 Z"/><path class="s" d="M312 340 Q330 300 352 288 Q372 280 378 296 Q382 312 360 340 L320 400 Q300 430 296 470"/><path class="s" d="M138 360 Q134 420 158 470"/><path class="f" d="M356 292 Q370 286 374 298 Q374 308 362 314 Q352 306 356 292 Z"/><path class="t" d="M196 420 q30 14 64 0"/><path class="t" d="M86 150 l5 -12 5 12 -12 -5 12 -5"/><path class="t" d="M330 120 l6 -14 6 14 -14 -6 14 -6"/>',
 'sourcils': DEFS + '<circle class="g" cx="200" cy="250" r="190"/>'
   '<path class="s" d="M80 210 Q170 140 320 180"/>'
   + ''.join(f'<path class="t" d="M{90+i*14} {206-i*5 if i<8 else 166+(i-8)*3} l{10+i%3} -{14-i%4}"/>' for i in range(16)) +
   '<path class="s" d="M90 290 Q200 210 310 290"/><path class="s" d="M90 290 Q200 340 310 290"/>'
   '<circle class="s" cx="200" cy="286" r="34"/><circle class="f" cx="200" cy="286" r="15"/>'
   + lashes(104, 296, 262, 12, L=26),
 'visage': DEFS + '<circle class="g" cx="200" cy="250" r="190"/>'
   '<path class="s" d="M250 90 Q160 90 150 190 Q146 222 128 252 Q122 264 140 268 L146 270 Q140 288 150 296 Q144 306 152 316 Q160 344 196 340 Q214 340 222 380 L226 440"/>'
   '<path class="s" d="M250 90 Q330 100 330 210 Q330 300 280 340 L284 440"/>'
   '<path class="t" d="M168 214 Q182 206 196 214"/><path class="t" d="M170 224 q8 6 22 0"/>'
   '<path class="s" d="M300 120 Q350 160 340 230"/>'
   '<circle class="f" cx="96" cy="150" r="9"/><circle class="f" cx="76" cy="196" r="6"/><circle class="f" cx="104" cy="230" r="4"/>'
   '<path class="t" d="M96 120 q-14 22 0 30 q14 -8 0 -30z"/>',
 'maquillage': DEFS + '<circle class="g" cx="200" cy="250" r="190"/>'
   '<path class="s" d="M120 300 Q160 250 200 280 Q240 250 280 300 Q240 350 200 345 Q160 350 120 300 Z"/><path class="s" d="M120 300 Q200 312 280 300"/>'
   '<path class="s" d="M300 90 L250 200"/><path class="s" d="M243 196 l14 8 -16 36 q-8 6 -12 -4 z"/><path class="f" d="M300 90 l14 6 -6 14 -14 -6 z"/>'
   '<path class="t" d="M90 140 q30 -30 60 0 q-30 30 -60 0z"/><path class="t" d="M110 400 l8 -18 8 18 -18 -8 18 -8"/>',
}

SVC = {
 'ext': ('Extensions de cils', 'Classique, hybride ou volume, posées une à une selon la forme de vos yeux.', 'profil', 'cils'),
 'extuv': ('Extensions UV/LED', 'Une colle qui sèche à la lumière, pour une tenue solide et un confort accru.', 'lumiere', 'cils'),
 'correct': ('Extensions correctives', 'On corrige les poses ratées ou abîmées pour repartir sur une base saine.', 'profil', 'cils'),
 'lashlift': ('Rehaussement de cils', 'Vos vrais cils, courbés et teintés, sans entretien pendant des semaines.', 'detente', 'cils'),
 'lashcor': ('Lash lift coréen', 'Une courbe douce et naturelle qui ouvre le regard.', 'detente', 'cils'),
 'glueless': ('Lash lift sans colle', 'La technique glueless, plus douce pour vos cils naturels.', 'detente', 'cils'),
 'brow': ('Sourcils', 'Restructuration, lamination et teinture pour un regard bien encadré.', 'profil', 'sourcils'),
 'pmu': ('Maquillage permanent', 'Sourcils et contours définis pour longtemps, avec une technique précise.', 'studio', 'sourcils'),
 'gelx': ('Gel-X', 'Une extension en gel souple, légère et naturelle, qui tient longtemps.', 'mains', 'ongles'),
 'acryl': ('Pose d’acrylique', 'Des ongles solides, dans la forme et la longueur de votre choix.', 'mains', 'ongles'),
 'builder': ('Builder gel', 'Renforce vos ongles naturels pour qu’ils poussent sans casser.', 'mains', 'ongles'),
 'rubber': ('Rubber gel', 'Une base souple qui protège et nivelle l’ongle naturel.', 'mains', 'ongles'),
 'hardgel': ('Hard gel', 'Une pose durable et brillante, idéale pour les ongles fragiles.', 'mains', 'ongles'),
 'manu': ('Manucure', 'Soin des cuticules, mise en forme et vernis impeccable.', 'creme', 'ongles'),
 'pedi': ('Pédicure', 'Un moment de détente et des pieds doux, prêts pour la sandale.', 'serviettes', 'ongles'),
 'nailart': ('Nail art', 'Dessins, chromes et petits détails faits à la main.', 'fleurs', 'ongles'),
 'presson': ('Press-on sur mesure', 'Des ongles faits à vos mesures, à poser vous-même à la maison.', 'cadeau', 'ongles'),
 'epil': ('Épilation', 'Une épilation rapide et soignée, dans le respect de votre peau.', 'serviette', 'visage'),
 'soin': ('Soins du visage', 'Nettoyage, hydratation et éclat, adaptés à votre type de peau.', 'serums', 'visage'),
 'maq': ('Maquillage', 'Mariages, galas et photos : un maquillage qui tient toute la journée.', 'pinceau', 'maquillage'),
 'teinture': ('Teinture', 'Cils et sourcils teintés pour un regard défini sans mascara.', 'goutte', 'sourcils'),
 'formation': ('Formations', 'Des formations pour apprendre le métier avec une technicienne d’expérience.', 'studio', 'cils'),
}
PAL = {
 'rose': ['#fbf4f1', '#f3e3dd', '#c47f73', '#ebc2b6', '#3d2522'],
 'nude': ['#f8f2ec', '#ede2d6', '#a8876b', '#dcc6b0', '#33271f'],
 'lilas': ['#f6f3fa', '#e8e1f2', '#8f76b8', '#cdbfe6', '#2c2240'],
 'sauge': ['#f3f5f0', '#e1e8dc', '#6f8f6b', '#bfd3b9', '#22301f'],
 'noir': ['#f6f1ea', '#e9dfd2', '#b08a4e', '#e0c79a', '#17120d'],
 'peche': ['#fdf5ef', '#f8e3d4', '#d9825b', '#f3bf9f', '#3a2117'],
 'bordeaux': ['#fbf3f3', '#f1dfe0', '#9c3b4c', '#e0a8b1', '#2e1016'],
 'ciel': ['#f2f6f9', '#dfe9f1', '#5a86a8', '#b6cfe2', '#16283a'],
 'fuchsia': ['#fcf3f7', '#f5dde8', '#c2407a', '#f0a9c8', '#33101f'],
}
FONT = {'bodoni': 'Bodoni,serif', 'instrument': 'Instrument,serif', 'dmserif': 'DMSerif,serif', 'fraunces': 'Fraunces,serif'}

def booking(b):
    if b.get('book'): return b['book'], 'Réserver en ligne'
    return 'https://ig.me/m/' + b['ig'], 'Réserver par message'

def page(b):
    p = PAL[b['pal']]
    url, blabel = booking(b)
    ext = ' target="_blank" rel="noopener"'
    loc = b['city'] + (' · ' + b['addr'] if b.get('addr') else '')
    svcs = [SVC[k] for k in b['svc']]
    kind = b['art']
    h1 = ''.join('<span class="ln"><span>' + ' '.join(('<em>' + E(w[1:]) + '</em>') if w.startswith('*') else E(w) for w in line.split()) + '</span></span>' for line in b['h1'])
    rows = ''.join(f'<div class="row" data-img="../m50/img/{s[2]}.webp"><span class="n">{i+1:02d}</span><h3>{E(s[0])}</h3><p>{E(s[1])}</p><span class="ar">{ic("arrow")}</span></div>' for i, s in enumerate(svcs))
    pills = ''.join(f'<span class="pill">{ic(i)}{E(t)}</span>' for i, t in b['pills'])
    mq = ''.join(f'<span>{E(m)}</span>' for m in b['mq'])
    stats = ''.join(f'<div class="stat"><b>{E(a)}</b><span>{E(c)}</span></div>' for a, c in b['stats'])
    steps = [("Vous réservez", b.get('step1', 'En ligne ou par message, au moment qui vous convient.')),
             ("On en parle", "On regarde ce que vous aimez et ce qui convient à votre style."),
             ("Vous repartez", "Avec un résultat soigné et des conseils pour le faire durer.")]
    cards = ''.join(f'<div class="card"><i>0{i+1}</i><h3>{E(t)}</h3><p>{E(d)}</p></div>' for i, (t, d) in enumerate(steps))
    gimgs = b.get('gal', ['studio', 'fleurs', 'detente', 'creme'])
    tiles = []
    for i, g in enumerate(gimgs[:4]):
        if i in (1, 3):
            tiles.append(f'<div class="tile ph"><svg viewBox="0 0 400 500" class="ill">{ART[kind]}</svg><span>Vos photos de réalisations ici</span></div>')
        else:
            tiles.append(f'<div class="tile"><img src="../m50/img/{g}.webp" alt="" loading="lazy"></div>')
    faqs = [("Comment réserver?", f"{blabel} avec le bouton de cette page" + (", ou par message sur Instagram." if b.get('book') else " sur Instagram.") + " Vous recevez une confirmation avec la date et l’heure."),
            ("Où êtes-vous située?", (f"{b['addr']}, {b['city']}." if b.get('addr') else f"À {b['city']}.") + " Les détails sont envoyés à la réservation.")] + b.get('faq', []) + \
           [("Combien de temps dure un rendez-vous?", "Ça dépend du service choisi. La durée est indiquée au moment de réserver.")]
    faq = ''.join(f'<div class="qa"><button type="button" aria-expanded="false">{E(q)}<i></i></button><div class="qa-a"><div><p>{E(a)}</p></div></div></div>' for q, a in faqs)
    svc_list = ''.join(f'<li>{E(s[0])}</li>' for s in svcs[:5])
    sparks = '<span class="spark" style="top:14%;left:12%">' + SPARK + '</span><span class="spark" style="top:24%;right:14%;animation-delay:1s">' + SPARK + '</span><span class="spark" style="bottom:22%;left:18%;animation-delay:2s;width:12px;height:12px">' + SPARK + '</span>'
    title = f"{b['name']} · {b['what']} à {b['city']}"
    lvl = b.get('lvl', 0)
    k3 = 'ongles' if kind == 'ongles' else 'maquillage' if kind == 'maquillage' else 'cils'
    art_attr = f' has3d" data-fx3d="beauty" data-kind="{k3}' if lvl >= 1 else ''
    svc_block = f'''<section class="svc" id="services"><div class="wrap">
 <div class="svc-head rv"><h2>Les <em>services</em></h2><p>{E(b.get('svc_p', 'Chaque service est fait avec soin, à votre rythme, dans un espace calme.'))}</p></div>
 <div class="rows">{rows}</div>
</div><div class="peek" aria-hidden="true"><img alt=""></div></section>'''
    if lvl >= 2:
        hcards = ''.join(f'<article class="hs-card"><img src="../m50/img/{sv[2]}.webp" alt="" loading="lazy"><div class="in"><span class="n">{i+1:02d}</span><h3>{E(sv[0])}</h3><p>{E(sv[1])}</p></div></article>' for i, sv in enumerate(svcs))
        svc_block = f'''<section class="hs" id="services"><div class="wrap hs-head"><h2 class="rv">Les <em>services</em></h2><p class="rv">{E(b.get('svc_p', 'Faites défiler pour découvrir chaque service.'))}</p></div><div class="hs-track">{hcards}</div><div class="hs-prog"><i></i></div></section>'''
    zoom = ''
    if lvl >= 3:
        zw = b.get('zoom', b['name'].split()[0])
        zoom = f'''<section class="zoom" aria-hidden="true"><div class="zoom-in"><div class="zoom-img"><img src="../m50/img/{b.get('pic','studio')}.webp" alt=""></div><div class="zoom-w" style="background-image:linear-gradient(color-mix(in srgb,var(--deep) 62%,transparent),color-mix(in srgb,var(--ac) 40%,transparent)),url(../m50/img/{b.get('pic','studio')}.webp)">{E(zw)}</div><p class="zoom-cap">{E(b.get('zoom_cap', b['tag']))}</p></div></section>'''
    steps_cls = 'steps-s stack' if lvl >= 4 else 'steps-s'
    fx_css = '<link rel="stylesheet" href="../m60/fx.css">' if lvl >= 1 else ''
    fx_js = '<script src="../m60/three.min.js"></script><script src="../m60/fx3d.js"></script><script src="../m60/fx.js"></script>' if lvl >= 1 else ''
    cur = '<div class="blobcur" aria-hidden="true"></div>' if lvl >= 4 else ''
    hero_cls = ' has-liquid' if lvl >= 5 else ''
    liquid = '<div class="liquid" data-fx3d="liquid" aria-hidden="true"></div>' if lvl >= 5 else ''
    h1_cls = ' class="split3d"' if lvl >= 6 else ''
    circ = ' circ' if lvl >= 7 else ''
    rip = ' rip' if lvl >= 7 else ''
    dust = '<div class="dust" data-fx3d="dust" aria-hidden="true"></div>' if lvl >= 8 else ''
    if lvl >= 9:
        svc_block = svc_block.replace('class="hs-card"', 'class="hs-card tilt"')
        tiles = [t.replace('class="tile', 'class="tile tilt') for t in tiles]
    if lvl >= 5: fx_js = fx_js + '<script src="../m60/fx2.js"></script>'
    return f'''<!DOCTYPE html>
<html lang="fr-CA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{E(title)}</title>
<meta name="description" content="{E(b['lead'])}">
<meta name="robots" content="noindex">
<meta name="theme-color" content="{p[4]}">
<meta property="og:title" content="{E(title)}">
<meta property="og:image" content="https://lvoofficial12-glitch.github.io/Lvo/m50/img/{b.get('pic','studio')}.webp">
<link rel="stylesheet" href="../m50/style.css">{fx_css}
<style>:root{{--bg:{p[0]};--bg2:{p[1]};--ac:{p[2]};--ac2:{p[3]};--deep:{p[4]};--disp:{FONT[b['font']]}}}</style>
</head>
<body>
<a class="skip" href="#services">Aller au contenu</a>
<div class="pre" aria-hidden="true"><div><div class="pre-n">{''.join(f'<span style="animation-delay:{i*.04:.2f}s">{E(c) if c != " " else "&nbsp;"}</span>' for i, c in enumerate(b['name']))}</div><div class="pre-l"><i></i></div></div></div>
<header class="hdr"><div class="wrap">
 <a class="logo" href="#top"><span class="logo-m">{E(b['mono'])}</span><span class="logo-t">{E(b['name'])}<small>{E(b['what'])} · {E(b['city'])}</small></span></a>
 <nav class="nav" aria-label="Menu principal"><a href="#services">Services</a><a href="#approche">Approche</a><a href="#galerie">Galerie</a><a href="#faq">Questions</a><a class="btn btn-ac" href="{url}"{ext}>{ic('cal')}{E(blabel)}</a></nav>
 <button class="burger" type="button" aria-label="Menu"><span></span></button>
</div></header>
<main>
<section class="hero{hero_cls}" id="top">{liquid}
 <div class="blobs" aria-hidden="true"><i class="blob a"></i><i class="blob b"></i><i class="blob c"></i></div><div class="grain" aria-hidden="true"></div>
 <div class="wrap hero-in">
  <div>
   <span class="eyebrow">{E(b['what'])} · {E(b['city'])}</span>
   <h1{h1_cls}>{h1}</h1>
   <p class="lead">{E(b['lead'])}</p>
   <div class="cta-row"><a class="btn btn-ac" href="{url}"{ext}>{E(blabel)} {ic('arrow')}</a><a class="btn btn-ghost" href="https://instagram.com/{b['ig']}"{ext}>{ic('ig')}@{E(b['ig'])}</a></div>
   <div class="hero-meta">{pills}</div>
  </div>
  <div class="art{art_attr}" aria-hidden="true"><span class="ring"></span>{sparks}<svg class="ill" viewBox="0 0 400 500">{ART[kind]}</svg><span class="art-tag">{E(b['tag'])}</span></div>
 </div>
 <div class="cue" aria-hidden="true">Défiler<i></i></div>
</section>
<div class="mq" aria-hidden="true"><div class="mq-in">{mq}{mq}</div></div>
<section class="intro"><div class="wrap"><span class="eyebrow rv">L’approche</span><p>{E(b['manifest'])}</p>
 <div class="intro-foot rv"><a class="btn btn-ac" href="{url}"{ext}>{E(blabel)} {ic('arrow')}</a></div></div></section>
{zoom}
{svc_block}
<section class="sig" id="approche"><div class="wrap sig-grid">
 <div class="sig-pic"><img src="../m50/img/{b.get('pic','studio')}.webp" alt="" loading="lazy"></div>
 <div><span class="eyebrow rv">{E(b.get('sig_e', 'Votre moment'))}</span><h2 class="rv">{b['sig_h']}</h2><p class="rv">{E(b['sig_p'])}</p><div class="stats rv">{stats}</div></div>
</div></section>
<section class="{steps_cls}"><div class="wrap"><span class="eyebrow rv">Comment ça se passe</span><h2 class="rv">Simple, <em>du début à la fin</em></h2><div class="cards">{cards}</div></div></section>
<section class="gal-s" id="galerie"><div class="wrap"><span class="eyebrow rv">Galerie</span><h2 class="rv">Vos <em>réalisations</em>, ici</h2>
 <div class="gal{rip}">{''.join(tiles)}</div>
 <p class="note">Les photos de cette maquette sont des illustrations. Elles seront remplacées par vos vraies réalisations.</p></div></section>
<section class="faq" id="faq"><div class="wrap faq-grid"><div><span class="eyebrow rv">Questions</span><h2 class="rv">On vous <em>répond</em></h2></div><div>{faq}</div></div></section>
<section class="book{circ}" id="reserver"><div class="wrap"><h2 class="rv">{b.get('book_h', 'Prête pour <em>votre moment</em>?')}</h2><p class="rv">{E(b.get('book_p', 'Choisissez votre service et votre plage horaire. On s’occupe du reste.'))}</p>
 <a class="bigbtn" href="{url}"{ext}>Réserver</a>
 <div class="book-links"><a class="pill" href="https://instagram.com/{b['ig']}"{ext}>{ic('ig')}@{E(b['ig'])}</a><span class="pill">{ic('pin')}{E(loc)}</span></div></div></section>
</main>
<footer class="ftr"><div class="wrap">
 <div class="ftr-big">{E(b['name'].split()[0])}<em>{E(' ' + ' '.join(b['name'].split()[1:])) if len(b['name'].split()) > 1 else '.'}</em></div>
 <div class="ftr-grid"><div><h4>{E(b['name'])}</h4><p>{E(b['ftr'])}</p></div><div><h4>Services</h4><ul>{svc_list}</ul></div><div><h4>Nous joindre</h4><ul><li><a href="{url}"{ext}>{E(blabel)}</a></li><li><a href="https://instagram.com/{b['ig']}"{ext}>Instagram</a></li><li>{E(loc)}</li></ul></div></div>
 <div class="ftr-bot"><span>© 2026 {E(b['name'])}</span><span>Maquette de site par LVO</span></div>
</div></footer>
<div class="mbar"><a class="btn btn-ac" href="{url}"{ext}>{ic('cal')}{E(blabel)}</a></div>
<div class="demo" role="note"><i></i><span>Maquette préparée par <b>LVO</b> · aperçu, pas le résultat final</span><button type="button" aria-label="Fermer">×</button></div>
<script src="../m30/vendor/gsap.min.js"></script><script src="../m30/vendor/ScrollTrigger.min.js"></script><script src="../m30/vendor/lenis.min.js"></script><script src="../m50/app.js"></script>{fx_js}{cur}{dust}
</body>
</html>'''

if __name__ == '__main__':
    import sys
    data = json.load(open(os.path.join(os.path.dirname(__file__), 'beaute.json'), encoding='utf-8'))
    only = set(sys.argv[1:])
    for b in data:
        if only and b['slug'] not in only: continue
        d = os.path.join(ROOT, b['slug']); os.makedirs(d, exist_ok=True)
        open(os.path.join(d, 'index.html'), 'w', encoding='utf-8').write(page(b))
        print('ok', b['slug'])
