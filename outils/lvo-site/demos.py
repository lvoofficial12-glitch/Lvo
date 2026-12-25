import re,shutil,os,json
R='/home/claude/lvo/';D=R+'lvo-site/demos/'
for f in('base.js','kit.js','gl.js','kit.css'): shutil.copy(R+'m100/'+f,D+'lib/'+f)
shutil.copy(R+'lutherie-eric-proulx/lib/k3.js',D+'lib/k3.js')
for f in('archivo-latin-wght-normal','bodoni','bodoni-i','isans','outfit-latin-wght-normal','archivo','big-shoulders-display-latin-wght-normal'):
    s=R+'m100/fonts/'+f+'.woff2'
    if not os.path.exists(s): s=R+'lutherie-eric-proulx/fonts/'+f+'.woff2'
    shutil.copy(s,D+'fonts/'+f+'.woff2')
for f in('brod2','pisc3'): shutil.copy(R+f'm100/img/{f}.webp',D+'img/')
# three.js : une seule copie pour tout le site
k=open(D+'lib/k3.js',encoding='utf8').read().replace("'./three.min.js'","'../../vendor/three.min.js'");open(D+'lib/k3.js','w',encoding='utf8').write(k)
# CALME : l'animation reste active, sauf avec ?calme
for f in ('base.js','k3.js'):
    x=open(D+'lib/'+f,encoding='utf8').read();n=re.subn(r"(self\.)?matchMedia\([\"'\x60]\(prefers-reduced-motion: ?reduce\)[\"'\x60]\)\.matches","/[?&]calme/.test(location.search)",x);print(f,n[1]);open(D+'lib/'+f,'w',encoding='utf8').write(n[0])
# le navigateur intégré de Claude présente mal le WebGL sans « desynchronized »
DS="desynchronized:/ (Electron|Claude)\\//.test(navigator.userAgent)"
for f,o,n in (('gl.js',"getContext('webgl2',{alpha:true,","getContext('webgl2',{"+DS+",alpha:true,"),('k3.js',"WebGLRenderer({canvas:cv,alpha:true,","WebGLRenderer({canvas:cv,context:/ (Electron|Claude)\\//.test(navigator.userAgent)?cv.getContext('webgl2',{alpha:true,antialias:true,desynchronized:true})||undefined:undefined,alpha:true,")):
    x=open(D+'lib/'+f,encoding='utf8').read();print(f,x.count(o));open(D+'lib/'+f,'w',encoding='utf8').write(x.replace(o,n))
def cut(s,a,b,inc=False):
    i=s.index(a);j=s.index(b,i);return s[i:j+(len(b) if inc else 0)]
COMMON='''<style>html,body{height:100%;overflow:hidden}.top nav,.bm{display:none!important}.top .mk{font-size:13px;opacity:.8}.top .w{min-height:68px}</style>'''
AFTER='''<script>K.lenis&&K.lenis.destroy();const EN=new URLSearchParams(location.search).get('lang')==='en';if(EN){document.documentElement.lang='en-CA';const X=__EN__;$$('[data-e]').forEach(e=>{const v=X[e.dataset.e];if(v!=null)e.innerHTML=v})}</script>'''
def page(slug,titre,style,body,script,en,libs=('gl',),col='#15181A'):
    style=style.replace('../m100/fonts/','../fonts/').replace('../m100/img/','../img/')
    h=f'''<!DOCTYPE html>
<html lang="fr-CA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>{titre} · Démonstration LVO</title><meta name="robots" content="noindex"><link rel="icon" href="../../img/icone.svg"><meta name="theme-color" content="{col}">
<link rel="stylesheet" href="../lib/kit.css">{style}{COMMON}</head>
<body id="top">{body}
<script src="../lib/base.js"></script><script src="../lib/kit.js"></script>{''.join(f'<script src="../lib/{l}.js"></script>' for l in libs)}{AFTER.replace('__EN__',json.dumps(en,ensure_ascii=False))}
{script}</body></html>'''
    os.makedirs(D+slug,exist_ok=True);open(D+slug+'/index.html','w',encoding='utf8').write(h)
