from cap import *
import re
K=[l.split('|')[0] for l in open('/home/claude/lvo/outils/lvo-site/metiers.txt') if l[0]!='#' and l.strip()]
async def f():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A);se=asyncio.Semaphore(3)
        async def un(k,t):
            async with se:
                w,h=(1280,800) if t=='d' else (390,780);M=t=='m'
                g=await (await b.new_context(viewport={'width':w,'height':h},is_mobile=M,has_touch=M)).new_page();g.on('pageerror',lambda e:print(k,'ERR',str(e)[:200]));g.on('console',lambda m:m.type=='error' and print(k,'CON',m.text[:300]))
                await g.goto(f'http://127.0.0.1:{PORT}/lvo-site/sites/x/?m={k}');await g.wait_for_timeout(6500)
                r=await g.evaluate("(()=>{const a=document.querySelector('h1').getBoundingClientRect(),b=document.querySelector('.he .ba').getBoundingClientRect();return [document.documentElement.scrollWidth,Math.round(a.right),Math.round(b.bottom),Math.round(a.bottom),Math.round(b.top)]})()")
                if r[0]>w or r[1]>w+2 or r[2]>h+2 or r[3]>r[4]+30: print(k,t,r)
                await g.screenshot(path=f'/home/claude/work/x/h-{t}-{k}.jpg',type='jpeg',quality=80);await g.close()
        await asyncio.gather(*[un(k,t) for k in K for t in 'dm']);await b.close()
asyncio.run(f())
