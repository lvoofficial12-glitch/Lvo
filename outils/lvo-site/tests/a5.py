from cap import *
O='/home/claude/work/a5/';import os,sys;os.makedirs(O,exist_ok=True);T=sys.argv[1] if len(sys.argv)>1 else 'dm'
async def f():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A)
        for t in T:
            M=t=='m';w,h=(390,844) if M else (1440,900);g=await (await b.new_context(viewport={'width':w,'height':h},is_mobile=M,has_touch=M)).new_page();g.on('pageerror',lambda e:print(t,'ERR',str(e)[:300]));g.on('response',lambda r:r.status>399 and '/img/x/' not in r.url and print(r.status,r.url))
            n=0
            async def s():
                nonlocal n;await g.screenshot(path=f'{O}{t}{n}.jpg',type='jpeg',quality=82);n+=1
            await g.goto(f'http://127.0.0.1:{PORT}/lvo-site/');await g.wait_for_timeout(4500);await s()
            await g.fill('#nom0','plombier');await g.click('.ent .b');await g.wait_for_timeout(1300);await s();await g.wait_for_timeout(9000);await s();await g.wait_for_timeout(9000);await s()
            await g.fill('#metier','toiletteur pour chiens');await g.wait_for_timeout(3200);await s();await g.wait_for_timeout(12000);await s()
            await g.fill('#metier','Astrologue');await g.keyboard.press('Enter');await g.wait_for_timeout(7000);await s()
            if M: await g.click('.sg button:first-child');await g.wait_for_timeout(7000);await s()
            print(t,await g.evaluate("[document.querySelectorAll('.scn2 iframe').length,document.documentElement.scrollWidth,Math.round(document.body.scrollHeight/innerHeight*10)/10]"))
            await g.click('.voir');await g.wait_for_timeout(5000);await s();await g.close()
        await b.close()
asyncio.run(f())
