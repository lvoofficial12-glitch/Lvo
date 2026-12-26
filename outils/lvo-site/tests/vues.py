from cap import *
import sys,os;O='/home/claude/work/v7/'
# usage : page q t n  -> n vues réparties
async def f():
    pg,q,t,n=sys.argv[1],sys.argv[2],sys.argv[3],int(sys.argv[4]);M=t=='m';w,h=(390,844) if M else (1440,900)
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A);g=await (await b.new_context(viewport={'width':w,'height':h},is_mobile=M,has_touch=M)).new_page();g.on('pageerror',lambda e:print('ERR',str(e)[:400]));g.on('response',lambda r:r.status>399 and print(r.status,r.url[-50:]))
        await g.goto(f'http://127.0.0.1:{PORT}/lvo-site/{pg}?q={q}');await g.wait_for_timeout(7500);H=await g.evaluate('document.documentElement.scrollHeight-innerHeight');y=0
        for i in range(n):
            T=H*i/(n-1)
            while y<T: y=min(T,y+300);await g.evaluate(f"scrollTo({{top:{y},behavior:'instant'}})");await g.wait_for_timeout(50)
            await g.wait_for_timeout(1100);await g.screenshot(path=f'{O}s{i:02}.jpg',type='jpeg',quality=78)
        print(await g.evaluate("[document.documentElement.className,document.documentElement.scrollWidth]"));await b.close()
asyncio.run(f())
