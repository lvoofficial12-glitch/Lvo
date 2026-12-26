from cap import *
O='/home/claude/work/a5/';import os
async def f():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A)
        for t in 'dm':
            M=t=='m';w,h=(390,844) if M else (1440,900);g=await (await b.new_context(viewport={'width':w,'height':h},is_mobile=M,has_touch=M)).new_page();g.on('pageerror',lambda e:print(t,'ERR',str(e)[:300]));g.on('response',lambda r:r.status>399 and print(r.status,r.url[-40:]))
            n=0
            async def s():
                nonlocal n;await g.screenshot(path=f'{O}{t}{n}.jpg',type='jpeg',quality=82);n+=1
            I=lambda:g.evaluate("[...document.querySelectorAll('.scn2 video')].map(v=>[v.src.split('/').pop(),+v.currentTime.toFixed(1),v.paused])")
            await g.goto(f'http://127.0.0.1:{PORT}/lvo-site/');await g.wait_for_timeout(3000);await s()
            await g.fill('#nom0','plombier');await g.click('.ent .b');await g.wait_for_timeout(5000);print(t,await I());await s()
            await g.fill('#metier','resto');await g.wait_for_timeout(1500);await s();await g.wait_for_timeout(2500);print(t,await I());await s()
            await g.fill('#metier','Astrologue');await g.keyboard.press('Enter');await g.wait_for_timeout(2500);await s()
            await g.evaluate("(()=>{const r=document.querySelector('.pist input');r.value=600;r.dispatchEvent(new Event('input'));r.dispatchEvent(new Event('change'))})()");await g.wait_for_timeout(1200);print(t,'curseur',await I())
            await g.click('.jeu');await g.wait_for_timeout(400);print(t,'pause',await I());await g.click('.jeu')
            if M: await g.click('.sg button:first-child');await g.wait_for_timeout(3000);print('ordi',await I());await s()
            await g.click('.voir');await g.wait_for_timeout(5000);await s();await g.click('dialog button')
            await g.evaluate("document.querySelector('.fo').scrollIntoView()");await g.wait_for_timeout(900);await g.click('[data-va="1"]:visible');await g.wait_for_timeout(300);print('er',await g.inner_text('#er-nom'))
            await g.fill('#f-nom','Luc');await g.fill('#f-joi','819 555 0199');await g.keyboard.press('Enter');await g.wait_for_timeout(700);await g.click('.ch label:visible');await g.click('[data-va="2"]:visible');await g.wait_for_timeout(700);await s();await g.click('.fo [type=submit]:visible');await g.wait_for_timeout(1200);await s();print((await g.inner_text('.env pre')).replace('\n',' / '))
            await g.close()
        await b.close()
asyncio.run(f())
