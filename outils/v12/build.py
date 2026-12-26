import json,re,os,sys,html,glob
R='/home/claude/lvo/';SZ={}
sys.path.insert(0,'.')
FF={'Gloock':('gloock-latin-400-normal','400'),'BigS':('big-shoulders-display-latin-wght-normal','100 900'),'Syne':('syne-latin-wght-normal','400 800'),'News':('newsreader-latin-wght-normal','200 800'),'Unb':('unbounded-latin-wght-normal','200 900'),'Young':('young-serif-latin-400-normal','400'),'Oswald':('oswald-latin-700-normal','700'),'Fam':('familjen-grotesk-latin-wght-normal','400 700'),'Epi':('epilogue-latin-wght-normal','100 900'),'DMS':('dm-serif-display-latin-400-normal','400'),'Kal':('kalnia-latin-wght-normal','100 700'),'SpaceG':('space-grotesk-latin-wght-normal','300 700'),'Outfit':('outfit-latin-wght-normal','100 900'),'ISerif':('instrument-serif-latin-400-normal','400'),'Arch':('archivo-latin-wght-normal','100 900'),'Rok':('rokkitt-latin-wght-normal','100 900'),'Bowl':('bowlby-one-latin-400-normal','400'),'Zilla':('zilla-slab-latin-700-normal','700'),'Mar':('marcellus-latin-400-normal','400'),'Lit':('literata-latin-wght-normal','200 900'),
'Fig':('figtree-latin-wght-normal','300 900'),'ISans':('instrument-sans-latin-wght-normal','400 700'),'Hank':('hanken-grotesk-latin-wght-normal','100 900'),'Red':('red-hat-display-latin-wght-normal','300 900'),'Man':('manrope-latin-wght-normal','200 800'),'Jost':('jost-latin-wght-normal','100 900')}
def im(i,alt='',cls='fit',sz='50vw',eager=0,ex=''):
    i=str(i)
    if i not in SZ:
        from PIL import Image
        SZ[i]=Image.open(R+f'm120/img/{i}.webp').size
    w,h=SZ[i]
    return f'<img class="{cls}" src="../m120/img/{i}-s.webp" srcset="../m120/img/{i}-s.webp 900w, ../m120/img/{i}.webp {w}w" sizes="{sz}" width="{w}" height="{h}" alt="{html.escape(alt)}" {"fetchpriority=high" if eager else "loading=lazy"} decoding="async" {ex}>'
