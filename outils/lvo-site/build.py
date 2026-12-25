# LVO · génère les pages du site (français à la racine, anglais dans en/). Usage : python3 outils/lvo-site/build.py
import json, os, re, html
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../lvo-site'))
URL = 'https://lvoofficial12-glitch.github.io/Lvo/lvo-site/'
V = '7'
TEL, TELH, MAIL = '+18736624871', '873 662-4871', 'lvo.official12@gmail.com'
L = 0
def _(f, e): return e if L else f
SL = [('index', 'index'), ('realisations', 'work'), ('services', 'services'), ('qui-on-est', 'about'), ('soumission', 'quote'), ('confidentialite', 'privacy')]
def slug(i): return SL[i][L] + '.html'
def lien(i): return './' if i == 0 else slug(i)
B = lambda: '../' if L else ''
LOGO = '<svg viewBox="0 0 132 40" fill="currentColor" aria-hidden="true"><path d="M0 0h14v28h21v12H0zM33 0h15.500l9.500 24.500L67.500 0H83L66.500 40h-17z"/><path fill-rule="evenodd" d="M96 0h24a12 12 0 0 1 12 12v16a12 12 0 0 1-12 12H96a12 12 0 0 1-12-12V12A12 12 0 0 1 96 0Zm5 12.500a3 3 0 0 0-3 3v9a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3v-9a3 3 0 0 0-3-3Z"/></svg>'
ln = lambda *x: ''.join(f'<span class="ln">{a}</span>' for a in x)
fl = '<i aria-hidden="true"></i>'

PROJ = lambda: [
 dict(k='pema', bg='#E9DCD1', tc='#0A0F24', d=4, m=4, n='Pema Skin', ty=_('Projet client', 'Client project'), p=_('Facialiste à Montréal. Un site doux, avec la carte des soins et la réservation en ligne.', 'Facialist in Montréal. A soft site, with the treatment menu and online booking.')),
 dict(k='broderie', bg='#25365A', tc='#fff', d=2, m=2, n='Point Levé', ty=_('Démonstration', 'Demo'), p=_('Le client écrit son nom et le voit brodé, fil par fil, avant de commander.', 'Customers type their name and see it stitched, thread by thread, before ordering.')),
 dict(k='velours', bg='#0D4A3A', tc='#fff', d=2, m=2, n='Capiton', ty=_('Démonstration', 'Demo'), p=_('Un velours qui s’enfonce sous le doigt et qui change de couleur.', 'Velvet that sinks under your finger and changes colour.')),
 dict(k='piscine', bg='#0B6C8C', tc='#fff', d=1, m=1, n='Azurel', ty=_('Démonstration', 'Demo'), p=_('De l’eau qui réagit à la main, avec de vraies vagues par-dessus le titre.', 'Water that answers your hand, with real waves over the title.')),
 dict(k='affutage', bg='#E4E8EB', tc='#0A0F24', d=2, m=2, n='Fil Net', ty=_('Démonstration', 'Demo'), p=_('On tranche le titre d’un geste. Le service est compris avant la première phrase.', 'Slash the title in one move. You get the service before the first sentence.')),
 dict(k='lutherie', bg='#79D9C8', tc='#0A0F24', d=1, m=1, n='Atelier Sillet', ty=_('Démonstration', 'Demo'), p=_('Une guitare qu’on gratte, puis qu’on accorde, avec le son.', 'A guitar you strum, then tune, with sound.'))]

def tete(i, titre, desc):
    base = B(); u = URL + ('en/' if L else '') + ('' if i == 0 else slug(i)); fr = URL + ('' if i == 0 else SL[i][0] + '.html'); en = URL + 'en/' + ('' if i == 0 else SL[i][1] + '.html')
    nav = ''.join(f'<a href="{lien(k)}"{" aria-current=page" if k == i else ""}>{n}</a>' for k, n in [(1, _('Réalisations', 'Work')), (2, 'Services'), (3, _('Qui on est', 'About'))])
    mob = ''.join(f'<a class="g" href="{lien(k)}">{n}</a>' for k, n in [(0, _('Accueil', 'Home')), (1, _('Réalisations', 'Work')), (2, 'Services'), (3, _('Qui on est', 'About')), (4, _('Soumission', 'Quote'))])
    autre = ('../' if L else 'en/') + ('' if i == 0 else SL[i][1 - L] + '.html')
    lg = f'<a class="lg" href="{autre}" lang="{_("en", "fr")}" hreflang="{_("en", "fr")}">{_("English", "Français")}</a>'
    return f'''<!DOCTYPE html>
<html lang="{_('fr-CA', 'en-CA')}" data-base="{base}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{titre}</title><meta name="description" content="{desc}"><meta name="theme-color" content="#ffffff"><meta name="robots" content="noindex">
<link rel="canonical" href="{u}"><link rel="alternate" hreflang="fr-CA" href="{fr}"><link rel="alternate" hreflang="en-CA" href="{en}">
<meta property="og:type" content="website"><meta property="og:site_name" content="LVO"><meta property="og:title" content="{titre}"><meta property="og:description" content="{desc}"><meta property="og:url" content="{u}"><meta property="og:image" content="{URL}img/partage{_('', '-en')}.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="{base}img/icone.svg" type="image/svg+xml"><link rel="preload" href="{base}fonts/archivo.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="{base}css/site.css?v={V}">
<script>try{{if(sessionStorage.getItem('lvo-rideau'))document.documentElement.classList.add('arrive');if(localStorage.getItem('lvo-calme')||/[?&]calme/.test(location.search))document.documentElement.classList.add('calme')}}catch(e){{}}</script></head>
<body><a class="saut" href="#contenu">{_('Aller au contenu', 'Skip to content')}</a>
<header class="top{" inv" if i != 5 else ""}"><div class="w"><a class="logo" href="{lien(0)}" aria-label="{_('LVO, accueil', 'LVO, home')}">{LOGO}</a><nav aria-label="{_('Principal', 'Main')}">{nav}</nav>{lg}<a class="b" href="{lien(4)}">{_('Demander une soumission', 'Get a quote')}</a><button class="mn" type="button" aria-label="{_('Ouvrir le menu', 'Open menu')}" aria-expanded="false"><span></span></button></div></header>
<div class="mo" role="dialog" aria-modal="true" aria-label="Menu"><button class="x" type="button">{_('Fermer', 'Close')}</button><div>{mob}</div><div class="pi"><a href="tel:{TEL}">{TELH}</a><a href="mailto:{MAIL}">{MAIL}</a>{lg.replace(' class="lg"', '')}</div></div>
<main id="contenu">'''

