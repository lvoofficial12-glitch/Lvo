from cap import *
import sys
async def f():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A);i=0
        for q,w,h in(('direct',1920,950),('video',1366,650),('video',390,844)):
            g=await (await b.new_context(viewport={'width':w,'height':h},is_mobile=w<700,has_touch=w<700)).new_page();g.on('pageerror',lambda e:print('ERR',e));await g.goto(f'http://127.0.0.1:{PORT}/lvo-site/?q={q}');await g.wait_for_timeout(10500 if q=='direct' else 8500)
            for t in (0,6500,6500): await g.wait_for_timeout(t);await g.screenshot(path=f'/tmp/hv{i}.jpg',type='jpeg',quality=85);i+=1
            await g.close()
        await b.close()
asyncio.run(f())
