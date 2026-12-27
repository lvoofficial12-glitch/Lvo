# visite complète : une capture par écran
from cap import *
import sys,os
async def f():
    w,h=int(sys.argv[1]),int(sys.argv[2]);pg=sys.argv[3] if len(sys.argv)>3 else '';out=sys.argv[4] if len(sys.argv)>4 else 'tr'
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A);g=await (await b.new_context(viewport={'width':w,'height':h},reduced_motion='reduce',has_touch=w<700,is_mobile=w<700,device_scale_factor=2 if w<700 else 1)).new_page();g.on('pageerror',lambda e:print('ERR',e))
        await g.goto(f'http://127.0.0.1:{PORT}/lvo-site/{pg}?q=video');await g.wait_for_timeout(8500);H=await g.evaluate('document.documentElement.scrollHeight');os.system(f'rm -f /tmp/{out}*.jpg');y=0;i=0
        while y<H-h*.3:
            await g.evaluate(f'scrollTo({{top:{y},behavior:"instant"}})');await g.wait_for_timeout(1500);await g.screenshot(path=f'/tmp/{out}{i:02}.jpg',type='jpeg',quality=80);i+=1;y+=h*.95
        print(H,i);await b.close()
asyncio.run(f())