def pied(i, ec=True):
    base = B()
    return f'''</main>
<footer class="pied"><div class="w"><div class="g"><p>{_('Des sites web dessinés à Sherbrooke, pour tout le Québec.', 'Websites designed in Sherbrooke, for all of Québec.')}</p><div><a href="{lien(1)}">{_('Réalisations', 'Work')}</a><a href="{lien(2)}">Services</a><a href="{lien(3)}">{_('Qui on est', 'About')}</a><a href="{lien(4)}">{_('Soumission', 'Quote')}</a></div><div><a href="tel:{TEL}">{TELH}</a><a href="mailto:{MAIL}">{_('Nous écrire', 'Email us')}</a><a href="https://www.instagram.com/lvo.official12/" target="_blank" rel="noopener">Instagram</a></div></div>
<div class="bd"><span>© 2026 LVO Création Web S.E.N.C.</span><a href="{lien(5)}">{_('Confidentialité', 'Privacy')}</a><button class="cal" type="button"></button></div><div class="ge" aria-hidden="true">{LOGO}</div></div></footer>
<div class="pouce"><a class="b s" href="tel:{TEL}">{_('Appeler', 'Call')}</a><a class="b" href="{'#soumission' if i in (0, 4) else lien(4)}">{_('Ma maquette gratuite', 'My free mockup')}</a></div>
<button class="calp" type="button" hidden></button>
<div class="rid" aria-hidden="true">{LOGO}</div><div class="moi" aria-hidden="true"><svg viewBox="0 0 24 26"><path d="M2 2l19 9-8.500 2.600L8.600 22z" fill="#0A0F24" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg><b></b></div>
<dialog aria-label="{_('Aperçu du site', 'Site preview')}"><div class="bar"><p><b></b></p><button type="button">{_('Fermer', 'Close')}</button></div><iframe title="" src="about:blank"></iframe></dialog>
<script src="{base}vendor/gsap.min.js"></script><script src="{base}vendor/ScrollTrigger.min.js"></script><script src="{base}vendor/lenis.min.js"></script><script src="{base}js/apercu.js?v={V}"></script>{f'<script src="{base}js/mur.js?v={V}"></script>' if i in (0, 1) else ""}<script src="{base}js/app.js?v={V}"></script></body></html>'''

def atelier():
    return f'''<div class="ouv"><div class="fd" aria-hidden="true"></div><canvas class="mur" aria-hidden="true"></canvas>
<section class="hero"><div class="w"><h1 class="h1" data-now aria-label="{_('Dominez votre marché.', 'Own your market.')}">{_(ln('Dominez', 'votre', 'marché.'), ln('Own', 'your', 'market.'))}</h1>
<form class="ent"><label for="nom0">{_('Écrivez votre nom. Tous ces sites deviennent le vôtre.', 'Type your name. All these sites become yours.')}</label><div class="ch0"><input id="nom0" type="text" maxlength="28" autocomplete="organization" spellcheck="false" placeholder="{_('Votre entreprise', 'Your business')}"><button class="b" type="submit">{_('Voir mon site', 'See my site')}{fl}</button></div></form></div></section>
<section class="ate" id="atelier"><div class="w"><h2 class="h2">{_('<span class="ln">Changez tout.</span>', '<span class="ln">Change it all.</span>')}</h2>
<div class="at"><div class="a"><label class="chp" for="nom">{_('Nom de votre entreprise', 'Your business name')}</label><div class="nom"><input id="nom" type="text" maxlength="28" autocomplete="organization" spellcheck="false" placeholder="{_('Écrivez-le ici', 'Type it here')}"></div>
<div class="pu" id="met" role="group" aria-label="{_('Votre métier', 'Your trade')}"></div><div class="aut" hidden><label class="vh" for="autre">{_('Votre métier', 'Your trade')}</label><input id="autre" type="text" maxlength="40" placeholder="{_('Quel est votre métier?', 'What do you do?')}"></div></div>
<div class="f" data-cur="{_('Vous', 'You')}"><div class="cadre"><div class="bar"><p></p><button class="ps" type="button">{_('Arrêter', 'Pause')}</button><div class="sg" role="group" aria-label="{_('Écran', 'Screen')}"><button type="button" aria-pressed="true">{_('Ordinateur', 'Desktop')}</button><button type="button" aria-pressed="false">{_('Téléphone', 'Phone')}</button></div></div><div class="vue"><div class="pv" data-gros></div><button class="voir" type="button">{_('Parcourir l’aperçu', 'Browse the preview')}</button></div></div></div>
<div class="c"><div class="rg"><div><span class="chp">{_('Couleur', 'Colour')}</span><div class="co" id="col" role="group" aria-label="{_('Couleur', 'Colour')}"></div></div><div><span class="chp">Style</span><div class="pu" id="sty" role="group" aria-label="Style"></div></div><div class="lo"><input class="vh" type="file" id="logo" accept="image/png,image/jpeg,image/webp,image/svg+xml"><label for="logo">{_('Ajouter votre logo', 'Add your logo')}</label><small aria-live="polite">{_('Il reste dans votre navigateur.', 'It stays in your browser.')}</small></div></div>
<a class="b" href="#soumission">{_('Recevoir ma vraie maquette', 'Get my real mockup')}{fl}</a></div></div></div></section></div>'''

