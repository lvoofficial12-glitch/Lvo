# captures des 58 sites : tuiles du mur (t), écran d'ouverture (g ordinateur, p téléphone), bande de 4 arrêts (d)
import sys; sys.path.insert(0,'/home/claude/work')
from cap import *
import io
from PIL import Image
R='/home/claude/lvo/';O=R+'lvo-site/img/x/'
import re
ARR=re.search(r'ARR="""(.*?)"""',open(R+'outils/lvo-site/films.py').read(),re.S).group(1)
K=[l.split('|')[0] for l in open(R+'outils/lvo-site/metiers.txt') if l[0]!='#' and l.strip()]
SM=set(K);A2={'resto','fleuriste','neige','glace','design'}
BANDE='bande' in sys.argv
if len(sys.argv)>1 and not BANDE: K=[k for k in sys.argv[1].split(',')]
async def f():
    async with async_playwright() as p:
        for k in K:
            k=k+'2' if k in A2 else k
            b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A)
            async def ouvre(w,h,M=False,sc=1):
                g=await (await b.new_context(viewport={'width':w,'height':h},is_mobile=M,has_touch=M,device_scale_factor=sc)).new_page();await g.goto(f'http://127.0.0.1:{PORT}/lvo-site/sites/m/{k}.html');await g.wait_for_timeout(7500);return g
            async def pr(g): return Image.open(io.BytesIO(await g.screenshot())).convert('RGB')
            g=await ouvre(1280,800);X=[await pr(g)];X[0].save(f'{O}{k}-g.webp',quality=86,method=5)
            Z=await g.evaluate("[...document.querySelectorAll('#services,.m2,.m3,.m1,#outil,#demande')].map(e=>e.getBoundingClientRect().top+scrollY-(e.className.includes('m2')?0:60))")
            Z=sorted(Z);Z=[Z[0],Z[len(Z)//2],Z[-1]]
            for y in Z:
                for q in (3,2,1,0): await g.evaluate(f'scrollTo(0,{y}-{q}*160)');await g.wait_for_timeout(120)
                await g.wait_for_timeout(2600);X.append(await pr(g))
            im=Image.new('RGB',(1280,3200));[im.paste(x,(0,i*800)) for i,x in enumerate(X)];im.save(f'{O}{k}-d.webp',quality=80,method=5)
            g=await ouvre(390,844,True,1.6);(await pr(g)).save(f'{O}{k}-p.webp',quality=78,method=5)
            g=await ouvre(900,1146);Z=await g.evaluate("[...document.querySelectorAll('main>section,main .pin-spacer>section')].slice(1).filter(e=>!/questions/.test(e.id)&&e.offsetHeight>400).map(e=>e.getBoundingClientRect().top+scrollY-(/m2|f2/.test(e.className)?0:40))")
            Z=[0]+([Z[0],Z[len(Z)//2],Z[-1]] if len(Z)>2 else (Z+Z+Z)[:3])
            for n,y in enumerate(Z):
                if n:
                    for q in (3,2,1,0): await g.evaluate(f'scrollTo(0,{y}-{q}*200)');await g.wait_for_timeout(120)
                    await g.wait_for_timeout(2600)
                z=await pr(g);u='' if not n else str(n+1);z.resize((480,611),Image.LANCZOS).save(f'{O}{k}-t{u}.webp',quality=80,method=5);z.resize((800,1018),Image.LANCZOS).save(f'{O}{k}-h{u}.webp',quality=82,method=5)
            await b.close();print(k,flush=True)
asyncio.run(f());print('captures ok')
