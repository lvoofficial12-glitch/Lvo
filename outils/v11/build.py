import re,sys,os,glob,json
S='/home/claude/w11/src/';R='/home/claude/lvo/'
FF={'Young':('young','400'),'Figtree':('figtree','300 900'),'Bodoni':('bodoni','500'),'BodoniI':('bodoni-i','500'),'ISans':('isans','400 700'),'Archivo':('archivo','100 900'),'ISerif':('iserif','400'),'ISerifI':('iserif-i','400'),'Hanken':('hanken','100 900'),'Fraunces':('fraunces','100 900'),'FrauncesI':('fraunces-i','100 900'),'Work':('work','100 900'),'Pirata':('pirata','400'),'Zilla':('zilla','400'),'Zilla6':('zilla6','600'),'Alfa':('alfa','400'),'Brico':('brico','200 800'),'Bagel':('bagel','400'),'Shrik':('shrik','400'),
'Gloock':('gloock-latin-400-normal','400'),'BigS':('big-shoulders-display-latin-wght-normal','100 900'),'News':('newsreader-latin-wght-normal','200 800'),'InstS':('instrument-sans-latin-wght-normal','400 700'),'Voll':('vollkorn-latin-700-normal','700'),'HankenG':('hanken-grotesk-latin-wght-normal','100 900'),'ArchivoL':('archivo-latin-wght-normal','100 900'),'Prata':('prata-latin-400-normal','400'),'Jost':('jost-latin-wght-normal','100 900'),'DMS':('dm-serif-display-latin-400-normal','400'),'WorkL':('work','100 900'),'Anybody':('anybody-latin-wght-normal','100 900'),'Familjen':('familjen-grotesk-latin-wght-normal','400 700'),'Outfit':('outfit-latin-wght-normal','100 900'),'ZillaB':('zilla-slab-latin-700-normal','700'),'Epi':('epilogue-latin-wght-normal','100 900'),'Krona':('krona-one-latin-400-normal','400'),'RedHat':('red-hat-display-latin-wght-normal','300 900')}
for f in sorted(glob.glob(S+'*.html')):
  slug=os.path.basename(f)[:-5]
  if len(sys.argv)>1 and slug not in sys.argv[1:]:continue
  t=open(f).read();h,b=t.split('\n---\n',1);m=json.loads(h)
  ff=''.join("@font-face{font-family:%s;src:url(../m100/fonts/%s.woff2) format('woff2');font-weight:%s;font-display:swap%s}"%(k,FF[k][0],FF[k][1],';font-stretch:62% 125%' if k=='Archivo' else '') for k in m['fonts'] if isinstance(k,str))+''.join("@font-face{font-family:%s;src:url(../m100/fonts/%s.woff2) format('woff2');font-weight:%s;font-display:swap}"%tuple(k) for k in m['fonts'] if not isinstance(k,str))
  css,body,js=re.match(r'\s*<style>(.*?)</style>(.*)<script>(.*)</script>\s*$',b,re.S).groups()
  tel=m.get('tel');u=f'https://lvoofficial12-glitch.github.io/Lvo/{slug}/'
  nav=''.join(f'<a href="#{i}">{x}</a>' for i,x in m['nav'])
  top=f'<header class="top"><div class="w"><a class="nm" href="#top">{m["nom"]}</a><nav aria-label="Menu">{nav}</nav><span class="mk">Maquette par LVO</span></div></header>'
  one=f'<a href="tel:+1{re.sub("[^0-9]","",tel)}">Appeler</a>' if tel else f'<a href="{m["msg"]}" target="_blank" rel="noopener">Nous écrire</a>'
  bm=f'<div class="bm">{one}<a href="#demande" >{m["act"]}</a></div>'
  ok=f'<div class="ok" role="status"><h3>{m.get("okt","Votre message est prêt.")}</h3><pre></pre><div class="bts"><button class="bt" type="button" data-cp>Copier le texte</button><a class="bt g" href="{m["msg"]}" target="_blank" rel="noopener">Ouvrir Instagram</a><button class="bt g" type="button" data-rs>Modifier</button></div></div>'
  nb=lambda s:re.sub(r'(\w|»|’) ([?!:;])(?=[ <\'`"]|$)',lambda m:m[1]+('\u00a0:' if m[2]==':' else m[2]),s)
  body=nb(body);js=nb(js)
  body=re.sub(r'<input id="choix" name="([^"]*)"(?: value="([^"]*)")? readonly>',r'<textarea id="choix" name="\1" rows="1" readonly>\2</textarea>',body)
  body=body.replace('{{OK}}',ok)
  ft=f'<footer class="ft"><div class="w"><span>{m["pied"]}</span><span>Maquette préparée par LVO, Sherbrooke : un aperçu, pas le résultat final. Photos d’ambiance libres de droits.</span></div></footer>'
  gl='<script src="../m100/gl.js"></script>' if m.get('gl') else ''
  pre=f'<link rel="preload" as="image" href="../m100/img/{m["pre"]}">' if m.get('pre') else ''
  out=f'''<!DOCTYPE html>
<html lang="fr-CA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{m["titre"]}</title><meta name="description" content="{m["desc"]}"><meta name="robots" content="noindex"><meta name="theme-color" content="{m["tc"]}">
<meta property="og:title" content="{m["titre"]}"><meta property="og:description" content="{m["desc"]}"><meta property="og:type" content="website"><meta property="og:url" content="{u}"><meta property="og:image" content="{u}partage.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="data:image/svg+xml,{m["ico"].replace("#","%23").replace("<","%3C").replace(">","%3E").replace(chr(34),chr(39))}">{pre}
<link rel="stylesheet" href="../m100/kit.css"><style>{ff}{css}</style></head>
<body id="top">{top}<main>{body}</main>{ft}{bm}
<script src="../m100/base.js"></script><script src="../m100/kit.js"></script>{'<script src="../m100/kit2.js"></script>' if m.get('k2') else ''}{gl}
<script{" type=module" if m.get("three") else ""}>{js}</script></body></html>'''
  os.makedirs(R+slug,exist_ok=True);open(R+slug+'/index.html','w').write(out);print(slug,len(out)//1024,'Ko')
