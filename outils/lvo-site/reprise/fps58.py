from cap import *
import sys
K=sys.argv[1].split(',')
async def f():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A);R=[]
        for k in K:
            g=await (await b.new_context(viewport={'width':1440,'height':860})).new_page();g.on('pageerror',lambda e:print(k,'ERR',e));g.on('response',lambda r:r.status>399 and print(k,r.status,r.url))
            await g.goto(f'http://127.0.0.1:{PORT}/lvo-site/sites/m/{k}.html');await g.wait_for_timeout(2600)
            r=await g.evaluate("""new Promise(res=>{let a=[],l=performance.now(),y=0,H=document.documentElement.scrollHeight-innerHeight,t0=l,S={};const f=n=>{const d=n-l;l=n;const c=document.elementFromPoint(innerWidth/2,innerHeight/2)?.closest('section')?.className||'';(S[c]??=[]).push(d);y=(n-t0)/9000*H;scrollTo(0,y);if(n-t0<9000)requestAnimationFrame(f);else res(Object.entries(S).filter(x=>x[1].length>5).map(([c,x])=>[c,Math.round(1000*x.length/x.reduce((p,q)=>p+q,0))]))};requestAnimationFrame(f)})""")
            m=min(x[1] for x in r);R.append((m,k,r));await g.close()
        for x in sorted(R)[:26]: print(*x)
        print('mediane',sorted(R)[len(R)//2][0]);await b.close()
asyncio.run(f())
