#!/usr/bin/env python3
"""Générateur des maquettes toilettage (gabarit m70).
Nouveautés : bulles de savon 3D irisées qui éclatent, nom qui suit la courbe de l'arche,
sections en rideau, traces de pattes au défilement, chiens / chats, polaroïds, mode calme."""
import os, html, json, sys
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
E = html.escape

ICON = {
 'arrow': '<path d="M5 12h14M13 6l6 6-6 6"/>',
 'cal': '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/>',
 'pin': '<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
 'ig': '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>',
 'heart': '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
 'chat': '<path d="M4 5h16v11H8l-4 4z"/>',
 'phone': '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
 'star': '<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>',
 'paw': '<ellipse cx="12" cy="16" rx="4.5" ry="3.8"/><circle cx="5.5" cy="10.5" r="1.8"/><circle cx="9.5" cy="6.5" r="1.8"/><circle cx="14.5" cy="6.5" r="1.8"/><circle cx="18.5" cy="10.5" r="1.8"/>',
 'leaf': '<path d="M5 19c0-8 6-14 15-14 0 9-6 15-14 15"/><path d="M5 19l7-7"/>',
 'cert': '<circle cx="12" cy="9" r="5"/><path d="M9 13.5L8 21l4-2 4 2-1-7.5"/>',
}
def ic(n): return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[n] + '</svg>'
FONT = {'young': 'Young,serif', 'gloock': 'Gloock,serif', 'bricolage': 'Bricolage,sans-serif', 'fraunces': 'Fraunces,serif'}
EXTRA_FONT = {'fraunces': '@font-face{font-family:Fraunces;src:url(../m50/fonts/fraunces-latin-600-normal.woff2) format("woff2");font-weight:400 700;font-display:swap}'}

def h1html(lines):
    out = []
    for line in lines:
        ws = []
        for w in line.split():
            ws.append('<span class="w"><em>' + E(w[1:]) + '</em></span>' if w.startswith('*') else '<span class="w">' + E(w) + '</span>')
        out.append('<span class="ln"><span>' + ' '.join(ws) + '</span></span>')
    return ''.join(out)

def contact(b):
    """Bouton principal : lien de réservation, sinon message Instagram."""
    if b.get('book'): return b['book'], 'Réserver en ligne', 'cal'
    return 'https://ig.me/m/' + b['ig'], 'Écrire pour réserver', 'chat'

