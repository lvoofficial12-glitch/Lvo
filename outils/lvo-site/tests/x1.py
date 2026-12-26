from cap import *
import sys
K=sys.argv[1].split(',');T=sys.argv[2] if len(sys.argv)>2 else 'dm';N=int(sys.argv[3]) if len(sys.argv)>3 else 12
async def f():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A)
        for k in K:
            for t in T:
                w,h=(1280,800) if t=='d' else (390,844);M=t=='m'
                g=await (await b.new_context(viewport={'width':w,'height':h},is_mobile=M,has_touch=M)).new_page();g.on('pageerror',lambda e:print(k,'ERR',str(e)[:300]));g.on('console',lambda m:m.type=='error' and print(k,'CON',m.text[:400]))
                await g.goto(f'http://127.0.0.1:{PORT}/lvo-site/sites/x/?m={k}');await g.wait_for_timeout(5000);L=await g.evaluate('SITE.long()');sw=await g.evaluate('document.documentElement.scrollWidth')
                if sw>w: print(k,t,'LARGE',sw)
                for i in range(N):
                    await g.evaluate(f"scrollTo(0,{L*i/(N-1)})");await g.wait_for_timeout(900);await g.screenshot(path=f'/home/claude/work/x/{k}-{t}{i:02d}.jpg',type='jpeg',quality=78)
                await g.close()
        await b.close()
asyncio.run(f())
