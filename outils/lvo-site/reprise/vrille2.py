from cap import *
import sys
async def f():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A);g=await (await b.new_context(viewport={'width':1100,'height':620})).new_page();g.on('pageerror',lambda e:print('ERR',e))
        async def r(ro):
            t=open(sys.argv[1]).read().replace("return m > 11 ? 'video' : 'direct'","return self.__b=performance.now(),'direct'").replace("/swiftshader|llvmpipe|basic render|software/i","/zzz/").replace("while (m > 6 &&","while (false &&").replace("gl.uniformMatrix3fv(U.R, false,","(self.__c ??= []).push([cx, vit, dy, dt, mx, Math.round(now), t0, scrollY]); gl.uniformMatrix3fv(U.R, false,")
            await ro.fulfill(body=t,content_type='text/javascript')
        await g.route('**/mur.js*',r);await g.mouse.move(300,300)
        await g.goto(f'http://127.0.0.1:{PORT}/lvo-site/',wait_until='commit')
        for i in range(60): await g.mouse.move(300+(i*53)%700,200+i*3);await g.wait_for_timeout(120)
        c=await g.evaluate('__c');print('banc a',await g.evaluate('self.__b'),'n',len(c));print('dt min',min(x[3] for x in c),'cx',max(abs(x[0]) for x in c),'vit',max(abs(x[1]) for x in c),'dy',min(x[2] for x in c),max(x[2] for x in c));P=None
        for i,x in enumerate(c):
            if i%12==0 or x[3]<0: print([round(v,3) if abs(v)<1e6 else f'{v:.1e}' for v in x])
        await b.close()
asyncio.run(f())
