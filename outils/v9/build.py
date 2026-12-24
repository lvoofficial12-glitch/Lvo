import re,os,html,json,subprocess,shutil,sys
exec(open('data.py').read())
L='/home/claude/lvo';M=L+'/m100';os.makedirs(M+'/fonts',exist_ok=True);os.makedirs(M+'/vendor',exist_ok=True)
NM='node_modules/'
for a,b in(('gsap/dist/gsap.min.js','gsap.min.js'),('gsap/dist/ScrollTrigger.min.js','ScrollTrigger.min.js'),('gsap/dist/SplitText.min.js','SplitText.min.js'),('lenis/dist/lenis.min.js','lenis.min.js')): shutil.copy(NM+a,M+'/vendor/'+b)
SC=json.loads(subprocess.run(['node','-e',"const S={...require('./scenes1.js'),...require('./scenes2.js'),...require('./scenes3.js')};console.log(JSON.stringify(Object.fromEntries(Object.entries(S).map(([k,f])=>[k,f.toString()]))))"],capture_output=True,text=True,check=True).stdout)
PH={l.split()[0]:l.split()[1:] for l in open('photos.txt')}
E=html.escape
def h2r(h):h=h.lstrip('#');return[int(h[i:i+2],16)/255 for i in(0,2,4)]
def lum(h):
    r=[c/12.92 if c<=.03928 else((c+.055)/1.055)**2.4 for c in h2r(h)];return .2126*r[0]+.7152*r[1]+.0722*r[2]
def cr(a,b):
    x,y=sorted((lum(a),lum(b)),reverse=True);return(x+.05)/(y+.05)
def mix(a,b,t):return'#'+''.join('%02x'%round((x+(y-x)*t)*255)for x,y in zip(h2r(a),h2r(b)))
def on(c,*o):
    o=list(o)+['#ffffff','#101010'];g=[x for x in o if cr(c,x)>=4.5];return g[0] if g else max(o,key=lambda x:cr(c,x))
def upto(c,bg,ink,t):
    k=c
    for i in range(20):
        if cr(k,bg)>=t:return k
        k=mix(c,ink,(i+1)/20)
    return ink
fcache={}
def font(f):
    if f in fcache:return fcache[f]
    v=NM+'@fontsource-variable/'+f;out=[]
    if os.path.isdir(v):
        fs=os.listdir(v+'/files');src=f'{f}-latin-wght-normal.woff2';assert src in fs,(f,fs[:5])
        css=open(v+'/index.css').read();w=re.search(r'font-weight:\s*(\d+ \d+)',css).group(1)
        out=(src,w,f.replace('-',' ').title())
        shutil.copy(f'{v}/files/{src}',M+'/fonts/'+src)
    else:
        v=NM+'@fontsource/'+f;fs=os.listdir(v+'/files')
        w=next(x for x in('700','600','400')if f'{f}-latin-{x}-normal.woff2'in fs)
        src=f'{f}-latin-{w}-normal.woff2';out=(src,w,f.replace('-',' ').title());shutil.copy(f'{v}/files/{src}',M+'/fonts/'+src)
    fcache[f]=out;return out