def ecrans():
    return f'''<section class="ec teint"><div class="col"><h2 class="h2">{_(ln('Un site.', 'Tous les écrans.'), ln('One site.', 'Every screen.'))}</h2><div class="sc" aria-hidden="true"><div class="po"><div class="cou"><div class="cx"><div class="pv" data-gros data-fixe="1120"></div></div></div><div class="bas"></div><div class="tl"><div class="cx"><div class="pv" data-fixe="350"></div></div></div></div></div></div></section>'''

def bande():
    A = _(['Restos', 'Salons', 'Paysagistes', 'Entrepreneurs'], ['Restaurants', 'Salons', 'Landscapers', 'Builders']); C = _(['Boutiques', 'Garages', 'Cliniques', 'Artisans'], ['Shops', 'Garages', 'Clinics', 'Makers'])
    I = ['resto1', 'beaute2', 'paysage1', 'reno1', 'resto2', 'beaute4', 'paysage3', 'reno3']
    rg = lambda X, k: ''.join(f'<span>{x}</span><img src="{B()}img/p/{I[(j + k) % 8]}.webp" alt="" loading="lazy">' for j, x in enumerate(X))
    return f'''<section class="bd2"><h2 class="vh">{_('Pour les entreprises d’ici', 'For local businesses')}</h2><div class="rg2" data-d="-1">{rg(A, 0) * 2}</div><div class="rg2" data-d="1">{rg(C, 4) * 2}</div></section>'''

def decla():
    return f'''<section class="blue dec"><div class="decp"><div class="col"><div class="w v2"><h2 class="h2">{_(ln('Le vôtre sera', 'dessiné', 'pour vous.'), ln('Yours will be', 'drawn', 'for you.'))}</h2><svg class="plume" viewBox="0 0 900 120" fill="none" aria-hidden="true"><path pathLength="1" d="M8 78C120 20 214 12 236 46s-60 62-44 24S330 6 420 30s20 74 0 52 90-70 190-58 96 60 40 58 60-54 240-44"/></svg></div>
<div class="gr" aria-hidden="true">{'<i></i>' * 15}</div><p class="h2 v1"><span class="ln">{_('Ça, c’était', 'That was')}</span><br><span class="ln">{_('un modèle.', 'a template.')}</span></p></div></div>
<div class="w"><ul class="tr"><li><b>{_('Maquette gratuite', 'Free mockup')}</b>{_('Vous voyez votre site avant de décider quoi que ce soit.', 'You see your site before deciding anything.')}</li><li><b>{_('Sans engagement', 'No commitment')}</b>{_('Elle ne vous plaît pas? Vous ne nous devez rien.', 'Don’t like it? You owe us nothing.')}</li><li><b>{_('Réponse en 24 heures', 'Reply within 24 hours')}</b>{_('De Sherbrooke, pour tout le Québec.', 'From Sherbrooke, for all of Québec.')}</li></ul></div></section>'''

def realisations(h=2):
    J = PROJ(); d = html.escape(json.dumps([{k: x[k] for k in ('k', 'bg', 'tc', 'd', 'm')} for x in J]), quote=True); a = ''
    for x in J:
        bt = f'<button class="b" type="button" data-site="{B()}../pema-skin/" data-titre="Pema Skin">{_("Parcourir le site", "Browse the site")}{fl}</button>' if x['k'] == 'pema' else f'<button class="b" type="button" data-demo="{x["k"]}">{_("Y toucher", "Try it")}{fl}</button>'
        a += f'<article><div class="sec"><img src="{B()}img/r/{x["k"]}-d1.webp" alt="" loading="lazy"><img src="{B()}img/r/{x["k"]}-m1.webp" alt="" loading="lazy"></div><span class="ty">{x["ty"]}</span><h3 class="h3">{x["n"]}</h3><p>{x["p"]}</p>{bt}</article>'
    return f'''<section class="re" id="realisations" style="--n:{len(J)}" data-p="{d}"><div class="col"><canvas aria-hidden="true"></canvas><div class="hd"><div class="w"><h2 class="h2">{_('Réalisations', 'Our work')}</h2></div></div><div class="fic"><div class="w">{a}</div></div><div class="som" role="group" aria-label="{_('Projets', 'Projects')}">{''.join(f'<button type="button" aria-label="{x["n"]}">{x["n"]}</button>' for x in J)}</div></div></section>'''

