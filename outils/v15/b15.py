import re,os,sys,glob,html,json
os.chdir(os.path.dirname(os.path.abspath(__file__)));src=open('../v12/build.py').read().split("if __name__=='__main__'")[0];exec(src)
v14=open('../v14/b14.py').read();exec(re.search(r'FF\.update\(.*\)\n',v14).group(0))
CVC='.cv{position:absolute;width:max(100vw,calc(100svh*var(--a)));aspect-ratio:var(--a);left:calc(var(--fx)*1%);top:calc(var(--fy)*1%);translate:calc(var(--fx)*-1%) calc(var(--fy)*-1%)}.cv>img,.cv>canvas{position:absolute;inset:0;width:100%;height:100%;max-width:none}.h>canvas{position:absolute;inset:0;width:100%;height:100%}.col{min-height:100svh;display:flex;flex-direction:column;justify-content:flex-end;padding-block:104px clamp(34px,4.4vw,66px);gap:22px}@media(max-width:860px){.col{padding-bottom:92px}.bar{opacity:.999}}.top.ov{color:#fff}'
def cv(inner,a='1.5',fx=50,fy=50,cl='',ex=''): return f'<div class="cv {cl}" style="--a:{a};--fx:{fx};--fy:{fy}" {ex}>{inner}</div>'
def ph(n,alt='',cl='',ex='',e=0):
    from PIL import Image
    w,h=Image.open(R+f'm120/img/{n}.webp').size
    return f'<img class="{cl}" src="../m120/img/{n}.webp" width="{w}" height="{h}" alt="{html.escape(alt)}" decoding="async" {"fetchpriority=high" if e else ""} {ex}>'
H=lambda inner,cl='':f'<section class="h {cl}">{inner}</section>'
old=page
def page(P):
    P=dict(P);nt=not P['tel'];P['tel']=P['tel'] or '0000000000';P['css']=CVC+P['css'];old(P);f=R+P['slug']+'/index.html';s=open(f).read()
    s=s.replace('<script src="../m120/v.js"></script>','<script src="../m120/v.js"></script><script src="../m120/x.js"></script>')
    if P.get('nc'): s=s.replace(f'href="#haut">{P["nom"]}</a>',f'href="#haut">{P["nc"]}</a>',1)
    if nt: s=s.replace('<a class="tl" href="tel:+10000000000">0000000000</a>',f'<a class="tl" href="mailto:{P["mail"]}">Écrire</a>').replace('<a href="tel:+10000000000">Appeler</a>',f'<a href="mailto:{P["mail"]}">Courriel</a>').replace('<a href="tel:+10000000000">0000000000</a>','')
    assert '0000000000' not in s;open(f,'w').write(s)
PG=[]
for f in sorted(glob.glob('p*.py')): exec(open(f).read())
for P in PG:
    if len(sys.argv)<2 or P['slug'] in sys.argv[1:]: page(P)
json.dump([{k:P.get(k,'') for k in('slug','nom','ville','mail','tel','sj','ms')} for P in PG],open('/home/claude/w15/pages.json','w'),ensure_ascii=False);print(len(PG))
