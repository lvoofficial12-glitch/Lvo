from cap import *
import sys,os
async def f():
    w,h=(390,844) if sys.argv[2]=='m' else (1600,1000)
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A)
        for k in sys.argv[1].split(','):
            g=await (await b.new_context(viewport={'width':w,'height':h},is_mobile=w<700)).new_page();g.on('pageerror',lambda e:print(k,'ERR',e));g.on('response',lambda r:r.status>399 and print(k,r.url));await g.goto(f'http://127.0.0.1:{PORT}/lvo-site/sites/m/{k}.html?ap');await g.wait_for_timeout(3200)
            for i,(y,_) in enumerate(await g.evaluate('ARRETS()')):
                await g.evaluate(f'scrollTo(0,{y})');await g.wait_for_timeout(1500 if i else 200);await g.screenshot(path=f'/tmp/vm-{k}-{i:02}.jpg',type='jpeg',quality=82)
            print(k,i+1,'débord',await g.evaluate('document.documentElement.scrollWidth-innerWidth'));await g.close()
        await b.close()
asyncio.run(f())
