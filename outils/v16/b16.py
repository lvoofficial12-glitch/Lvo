import re,os,sys,glob,html,json
os.chdir('/home/claude/w16');src=open('/home/claude/lvo/outils/v12/build.py').read().split("if __name__=='__main__'")[0];exec(src)
FF.update(Yes=('yeseva-one-latin-400-normal','400'),Bric=('bricolage-grotesque-latin-wght-normal','200 800'),Corb=('corben-latin-700-normal','700'),Roz=('rozha-one-latin-400-normal','400'),Ant=('anton-latin-400-normal','400'),Sora=('sora-latin-wght-normal','100 800'),Cin=('cinzel-latin-700-normal','700'),Fra=('fraunces-latin-wght-normal','100 900'),Suez=('suez-one-latin-400-normal','400'),Pir=('pirata','400'),Righ=('righteous-latin-400-normal','400'),Glut=('gluten-latin-wght-normal','100 900'),Alfa=('alfa-slab-one-latin-400-normal','400'),Sans=('sansita-swashed-latin-700-normal','700'),Any=('anybody-latin-wght-normal','100 900'),Pay=('paytone-one-latin-400-normal','400'),Prata=('prata-latin-400-normal','400'),Fell=('im-fell-english-latin-400-normal','400'),Play=('playfair-display-latin-wght-normal','400 900'),Lob=('lobster-two-latin-700-normal','700'),Abr=('abril-fatface-latin-400-normal','400'),Bod=('bodoni-moda-latin-wght-normal','400 900'),Shri=('shrikhand-latin-400-normal','400'),Ital=('italiana-latin-400-normal','400'),Pat=('patua-one-latin-400-normal','400'),Kro=('krona-one-latin-400-normal','400'))
import shutil,glob as gg
for k,(n,_) in FF.items():
    d='/home/claude/lvo/m100/fonts/'+n+'.woff2'
    if not os.path.exists(d):
        q=gg.glob('node_modules/@fontsource*/*/files/'+n+'.woff2')
        if q: shutil.copy(q[0],d)
        else: print('police?',k)
XG=open('/home/claude/lvo/m120/x.js').read()+'\n'
ov=lambda n,cl='',ex='':f'<img class="ly {cl}" src="../m120/img/{n}.webp" alt="" decoding="async" {ex}>'
def ct(n,alt='',cl='',ex=''):
    from PIL import Image
    w,h=Image.open(R+f'm120/img/{n}.webp').size
    return f'<img class="{cl}" src="../m120/img/{n}.webp" width="{w}" height="{h}" alt="{html.escape(alt)}" decoding="async" {ex}>'
LY='.ly{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}'
DEM="const dem=(R,a,b,f,d=2.4)=>{R.oninput=()=>{R.dataset.t=1;f(1)};f();if(A.red)return;const o={v:a};R.value=a;f();gsap.to(o,{v:b,duration:d,delay:.9,ease:'sine.inOut',onUpdate(){if(R.dataset.t)return;R.value=o.v;f()}})};"
HEU='''const heu=(el,T)=>{const f=()=>{const d=new Date(new Date().toLocaleString('en-US',{timeZone:'America/Toronto'})),h=d.getHours()+d.getMinutes()/60,j=d.getDay(),N=['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'],F=x=>{x%=24;if(!x)return'minuit';const m=Math.round((x%1)*60);return Math.floor(x)+'\u00a0h'+(m?'\u00a0'+m:'')};const hi=(T[(j+6)%7]||[]).find(p=>p[1]>24&&h<p[1]-24);const c=hi||(T[j]||[]).find(p=>h>=p[0]&&h<p[1]);if(c){el.textContent='Ouvert, jusqu’à '+F(c[1]);return}for(let k=0;k<8;k++){const p=(T[(j+k)%7]||[]).find(p=>k||p[0]>h);if(p){el.textContent='Fermé. On ouvre '+(k===0?'aujourd’hui':k===1?'demain':N[(j+k)%7])+' à '+F(p[0]);return}}};f();setInterval(f,30000)};'''
old=page
def page(P):
    P=dict(P);t=P.get('tel');P['tel']=t or '0000000000';P['mail']=P.get('mail','x@x');P["v"]=dict(P["v"]);P['css']+='.top.ov{color:#fff}';old(P)
    f=R+P['slug']+'/index.html';s=open(f).read();ig=f'https://www.instagram.com/{P["ig"]}/'
    if not t:
        s=s.replace('<a class="tl" href="tel:+10000000000">0000000000</a></div></header>',f'<a class="tl" href="{ig}">Instagram</a></div></header>').replace('<a href="tel:+10000000000">Appeler</a>',f'<a href="{ig}">Instagram</a>').replace('<a href="tel:+10000000000">0000000000</a>','')
    s=s.replace('<a href="mailto:x@x">x@x</a>','').replace('<div class="ro">',f'<div class="ro"><a href="{ig}">@{P["ig"]}</a>')
    x=P.get('credit','')
    s=s.replace('Services et textes à confirmer avec l’entreprise.</p>',f'Services et textes à confirmer avec l’entreprise. {x} LVO Création Web, 515, chemin Duplessis, Sherbrooke. Vous préférez ne plus avoir de nos nouvelles? <a href="mailto:lvo.official12@gmail.com?subject=Ne%20plus%20me%20contacter%20-%20{P["slug"]}">lvo.official12@gmail.com</a></p>')
    assert '0000000000' not in s and 'x@x' not in s,P['slug'];open(f,'w').write(s)
H=lambda inner,cl='':f'<section class="h {cl}">{inner}</section>'
PG=[]
NV=lambda c:f'.h:before{{content:"";position:absolute;left:0;right:0;top:0;height:150px;background:linear-gradient(rgb({c}/.78),rgb({c}/.5) 45%,transparent);z-index:3;pointer-events:none}}'
for f in sorted(glob.glob('x*.py')): exec(open(f).read())
for P in PG:
    if len(sys.argv)<2 or P['slug'] in sys.argv[1:]: page(P)
json.dump([{k:P.get(k,'') for k in('slug','nom','ig','msg')} for P in PG],open('pages.json','w'),ensure_ascii=False);print(len(PG))