bgi=lambda i,alt='',e=0,ex='':im(i,alt,'bg','100vw',e,ex)
def sec(cls,inner,th='',id='',w=1): return f'<section class="s {cls} {th}"{f" id={id}" if id else ""}>'+(f'<div class="w">{inner}</div>' if w else inner)+'</section>'
def hd(t,p='',x=0): return f'<div class="hd {"x" if x else ""}"><h2>{t}</h2>{f"<p>{p}</p>" if p else ""}</div>'
ad=lambda n:f'<button type="button" class="ad" data-s="{html.escape(n)}">Ajouter</button>'
# services : liste (titre, texte, photo)
def S1(t,p,L,th='',x=1): return sec('',hd(t,p,x)+'<ul class="s1">'+''.join(f'<li>{im(i,"","pk","30vw")}<h3>{a}</h3><p class="mut">{b}</p>{ad(a)}</li>' for a,b,i in L)+'</ul>',th,'services')
def S2(t,p,L,th=''): return sec('',hd(t,p)+'<div class="s2"><div class="ph">'+''.join(im(i,a) for a,b,i in L)+'</div><div>'+''.join(f'<div class="it">{im(i,a,"","100vw")}<h3>{a}</h3><p>{b}</p>{ad(a)}</div>' for a,b,i in L)+'</div></div>',th,'services')
def S3(t,p,L,th='',x=0): return sec('',hd(t,p,x)+'<div class="s3">'+''.join(f'<article><div class="ph">{im(i,a,"","60vw")}</div><div class="tx"><h3>{a}</h3><p>{b}</p>{ad(a)}</div></article>' for a,b,i in L)+'</div>',th,'services')
def S4(t,p,L,th='',x=1): return sec('',hd(t,p,x)+f'<div class="s4" style="--n:{len(L)}">'+''.join(f'<article>{f"<div class=ph>{im(i,a)}</div>" if i else ""}<h3>{a}</h3><p>{b}</p>{ad(a)}</article>' for a,b,i in L)+'</div>',th,'services')
def S5(t,p,L,th=''): return sec('s5','<div class="w">'+hd(t,p)+'</div><div class="rl">'+''.join(f'<article><div class="ph">{im(i,a)}</div><h3>{a}</h3><p>{b}</p>{ad(a)}</article>' for a,b,i in L)+'</div>',th,'services',0)
def S6(t,p,L,th='',x=1): return sec('',hd(t,p,x)+'<div class="s6">'+''.join(f'<article>{bgi(i,a)}<h3>{a}</h3><p>{b}</p>{ad(a)}</article>' for a,b,i in L)+'</div>',th,'services')
def M1(p,th=''): return sec('m1',f'<p>{p}</p>',th)
def M2(i,t,p): return f'<section class="s m2">{bgi(i)}<div class="w"><h2>{t}</h2><p class="q">{p}</p></div></section>'
def M3(i,t,p,th='',r=0): return sec('m3'+(' r' if r else ''),f'<div class="ph">{im(i)}</div><div class="tx"><h2>{t}</h2>'+''.join(f'<p>{x}</p>' for x in p.split('|'))+'</div>',th)
def P1(t,p,L,th=''): return sec('',hd(t,p,1)+'<ol class="p1"><i class="f"></i>'+''.join(f'<li><h3>{a}</h3><p>{b}</p></li>' for a,b in L)+'</ol>',th,'etapes')
def P2(t,p,L,th=''): return sec('',hd(t,p,1)+'<ol class="p2">'+''.join(f'<li style="--i:{n}"><div class="tx"><h3>{a}</h3><p>{b}</p></div><div class="ph">{bgi(i)}</div></li>' for n,(a,b,i) in enumerate(L))+'</ol>',th,'etapes')
def P3(t,p,L,th=''): return sec('',hd(t,p)+f'<ol class="p3" style="--n:{len(L)}">'+''.join(f'<li>{f"<div class=ph>{im(x[2])}</div>" if len(x)>2 else ""}<h3>{x[0]}</h3><p>{x[1]}</p></li>' for x in L)+'</ol>',th,'etapes')
def P4(t,p,L,th=''): return sec('',hd(t,p,1)+'<div class="p4"><div class="ph">'+''.join(im(i,'','fit'+(' on' if n==0 else '')) for n,(a,b,i) in enumerate(L))+'</div><div>'+''.join(f'<div><button type="button" aria-expanded="{"true" if n==0 else "false"}"><h3>{a}</h3></button><div class="bx"><p>{b}</p></div></div>' for n,(a,b,i) in enumerate(L))+'</div></div>',th,'etapes')
def G1(t,L,th=''): return sec('',(hd(t) if t else '')+'<div class="g1">'+''.join(f'<div class="ph">{im(i)}</div>' for i in L)+'</div>',th)
def G2(t,L,th=''): return sec('',f'<div class="w">{hd(t)}</div><div class="g2" tabindex="0" aria-label="Photos à faire glisser">'+''.join(im(i,'','','70vw') for i in L)+'</div>',th,'',0)
def G3(a,b): return f'<section class="g3"><div class="ph">{im(a)}</div><div class="ph">{im(b)}</div></section>'
def G4(t,L,th=''): return sec('',f'<div class="w">{hd(t)}</div><div class="g4">'+''.join(f'<button type="button" aria-label="Agrandir la photo {n+1}" aria-pressed="{"true" if n==1 else "false"}">{im(i,"","","80vw")}</button>' for n,i in enumerate(L))+'</div>',th,'',0)
def FQ(t,L,th='',o=0): return sec('',f'<div class="fq {"o" if o else ""}"><h2>{t}</h2><div>'+''.join(f'<details><summary>{a}</summary><p>{b}</p></details>' for a,b in L)+'</div></div>',th,'questions')
# outil : phrase avec {a} {b}, questions (cle, libelle, [(libelle, valeur, photo?)])
def OT(t,p,ph,Q,L,th='',r=0):
    q=''.join(f'<div class="q" data-q="{k}"><b>{lb}</b><div class="op">'+''.join(f'<button type="button" data-v="{html.escape(o[1])}"{f" data-i={o[2]}" if len(o)>2 else ""}>{o[0]}</button>' for o in os_)+'</div></div>' for k,lb,os_ in Q)
    a=f'<div class="ph">'+''.join(im(i,'','fit'+(' on' if n==0 else '')) for n,i in enumerate(L))+'</div>';b=f'<div>{q}<p class="res" aria-live="polite"></p><a class="bt" href="#demande">Mettre dans ma demande</a></div>'
    return sec('',hd(t,p)+f'<div class="ot" data-o="{html.escape(ph)}">{b+a if r else a+b}</div>',th,'outil')
