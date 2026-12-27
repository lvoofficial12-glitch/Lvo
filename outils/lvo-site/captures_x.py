# captures des 58 sites : tuiles du mur (t), écran d'ouverture (g ordinateur, p téléphone), bande de 4 arrêts (d)
import sys; sys.path.insert(0,'/home/claude/work')
from cap import *
import io
from PIL import Image
R='/home/claude/lvo/';O=R+'lvo-site/img/x/'
import re
ARR=re.search(r'ARR="""(.*?)"""',open(R+'outils/lvo-site/films.py').read(),re.S).group(1)
K=[l.split('|')[0] for l in open(R+'outils/lvo-site/metiers.txt') if l[0]!='#' and l.strip()]
SM=set('fleuriste resto design tresses neige glace paysagiste toilettage'.split())
BANDE='bande' in sys.argv
if len(sys.argv)>1 and not BANDE: K=sys.argv[1].split(',')
async def f():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A);se=asyncio.Semaphore(3)
        async def ouvre(k,w,h,M=False,sc=1):
            g=await (await b.new_context(viewport={'width':w,'height':h},is_mobile=M,has_touch=M,device_scale_factor=sc)).new_page();await g.goto(f'http://127.0.0.1:{PORT}/lvo-site/sites/'+(f'm/{k}.html?ap' if k in SM else f'x/?ap&m={k}'));await g.wait_for_timeout(6000);return g
        async def pr(g): return Image.open(io.BytesIO(await g.screenshot())).convert('RGB')
        async def un(k):
            async with se:
                g=await ouvre(k,1280,800);X=[await pr(g)];pass
                X[0].resize((1280,800),Image.LANCZOS).save(f'{O}{k}-g.webp',quality=86,method=5)
                Z=await g.evaluate('ARRETS()' if k in SM else ARR)
                for y in (Z[2][0],Z[-3][0],Z[-2][0]):
                    await g.evaluate(f'scrollTo(0,{y})');await g.wait_for_timeout(1500);X.append(await pr(g))
                im=Image.new('RGB',(1280,3200));[im.paste(x,(0,i*800)) for i,x in enumerate(X)];im.save(f'{O}{k}-d.webp',quality=80,method=5);await g.close()
                if BANDE: return
                g=await ouvre(k,390,844,True,1.6);(await pr(g)).save(f'{O}{k}-p.webp',quality=78,method=5);await g.close()
                g=await ouvre(k,900,1146);z=await pr(g);z.resize((480,611),Image.LANCZOS).save(f'{O}{k}-t.webp',quality=82,method=5);z.resize((800,1018),Image.LANCZOS).save(f'{O}{k}-h.webp',quality=84,method=5);await g.close()
        await asyncio.gather(*[un(k) for k in K]);await b.close()
asyncio.run(f());print('captures ok')
