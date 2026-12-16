# Générateur des maquettes construction (gabarit m30 v2), lot Instagram du 16 déc. 2026
import html, json, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
E = html.escape

def svg(p):
    return f'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{p}</svg>'

I = {
 'phone': '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2"/>',
 'arrow': '<path d="M5 12h14M13 6l6 6-6 6"/>',
 'hat': '<path d="M3 17h18"/><path d="M5 17a7 7 0 0 1 14 0"/><path d="M10 10V6h4v4"/><path d="M3 17v2h18v-2"/>',
 'shield': '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
 'pin': '<path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
 'ig': '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8"/>',
 'mail': '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
 'house': '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',
 'roof': '<path d="M2 12 12 4l10 8"/><path d="M5 10v10h14V10"/><path d="M9 14h6"/>',
 'bolt': '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
 'leaf': '<path d="M5 21c0-9 6-15 15-16-1 9-7 15-15 16z"/><path d="M5 21 14 12"/>',
 'layers': '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
 'saw': '<path d="M3 17 17 3l4 4L7 21z"/><path d="m7 13 2 2M10 10l2 2M13 7l2 2"/>',
 'grid': '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 10h18"/><path d="M7 6.5h2M7 14v3"/>',
 'snow': '<path d="M12 2v20M4 6l16 12M20 6 4 18"/>',
 'drop': '<path d="M12 3s7 7 7 12a7 7 0 0 1-14 0c0-5 7-12 7-12z"/>',
 'tool': '<path d="M14 7a4 4 0 0 1 5-5l-3 3 2 2 3-3a4 4 0 0 1-5 5L8 17a2 2 0 1 1-3-3z"/>',
 'sun': '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/>',
}
S = lambda k: svg(I[k])

def chars(line_words, em_idx=()):
    out = []
    for wi, w in enumerate(line_words):
        cs = ''.join(f'<span class="ch{" pn" if c in ",.!?" else ""}">{E(c)}</span>' for c in w)
        wd = f'<span class="wd">{cs}</span>'
        out.append(f'<em>{wd}</em>' if wi in em_idx else wd)
    return ' '.join(out)

def h1(lines):
    L = max(len(' '.join(w for w, _ in l)) for l in lines)
    parts = []
    for l in lines:
        words = [w for w, _ in l]; em = {i for i, (_, e) in enumerate(l) if e}
        parts.append(f'<span class="ln"><span>{chars(words, em)}</span></span>')
    return f'<h1 style="--L:{L}">' + ' '.join(parts) + '</h1>'

def words(t):
    return ' '.join(f'<span class="w">{E(w)}</span>' for w in t.split())

