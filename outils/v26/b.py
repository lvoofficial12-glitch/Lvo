import re,html,sys,glob,os
os.chdir('/home/claude/lvo/outils/v26');R='/home/claude/lvo/';PG=[]
FT=dict(Elite='special-elite-latin-400-normal',Arch='archivo-latin-wght-normal',Hank='hanken-grotesk-latin-wght-normal',Fig='figtree-latin-wght-normal',ISans='instrument-sans-latin-wght-normal',Fra='fraunces-latin-wght-normal',BigS='big-shoulders-display-latin-wght-normal',Cin='cinzel-latin-700-normal',Bod='bodoni-moda-latin-wght-normal',Syne='syne-latin-wght-normal',Mar='marcellus-latin-400-normal',Rok='rokkitt-latin-wght-normal',Bric='bricolage-grotesque-latin-wght-normal',Out='outfit-latin-wght-normal',Zil='zilla-slab-latin-700-normal',Play='playfair-display-latin-wght-normal',Red='red-hat-display-latin-wght-normal',Jost='jost-latin-wght-normal',Prata='prata-latin-400-normal',Kro='krona-one-latin-400-normal')
aj=lambda n:f'<button type="button" class="aj" aria-pressed="false" data-n="{html.escape(n)}">Ajouter</button>'
def LI(t,s,L,c='',g=''): return f'<section class="w {c}" id="services"><h2>{t}</h2><p class="su">{s}</p><div class="li {g}">'+''.join(f'<article><h3>{a}</h3><p>{b}</p>{aj(a)}</article>' for a,b in L)+'</div></section>'
def ET(t,s,L,c=''): return f'<section class="w {c}" id="etapes"><h2>{t}</h2><p class="su">{s}</p><ol class="et">'+''.join(f'<li style="--i:{i}"><h3>{a}</h3><p>{b}</p></li>' for i,(a,b) in enumerate(L))+'</ol></section>'
def FQ(L,t='Questions',c=''): return f'<section class="w {c}" id="questions"><div class="fq"><h2>{t}</h2><div>'+''.join(f'<details><summary>{a}</summary><p>{b}</p></details>' for a,b in L)+'</div></div></section>'
def OP(c,L,on=0,lab=''): return f'<div class="op {c}" role="group" aria-label="{lab}">'+''.join((f'<button type="button" style="--c:{x[1]}" aria-label="{x[0]}" title="{x[0]}" ' if isinstance(x,tuple) else '<button type="button" ')+f'aria-pressed="{"true" if i==on else "false"}">'+('' if isinstance(x,tuple) else x)+'</button>' for i,x in enumerate(L))+'</div>'
def IM(src,alt,t,tx,inv=0,c='',cap=''): return f'<section class="imt {"inv" if inv else ""} {c}"><figure><img src="{src}" alt="{alt}" loading="lazy">{"<figcaption>"+cap+"</figcaption>" if cap else ""}</figure><div><h2>{t}</h2>{"".join(f"<p>{x}</p>" for x in tx.split("|"))}</div></section>'
AM='Photo d’ambiance'
def TA(t,s,L,c='',id='services'): return f'<section class="w {c}" id="{id}"><h2>{t}</h2><p class="su">{s}</p><dl class="ta">'+''.join(f'<div><dt>{a}</dt><dd>{b}</dd></div>' for a,b in L)+'</dl></section>'
def DI(cl,t,s,L,c='',id='choix'): return f'<section class="w {c} {cl}" id="{id}"><div class="di"><div><h2>{t}</h2><p class="su">{s}</p>'+OP('',L,0,t)+'</div><div class="re" aria-live="polite"><h3></h3><p></p></div></div></section>'
RG=lambda a,b,v,l,st=1:f'<input type="range" min="{a}" max="{b}" value="{v}" step="{st}" aria-label="{l}">'
HR=lambda alt,t,p,pa:f'<canvas role="img" aria-label="{alt}"></canvas><div class="c"><div><h1>{t}</h1><p>{p}</p></div><div class="pa">{pa}</div></div>'
def nb(s): return re.sub(r'(?<=[\w»’%)]) :(?=[ <])','\u00a0:',s).replace('« ','«\u00a0').replace(' »','\u00a0»')
def page(P):
    t='+1'+re.sub(r'\D','',P['tel']);ff=''.join(f"@font-face{{font-family:{k};src:url(../m100/fonts/{FT[k]}.woff2) format('woff2');font-weight:100 900;font-display:swap}}" for k in dict.fromkeys((P['df'],P['bf'])))
    v=dict(P['v']);v.setdefault('r','6px');css=':root{--df:'+P['df']+',serif;--bf:'+P['bf']+',system-ui,sans-serif;'+''.join(f'--{k}:{x};' for k,x in v.items())+'}'
    nav=''.join(f'<a href="#{a}">{b}</a>' for a,b in P.get('nav',[('services','Services'),('questions','Questions')]))
    u=f'https://lvoofficial12-glitch.github.io/Lvo/{P["slug"]}/'
    ico="data:image/svg+xml,"+f"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='6' fill='{v['ac']}'/><text x='16' y='23' font-family='Arial' font-weight='700' font-size='19' text-anchor='middle' fill='{v['on']}'>{P['ini']}</text></svg>".replace('#','%23').replace('<','%3C').replace('>','%3E')
    f=f'<section class="w dm" id="demande"><div><h2>{P["ft"]}</h2><div class="co2"><p>{P["adr"]}</p><p><a href="tel:{t}">{P["tel"]}</a><br><a href="mailto:{P["mail"]}">{P["mail"]}</a></p>{P.get("fx","")}</div></div><div class="bon"><header><span>{P["doc"]}</span><span>{P["nom"]}</span></header><form novalidate><label>Votre nom<input name="n" autocomplete="name"></label><label>Téléphone ou courriel<input name="t"></label><label>{P.get("fm","Votre demande")}<textarea name="m" rows="5"></textarea></label><p class="er" role="alert"></p><button class="bt">{P["cta"]}</button></form><div class="ok" tabindex="-1" role="status" hidden></div></div></section>'
    h=f'''<!DOCTYPE html><html lang="fr-CA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>{P["nom"]} · {P["met"]}</title><meta name="description" content="{P["desc"]}"><meta property="og:title" content="{P["nom"]} · {P["met"]}"><meta property="og:description" content="{P["desc"]}"><meta property="og:image" content="{u}partage.jpg"><meta name="twitter:card" content="summary_large_image"><link rel="icon" href="{ico}"><style>{ff}{css}</style><link rel="stylesheet" href="../m130/l.css"><style>.h{{background:#222 url(fixe.jpg) 60% 50%/cover}}{P.get("css","")}</style></head><body>
<header class="bar"><b>{P["nom"]}<small>Maquette par LVO</small></b>{nav}<a class="tel" href="tel:{t}">{P["tel"]}</a></header>{nb('<section class="h">'+P["hero"]+'</section>'+''.join(P["b"])+f)}
<footer>{P["nom"]}, {P["ville"]}. Maquette par LVO : un aperçu, pas le résultat final. Services et textes à confirmer avec l’entreprise. LVO Création Web, 515, chemin Duplessis, Sherbrooke. <a href="mailto:lvo.official12@gmail.com">lvo.official12@gmail.com</a></footer>
<nav class="mob" aria-label="Actions rapides"><a href="tel:{t}">Appeler</a><a href="#demande">{P.get("cm",P["cta"])}</a></nav><script src="../m130/l.js"></script><script>{P["js"]}
L.init({P["pat"]!r})</script></body></html>'''
    os.makedirs(R+P['slug'],exist_ok=True);open(R+P['slug']+'/index.html','w').write(h)
for f in sorted(glob.glob('s*.py')): exec(open(f).read())
PH={}
exec(open('ph.py').read())
for P in PG:
    if P['slug'] in PH: k,x=PH[P['slug']];P['b'].insert(k,x)
    if len(sys.argv)<2 or P['slug'] in sys.argv[1:]: page(P)
print(len(PG),*[P['slug'] for P in PG])