def essayez():
    K = [('broderie', _('Broderie', 'Embroidery')), ('piscine', _('Eau', 'Water')), ('velours', _('Velours', 'Velvet')), ('affutage', _('Coupe', 'Blade')), ('lutherie', _('Guitare', 'Guitar'))]
    return f'''<section class="es" id="essayez"><div class="w"><div class="te"><h2 class="h2">{_(ln('Touchez,', 'c’est fait pour ça.'), ln('Go on,', 'touch it.'))}</h2><p class="lead">{_('Cinq scènes que nous avons créées pour des métiers d’ici. Avec la souris ou le doigt.', 'Five scenes we built for local trades. Use your mouse or your finger.')}</p></div>
<div class="pu" role="group" aria-label="{_('Démonstrations', 'Demos')}">{''.join(f'<button type="button" data-k="{k}" aria-pressed="false">{n}</button>' for k, n in K)}</div><div class="fr"><img src="{B()}img/r/broderie-d1.webp" alt="" loading="lazy"></div></div></section>'''

def etapes():
    E = [(_('On s’appelle', 'We talk'), _('Vos services, vos clients, ce que vous aimez et ce que vous ne voulez surtout pas.', 'Your services, your customers, what you like and what you really don’t want.')),
         (_('Vous voyez la maquette', 'You see the mockup'), _('On vous la présente en direct. Vous commentez, on ajuste.', 'We present it live. You comment, we adjust.')),
         (_('On construit', 'We build'), _('Textes, photos, version téléphone, formulaires : on s’occupe de tout.', 'Copy, photos, phone version, forms: we handle it all.')),
         (_('Votre site est en ligne', 'Your site goes live'), _('Les demandes arrivent chez vous, et on reste là pour la suite.', 'Requests come to you, and we stay for what’s next.'))]
    N = [(0, _('Vous faites quoi, au juste?', 'What do you do, exactly?')), (1, _('Du bon café, et des déjeuners.', 'Good coffee, and breakfast.')), (0, _('Et vos clients, ils cherchent quoi?', 'And what do your customers look for?')), (1, _('Le menu, les heures, une table.', 'The menu, the hours, a table.'))]
    return f'''<section class="et"><div class="col"><div class="w"><div><h2 class="h2">{_(ln('Du premier appel', 'au premier client.'), ln('From first call', 'to first customer.'))}</h2><ol>{''.join(f'<li><h3>{a}</h3><p><span>{b}</span></p></li>' for a, b in E)}</ol></div>
<div class="fe" aria-hidden="true"><div class="pv fil" data-fixe="940"></div><div class="pv vrai" data-gros data-fixe="940"></div><i class="trait" style="position:absolute;top:0;bottom:0;width:4px;margin-left:-2px;background:var(--or);z-index:3;opacity:0"></i><div class="no">{''.join(f'<p class="{"r" if r else ""}">{x}</p>' for r, x in N)}</div><div class="avi" style="opacity:0"><svg viewBox="0 0 38 38" fill="currentColor"><rect width="38" height="38" rx="11"/><path d="M10 14l9 7 9-7M10 13h18v13H10z" fill="none" stroke="#fff" stroke-width="2.400" stroke-linejoin="round"/></svg><span><b>{_('Nouvelle demande', 'New request')}</b><span data-av></span></span></div></div></div></div></section>'''

SERV = lambda: [('creation', _('Création', 'New site'), _('Un site sur mesure, dessiné à partir de votre métier et de vos clients.', 'A custom site, drawn from your trade and your customers.')),
  ('refonte', _('Refonte', 'Redesign'), _('Votre vieux site repensé, sans perdre ce qui fonctionne déjà.', 'Your old site rethought, without losing what already works.')),
  ('google', _('Fiche Google', 'Google profile'), _('Vos heures, vos photos et vos avis à jour, là où les gens vous cherchent.', 'Your hours, photos and reviews up to date, where people look for you.')),
  ('suivi', _('Suivi', 'Follow-up'), _('Une photo à changer, une page à ajouter? Vous nous écrivez, on le fait.', 'A photo to swap, a page to add? Write to us, we do it.'))]
