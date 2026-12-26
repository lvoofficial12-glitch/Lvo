# captures des 58 sites : tuiles du mur (t), écran d'ouverture (g ordinateur, p téléphone), bande de 4 arrêts (d)
import sys; sys.path.insert(0,'/home/claude/work')
from cap import *
import io
from PIL import Image
R='/home/claude/lvo/';O=R+'lvo-site/img/x/'
K=[l.split('|')[0] for l in open(R+'outils/lvo-site/metiers.txt') if l[0]!='#' and l.strip()]
if len(sys.argv)>1: K=sys.argv[1].split(',')
async def f():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A);se=asyncio.Semaphore(3)
        async def ouvre(k,w,h,M=False,sc=1):
            g=await (await b.new_context(viewport={'width':w,'height':h},is_mobile=M,has_touch=M,device_scale_factor=sc)).new_page();await g.goto(f'http://127.0.0.1:{PORT}/lvo-site/sites/x/?ap&m={k}');await g.wait_for_timeout(6000);return g
        async def pr(g): return Image.open(io.BytesIO(await g.screenshot())).convert('RGB')
        async def un(k):
            async with se:
                g=await ouvre(k,1280,800);X=[await pr(g)];L=await g.evaluate('SITE.long()')
                X[0].resize((1100,688),Image.LANCZOS).save(f'{O}{k}-g.webp',quality=80,method=5)
                for y in (.30,.62,.86):
                    await g.evaluate(f'scrollTo(0,{L*y})');await g.wait_for_timeout(1500);X.append(await pr(g))
                im=Image.new('RGB',(900,2250));[im.paste(x.resize((900,563),Image.LANCZOS),(0,int(i*562.5))) for i,x in enumerate(X)];im.save(f'{O}{k}-d.webp',quality=74,method=5);await g.close()
                g=await ouvre(k,390,844,True,1.6);(await pr(g)).save(f'{O}{k}-p.webp',quality=78,method=5);await g.close()
                g=await ouvre(k,900,1146);(await pr(g)).resize((480,611),Image.LANCZOS).save(f'{O}{k}-t.webp',quality=78,method=5);await g.close()
        await asyncio.gather(*[un(k) for k in K]);await b.close()
asyncio.run(f());print('captures ok')
