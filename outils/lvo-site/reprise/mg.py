from cap import *
import sys
async def f():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A);i=0
        for q,w,h in(('video',1920,950),('direct',1920,950),('video',390,844)):
            g=await (await b.new_context(viewport={'width':w,'height':h})).new_page();g.on('pageerror',lambda e:print('ERR',e));await g.goto(f'http://127.0.0.1:{PORT}/lvo-site/?q={q}');await g.wait_for_timeout(9500)
            y=await g.evaluate("(()=>{const e=document.querySelector('.mg');return e.getBoundingClientRect().top+scrollY})()")
            for k in range(14): await g.evaluate(f"scrollTo({{top:{y}-900+{k}*69,behavior:'instant'}})");await g.wait_for_timeout(90)
            for t in(500,3500): await g.wait_for_timeout(t);await g.screenshot(path=f'/tmp/mg{i}.jpg',type='jpeg',quality=80);i+=1
        await b.close()
asyncio.run(f())