def scene(k):
    if k == 'creation': return '<div class="scn s1"><div class="pv" data-gros data-fixe="900"></div></div>'
    if k == 'refonte': return f'''<div class="scn s2"><div class="pv" data-gros data-fixe="900"></div><div class="vieux"><div class="vx"><h4>{_('Bienvenue sur notre site!!!', 'Welcome to our website!!!')}</h4><p><u>{_('Accueil', 'Home')}</u> | <u>{_('Nos services', 'Our services')}</u> | <u>{_('Contactez-nous', 'Contact us')}</u></p><hr><table><tr><td><img src="{B()}img/p/reno2.webp" alt="" loading="lazy"></td><td>{_('Notre site est en construction. Revenez nous voir bientôt! Pour information, téléphonez aux heures de bureau.', 'Our website is under construction. Come back soon! For information, call during office hours.')}<br><br><u>{_('Cliquez ici', 'Click here')}</u></td></tr></table><p>{_('Dernière mise à jour : 2009', 'Last updated: 2009')}</p></div></div><i class="lame"></i><input type="range" min="0" max="100" value="100" aria-label="{_('Comparer l’ancien et le nouveau site', 'Compare the old and new site')}"></div>'''
    if k == 'google': return f'''<div class="scn s3"><svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="800" height="600" fill="#E4EAF7"/><path d="M-20 430C160 380 210 520 400 470S640 330 830 390V620H-20Z" fill="#A9C6F2"/><path d="M470 30h210v150H470z" fill="#BFDDBF"/><g class="ru" stroke="#fff" stroke-width="20" fill="none"><path pathLength="1" d="M-20 130C200 90 420 190 830 120"/><path pathLength="1" d="M-20 300C220 260 440 330 830 260"/><path pathLength="1" d="M170 -20C150 180 230 300 180 620"/><path pathLength="1" d="M400 -20C420 160 380 320 430 620"/><path pathLength="1" d="M700 -20C660 200 720 360 690 620"/></g></svg><span class="epi"><svg viewBox="0 0 60 78" aria-hidden="true"><path d="M30 0a30 30 0 0 1 30 30c0 20-22 32-30 48C22 62 0 50 0 30A30 30 0 0 1 30 0Z" fill="#FF6A2B"/><circle cx="30" cy="30" r="11" fill="#fff"/></svg></span><div class="fig"><b data-nom="{_('Votre entreprise', 'Your business')}">{_('Votre entreprise', 'Your business')}</b><p><em>{_('Ouvert', 'Open')}</em> {_('jusqu’à 17 h', 'until 5 p.m.')}</p><div><img src="{B()}img/p/resto3.webp" alt="" loading="lazy"><img src="{B()}img/p/resto1.webp" alt="" loading="lazy"><img src="{B()}img/p/resto4.webp" alt="" loading="lazy"></div></div></div>'''
    return f'''<div class="scn s4"><div class="ban">{_('24 décembre : on ferme à 15 h', 'December 24: we close at 3 p.m.')}</div><div class="pv" data-gros data-fixe="900"></div><p class="bul a">{_('On ferme à 15 h le 24. Vous pouvez l’écrire sur le site?', 'We close at 3 on the 24th. Can you put it on the site?')}</p><p class="bul b2">{_('C’est fait.', 'Done.')}</p></div>'''
def services(h=2, X=None):
    q = 'h1' if h == 1 else 'h2'
    cartes = ''.join(f'<article class="kt k{j}" id="{k}"><div><h3 class="h2"><span class="ln">{n}</span></h3><p class="lead">{p}</p>{"<ul>" + "".join(f"<li>{x}</li>" for x in X[k]) + "</ul>" if X else ""}</div>{scene(k)}</article>' for j, (k, n, p) in enumerate(SERV()))
    tt = '' if h == 1 else f'<h2 class="h2">{_(ln("Ce qu’on fait", "pour vous."), ln("What we do", "for you."))}</h2>'
    return f'''<section class="sv4"><div class="w">{tt}{cartes}</div></section>'''

def duo(lk=True):
    return f'''<section class="blue qui"><div class="w"><{'h2' if lk else 'h1'} class="du" aria-label="{_('Zack et Elias', 'Zack and Elias')}"><span class="ln">Zack</span><span class="ln">Elias</span></{'h2' if lk else 'h1'}><div class="tx"><p>{_('Deux cousins de Sherbrooke. On fait tout à deux : le design, la construction du site et les réponses à vos questions.', 'Two cousins from Sherbrooke. We do everything together: the design, the build and the answers to your questions.')}</p><div>{f'<a class="b" href="{lien(3)}">{_("Faire connaissance", "Meet us")}{fl}</a>' if lk else f'<p>{_("La personne qui vous répond est celle qui fait votre site.", "The person who answers you is the one who builds your site.")}</p>'}</div></div></div></section>'''

def faq():
    Q = [(_('Combien de temps faut-il pour avoir un site?', 'How long does a website take?'), _('Ça dépend du nombre de pages et du moment où vous nous envoyez vos textes et vos photos. On vous donne une date avant de commencer.', 'It depends on the number of pages and on when you send us your text and photos. We give you a date before we start.')),
      (_('Comment se passent les étapes?', 'What are the steps?'), _('Un appel, une maquette, vos commentaires, puis la construction. Rien n’est mis en ligne sans votre accord.', 'A call, a mockup, your comments, then the build. Nothing goes live without your approval.')),
      (_('À qui appartient le nom de domaine?', 'Who owns the domain name?'), _('À vous. Si vous en avez déjà un, on l’utilise. Sinon, on vous aide à en choisir un.', 'You do. If you already have one, we use it. If not, we help you choose one.')),
      (_('Et l’hébergement?', 'What about hosting?'), _('On s’en occupe. Vous n’avez rien à installer ni à gérer.', 'We take care of it. There’s nothing for you to install or manage.')),
      (_('Est-ce que je peux faire changer des choses après?', 'Can I have things changed later?'), _('Oui. Écrivez-nous ce que vous voulez changer. On vous dit tout de suite si c’est compris ou s’il y a un prix.', 'Yes. Tell us what you want changed. We’ll say right away whether it’s included or has a price.')),
      (_('Combien ça coûte?', 'How much does it cost?'), _('Chaque projet a son prix. La soumission et la maquette sont gratuites, et le montant est clair avant qu’on commence.', 'Every project has its own price. The quote and the mockup are free, and the amount is clear before we start.'))]
    return f'''<section class="faq"><div class="w"><h2 class="h2">{_(ln('Vos questions,', 'nos réponses.'), ln('You ask,', 'we answer.'))}</h2><div>{''.join(f'<details name="q"{" open" if not n else ""}><summary>{q}</summary><p>{a}</p></details>' for n, (q, a) in enumerate(Q))}</div></div></section>'''