def page(b):
    p = b['pal']
    url, label, icn = contact(b)
    ext = ' target="_blank" rel="noopener"'
    loc = (b['addr'] + ', ' if b.get('addr') else '') + b['city']
    facts = ''.join(f'<span class="fact">{ic(i)}{E(t)}</span>' for i, t in b['facts'])
    mq1 = ''.join(f'<span>{E(m)}</span>' for m in b['mq1'])
    mq2 = ''.join(f'<span>{E(m)}</span>' for m in b['mq2'])
    curs = ''.join(f'''<section class="cur"><div class="cur-shade"></div><div class="wrap"><div><span class="cur-n">0{i+1}</span><h3>{E(t)}</h3><p>{E(d)}</p><span class="hand">{E(hd)}</span></div><div class="cur-pic" data-tag="{E(tag)}"><img src="../m70/img/{img}.webp" srcset="../m70/img/{img}-s.webp 720w, ../m70/img/{img}.webp 1400w" sizes="(max-width:1020px) 100vw, 520px" alt="" loading="lazy"></div></div></section>''' for i, (t, d, img, tag, hd) in enumerate(b['steps']))
    cards = ''.join(f'<article class="sc"><div class="sc-img"><img src="../m70/img/{img}-s.webp" alt="" loading="lazy"></div><div class="sc-b"><span>0{i+1}</span><h3>{E(t)}</h3><p>{E(d)}</p></div><i class="glare"></i></article>' for i, (t, d, img) in enumerate(b['svc']))
    who = b['who']
    if who['kind'] == 'both':
        tg = f'<div class="who-tg" role="group" aria-label="Chiens ou chats"><button type="button" class="on" data-k="chien" data-msg="{E(who["msg_chien"])}">Chiens</button><button type="button" data-k="chat" data-msg="{E(who["msg_chat"])}">Chats</button></div><p class="who-msg">{E(who["msg_chien"])}</p>'
        pics = f'<img class="on" data-k="chien" src="../m70/img/{who["img_chien"]}-s.webp" alt=""><img class="off" data-k="chat" src="../m70/img/{who["img_chat"]}-s.webp" alt="">'
    else:
        tg = f'<p class="who-msg">{E(who["msg_chien"])}</p>'
        pics = f'<img class="on" data-k="chien" src="../m70/img/{who["img_chien"]}-s.webp" alt="">'
    gal = ''.join(f'<figure class="pol"><img src="../m70/img/{img}-s.webp" alt="" loading="lazy"><span>{E(cap)}</span></figure>' for img, cap in b['gal'])
    faqs = [("Comment prendre rendez-vous?", b['faq_book']),
            ("Où est le salon?", (f"Au {b['addr']}, à {b['city']}." if b.get('addr') else f"À {b['city']}. L’adresse exacte vous est donnée au moment de réserver."))] + b.get('faq', []) + \
           [("Combien de temps dure un toilettage?", "Ça dépend de la race, du poil et du service choisi. On vous donne une idée au moment de réserver."),
            ("Quels sont les tarifs?", "Les tarifs dépendent de la taille et du poil de votre compagnon. Ils seront ajoutés à ce site avec vous.")]
    faq = ''.join(f'<div class="qa"><button type="button" aria-expanded="false">{E(q)}<i></i></button><div class="qa-a"><div><p>{E(a)}</p></div></div></div>' for q, a in faqs)
    links = f'<a class="fact" href="https://instagram.com/{b["ig"]}"{ext}>{ic("ig")}@{E(b["ig"])}</a><span class="fact">{ic("pin")}{E(loc)}</span>'
    if b.get('phone'): links = f'<a class="fact" href="tel:{b["phone"].replace("-", "")}">{ic("phone")}{E(b["phone"])}</a>' + links
    mbar2 = f'<a class="btn btn-ghost" href="tel:{b["phone"].replace("-", "")}">{ic("phone")}Appeler</a>' if b.get('phone') else ''
    calm = f'<button type="button" class="calm-t" aria-pressed="false"><i></i>Mode calme</button>' if b.get('calm') else ''
    title = f"{b['name']} · {b['what']} à {b['city']}"
    first, rest = b['name'].split()[0], ' '.join(b['name'].split()[1:])
    svc_list = ''.join(f'<li>{E(s[0])}</li>' for s in b['svc'])
    pre_n = ''.join(f'<i style="animation-delay:{i*.12:.2f}s"></i>' for i in range(6))
    return f'''<!DOCTYPE html>
<html lang="fr-CA" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{E(title)}</title>
<meta name="description" content="{E(b['lead'])}">
<meta name="robots" content="noindex">
<meta name="theme-color" content="{p['deep']}">
<meta property="og:title" content="{E(title)}">
<meta property="og:image" content="https://lvoofficial12-glitch.github.io/Lvo/m70/img/{b['hero']}.webp">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Ccircle cx='12' cy='12' r='12' fill='{p['deep'].replace('#', '%23')}'/%3E%3Cellipse cx='12' cy='15' rx='4' ry='3.4' fill='white'/%3E%3Ccircle cx='6.5' cy='10.5' r='1.6' fill='white'/%3E%3Ccircle cx='10' cy='7' r='1.6' fill='white'/%3E%3Ccircle cx='14' cy='7' r='1.6' fill='white'/%3E%3Ccircle cx='17.5' cy='10.5' r='1.6' fill='white'/%3E%3C/svg%3E">
<link rel="preload" as="image" href="../m70/img/{b['hero']}-s.webp">
<link rel="stylesheet" href="../m70/style.css">
<style>{EXTRA_FONT.get(b['font'], '')}:root{{--bg:{p['bg']};--bg2:{p['bg2']};--ink:{p['ink']};--ac:{p['ac']};--ac2:{p['ac2']};--deep:{p['deep']};--pop:{p['pop']};--disp:{FONT[b['font']]}}}</style>
</head>
<body>
<a class="skip" href="#rituel">Aller au contenu</a>
<div class="pre" aria-hidden="true"><div class="pre-in"><div class="pre-paws">{pre_n}</div><div class="pre-n">{E(b['name'])}</div></div></div>
<header class="hdr"><div class="wrap">
 <a class="logo" href="#top"><span class="logo-m">{E(b['mono'])}</span><span class="logo-t">{E(b['name'])}<small>{E(b['what'])} · {E(b['city'])}</small></span></a>
 <nav class="nav" aria-label="Menu principal"><a href="#rituel">Le rituel</a><a href="#services">Services</a><a href="#galerie">Galerie</a><a href="#faq">Questions</a>{calm}<a class="btn btn-ac" href="{url}"{ext}>{ic(icn)}{E(label)}</a></nav>
 <button class="burger" type="button" aria-label="Ouvrir le menu"><span></span></button>
</div></header>
<main>
<section class="hero" id="top">
 <div class="bub" data-bubbles data-tint="{b['tint']}" aria-hidden="true"></div>
 <div class="wrap hero-in">
  <div>
   <span class="eyebrow">{E(b['what'])} · {E(b['city'])}</span>
   <h1>{h1html(b['h1'])}</h1>
   <p class="lead">{E(b['lead'])}</p>
   <div class="cta-row"><a class="btn btn-ac" href="{url}"{ext}>{E(label)} {ic('arrow')}</a><a class="btn btn-ghost" href="https://instagram.com/{b['ig']}"{ext}>{ic('ig')}@{E(b['ig'])}</a></div>
   <div class="facts">{facts}</div>
  </div>
  <div class="arch-w">
   <div class="arch"><img src="../m70/img/{b['hero']}-s.webp" srcset="../m70/img/{b['hero']}-s.webp 720w, ../m70/img/{b['hero']}.webp 1400w" sizes="(max-width:760px) 80vw, 440px" alt="{E(b['hero_alt'])}"></div>
   <svg class="ring" viewBox="0 0 440 564" aria-hidden="true"><path id="ringPath" class="tr" d="M 16 548 L 16 231 A 204 204 0 0 1 424 231 L 424 548"/><text><textPath href="#ringPath" data-unit="{E(b['ring'])}">{E(b['ring'])}</textPath></text></svg>
   <div class="sticker" aria-hidden="true">{E(b['sticker'][0])}<small>{E(b['sticker'][1])}</small></div>
  </div>
 </div>
 <div class="hint" aria-hidden="true"><i></i>Cliquez sur une bulle</div>
</section>
<div class="mq" aria-hidden="true"><div class="mq-in">{mq1}{mq1}</div></div>
<div class="mq b" aria-hidden="true"><div class="mq-in">{mq2}{mq2}</div></div>
<section class="intro"><div class="wrap"><span class="eyebrow rv">{E(b.get('intro_e', 'Notre façon de faire'))}</span><p class="big">{E(b['manifest'])}</p><span class="hand rv">{E(b['manifest_hand'])}</span></div></section>
<section id="rituel"><div class="wrap rit-head"><span class="eyebrow rv">Le rituel</span><h2 class="rv">De la mousse <em>au bandana</em>.</h2><p class="rv">{E(b.get('rit_p', 'Quatre étapes, à son rythme. Faites défiler : chaque étape glisse par-dessus la précédente.'))}</p></div>
<div class="curtains">{curs}</div></section>
<section class="svc" id="services"><div class="wrap"><div class="svc-head"><div><span class="eyebrow rv">Services</span><h2 class="rv">Ce qu’on <em>fait</em></h2></div><p class="rv">{E(b.get('svc_p', 'Les services de base d’un bon toilettage. La liste exacte sera ajoutée avec vous.'))}</p></div>
<div class="svc-grid">{cards}</div></div></section>
<section class="who"><div class="wrap"><div class="who-box"><div><span class="eyebrow" style="color:rgba(255,255,255,.7)">Qui on accueille</span><h2 class="rv">{b['who']['h']}</h2><p>{E(who['p'])}</p>{tg}</div><div class="who-pics">{pics}</div></div></div></section>
<section class="gal" id="galerie"><div class="wrap gal-head"><div><span class="eyebrow rv">Galerie</span><h2 class="rv">Les <em>beaux</em> toutous</h2></div><p class="note">Photos d’illustration, à remplacer par vos vraies réalisations.</p></div><div class="gal-track">{gal}</div></section>
<section class="faq" id="faq"><div class="wrap faq-grid"><div><span class="eyebrow rv">Questions</span><h2 class="rv">On vous <em>répond</em></h2></div><div>{faq}</div></div></section>
<section class="book" id="reserver">
 <div class="bub" data-bubbles data-tint="{b['tint']}" data-count="{b.get('book_bubbles', 10)}" aria-hidden="true"></div>
 <div class="wrap"><h2>{b['book_h']}</h2><p>{E(b['book_p'])}</p><a class="bigbtn" href="{url}"{ext}>Réserver</a><div class="book-links">{links}</div></div>
</section>
</main>
<footer class="ftr"><div class="wrap">
 <div class="ftr-big">{E(first)}{(' <em>' + E(rest) + '</em>') if rest else '<em>.</em>'}</div>
 <div class="ftr-grid"><div><h4>{E(b['name'])}</h4><p>{E(b['ftr'])}</p></div><div><h4>Services</h4><ul>{svc_list}</ul></div><div><h4>Nous joindre</h4><ul><li><a href="{url}"{ext}>{E(label)}</a></li>{('<li><a href="tel:' + b['phone'].replace('-', '') + '">' + E(b['phone']) + '</a></li>') if b.get('phone') else ''}<li><a href="https://instagram.com/{b['ig']}"{ext}>Instagram</a></li><li>{E(loc)}</li></ul></div></div>
 <div class="ftr-bot"><span>© 2026 {E(b['name'])}</span><span>Maquette de site par LVO</span></div>
</div></footer>
<div class="trail" aria-hidden="true"></div>
<div class="bcur" aria-hidden="true"></div>
<div class="mbar"><a class="btn btn-ac" href="{url}"{ext}>{ic(icn)}{E(label)}</a>{mbar2}</div>
<div class="demo" role="note"><i></i><span>Maquette préparée par <b>LVO</b> · aperçu, pas le résultat final</span><button type="button" aria-label="Réduire">×</button></div>
<script src="../m30/vendor/gsap.min.js"></script><script src="../m30/vendor/ScrollTrigger.min.js"></script><script src="../m30/vendor/lenis.min.js"></script><script src="../m60/three.min.js"></script><script src="../m70/bubbles.js"></script><script src="../m70/app.js"></script>
</body>
</html>'''

if __name__ == '__main__':
    data = json.load(open(os.path.join(os.path.dirname(__file__), 'toilettage.json'), encoding='utf-8'))
    only = set(sys.argv[1:])
    for b in data:
        if only and b['slug'] not in only: continue
        d = os.path.join(ROOT, b['slug']); os.makedirs(d, exist_ok=True)
        open(os.path.join(d, 'index.html'), 'w', encoding='utf-8').write(page(b))
        print('ok', b['slug'])
