from cap import *
import sys
M=sys.argv[1]=='m';PG=sys.argv[2] if len(sys.argv)>2 else '';N=int(sys.argv[3]) if len(sys.argv)>3 else 24
async def f():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A);w,h=(390,844) if M else (1440,900)
        g=await (await b.new_context(viewport={'width':w,'height':h},is_mobile=M,has_touch=M)).new_page();g.on('pageerror',lambda e:print('ERR',str(e)[:300]));g.on('console',lambda m:m.type=='error' and print('CON',m.text[:200]));g.on('response',lambda r:r.status>399 and print(r.status,r.url))
        await g.goto(f'http://127.0.0.1:{PORT}/lvo-site/{PG}');await g.wait_for_timeout(5000);H=await g.evaluate('document.body.scrollHeight');print('ecrans',round(H/h,1),'large',await g.evaluate('document.documentElement.scrollWidth'))
        for i in range(N):
            y=int((H-h)*i/(N-1));c=await g.evaluate('scrollY')
            for q in range(1,6): await g.evaluate(f"scrollTo({{top:{c+(y-c)*q/5},behavior:'instant'}})");await g.wait_for_timeout(60)
            await g.wait_for_timeout(1500);await g.screenshot(path=f'/home/claude/work/n/{i:02d}.jpg',type='jpeg',quality=80)
        await b.close()
asyncio.run(f())
