from cap import *
async def f():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A);g=await (await b.new_context(viewport={'width':1600,'height':850})).new_page();g.on('pageerror',lambda e:print('ERR',e));await g.goto(f'http://127.0.0.1:{PORT}/lvo-site/?q=direct');await g.wait_for_timeout(10000)
        await g.fill('#nom0','coiffeuse');await g.wait_for_timeout(4500);await g.screenshot(path='/tmp/ds0.jpg',type='jpeg');print(await g.evaluate("[...document.querySelectorAll('.ved video')].map(v=>v.src.slice(-20)+v.paused)"))
        for i,y in enumerate((130,330,620,1000)): await g.evaluate(f"scrollTo({{top:{y},behavior:'instant'}})");await g.wait_for_timeout(1500);await g.screenshot(path=f'/tmp/ds{i+1}.jpg',type='jpeg')
        print(await g.evaluate("[...document.querySelectorAll('.ved video')].map(v=>v.paused)"));await g.evaluate("scrollTo(0,0)");await g.wait_for_timeout(1500);await g.click('.ent .b');await g.wait_for_timeout(5500);await g.screenshot(path='/tmp/ds5.jpg',type='jpeg');await b.close()
asyncio.run(f())