# réglages d'affichage : graisse, interligne, interlettrage
FS={'big-shoulders-display':(850,.88,'0'),'archivo':(800,.96,'-.03em'),'chango':(400,1.02,'-.02em'),'bricolage-grotesque':(760,.96,'-.03em'),'michroma':(400,1.12,'-.03em'),'poiret-one':(400,1.04,'-.02em'),'saira-stencil-one':(400,.98,'0'),'fraunces':(560,.98,'-.025em'),'anton':(400,1.02,'0'),'cormorant':(560,.94,'-.025em'),'alfa-slab-one':(400,1.04,'0'),'vollkorn':(700,1,'-.02em'),'syne':(760,1,'-.03em'),'unbounded':(620,1.08,'-.04em'),'familjen-grotesk':(680,.94,'-.04em'),'epilogue':(760,.98,'-.045em'),'outfit':(640,.98,'-.035em'),'oswald':(600,1.02,'-.01em'),'red-hat-display':(720,.98,'-.035em'),'literata':(560,1.02,'-.03em'),'sora':(640,1.04,'-.045em'),'space-grotesk':(620,.98,'-.04em'),'newsreader':(480,1,'-.03em'),'anybody':(760,.98,'-.03em'),'hanken-grotesk':(780,.96,'-.04em'),'recursive':(760,1,'-.03em'),'monoton':(400,1.1,'0'),'cinzel':(500,1.04,'-.02em'),'playfair-display':(520,1,'-.02em'),'rokkitt':(720,.92,'-.02em'),'bodoni-moda':(520,1.02,'-.025em'),'kalnia':(420,1.06,'-.02em'),'gluten':(560,1.06,'-.02em'),'corben':(400,1.1,'-.04em'),'krona-one':(400,1.12,'-.05em'),'paytone-one':(400,1.04,'-.02em'),'jost':(560,.98,'-.03em'),'josefin-sans':(560,1,'-.03em'),'zilla-slab':(700,.98,'-.02em'),'share-tech-mono':(400,1.06,'-.05em'),'special-elite':(400,1.06,'-.03em'),'marcellus':(400,1.04,'-.02em'),'italiana':(400,1.02,'-.02em'),'prata':(400,1.1,'-.03em'),'bebas-neue':(400,.94,'0'),'staatliches':(400,.96,'0'),'rye':(400,1.08,'0'),'black-ops-one':(400,1.04,'-.01em'),'bungee':(400,1.04,'-.02em'),'ultra':(400,1.12,'-.03em'),'sansita-swashed':(560,1.04,'-.01em')}
R=[l.split('|')for l in D.strip().split('\n')]
XC={'bar-croteau':'.man p.big{font-family:var(--bf);font-weight:600;letter-spacing:-.02em}','la-chic-moumoute':'@media(min-width:901px){.hb .r{justify-content:flex-end}}','bulldog-et-cie':'.h8 .pills img{object-position:50% 62%}','ecurie-jo-vain':'.h7 img{object-position:80% 20%}'}
HX='0123456789ab';used=set();log=[]
def fig(i,cls='',alt='',big=False,eager=False):
    s=f'<img class="{cls}" src="../m100/img/{i}{"" if big else "-s"}.webp" srcset="../m100/img/{i}-s.webp 760w, ../m100/img/{i}.webp 1500w" sizes="{"100vw" if big else "(max-width:900px) 100vw, 50vw"}" alt="{E(alt)}" {"fetchpriority=high" if eager else "loading=lazy"} decoding="async">'
    return s
