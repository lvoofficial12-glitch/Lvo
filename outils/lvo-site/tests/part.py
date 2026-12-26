from cap import *
async def f():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A)
        for u,o in(('','partage'),('en/','partage-en')):
            g=await b.new_page(viewport={'width':1200,'height':630});await g.goto(f'http://127.0.0.1:{PORT}/lvo-site/{u}');await g.add_style_tag(content='.top nav,.top .lg,.top .b,.ent{display:none!important}');await g.wait_for_timeout(5500);await g.screenshot(path=f'/home/claude/lvo/lvo-site/img/{o}.jpg',type='jpeg',quality=86)
        await b.close()
asyncio.run(f())
