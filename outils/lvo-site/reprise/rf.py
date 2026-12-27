from cap import *
async def f():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A);g=await (await b.new_context(viewport={'width':1920,'height':950})).new_page();g.on('pageerror',lambda e:print('ERR',e));await g.goto(f'http://127.0.0.1:{PORT}/lvo-site/?q=direct');await g.wait_for_timeout(6500)
        for i in range(4): await g.screenshot(path=f'/tmp/h{i}.jpg',type='jpeg',quality=80);await g.wait_for_timeout(2300)
        y=await g.evaluate("(()=>{const e=document.querySelector('.sv5');return e.getBoundingClientRect().top+scrollY+(e.offsetHeight-innerHeight)*.375})()")
        for k in range(9): await g.evaluate(f"scrollTo({{top:{y}-800+{k}*100,behavior:'instant'}})");await g.wait_for_timeout(100)
        await g.wait_for_timeout(700);await g.screenshot(path='/tmp/k0.jpg',type='jpeg',quality=85);await g.wait_for_timeout(1500);await g.screenshot(path='/tmp/k1.jpg',type='jpeg',quality=85);await g.wait_for_timeout(4500);await g.screenshot(path='/tmp/k2.jpg',type='jpeg',quality=85);print(await g.evaluate("[document.querySelector('.s2 input').value,document.querySelector('.s2 video').paused,document.querySelector('.s2').className]"));await b.close()
asyncio.run(f())