def ok(P): return f'<div class="ok" tabindex="-1" role="status"><h3>Voici ce que {P["pat"]} recevrait.</h3><pre></pre><p>Ceci est une maquette : aucun message n’a été envoyé.</p><div class="bts"><button type="button" class="bt rs">Modifier</button></div></div>'
IN=lambda n,l,a='':f'<label>{l}<input name="{n}" {a}></label>'
def sel(P): return '<select name="sujet" aria-label="Sujet">'+''.join(f'<option>{o}</option>' for o in P['suj'])+'</select>'
CH='<p class="ch"></p>';ER='<p class="er" role="alert"></p>'
bt=lambda P,b=None:f'<button class="bt" data-ac="{b or P["cta"]}">{b or P["cta"]}</button>'
def F1(P,av='Bonjour',th=''): return sec('f1',f'<form novalidate>{av}, je m’appelle <input name="nom" placeholder="votre nom" aria-label="Votre nom" autocomplete="name" size="13"><span class="po">.</span> J’aimerais parler de {sel(P)}<span class="po">.</span> On peut me joindre au <input name="tel" placeholder="numéro ou courriel" aria-label="Téléphone ou courriel" size="17"><span class="po">.</span> {CH}{ER}{bt(P)}</form>{ok(P)}',th,'demande')
def F2(P,i,t,r=0,m='Votre projet en quelques mots'): return f'<section class="s f2 {"r" if r else ""}" id="demande">{bgi(i)}<div class="w"><div class="cd"><h2>{t}</h2><form novalidate class="st"><div class="two">{IN("nom","Votre nom","autocomplete=name")}{IN("tel","Téléphone ou courriel")}</div><label>{m}<textarea name="msg"></textarea></label>{CH}{ER}{bt(P)}</form>{ok(P)}</div></div></section>'
def F3(P,t,doc,co,m='Détails',th=''): return sec('f3',f'<div class="co"><h2>{t}</h2>{co}</div><div class="fi"><header><span>{doc}</span><span>{P["nom"]}</span></header><form novalidate class="st">{IN("nom","Nom","autocomplete=name")}{IN("tel","Téléphone ou courriel")}<label>{m}<textarea name="msg"></textarea></label>{CH}{ER}{bt(P)}</form>{ok(P)}</div>',th,'demande')
def F4(P,q,th=''): return sec('f4',f'<form novalidate data-b="{P["cta"]}"><div class="pg"><i></i></div><fieldset class="on"><legend>{q[0]}</legend><input name="nom" aria-label="Votre nom" placeholder="Votre nom" autocomplete="name"></fieldset><fieldset><legend>{q[1]}</legend><textarea name="msg" aria-label="Votre message" placeholder="{q[3]}"></textarea></fieldset><fieldset><legend>{q[2]}</legend><input name="tel" aria-label="Téléphone ou courriel" placeholder="Téléphone ou courriel"></fieldset>{CH}{ER}<button class="bt nx">Continuer</button></form>{ok(P)}',th,'demande')
def F5(P,t,p,th=''): return sec('f5',hd(t,p,1)+f'<form novalidate>{IN("nom","Votre nom","autocomplete=name")}{IN("tel","Téléphone ou courriel")}<label>Votre message<textarea name="msg"></textarea></label>{CH}{ER}{bt(P)}</form>{ok(P)}',th,'demande')
def nb(s):
    s=re.sub(r'(?<=[\w»’%]) :(?=[ <\n]|$)','\u00a0:',s);s=re.sub(r'(\w|») ([?!;])(?=[ <]|$)',r'\1\2',s);s=s.replace('« ','«\u00a0').replace(' »','\u00a0»');return s