def form(h1=False):
    ch = lambda n, X, ty: '<div class="ch">' + ''.join(f'<label><input type="{ty}" name="{n}" value="{x}"><span>{x}</span></label>' for x in X) + '</div>'
    op = f' <small>{_("(facultatif)", "(optional)")}</small>'
    F = _(['Réservation', 'Boutique en ligne', 'Demande de soumission', 'Menu ou catalogue', 'Galerie de photos', 'Site bilingue', 'Je ne sais pas encore'], ['Booking', 'Online store', 'Quote request', 'Menu or catalogue', 'Photo gallery', 'Bilingual site', 'Not sure yet'])
    Q = _(['Dès que possible', 'D’ici un mois', 'D’ici trois mois', 'Rien ne presse'], ['As soon as possible', 'Within a month', 'Within three months', 'No rush'])
    U = _(['Moins de 1 000 $', '1 000 $ à 2 000 $', '2 000 $ à 5 000 $', '5 000 $ et plus'], ['Under $1,000', '$1,000 to $2,000', '$2,000 to $5,000', '$5,000 and up'])
    T = 'h1' if h1 else 'h2'
    return f'''<section class="blue so" id="soumission"{' style="padding-top:clamp(130px,14vw,210px)"' if h1 else ''}><div class="w"><div class="te"><{T} class="h2"><span class="ln">{_('La maquette de', 'The mockup for')}</span><span class="ln" style="color:#FFB48F" data-nom="{_('votre entreprise', 'your business')}">{_('votre entreprise', 'your business')}</span></{T}><p class="lead">{_('Dites-nous l’essentiel. On vous répond en 24 heures avec la suite. La soumission et la maquette sont gratuites, sans engagement.', 'Tell us the basics. We reply within 24 hours with what’s next. The quote and the mockup are free, with no commitment.')}</p></div>
<div class="g"><form class="fo" novalidate>
<div><label class="l" for="f-nom">{_('Votre nom', 'Your name')}</label><input id="f-nom" name="nom" autocomplete="name" aria-describedby="er-nom" required><p class="er" id="er-nom"></p></div>
<div><label class="l" for="f-ent">{_('Votre entreprise', 'Your company')}</label><input id="f-ent" name="entreprise" autocomplete="organization" maxlength="60"></div>
<div><label class="l" for="f-cou">{_('Courriel', 'Email')}</label><input id="f-cou" name="courriel" type="email" autocomplete="email" aria-describedby="er-courriel" required><p class="er" id="er-courriel"></p></div>
<div><label class="l" for="f-tel">{_('Téléphone', 'Phone')}{op}</label><input id="f-tel" name="telephone" type="tel" autocomplete="tel"></div>
<div class="p"><label class="l" for="f-pag">{_('Votre site, Facebook ou Instagram actuel', 'Your current site, Facebook or Instagram')}{op}</label><input id="f-pag" name="page" type="text" inputmode="url" autocapitalize="none"></div>
<fieldset class="p"><legend>{_('Ce que le site doit faire', 'What the site should do')}</legend>{ch('besoin', F, 'checkbox')}</fieldset>
<fieldset class="p"><legend>{_('Pour quand?', 'By when?')}</legend>{ch('quand', Q, 'radio')}</fieldset>
<fieldset class="p"><legend>{_('Votre budget', 'Your budget')}</legend>{ch('budget', U, 'radio')}</fieldset>
<div class="p"><label class="l" for="f-msg">{_('Autre chose à nous dire?', 'Anything else?')}{op}</label><textarea id="f-msg" name="message"></textarea></div>
<div class="p fin"><button class="b" type="submit">{_('Demander ma soumission', 'Request my quote')}{fl}</button><small>{_('Vos renseignements servent seulement à répondre à votre demande.', 'Your information is only used to answer your request.')} <a href="{lien(5)}">{_('Confidentialité', 'Privacy')}</a></small></div>
<div class="env" role="status"><h3 class="h3"></h3><p class="exp" style="margin-top:12px;font-size:18px"></p><pre></pre><div class="bs"><a class="b ml" href="#">{_('Ouvrir mon courriel', 'Open my email')}{fl}</a><button class="b s cp" type="button">{_('Copier le texte', 'Copy the text')}</button><button class="b s md" type="button">{_('Modifier', 'Edit')}</button></div></div></form>
<aside class="apv"><div class="tt" aria-hidden="true"><div class="cx"><div class="pv" data-fixe="350"></div></div></div><p><span id="resu"></span>{'' if h1 is False else ''}<br><a href="{'#atelier' if not h1 else lien(0)}">{_('Changer l’aperçu', 'Change the preview')}</a></p></aside></div></div></section>'''

def page(i, titre, desc, corps):
    s = tete(i, titre, desc) + corps + pied(i)
    # typographie : espaces insécables, dans le texte seulement (ni balises, ni scripts)
    def tx(m):
        x = m.group(0)
        if x.startswith('<'): return x
        return re.sub(r'(?<=\d) (?=\d{3})', '\u00a0', re.sub(r'(?<=\S) (?=[:»$])', '\u00a0', x))
    if not L: s = re.sub(r'<script[\s\S]*?</script>|<[^>]+>|[^<]+', tx, s)
    p = os.path.join(R, 'en' if L else '', slug(i)); os.makedirs(os.path.dirname(p), exist_ok=True); open(p, 'w', encoding='utf8').write(s)