DOC={'recu':('Billet de commande','À conserver'),'atelier':('Fiche d’atelier','Accrochée au mur'),'plan':('Demande de soumission','Échelle : la vôtre'),'carton':('Une invitation à nous écrire',''),'carnet':('Carnet de rendez-vous','Une page pour vous'),'etiquette':('Étiquette d’expédition','Fragile, idées à l’intérieur'),'ardoise':('Au tableau','Écrit à la craie'),'billet':('Billet d’admission','Bon pour une réponse')}
KD=dict(zip([l.split()[0] for l in open('photos.txt')],'atelier plan recu carton carnet atelier plan atelier plan plan plan carnet etiquette plan atelier atelier plan carnet atelier etiquette carnet carnet carnet billet recu recu plan plan carnet atelier plan atelier billet plan plan plan carnet recu atelier etiquette recu ardoise carnet atelier carnet recu plan atelier carnet plan etiquette billet atelier atelier carnet plan etiquette carton ardoise carnet carnet atelier atelier etiquette plan billet plan carnet carton plan etiquette recu etiquette etiquette billet'.split()))
EN=dict(zip([l.split()[0] for l in open('photos.txt')],'tour glisse verse monte pousse souffle pose vibre glisse pose plie roule verse pose pousse droite verse ouvre frappe monte souffle pousse droite coupe plie roule tour plie coupe droite monte frappe tape ouvre pose glisse monte tape tape ouvre plie verse coupe droite souffle verse pose vibre glisse pousse pose roule glisse vibre tour pose pousse glisse monte pousse verse roule droite tape tour souffle verse souffle plie pose frappe verse coupe droite ouvre'.split()))
assert len(KD)==75==len(EN) and all(EN.values()) and all(KD.values())
SVT=['Ce qu’on fait','Nos services','En quoi on peut aider','Le travail, en détail','À votre service','Ce qui nous occupe','Par où commencer?','On s’en charge']
GAT=['Des images qui donnent le ton','L’ambiance','De plus près','Un aperçu','En images','Regardez bien','Dans le détail']
COT=['Parlons-en','Écrivez-nous','On vous répond','Dites-nous tout','À vous la parole']
for n,r in enumerate(R):
    slug,nom,ville,metier,pers,adr,tel,mail,df,bf,pal,titre,lead,manif,serv,sgt,steps,cta,choix=r
    bg,ink,acc,ac2=pal.split(',');dark=lum(bg)<.2
    ph=PH[slug];h,A,B,g1,g2,g3=ph
    H=HX[(n*5+n//12)%12];S=(n*3+n//8)%8;G=(n*2+n//7)%7;MN=(n+n//5)%5;CO=(n+n//4)%4;SG=(n+n//3)%3;N=(n+n//6)%3
    if S==2 and len(serv.split(';'))<4:S=1
    key=(H,S,G,MN,CO)
    while key in used or (S==2 and G==1):G=(G+1)%7;key=(H,S,G,MN,CO)
    used.add(key)
    if H=='2' and len(nom)>30:H='6'
    svc=[x.split(':',1)for x in serv.split(';')];st=[x.split(':',1)for x in steps.split(';')]
    acct=upto(acc,bg,ink,3.2);accd=upto(acc,ink,bg,4.5)
    a_on=on(acc,bg,ink);
    if cr(acc,a_on)<4.5: acc=upto(acc,a_on,'#000000' if lum(a_on)>.5 else '#ffffff',4.5)
    hl=mix(bg,acc,.32) if cr(mix(bg,acc,.32),ink)>=5 else mix(bg,acc,.18)
    ds,dw,_=font(df);bs,bw,_=font(bf);fw,lh,ls=FS.get(df,(int(dw.split()[0]) if ' ' not in dw else 600,1.04,'-.01em'))
    if ' ' in dw:
        a,b=map(int,dw.split());fw=min(b,max(a,fw))
    rad=[0,18,4,28,10][(n*2+n//5)%5];br=['999px','8px','0px','14px'][(n+n//4)%4]
    if rad==0:br='0px'
    clean=re.sub(r'\D','',tel);tl=f'tel:+1{clean}' if clean else ''
    alt=metier
    short=nom if len(nom)<=26 else re.sub(r'^(Les entreprises |Location de |Entreposage |Service d\'|Bar Laitier )','',nom)
    if slug=='garages-olivier':short='Garages Olivier'
    if slug=='entreposage-labbe-buteau':short='Labbé et Buteau'
    if slug=='stephane-bourassa-peintre':short='Stéphane Bourassa'
    if slug=='johanne-bussiere':short='Johanne Bussière'
    if slug=='linda-doucet':short='Linda Doucet'
    if slug=='gabriel-gosselin':short='Gabriel Gosselin'
    if slug=='imagerie-aerienne-sv':short='Imagerie aérienne SV'
    if slug=='auberge-fille-d-a-cote':short='La fille d’à côté'
    if slug=='abattoir-rolland-pouliot':short='Rolland Pouliot & fils'
    short=short[0].upper()+short[1:]
    kick=f'<p class="kick" data-in>{E(metier)}, {E(ville)}</p>'
    CT=f'<div class="cta" data-in><a class="btn" href="#contact">{E(cta)}</a>'+(f'<a class="btn b2" href="{tl}">{tel}</a>' if tl else '')+'</div>'
    LD=f'<p class="lead" data-in>{E(lead)}</p>';T=f'<h1>{E(titre)}</h1>';ME=f'<p class="meta" data-in>{E(adr)}{"" if ville in adr or "," not in adr else ", "+E(ville)}</p>'
    big=lambda i,c='px':fig(i,c,alt,True,True);sm=lambda i:fig(i,'',alt)
    HERO={
    '0':f'<section class="hero h0"><figure>{big(h)}</figure><div class="in w">{kick}<span></span>{T}<div class="side">{LD}{CT}</div></div></section>',
    '1':f'<section class="hero h1"><div class="in w">{kick}{T}{LD}{CT}</div><figure>{big(h)}</figure></section>',
    '2':f'<section class="hero h2"><div class="w"><div class="wm" data-fit="420" aria-hidden="true"><span>{E(short)}</span></div></div><figure>{big(h)}</figure><div class="in w"><div>{kick}{T}</div><div class="side">{LD}{CT}</div></div></section>',
    '3':f'<section class="hero h3"><div class="in w"><div>{kick}{T}</div><figure>{big(h)}</figure><div class="side">{LD}{CT}{ME}</div></div></section>',
    '4':f'<section class="hero h4"><div class="in w"><div>{kick}{T}</div><div class="side">{LD}{CT}</div></div><div class="tri w"><figure>{sm(g1)}</figure><figure>{big(h,"")}</figure><figure>{sm(g2)}</figure></div></section>',
    '5':f'<section class="hero h5"><div class="in w">{kick}{T}{LD}{CT}<div class="ph"><div>{big(h,"")}</div><svg class="ring" viewBox="0 0 300 300" aria-hidden="true"><defs><path id="c" d="M150 150m-137 0a137 137 0 1 1 274 0a137 137 0 1 1-274 0"/></defs><text textLength="850"><textPath href="#c">{E((short+" · "+ville+" · ")*2)}</textPath></text></svg></div></div></section>',
    '6':f'<section class="hero h6"><div class="in w"><div class="top" data-in><span>{E(metier)}</span><span>{E(adr if ville not in adr else ville)}</span><span>{E(ville)}</span></div>{T}<div class="side">{LD}{CT}</div><figure>{big(h)}</figure></div></section>',
    '7':f'<section class="hero h7"><div class="in w">{kick}{T}{LD}{CT}</div><figure>{big(h)}</figure></section>',
    '8':f'<section class="hero h8"><div class="in w">{kick}{T}<div class="pills"><figure>{sm(g1)}</figure><figure>{big(h,"")}</figure><figure>{sm(g3)}</figure></div>{LD}{CT}</div></section>',
    '9':f'<section class="hero h9"><figure>{big(h)}</figure><div class="in w">{kick}{T}{LD}{CT}</div></section>',
    'a':f'<section class="hero ha"><figure>{big(h)}</figure><div class="in w"><div class="pan">{kick}{T}</div><div class="side">{LD}{CT}</div></div></section>',
    'b':f'<section class="hero hb"><div class="v" aria-hidden="true">{E(short)}</div><div class="r"><figure>{big(h)}</figure><div class="card">{kick}{T}{LD}{CT}</div></div></section>'}[H]
    MAN=f'<section class="man m{MN} sec"><div class="in w">'+{0:f'<p class="big">{E(manif)}</p>',1:f'<p class="big">{E(manif)}</p>',2:f'<p class="big">{E(manif)}</p><figure>{sm(g2)}</figure>',3:f'<p class="big">{E(manif)}</p>',4:f'<figure>{sm(g3)}</figure><p class="big">{E(manif)}</p>'}[MN]+'</div></section>'
    SIG=f'<section class="sig g{SG}" id="savoir-faire" data-gris="{.82 if A!=B else 0}"><div class="stk"><div class="fr"><canvas data-a="../m100/img/{A}.webp" data-b="../m100/img/{B}.webp" role="img" aria-label="Animation : {E(sgt)}"></canvas></div><div class="pan"><h2>{E(sgt)}</h2><ol class="cap">'+''.join(f'<li><b>{E(a)}</b>{E(b)}</li>'for a,b in st)+'</ol><input type="range" min="0" max="100" value="0" aria-label="Faire avancer l’animation"><p class="hint">Défilez, ou glissez le curseur pour le faire vous-même.</p></div></div></section>'
    imgs=[g1,g2,g3,B,h];t=E(SVT[(n*5+n//4+2)%8]);hd=f'<h2 class="t">{t}</h2>'
    AD=lambda a:f'<button type="button" class="add" data-v="{E(a)}" aria-pressed="false">Ajouter</button>'
    I=lambda tag='li',f=lambda i,a,b:f'<h3>{E(a)}</h3><p class="d">{E(b)}</p>{AD(a)}':''.join(f'<{tag} class="it">{f(i,a,b)}</{tag}>'for i,(a,b)in enumerate(svc))
    BT=lambda:I(f=lambda i,a,b:f'<button type="button" aria-expanded="false"><h3>{E(a)}</h3></button><div class="d"><div><p>{E(b)}</p>{AD(a)}</div></div>')
    stage='<div class="stage" aria-hidden="true">'+''.join(sm(x)for x in imgs[:len(svc)])+'</div>'
    SRV={0:f'<div class="w"><div class="hd">{hd}<p>{E(lead)}</p></div><ul class="list">{I()}</ul></div><div class="fly" aria-hidden="true">{"".join(sm(x)for x in imgs)}</div>',
    1:f'<div class="w"><div class="hd">{hd}</div><ul class="list">{I()}</ul></div>',
    2:f'<div class="track"><div class="hd">{hd}<p>{E(lead)}</p></div>'+I('article',lambda i,a,b:f'<figure>{sm(imgs[i%5])}</figure><div><h3>{E(a)}</h3><p class="d">{E(b)}</p>{AD(a)}</div>')+'</div>',
    3:f'<div class="in w"><div>{hd}<ul class="list">{BT()}</ul></div>{stage}</div>',
    4:f'<div class="w"><div class="hd">{hd}</div><ul class="list" style="--n:{len(svc)}">{I()}</ul></div>',
    5:f'<div class="in w"><div class="hd">{hd}<p>{E(lead)}</p><p><a class="btn" href="#contact">{E(cta)}</a></p></div><ul class="list">{I()}</ul></div>',
    6:f'<div class="w"><div class="hd">{hd}</div><ul class="list">{I()}</ul></div>',
    7:f'<div class="in w">{stage}{hd}<ul class="list">{BT()}</ul></div>'}[S]
    SRV=f'<section class="srv s{S} sec" id="services">{SRV}</section>'
    F=lambda x,s='':f'<figure{s}>{sm(x)}</figure>';gg=[g1,g2,g3,B]
    ghd=f'<div class="hd w"><h2 class="t">{GAT[(n+n//7)%7]}</h2><p class="note">Photos d’illustration. Sur votre site, on mettrait les vôtres.</p></div>'
    GAL={0:f'<div class="gr w">{"".join(map(F,gg))}</div>',1:f'<div class="strip">{"".join(map(F,gg+[h]))}</div>',2:f'<div class="cols w"><div class="col">{F(g1)}{F(g2)}</div><div class="col">{F(g3)}{F(B)}</div></div>',3:f'<div class="gr w">{"".join(map(F,gg))}</div>',4:f'<div class="gr w">{"".join(map(F,gg))}</div>',5:f'<div class="gr w">{"".join(map(F,gg))}</div>',6:'<div class="st"><div class="rot">'+''.join(F(x,f' style="--i:{i}"')for i,x in enumerate([g1,B,g2,h,g3,A]))+'</div></div>'}[G]
    GAL=f'<section class="gal y{G} sec" id="images">{ghd}{GAL}</section>'
    dl='<dl>'+(f'<div><dt>Téléphone</dt><dd><a href="{tl}">{tel}</a></dd></div>'if tl else'')+f'<div><dt>Courriel</dt><dd><a href="mailto:{mail}">{mail}</a></dd></div><div><dt>Adresse</dt><dd>{E(adr)}{"" if ville in adr else ", "+E(ville)}</dd></div></dl>'
    dt,ds2=DOC[KD[slug]];fo=f'<form class="doc k-{KD[slug]}"><div class="tt"><span>{dt}</span><small>{E(short) if KD[slug]=="carton" else ds2}</small></div><fieldset><legend>Ma demande</legend><div class="dem"></div></fieldset>'+'<fieldset><legend>C’est à propos de quoi?</legend><div class="ch">'+''.join(f'<label><input type="radio" name="sujet" value="{E(x)}"{" checked" if i==0 else ""}><span>{E(x)}</span></label>'for i,x in enumerate(choix.split(';')))+f'</div></fieldset><div class="f2"><label class="fl">Votre nom<input name="nom" autocomplete="name" required></label><label class="fl">Téléphone ou courriel<input name="contact" required></label></div><label class="fl">Votre message<textarea name="message" rows="3"></textarea></label><div><button class="btn" type="submit">{E(cta)}</button></div><p class="ok-msg" role="status"></p><p class="demo">Formulaire de démonstration : rien n’est envoyé ni conservé. Services et textes à confirmer avec vous.</p></form>'
    ch=f'<h2 class="t">{COT[(n+n//5)%5]}</h2>'
    CON={0:f'<div class="in w"><div class="l">{ch}{dl}</div>{fo}</div>',1:f'<div class="in w">{ch}<div>{fo}{dl}</div></div>',2:f'<figure>{sm(B if H in "4 8" else g2)}</figure><div class="in">{ch}{dl}{fo}</div>',3:f'<div class="in w">{ch}{dl}{fo}</div>'}[CO]
    CON=f'<section class="con c{CO} sb{CO} sec" id="contact">{CON}</section>'
    order=[[MAN,SIG,SRV,GAL],[SIG,MAN,SRV,GAL],[MAN,SRV,SIG,GAL],[SRV,SIG,MAN,GAL]][(n+n//4)%4]
    if SG==1 and MN==3 and order[0] is MAN and order[1] is SIG: order=[SIG,SRV,MAN,GAL]
    drk='1' if H=='0' else '0'
    # menu lisible par-dessus la photo ou l'aplat
    navc=''
    if H=='5':navc='.nav{color:var(--on)}.scr .nav{color:var(--ink)}'
    if H in'ab9' and N!=1:N=1
    if H=='1' and N==0 or H=='1' and N==2:N=1
    links=[('#services','Services'),('#savoir-faire','Savoir-faire'),('#images','Images')]
    nav=f'<header class="nav"><a class="nm" href="#haut">{E(short)}</a><span class="mq">Maquette par LVO</span><button class="burger" aria-label="Menu" aria-expanded="false"></button><nav aria-label="Principal">'+''.join(f'<a href="{a}">{b}</a>'for a,b in links)+f'<span class="sp"></span><a class="btn" href="#contact">{E(cta)}</a></nav></header>'
    chb,cht='var(--ink)','var(--bg)'
    css=f"@font-face{{font-family:LD;src:url(../m100/fonts/{ds}) format('woff2');font-weight:{dw};font-display:swap}}@font-face{{font-family:LB;src:url(../m100/fonts/{bs}) format('woff2');font-weight:{bw};font-display:swap}}:root{{--bg:{bg};--ink:{ink};--acc:{acc};--acc2:{ac2};--on:{a_on if cr(acc,a_on)>=4.5 else on(acc)};--on2:{on(ac2,bg,ink)};--acct:{acct};--accd:{accd};--ond:{on(accd,ink,bg)};--hl:{hl};--chb:{chb};--cht:{cht};--df:LD;--bf:LB;--dw:{fw};--lh:{lh};--ls:{ls};--r:{rad}px;--br:{br}}}{navc}{XC.get(slug,'')}"
    fav="data:image/svg+xml,"+__import__('urllib.parse',fromlist=['quote']).quote(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="{acc}"/><text x="32" y="45" font-family="Georgia,serif" font-weight="700" font-size="38" text-anchor="middle" fill="{on(acc,bg,ink)}">{short[0]}</text></svg>')
    doc=f'''<!doctype html><html lang="fr-CA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{E(nom)} | {E(metier)}, {E(ville)}</title><meta name="description" content="{E(lead)}"><meta name="robots" content="noindex"><meta name="theme-color" content="{bg}"><meta property="og:title" content="{E(nom)}"><meta property="og:description" content="{E(titre)}"><meta property="og:image" content="https://lvoofficial12-glitch.github.io/Lvo/{slug}/partage.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><link rel="icon" href="{fav}"><link rel="preload" href="../m100/fonts/{ds}" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="../m100/core.css?v=6"><style>{css}</style></head><body id="haut" data-h="{HX.index(H)}" data-s="{S}" data-g="{G}" data-m="{MN}" data-n="{N}" data-dark="{drk}" data-e="{EN[slug]}"><a class="skip" href="#contact">Aller au contact</a>{nav}<main>{HERO}{"".join(order)}{CON}</main><footer class="foot w"><div class="row"><span>{E(nom)}</span><span>{E(metier)}</span><span>{E(ville)}, Québec</span><span>Maquette préparée par LVO. C’est un aperçu, pas le résultat final.</span></div><div class="wm" data-fit="360" aria-hidden="true"><span>{E(short)}</span></div></footer><div class="dock{"" if tl else " un"}">{f'<a href="{tl}">Appeler</a>' if tl else ""}<a href="#contact">Écrire</a></div><script src="../m100/vendor/gsap.min.js"></script><script src="../m100/vendor/ScrollTrigger.min.js"></script><script src="../m100/vendor/SplitText.min.js"></script><script src="../m100/vendor/lenis.min.js"></script><script src="../m100/core.js?v=6"></script><script src="scene.js?v=6"></script></body></html>'''
    os.makedirs(f'{L}/{slug}',exist_ok=True);open(f'{L}/{slug}/index.html','w').write(doc)
    f=SC[slug].replace("px var(--df),sans-serif`","px LD,sans-serif`").replace("px var(--bf),sans-serif'","px LB,sans-serif'")
    open(f'{L}/{slug}/scene.js','w').write(f'/* {nom} : {sgt} */\nLVO.scene({f});\n')
    log.append((slug,H,S,G,MN,CO,SG,df))
print(len(R),'pages',len({x[1:6]for x in log}),'combinaisons',len({x[7]for x in log}),'polices')
from collections import Counter
print(Counter(x[1]for x in log))
json.dump([x[0]for x in log],open('slugs.json','w'))
