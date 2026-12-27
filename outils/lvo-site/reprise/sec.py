from cap import *
import sys
# sec.py w h q sel:frac,...
async def f():
    w,h,q=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];M=w<941
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A);g=await (await b.new_context(viewport={'width':w,'height':h},is_mobile=M,has_touch=M)).new_page();g.on('pageerror',lambda e:print('ERR',str(e)[:300]))
        await g.goto(f'http://127.0.0.1:{PORT}/lvo-site/?q={q}');await g.wait_for_timeout(9500)
        for i,x in enumerate(sys.argv[4].split(',')):
            s,fr=x.split(':');y=await g.evaluate(f"(()=>{{const e=document.querySelector('{s}');return e.getBoundingClientRect().top+scrollY+Math.max(0,e.offsetHeight-innerHeight)*{fr}}})()")
            for k in range(6,-1,-1): await g.evaluate(f"scrollTo({{top:{y}-{k}*120,behavior:'instant'}})");await g.wait_for_timeout(60)
            await g.wait_for_timeout(3300);await g.screenshot(path=f'/tmp/z{i:02}.jpg',type='jpeg',quality=85)
        await b.close()
asyncio.run(f())