def pghero(a, lead, c='', mur=False): return f'<section class="pg {c}">{"<canvas class=mur aria-hidden=true></canvas>" if mur else ""}<div class="w"><h1 class="h1" data-now>{a}</h1><p class="lead">{lead}</p></div></section>'
def appel(a): return f'<section class="blue app"><div class="w"><h2 class="h2">{a}</h2><a class="b" href="{lien(4)}">{_("Demander ma soumission", "Request my quote")}{fl}</a></div></section>'

def tout():
    page(0, _('LVO · Création de sites web à Sherbrooke', 'LVO · Web design in Sherbrooke'), _('Écrivez le nom de votre entreprise et voyez votre futur site apparaître. Sites web sur mesure, maquette gratuite et sans engagement.', 'Type your business name and see your future site appear. Custom websites, free mockup, no commitment.'),
         atelier() + ecrans() + bande() + decla() + realisations() + essayez() + etapes() + services() + duo() + faq() + form())
    page(1, _('Réalisations · LVO', 'Work · LVO'), _('Des sites web qui se touchent : projets de clients et démonstrations créés par LVO, à Sherbrooke.', 'Websites you can touch: client projects and demos made by LVO in Sherbrooke.'),
         pghero(_(ln('Des sites', 'qu’on retient.'), ln('Sites people', 'remember.')), _('Un vrai projet, puis cinq démonstrations que nous avons inventées pour montrer ce qui est possible.', 'One real project, then five demos we invented to show what’s possible.'), 'blue', True) + realisations() + essayez() + appel(_(ln('Et le vôtre,', 'il ferait quoi?'), ln('And yours,', 'what would it do?'))))
    D = [('creation', 0, _(ln('Création', 'de site'), ln('New', 'website')), _('On part de votre métier. Chaque site a son idée, ses couleurs et sa façon de bouger.', 'We start from your trade. Every site has its own idea, colours and way of moving.'), _(['Design sur mesure, jamais un modèle rempli', 'Textes écrits avec vous', 'Version téléphone pensée à part', 'Formulaire, réservation ou boutique selon vos besoins', 'Mise en ligne et nom de domaine'], ['Custom design, never a filled-in template', 'Copy written with you', 'Phone version designed on its own', 'Form, booking or store, as you need', 'Launch and domain name'])),
      ('refonte', 1, _(ln('Refonte'), ln('Redesign')), _('Votre site a vieilli, il est lent ou il ne vous ressemble plus. On garde le bon, on refait le reste.', 'Your site has aged, it’s slow or it no longer looks like you. We keep the good and redo the rest.'), _(['Tour complet de votre site actuel', 'Vos pages utiles conservées', 'Nouveau design, sur téléphone et ordinateur', 'Vos anciennes adresses redirigées'], ['Full review of your current site', 'Your useful pages kept', 'New design, on phone and desktop', 'Your old addresses redirected'])),
      ('google', 0, _(ln('Fiche Google'), ln('Google profile')), _('C’est souvent la première chose qu’on voit de vous. On la monte, puis on la garde vivante.', 'It’s often the first thing people see of you. We set it up, then keep it alive.'), _(['Mise en place complète de votre fiche', 'Publications chaque semaine', 'Photos et heures à jour', 'Suivi des avis', 'Un rapport par mois'], ['Full setup of your profile', 'Posts every week', 'Photos and hours up to date', 'Review follow-up', 'A report every month'])),
      ('suivi', 1, _(ln('Suivi'), ln('Follow-up')), _('Une entreprise change, son site aussi. Vous nous écrivez, on s’en occupe.', 'A business changes, and so does its site. Write to us, we handle it.'), _(['Photos et textes à changer', 'Nouvelles pages', 'Horaire des Fêtes et promotions', 'Une réponse en 24 heures'], ['Photos and text changes', 'New pages', 'Holiday hours and promotions', 'A reply within 24 hours']))]
    page(2, _('Services · LVO', 'Services · LVO'), _('Création de site, refonte, gestion de fiche Google et suivi pour les entreprises du Québec.', 'New websites, redesigns, Google profile management and follow-up for Québec businesses.'),
         pghero(_(ln('Votre site,', 'de A à Z.'), ln('Your site,', 'start to finish.')), _('Quatre façons de vous aider. Tout commence par une soumission gratuite.', 'Four ways to help. It all starts with a free quote.'), 'blue') + bande() + services(1, {x[0]: x[4] for x in D}) + etapes() + faq() + appel(_(ln('On regarde ça', 'ensemble?'), ln('Shall we take', 'a look?'))))
    G = [(_('On comprend avant de dessiner', 'We listen before we draw'), _('Le premier appel sert à écouter. On vous demande comment vos clients vous trouvent et ce qu’ils veulent savoir.', 'The first call is for listening. We ask how customers find you and what they want to know.')), (_('Vous voyez avant de payer', 'You see before you pay'), _('La maquette est gratuite. Vous décidez en regardant votre site, pas une promesse.', 'The mockup is free. You decide by looking at your site, not at a promise.')), (_('Pas deux sites pareils', 'No two sites alike'), _('Une idée tirée de votre métier, qui n’irait à personne d’autre.', 'One idea drawn from your trade that wouldn’t suit anyone else.')), (_('On reste après', 'We stay after'), _('Une fois en ligne, votre site continue de changer avec vous.', 'Once live, your site keeps changing with you.'))]
    page(3, _('Qui on est · LVO', 'About · LVO'), _('LVO, c’est Zack Pothier et Elias Bensemlali St-Laurent, deux cousins de Sherbrooke qui créent des sites web.', 'LVO is Zack Pothier and Elias Bensemlali St-Laurent, two cousins from Sherbrooke who build websites.'),
         duo(False).replace('class="blue qui"', 'class="blue qui" style="padding-top:clamp(150px,15vw,240px)"') + f'<section class="gd"><div class="w"><p class="lead" style="max-width:52ch;color:var(--ink)">{_("LVO, c’est Zack Pothier et Elias Bensemlali St-Laurent. L’entreprise est née à Sherbrooke en 2026 et travaille partout au Québec.", "LVO is Zack Pothier and Elias Bensemlali St-Laurent. The company was born in Sherbrooke in 2026 and works all over Québec.")}</p><div class="g">{"".join(f"<div><h2 class=h3>{a}</h2><p>{b}</p></div>" for a, b in G)}</div></div></section>' + appel(_(ln('On commence par', 'un appel?'), ln('Shall we start', 'with a call?'))))
    page(4, _('Soumission gratuite · LVO', 'Free quote · LVO'), _('Demandez une soumission et une maquette gratuites pour votre site web. Réponse en 24 heures.', 'Request a free quote and mockup for your website. Reply within 24 hours.'), form(True))
    C = _([('Qui est responsable', f'<p>LVO Création Web S.E.N.C., à Sherbrooke, exploite ce site. Zack Pothier, associé, est responsable de la protection des renseignements personnels. Écrivez à <a href="mailto:{MAIL}">{MAIL}</a> ou appelez au <a href="tel:{TEL}">{TELH}</a>.</p>'),
      ('Ce que nous recueillons', '<p>Seulement ce que vous écrivez dans le formulaire de soumission :</p><ul><li>votre nom et votre courriel, pour vous répondre;</li><li>si vous les donnez, votre entreprise, votre téléphone, votre page actuelle, vos besoins, votre échéancier, votre budget et votre message, pour préparer la soumission et la maquette.</li></ul>'),
      ('L’aperçu et votre logo', '<p>Le nom, les couleurs et le style que vous essayez sont gardés dans votre navigateur, et ils s’effacent quand vous fermez l’onglet. Votre logo n’est jamais envoyé.</p>'),
      ('Témoins et suivi', '<p>Ce site n’utilise pas de témoins publicitaires ni d’outil de mesure d’audience.</p>'),
      ('Qui y a accès', '<p>Zack Pothier et Elias Bensemlali St-Laurent. Nos fournisseurs de courriel et d’hébergement traitent aussi ces renseignements pour nous fournir leurs services, et ils peuvent les conserver à l’extérieur du Québec. Nous ne vendons pas vos renseignements.</p>'),
      ('Combien de temps', '<p>Le temps de répondre à votre demande et de faire le suivi du projet. Vous pouvez demander qu’on les supprime avant.</p>'),
      ('Vos droits', '<p>Vous pouvez demander à voir vos renseignements, à les corriger ou à les faire supprimer. Écrivez-nous. Vous pouvez aussi vous adresser à la Commission d’accès à l’information du Québec.</p>')],
     [('Who is responsible', f'<p>LVO Création Web S.E.N.C., in Sherbrooke, runs this site. Zack Pothier, partner, is responsible for the protection of personal information. Write to <a href="mailto:{MAIL}">{MAIL}</a> or call <a href="tel:{TEL}">{TELH}</a>.</p>'),
      ('What we collect', '<p>Only what you write in the quote form:</p><ul><li>your name and email, to reply to you;</li><li>if you provide them, your company, phone, current page, needs, timeline, budget and message, to prepare the quote and mockup.</li></ul>'),
      ('The preview and your logo', '<p>The name, colours and style you try are kept in your browser and are erased when you close the tab. Your logo is never sent.</p>'),
      ('Cookies and tracking', '<p>This site uses no advertising cookies and no analytics tool.</p>'),
      ('Who has access', '<p>Zack Pothier and Elias Bensemlali St-Laurent. Our email and hosting providers also process this information to provide their services, and may store it outside Québec. We do not sell your information.</p>'),
      ('For how long', '<p>As long as it takes to answer your request and follow up on the project. You can ask us to delete it sooner.</p>'),
      ('Your rights', '<p>You can ask to see, correct or delete your information. Write to us. You can also contact the Commission d’accès à l’information du Québec.</p>')])
    page(5, _('Confidentialité · LVO', 'Privacy · LVO'), _('Comment LVO utilise et protège vos renseignements personnels.', 'How LVO uses and protects your personal information.'),
         pghero(_(ln('Confidentialité'), ln('Privacy')), _('En vigueur le 25 décembre 2026.', 'In effect December 25, 2026.')) + '<section class="txt"><div class="w">' + ''.join(f'<h2>{a}</h2>{b}' for a, b in C) + '</div></section>')

for L in (0, 1): tout()
print('ok')