def page(b):
    name, city, region = b['name'], b['city'], b['region']
    act = b['activity']
    mono = b['mono']; ig = b['ig']
    igurl = f'https://ig.me/m/{ig}'
    tel = b.get('tel'); telh = 'tel:+1' + re.sub(r'\D', '', tel) if tel else None
    vid = b['vid']
    where = f'{act} · {city}' if city else act
    title = f'{name} · {act}' + (f' à {city}' if city else '')
    desc = f'{name} : {act.lower()}' + (f' à {city} et dans les environs' if city else '') + '. Demandez une soumission.'
    call_btn = (f'<a class="btn btn-ac" href="{telh}">{S("phone")}Appeler</a>' if tel else f'<a class="btn btn-ac" href="{igurl}">{S("ig")}Écrire</a>')
    ghost = (f'<a class="btn btn-ghost" href="{telh}">{S("phone")}{E(tel)}</a>' if tel else f'<a class="btn btn-ghost" href="{igurl}">{S("ig")}@{E(ig)}</a>')
    card = ''.join(f'<div>{S(k)}{E(t)}</div>' for k, t in b['card'])
    chips = ''.join(f'<span class="chip">{S(k)}{E(t)}</span>' for k, t in b['chips'])
    mq = ''.join(f'<span>{E(x)}</span>' for x in b['marquee'] * 2)
    track = ''.join(
        f'<article class="scard"><div class="scard-pic"><img src="../m30/img/{img}" alt="" loading="lazy"><span class="scard-n">{i+1:02d}</span></div>'
        f'<div class="scard-b"><div class="ico">{S(ic)}</div><h3>{E(t)}</h3><p>{E(d)}</p></div></article>'
        for i, (t, d, img, ic) in enumerate(b['services']))
    steps = ''.join(f'<div class="step"><i>{i+1:02d}</i><h3>{E(t)}</h3><p>{E(d)}</p></div>' for i, (t, d) in enumerate(b['steps']))
    gal = ''.join(f'<button type="button" aria-label="Agrandir : {E(c)}"><img src="../m30/img/{img}" alt="{E(c)}" loading="lazy"><figcaption>{E(c)}</figcaption></button>' for img, c in b['gallery'])
    towns = ''.join(f'<span{" class=\"main\"" if i == 0 else ""}>{E(t)}</span>' for i, t in enumerate(b['towns']))
    facts = ''.join(f'<div class="fact"><span class="ico">{S(k)}</span><div><b>{E(t)}</b><span>{E(d)}</span></div></div>' for k, t, d in b['facts'])
    faq = ''.join(
        f'<div class="qa{" open" if i == 0 else ""}"><button type="button" aria-expanded="{"true" if i == 0 else "false"}">{E(q)}<i aria-hidden="true"></i></button><div class="qa-a"><div><p>{E(a)}</p></div></div></div>'
        for i, (q, a) in enumerate(b['faq']))
    opts = ''.join(f'<option>{E(t)}</option>' for t, *_ in b['services']) + '<option>Autre projet</option>'
    contact = (f'<a href="{telh}"><i>{S("phone")}</i>{E(tel)}</a>' if tel else '') + \
              f'<a href="{igurl}"><i>{S("ig")}</i>@{E(ig)}</a>' + \
              f'<div><i>{S("pin")}</i>{E(b["zone_line"])}</div>'
    ftr_contact = (f'<li><a href="{telh}">{E(tel)}</a></li>' if tel else '') + f'<li><a href="{igurl}">@{E(ig)}</a></li><li>{E(b["zone_line"])}</li>'
    svc_list = ''.join(f'<li><a href="#services">{E(t)}</a></li>' for t, *_ in b['services'][:5])
    ac = b['ac']
    big2 = city or region
    B3 = b.get('b3', {})
    b3steps = ''.join(f'<div class="b3-step"><b><i>0{i+1}</i>{E(t)}</b><span>{E(dd)}</span></div>' for i, (t, dd) in enumerate(B3.get('steps', b['steps'])))
    b3 = f'''<section class="b3" data-fx3d="build" data-model="{B3.get('model','house')}"><div class="b3-in"><div><span class="b3-k">{E(B3.get('k','Votre projet, étape par étape'))}</span><h2>{B3.get('h','On bâtit <em>pièce par pièce</em>')}</h2><div class="b3-steps">{b3steps}</div><div class="b3-bar"><i></i></div></div><div class="b3-stage"><span class="b3-hint">Défilez · bougez la souris</span></div></div></section>'''
    ba = ''
    if b.get('ba'):
        A, Bf = b['ba']
        ba = f'''<section class="light" style="padding:clamp(80px,10vw,130px) 0"><div class="wrap"><span class="eyebrow">Glissez pour comparer</span><h2 class="h2" style="margin-top:14px">Du plan <em>au fini</em></h2><div class="ba"><img src="../m30/img/{A}" alt="Plan"><img class="ba-top" src="../m30/img/{Bf}" alt="Fini"><span class="ba-l" style="left:16px">Plan</span><span class="ba-l" style="right:16px">Fini</span><span class="ba-h"></span><input type="range" min="0" max="100" value="12" aria-label="Comparer avant et après"></div><p style="margin-top:14px;font-size:14px;opacity:.7">Photos d’exemple : elles seront remplacées par vos vrais projets.</p></div></section>'''
    return f'''<!DOCTYPE html>
<html lang="fr-CA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{E(title)}</title>
<meta name="description" content="{E(desc)}">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#0e0f12">
<meta property="og:title" content="{E(title)}">
<meta property="og:description" content="{E(desc)}">
<meta property="og:image" content="https://lvoofficial12-glitch.github.io/Lvo/m30/vid/{vid}.jpg">
<link rel="preload" href="../m30/fonts/archivo.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="../m30/v2.css"><link rel="stylesheet" href="../m60/fx.css">
<style>:root{{--ac:{ac[0]};--ac-ink:{ac[1]};--ac-soft:{ac[2]};--ac-hi:{ac[3]}}}</style>
<script>document.documentElement.classList.add('js')</script>
</head>
<body>
<a class="skip" href="#services">Aller au contenu</a>
<div class="pre" aria-hidden="true"><div class="pre-in"><span class="mono">{E(mono)}</span><div class="pre-bar"><i></i></div><span class="pre-n">0 %</span></div></div>
<div class="cur" aria-hidden="true"><span></span></div>
<div class="prog" aria-hidden="true"></div>
<header class="hdr">
  <div class="wrap">
    <a class="logo" href="#top"><span class="mono">{E(mono)}</span><span class="logo-t">{E(name)}<small>{E(where)}</small></span></a>
    <nav class="nav" aria-label="Menu principal"><a href="#services">Services</a><a href="#approche">Approche</a><a href="#realisations">Réalisations</a><a href="#secteur">Secteur</a>{call_btn}</nav>
    <button class="burger" type="button" aria-label="Menu" aria-expanded="false"><span></span></button>
  </div>
</header>
<main>
<section class="hero" id="top">
  <div class="hero-media"><video data-d="../m30/vid/{vid}.mp4" data-m="../m30/vid/{vid}-m.mp4" poster="../m30/vid/{vid}.jpg" autoplay muted loop playsinline preload="auto" aria-hidden="true"></video></div>
  <div class="wrap hero-in">
    <span class="eyebrow">{E(where)}</span>
    {h1(b['h1'])}
    <div class="hero-row">
      <div><p class="lead">{E(b['lead'])}</p><div class="cta-row"><a class="btn btn-ac" href="#soumission">Demander une soumission {S("arrow")}</a>{ghost}</div></div>
      <div class="hero-card">{card}</div>
    </div>
  </div>
  <div class="cue" aria-hidden="true">Défiler<i></i></div>
</section>
<div class="mq" aria-hidden="true"><div class="mq-in">{mq}</div></div>

<section class="light man">
  <div class="wrap">
    <span class="eyebrow">{E(name)}</span>
    <p style="margin-top:28px">{words(b['manifest'])}</p>
    <div class="man-foot"><div class="chips">{chips}</div><a class="btn btn-ghost" href="#soumission">Parlons de votre projet {S("arrow")}</a></div>
  </div>
</section>

<section class="svc" id="services">
  <div class="wrap svc-head">
    <div class="rv-lines"><span class="eyebrow">Services</span><h2><span class="ln"><span>{E(b['svc_h'][0])}</span></span> <span class="ln"><span>{E(b['svc_h'][1])}</span></span></h2></div>
    <p class="rv">{E(b['svc_p'])}</p>
  </div>
  <div class="track">{track}</div>
  <div class="svc-progress" aria-hidden="true"><i></i></div>
</section>

{b3}
{ba}
<section class="light proc" id="approche">
  <div class="wrap proc-grid">
    <div class="proc-side">
      <span class="eyebrow">Notre approche</span>
      <h2 class="rv-lines"><span class="ln"><span>{E(b['proc_h'][0])}</span></span> <span class="ln"><span>{E(b['proc_h'][1])}</span></span></h2>
      <p class="rv">{E(b['proc_p'])}</p>
      <div class="proc-pic rv"><img src="../m30/img/{b['proc_img']}" alt="" loading="lazy"><div class="badge"><span class="mono">{E(mono)}</span><div><b>{E(b['badge'][0])}</b><span>{E(b['badge'][1])}</span></div></div></div>
    </div>
    <div class="steps"><span class="bar"></span>{steps}</div>
  </div>
</section>

<section class="gal-s" id="realisations">
  <div class="wrap">
    <div class="gal-head"><div class="rv-lines"><span class="eyebrow">Réalisations</span><h2><span class="ln"><span>Le genre de projets</span></span> <span class="ln"><span>qu'on réalise</span></span></h2></div><p class="rv">Appuyez sur une photo pour l'agrandir.</p></div>
    <div class="gal">{gal}</div>
    <p class="note">Photos d'illustration pour la maquette : elles seront remplacées par vos propres projets, comme ceux de votre Instagram.</p>
  </div>
</section>

<section class="light zone" id="secteur">
  <div class="zone-big" aria-hidden="true">{E(big2)} · {E(big2)} · {E(big2)}</div>
  <div class="wrap zone-grid">
    <div><span class="eyebrow">Secteur desservi</span><h2 class="rv">{E(b['zone_h'])}</h2><p class="rv">{E(b['zone_p'])}</p><div class="towns">{towns}</div></div>
    <div class="facts rv">{facts}</div>
  </div>
</section>

<section class="light faq" id="questions">
  <div class="wrap faq-grid">
    <div class="faq-side"><span class="eyebrow">Questions fréquentes</span><h2 class="rv-lines"><span class="ln"><span>Avant de</span></span> <span class="ln"><span>commencer</span></span></h2><p class="rv">Les réponses aux questions qu'on nous pose le plus souvent. Pour le reste, écrivez-nous.</p></div>
    <div class="faq-list">{faq}</div>
  </div>
</section>

<section class="cta" id="soumission">
  <div class="cta-media"><video data-d="../m30/vid/{vid}.mp4" data-m="../m30/vid/{vid}-m.mp4" poster="../m30/vid/{vid}.jpg" data-lazy="1" autoplay muted loop playsinline preload="none" aria-hidden="true"></video></div>
  <div class="wrap cta-grid">
    <div>
      <span class="eyebrow">Soumission</span>
      <h2 class="rv-lines"><span class="ln"><span>Parlons de</span></span> <span class="ln"><span>votre <em>projet</em>.</span></span></h2>
      <p class="lead rv">Quelques détails suffisent. On vous revient rapidement.</p>
      <div class="contact rv">{contact}</div>
    </div>
    <form class="rv" novalidate>
      <h3>Demande de soumission</h3>
      <div class="f"><label for="n">Nom</label><input id="n" name="nom" autocomplete="name" placeholder="Votre nom"></div>
      <div class="f"><label for="t">Téléphone</label><input id="t" name="tel" type="tel" autocomplete="tel" placeholder="819 555-0000"></div>
      <div class="f full"><label for="c">Courriel</label><input id="c" name="courriel" type="email" autocomplete="email" placeholder="vous@exemple.com"></div>
      <div class="f full"><label for="p">Type de projet</label><select id="p" name="projet">{opts}</select></div>
      <div class="f full"><label for="m">Votre projet</label><textarea id="m" name="message" placeholder="Décrivez les travaux, la ville et le moment souhaité."></textarea></div>
      <button class="btn btn-ac" type="submit">Envoyer ma demande {S("arrow")}</button>
      <p class="ok" role="status">Merci! Dans le vrai site, votre demande serait envoyée directement à {E(name)}. Ici, c'est une maquette : rien n'a été envoyé.</p>
    </form>
  </div>
</section>
</main>
<footer class="ftr">
  <div class="wrap">
    <div class="ftr-big">{E(name)}<br><em>{E(big2)}</em></div>
    <div class="ftr-grid">
      <div><a class="logo" href="#top"><span class="mono">{E(mono)}</span><span class="logo-t">{E(name)}<small>{E(where)}</small></span></a><p style="margin-top:18px;max-width:38ch">{E(b['ftr_p'])}</p></div>
      <div><h4>Services</h4><ul>{svc_list}</ul></div>
      <div><h4>Contact</h4><ul>{ftr_contact}</ul></div>
    </div>
    <div class="ftr-bot"><span>© <span id="yr">2026</span> {E(name)}</span><span>Site conçu par LVO, Sherbrooke</span></div>
  </div>
</footer>
<div class="demo" role="note"><i></i><span>Maquette préparée par <b>LVO</b> · aperçu, pas le résultat final</span><button type="button" aria-label="Fermer">×</button></div>
<div class="mbar">{(f'<a class="btn btn-ghost" href="{telh}">{S("phone")}Appeler</a>' if tel else f'<a class="btn btn-ghost" href="{igurl}">{S("ig")}Écrire</a>')}<a class="btn btn-ac" href="#soumission">Soumission</a></div>
<div class="lb" role="dialog" aria-modal="true" aria-label="Photo agrandie"><button type="button" aria-label="Fermer">×</button><img src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" alt=""></div>
<script src="../m30/vendor/gsap.min.js"></script>
<script src="../m30/vendor/ScrollTrigger.min.js"></script>
<script src="../m30/vendor/lenis.min.js"></script>
<script src="../m30/v2.js"></script>
<script src="../m60/three.min.js"></script><script src="../m60/fx3d.js"></script><script src="../m60/fx2.js"></script>
</body>
</html>
'''

if __name__ == '__main__':
    data = json.load(open(os.path.join(os.path.dirname(__file__), 'construction.json'), encoding='utf-8'))
    for b in data:
        d = os.path.join(ROOT, b['slug']); os.makedirs(d, exist_ok=True)
        open(os.path.join(d, 'index.html'), 'w', encoding='utf-8').write(page(b))
        print('ok', b['slug'])
