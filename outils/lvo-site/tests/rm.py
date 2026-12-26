from cap import *
async def f():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A)
        for i,(w,h) in enumerate(((390,844),(360,640),(768,1024))):
            g=await (await b.new_context(viewport={'width':w,'height':h},is_mobile=True,has_touch=True)).new_page();await g.goto(f'http://127.0.0.1:{PORT}/lvo-site/realisations.html');await g.wait_for_timeout(1500)
            for q in range(8): await g.evaluate(f"scrollTo({{top:document.querySelector('.re').offsetTop+innerHeight*{q}*.14,behavior:'instant'}})");await g.wait_for_timeout(150)
            await g.wait_for_timeout(5000);print(await g.evaluate("[...document.querySelectorAll('video')].map(v=>v.paused?0:1).join('')"));await g.screenshot(path=f'rm{i}.png')
        await b.close()
asyncio.run(f())