def top(n): return f'<header class="top"><div class="w"><span class="nm">{n}</span><span class="mk" data-e="mk">Démonstration LVO</span></div></header>'
def src(d): return open(R+d+'/index.html',encoding='utf8').read()
MK={'mk':'LVO demo'}
# 1. Broderie
s=src('broderie-ajm');st=re.search(r'<style>[\s\S]*?</style>',s)[0]+'<style>.he{height:100svh!important}.pn .bt{display:none}.pn .w{grid-template-columns:minmax(220px,1fr) auto auto!important}@media(max-width:860px){.pn{padding-bottom:26px}.pn .w{grid-template-columns:minmax(0,1fr) minmax(0,1fr)!important}}</style>'
js=s[s.index('const FR=`'):s.index('</script></body>')]
js=js.replace("['Vert AJM'","['Vert vif'").replace(cut(js,",B=GLM($('.vw canvas')",';',False),'')
js=js.replace(cut(js,'const TQ=','\n'),'').replace(cut(js,"$('.tq').innerHTML",'\n'),'')
js=js.replace("B&&texte(B,val(),.86,.5)","")
i=js.index('const maj=');js=js[:i]+'''const maj=()=>A&&A.set(base());
document.addEventListener('click',e=>{const b=e.target.closest('[data-f],[data-t]');if(!b)return;const k=b.dataset.f?'f':'t',n=+b.dataset[k];if(k==='f')f=n;else t=n;$$(`[data-${k}]`).forEach(x=>x.setAttribute('aria-pressed',+x.dataset[k]===n));maj()});
const V0=EN?'Your name':'Votre nom',nq=(new URLSearchParams(location.search).get('nom')||'').slice(0,18);$('#nm').value=nq||V0;
$('#nm').addEventListener('input',()=>{red();maj();A&&A.set({P:1})});$('#nm').addEventListener('focus',e=>e.target.value===V0&&e.target.select());
addEventListener('message',e=>{if(e.origin===location.origin&&e.data&&typeof e.data.nom==='string'){$('#nm').value=e.data.nom.slice(0,18)||V0;red();coud(A)}});
document.fonts.load('850 80px ArchivoL').then(()=>{red();maj();coud(A)});addEventListener('resize',()=>{if(innerWidth!==pw){pw=innerWidth;setTimeout(red,80)}});
if(!RM){const s=new SplitText('.he h1',{type:'words',wordsClass:'sw'});gsap.from(s.words,{opacity:0,y:14,duration:.5,stagger:.07,ease:'power2.out'})}
'''
body=top('Broderie Point Levé')+'<main><section class="he"><div class="sky"><canvas aria-hidden="true"></canvas><div class="o"><div class="hd"><div class="w"><h1 data-e="h">Écrivez votre nom. On le brode.</h1></div></div><div class="pn"><div class="w"><div><label for="nm" data-e="l">Votre nom ou celui de l’entreprise</label><input type="text" id="nm" maxlength="18" value="Votre nom" autocomplete="off" spellcheck="false"></div><div><span class="l" data-e="f">Fil</span><div class="sw2" id="fil" role="group" aria-label="Couleur du fil"></div></div><div><span class="l" data-e="t">Tissu</span><div class="sw2" id="tis" role="group" aria-label="Couleur du tissu"></div></div></div></div></div></div></section></main>'
page('broderie','Broderie Point Levé',st,body,'<script>\n'+js+'</script>',{**MK,'h':'Type your name. We stitch it.','l':'Your name or your company’s','f':'Thread','t':'Fabric'})
# 2. Velours
s=src('rembourrage-nancy-chauvette');st=re.search(r'<style>[\s\S]*?</style>',s)[0]+'<style>.he{min-height:0!important}@media(max-width:860px){.he .w{padding-bottom:34px}}</style>'
a=s.index('const T=[[');b=s.index('// titre tendu');c=s.index('// clous de tapissier')
js=s[a:c]+'''document.addEventListener('click',e=>{const a=e.target.closest('[data-t]');if(!a)return;ti=+a.dataset.t;const t=T[ti],r=document.documentElement.style;r.setProperty('--c',t[1]);r.setProperty('--cd',t[2]);r.setProperty('--cl',t[3]);tgt=hx(t[1]);$$('[data-t]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.t===ti))});
{const q=+new URLSearchParams(location.search).get('v');if(q)$$('[data-t]')[q]?.click()}
'''
body=top('Maison Capiton')+'<main><section class="he"><canvas aria-hidden="true"></canvas><div class="w"><h1 data-e="h">On lui <i>redonne</i> du corps.</h1><div class="b"><div><p data-e="p">Rembourrage de fauteuils et de coussins. Appuyez sur le velours, puis changez la couleur.</p></div><div class="sw5" role="group" aria-label="Couleur du tissu"></div></div></div></section></main>'
page('velours','Maison Capiton',st,body,'<script>\n'+js+'</script>',{**MK,'h':'Give it <i>its body</i> back.','p':'Armchair and cushion upholstery. Press the velvet, then change its colour.'},(),'#0F5A46')
# 3. Piscine
s=src('piscine-luxuria');st=re.search(r'<style>[\s\S]*?</style>',s)[0]+'<style>.sc{height:100svh!important}@media(max-width:860px){.a1{bottom:34px}}</style>'
a=s.index('const SIM=`');js=s[a:s.index("$('.pl .g').innerHTML")]
js=js.replace("L=m?['Votre','été est','là-','dessous']:['Votre été est','là-dessous'];if(m)L.splice(2,2,'là-dessous');","L=EN?(m?['Summer','is right','under here']:['Summer is right','under here']):(m?['Votre','été est','là-dessous']:['Votre été est','là-dessous']);")
js+='''
const ap=()=>{if(!G)return;const m=G.w<861;G.set({RA:1.3,C:[m?0:.04,-.42],AB:[1,1],TT:1})};ap();addEventListener('resize',ap);'''
body=top('Piscines Azurel')+'<main><section class="sc"><div class="sky"><canvas aria-hidden="true"></canvas><div class="o"><div class="a1"><div class="w"><h1 data-e="h">Votre été est là-dessous</h1><p data-e="p">Touchez l’eau. Elle réagit à votre main, avec de vraies vagues.</p></div></div></div></div></section></main>'
page('piscine','Piscines Azurel',st,body,'<script>\n'+js+'</script>',{**MK,'h':'Summer is right under here','p':'Touch the water. It answers your hand with real waves.'},('gl',),'#1386a6')
# 4. Affûtage
s=src('guy-rondeau-affutage');st=re.search(r'<style>[\s\S]*?</style>',s)[0]+'<style>.he{min-height:0!important}@media(max-width:860px){.tr{padding-bottom:150px}.he .b{bottom:30px}}</style>'
a=s.index("{const he=$('.he')");js=s[a:s.index('// transition')].replace("e.target.closest('a')","false")
body=top('Affûtage Fil Net')+'<main><section class="he"><div class="tr"><h1 data-e="h">Ça coupe.</h1></div><div class="tr" aria-hidden="true" style="visibility:hidden"><div class="h1" data-e="h">Ça coupe.</div></div><svg aria-hidden="true"><path fill="none" stroke="#E3270D" stroke-width="3"/></svg><div class="b"><div class="w"><p data-e="p">Affûtage de couteaux, de ciseaux et d’outils. Tranchez le titre d’un coup sec pour essayer.</p></div></div></section></main>'
page('affutage','Affûtage Fil Net',st,body,'<script>\n'+js+'</script>',{**MK,'h':'So sharp.','p':'Knives, scissors and tools. Slash the title with one quick stroke to try it.'},(),'#E9ECEE')
# 5. Lutherie
s=src('lutherie-eric-proulx');st='\n'.join(re.findall(r'<style>[\s\S]*?</style>',s)).replace('url(fonts/','url(../fonts/').replace('instrument-sans-latin-wght-normal','isans')
mod=s[s.index('<script type="module">'):];mod=mod[:mod.index('</script>')+9].replace("'./lib/k3.js'","'../lib/k3.js'").replace("'Désaccorde':'Mets au point'","(EN?'Detune':'Désaccorder'):(EN?'Tune up':'Accorder')").replace("'juste'","(EN?'ok':'juste')")
st+='<style>.nv nav,.nv .mn,.bm{display:none!important}.nv .mk{font-size:13px;opacity:.8}.man .fb{background:linear-gradient(180deg,#4a2415,#7a4325)}</style>'
i=s.index('<section class="hero"')
body='<header class="nv"><span class="lg">Atelier Sillet</span><span class="mk" data-e="mk">Démonstration LVO</span></header><main id="contenu"><section class="hero" id="haut"><div class="w"><h1 data-e="h">Votre guitare, remise au point</h1><div class="hd"><p class="acc" data-e="p">Grattez les cordes avec la souris ou le doigt, puis accordez-les. Montez le son.</p></div></div><div class="man"><canvas class="bg3" aria-hidden="true"></canvas><div class="fb"></div><div class="acd"><button class="gr" data-gr data-e="g">Gratter les cordes</button><button class="gr ac" data-acc aria-pressed="false" data-e="a">Accorder</button><ol aria-live="polite"><li><b>Mi</b><i></i></li><li><b>La</b><i></i></li><li><b>Ré</b><i></i></li><li><b>Sol</b><i></i></li><li><b>Si</b><i></i></li><li><b>Mi</b><i></i></li></ol></div></div></section></main>'
page('lutherie','Atelier Sillet',st,body,mod,{**MK,'h':'Your guitar, tuned right','p':'Strum the strings with your mouse or finger, then tune them. Turn your sound on.','g':'Strum the strings','a':'Tune up'},(),'#79d9c8')
