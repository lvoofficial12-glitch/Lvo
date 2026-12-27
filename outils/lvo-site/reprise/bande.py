# défile avec de vrais coups de molette (réglage Windows de Zack) et photographie en continu
from cap import *
import sys,os
async def f():
    w,h,sel,n=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3],int(sys.argv[4]);pg=sys.argv[5] if len(sys.argv)>5 else ''
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A);g=await (await b.new_context(viewport={'width':w,'height':h},reduced_motion='reduce')).new_page();g.on('pageerror',lambda e:print('ERR',e))
        await g.goto(f'http://127.0.0.1:{PORT}/lvo-site/{pg}?q=video');await g.wait_for_timeout(8000);await g.mouse.move(w*.45,h*.6)
        await g.evaluate(f"(()=>{{const e=document.querySelector('{sel}');scrollTo({{top:e.getBoundingClientRect().top+scrollY-500,behavior:'instant'}})}})()");await g.wait_for_timeout(1500);os.system('rm -f /tmp/fb*.jpg')
        for i in range(n):
            if i%5<3: await g.mouse.wheel(0,100)
            await g.screenshot(path=f'/tmp/fb{i:03}.jpg',type='jpeg',quality=60)
        print(await g.evaluate('scrollY'));await b.close()
asyncio.run(f())
