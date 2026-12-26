from cap import *
async def f():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A)
        for t,w,h in(('d',1440,900),('m',390,844)):
            M=t=='m'
            for u in('site-web-restaurant','realisations','services','qui-on-est','soumission','en/index'):
                g=await (await b.new_context(viewport={'width':w,'height':h},is_mobile=M,has_touch=M)).new_page();g.on('pageerror',lambda e:print(u,'ERR',str(e)[:300]));await g.goto(f'http://127.0.0.1:{PORT}/lvo-site/{u}.html');await g.wait_for_timeout(3500);n=u.replace('/','_')
                await g.screenshot(path=f'pg/{t}-{n}-0.jpg',type='jpeg',quality=80)
                H=await g.evaluate('document.body.scrollHeight')
                for i,k in enumerate((.3,.6)):
                    for q in range(6): await g.evaluate(f"scrollTo({{top:{H}*{(k-.3)+.3*q/5},behavior:'instant'}})");await g.wait_for_timeout(70)
                    await g.wait_for_timeout(1700);await g.screenshot(path=f'pg/{t}-{n}-{i+1}.jpg',type='jpeg',quality=80)
                await g.close()
        await b.close()
asyncio.run(f())
