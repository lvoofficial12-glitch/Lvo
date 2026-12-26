from cap import *
O='/home/claude/work/v7/';import os,sys;os.makedirs(O,exist_ok=True)
Q=sys.argv[1] if len(sys.argv)>1 else ''
async def f():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A)
        for t in (sys.argv[2] if len(sys.argv)>2 else 'dm'):
            M=t=='m';w,h=(390,844) if M else (1440,900);g=await (await b.new_context(viewport={'width':w,'height':h},is_mobile=M,has_touch=M)).new_page();g.on('pageerror',lambda e:print(t,'ERR',str(e)[:400]));g.on('console',lambda x:x.type=='error' and print(t,x.text[:200]));g.on('response',lambda r:r.status>399 and print(r.status,r.url[-40:]))
            await g.goto(f'http://127.0.0.1:{PORT}/lvo-site/{Q}',wait_until='commit')
            for i in range(9):
                await g.wait_for_timeout(500);await g.screenshot(path=f'{O}{t}c{i}.jpg',type='jpeg',quality=80);print(t,i,await g.evaluate("[document.documentElement.className,document.querySelector('.pc b')?.textContent,Math.round(performance.now()),sessionStorage.getItem('lvo-q')]"))
            await g.close()
        await b.close()
asyncio.run(f())
