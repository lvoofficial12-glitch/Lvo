# captures des sites : bandes pour les réalisations, tuiles sans nom pour le mur
from cap import *
import json,io,sys
from PIL import Image
S=f'http://127.0.0.1:{PORT}/lvo-site/sites/';I='/home/claude/lvo/lvo-site/img/v4/'
ST={'braise':[('.he',0),('.pl',-.12),('.ca',0),('.fi',0)],'couronne':[('.he',0),('.du',.72),('.du',2),('.mu',.1)],'lueur':[('.he',0),('.re',.85),('.so',.08),('.fi',0)],'cime':[('.he',0),('.mo2',1.05),('.se',.1),('.fi',0)],'nordet':[('.he',0),('.pr',0),('.pr',1.2),('.in',.12)],'museau':[('.he',0),('.ta',0),('.de',.3),('.fi',0)],'cardinal':[('.he',0),('.ru',-.3),('.tr',0),('.fi',-.25)]}
TU=[('braise','br-braise',0),('couronne','co-1',0),('lueur','lu-bain',0),('cime','ci-foret',0),('nordet','no-soir',0),('museau','mu-violet',0),('nordet','no-neige',0),('museau','mu-turq','#5DA7A7'),('couronne','co-3','#AEB1B3'),('braise','br-steak',0),('cardinal',0,0),('lueur','lu-pierre',0),('cime','ci-lac',0),('nordet','no-hiver',0),('museau','mu-noir','#0B0E11'),('braise','br-verres',0)]
async def va(g,q,k):
    y=await g.evaluate(f"document.querySelector('{q}').getBoundingClientRect().top+scrollY+{k}*innerHeight");c=await g.evaluate('scrollY')
    for i in range(1,9): await g.evaluate(f"scrollTo({{top:{c+(y-c)*i/8},behavior:'instant'}})");await g.wait_for_timeout(70)
    await g.wait_for_timeout(2300)
async def f():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A);J=[]
        for k,L in ST.items():
            for t,w,h,z in(('d',1440,900,1100),('m',390,844,520)):
                g=await (await b.new_context(viewport={'width':w,'height':h},is_mobile=t=='m',has_touch=t=='m',device_scale_factor=2 if t=='m' else 1)).new_page()
                await g.goto(S+k+'/?ap');await g.wait_for_timeout(4200);X=[]
                for q,o in L:
                    await va(g,q,o);X.append(Image.open(io.BytesIO(await g.screenshot())).convert('RGB').resize((z,round(z*h/w)),Image.LANCZOS))
                H=X[0].height;im=Image.new('RGB',(z,H*len(X)));[im.paste(x,(0,H*i)) for i,x in enumerate(X)]
                im.save(f'{I}{k}-{t}.webp',quality=80,method=6);X[0].save(f'{I}{k}-{t}1.webp',quality=82,method=6);await g.close()
        async def tuile(k,ph,bg,w,h,mob=False,sc=1):
            g=await (await b.new_context(viewport={'width':w,'height':h},is_mobile=mob,has_touch=mob,device_scale_factor=sc)).new_page();await g.goto(S+k+'/?ap&calme');await g.wait_for_timeout(900)
            if ph: await g.evaluate("([p,b])=>{for(const i of document.querySelectorAll('.he img')){i.srcset='';i.src='../img/'+p+'.webp'}if(b){document.querySelector('.he').style.background=b;const s=document.createElement('style');s.textContent=`.he .po img,.he .ch img{object-position:50% 20%}`;document.head.append(s)}return Promise.all([...document.querySelectorAll('.he img')].map(i=>i.decode()))}",[ph,bg])
            m=await g.evaluate("""()=>{const h=document.querySelector('[data-g]'),r=h.getBoundingClientRect(),n=document.querySelector('.nav [data-n]'),q=n.getBoundingClientRect(),c=getComputedStyle(h),d=getComputedStyle(n),W=innerWidth,fs=parseFloat(c.fontSize),o={b:[r.left/W,r.bottom/W,r.width/W,(+(W<700&&h.dataset.mhp||h.dataset.mh))*innerHeight/W],f:c.fontFamily.split(',')[0],g:c.fontWeight,u:+(c.textTransform==='uppercase'),ls:+(parseFloat(c.letterSpacing)/fs||0).toFixed(3),lh:+(parseFloat(c.lineHeight)/fs).toFixed(3),k:c.color,a:+(c.textAlign==='center'),n:[q.left/W,(q.top+q.height*.72)/W,parseFloat(d.fontSize)/W],nk:d.color};if(W<1000&&W>700&&/Anton|Bag/.test(o.f))document.querySelector('.he p').style.visibility='hidden';h.style.visibility='hidden';n.style.visibility='hidden';o.b=o.b.map(x=>+x.toFixed(4));o.n=o.n.map(x=>+x.toFixed(4));return o}""")
            await g.wait_for_timeout(300);im=Image.open(io.BytesIO(await g.screenshot())).convert('RGB');await g.close();return m,im
        for n,(k,ph,bg) in enumerate(TU):
            m,im=await tuile(k,ph,bg,900,1146);m['s']=k;im.resize((480,611),Image.LANCZOS).save(f'{I}t{n+1}.webp',quality=80,method=6);J.append(m)
        G={}
        for n,k in enumerate(list(ST)):
            m,im=await tuile(k,0,0,1100,680);m2,i2=await tuile(k,0,0,390,496,True,2);G[k]=[m,m2]
            im.save(f'{I}{k}-g.webp',quality=84,method=6);i2.save(f'{I}{k}-p.webp',quality=84,method=6)
        json.dump({'D':J,'G':G},open('/home/claude/work/mur4.json','w'),ensure_ascii=False)
        await b.close()
asyncio.run(f())