def page(P):
    ff=''.join("@font-face{font-family:%s;src:url(../m100/fonts/%s.woff2) format('woff2');font-weight:%s;font-display:swap}"%(k,*FF[k]) for k in dict.fromkeys([P['df'],P['bf']]))
    v=dict(df=P['df']+',serif',bf=P['bf']+',system-ui,sans-serif',dw=400,dl=1.02,ds='-.02em',h1='clamp(44px,8vw,132px)',h2='clamp(34px,4.9vw,78px)',br='0px',r='0px');v.update(P['v']);v.setdefault('al',v['ac']);v.setdefault('al2',v['ac']);v.setdefault('ac2',v['ac']);v.setdefault('on2',v['on'])
    css=':root{'+''.join(f'--{k}:{x};' for k,x in v.items())+'}'
    u=f'https://lvoofficial12-glitch.github.io/Lvo/{P["slug"]}/';tl='tel:+1'+re.sub(r'\D','',P['tel'])
    nav=''.join(f'<a href="#{a}">{b}</a>' for a,b in P.get('nav',[('services','Services'),('etapes','Déroulement'),('questions','Questions')]))
    body=nb(P['hero']+''.join(P['b']))
    ico=f"data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='6' fill='{v['ac']}'/><text x='16' y='23' font-family='Arial' font-weight='700' font-size='19' text-anchor='middle' fill='{v['on']}'>{P['ini']}</text></svg>".replace('#','%23').replace('<','%3C').replace('>','%3E')
    out=f'''<!DOCTYPE html>
<html lang="fr-CA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{P["nom"]} | {P["met"]}, {P["ville"]}</title><meta name="description" content="{P["desc"]}"><meta name="robots" content="noindex"><meta name="theme-color" content="{v["bg"]}">
<meta property="og:title" content="{P["nom"]}"><meta property="og:description" content="{P["desc"]}"><meta property="og:type" content="website"><meta property="og:url" content="{u}"><meta property="og:image" content="{u}partage.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="{ico}"><link rel="preload" as="font" type="font/woff2" href="../m100/fonts/{FF[P["df"]][0]}.woff2" crossorigin>
<link rel="stylesheet" href="../m120/a.css"><style>{ff}{css}{P.get("css","")}</style></head>
<body id="haut" data-t="{P["t"]}" data-v="{P.get("vv","up")}"><header class="top {P.get("hc","")}"><div class="w"><a class="nom" href="#haut">{P["nom"]}</a><nav aria-label="Menu">{nav}</nav><span class="mk">Maquette par LVO</span><a class="tl" href="{tl}">{P["tel"]}</a></div></header>
<main>{body}</main>
<footer class="ft"><div class="w"><p class="gr">{P["nom"]}</p><div class="ro"><a href="{tl}">{P["tel"]}</a><a href="mailto:{P["mail"]}">{P["mail"]}</a><span>{P.get("adr",P["ville"])}</span></div><p class="no">Maquette préparée par LVO, Sherbrooke : un aperçu, pas le résultat final. Photos d’ambiance libres de droits, à remplacer par les vôtres. Services et textes à confirmer avec l’entreprise.</p></div></footer>
<div class="bar"><a href="{tl}">Appeler</a><a href="#demande" data-ac="{P["cta"]}">{P["cta"]}</a></div>
<script src="../m120/v.js"></script><script>window.page=A=>{{{P.get("js","")}}}</script><script src="../m120/a.js"></script></body></html>'''
    os.makedirs(R+P['slug'],exist_ok=True);open(R+P['slug']+'/index.html','w').write(out)
if __name__=='__main__':
    g=dict(globals());PG=[];g['PG']=PG
    for f in sorted(glob.glob('p*.py')): exec(open(f).read(),g)
    for P in PG:
        if len(sys.argv)<2 or P['slug'] in sys.argv[1:]: page(P)
    json.dump([{k:P[k] for k in('slug','nom','ville','mail','tel')} for P in PG],open('/home/claude/w12/pages.json','w'),ensure_ascii=False);print(len(PG))
