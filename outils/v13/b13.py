import re,os,sys,glob,html,json
os.chdir('/home/claude/w13');src=open('/home/claude/lvo/outils/v12/build.py').read().split("if __name__=='__main__'")[0];exec(src)
FF.update(Yes=('yeseva-one-latin-400-normal','400'),Bric=('bricolage-grotesque-latin-wght-normal','200 800'),Corb=('corben-latin-700-normal','700'),Roz=('rozha-one-latin-400-normal','400'),Ant=('anton-latin-400-normal','400'),Sora=('sora-latin-wght-normal','100 800'),Cin=('cinzel-latin-700-normal','700'),Fra=('fraunces-latin-wght-normal','100 900'),Suez=('suez-one-latin-400-normal','400'),Pir=('pirata','400'))
old=page
def page(P):
    P=dict(P);t=P.get('tel');P['tel']=t or '0000000000';P['mail']=P.get('mail','x@x');P['v']=dict(P['v']);old(P)
    f=R+P['slug']+'/index.html';s=open(f).read();ig=f'https://www.instagram.com/{P["ig"]}/'
    if not t:
        s=s.replace('<a class="tl" href="tel:+10000000000">0000000000</a></div></header>',f'<a class="tl" href="{ig}">Instagram</a></div></header>').replace('<a href="tel:+10000000000">Appeler</a>',f'<a href="{ig}">Instagram</a>').replace('<a href="tel:+10000000000">0000000000</a>','')
    s=s.replace('<a href="mailto:x@x">x@x</a>','').replace('<div class="ro">',f'<div class="ro"><a href="{ig}">@{P["ig"]}</a>')
    x=P.get('credit','')
    s=s.replace('Services et textes à confirmer avec l’entreprise.</p>',f'Services et textes à confirmer avec l’entreprise. {x} LVO Création Web, 515, chemin Duplessis, Sherbrooke. Vous préférez ne plus avoir de nos nouvelles? <a href="mailto:lvo.official12@gmail.com?subject=Ne%20plus%20me%20contacter%20-%20{P["slug"]}">lvo.official12@gmail.com</a></p>')
    assert '0000000000' not in s and 'x@x' not in s,P['slug'];open(f,'w').write(s)
H=lambda inner,cl='':f'<section class="h {cl}">{inner}</section>'
PG=[]
for f in sorted(glob.glob('q*.py')): exec(open(f).read())
for P in PG:
    if len(sys.argv)<2 or P['slug'] in sys.argv[1:]: page(P)
json.dump([{k:P.get(k,'') for k in('slug','nom','ig','msg')} for P in PG],open('pages.json','w'),ensure_ascii=False);print(len(PG))
