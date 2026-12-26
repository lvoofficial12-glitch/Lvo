from cap import *
async def f():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A)
        for M,cpu in ((0,1),(1,4)):
            for k in ('resto','toilettage','design','garage'):
                c=await b.new_context(viewport={'width':390,'height':844} if M else {'width':1440,'height':900},is_mobile=bool(M),has_touch=bool(M));g=await c.new_page();g.on('pageerror',lambda e:print('ERR',e));cd=await c.new_cdp_session(g);await cd.send('Emulation.setCPUThrottlingRate',{'rate':cpu})
                await g.goto(f'http://127.0.0.1:{PORT}/lvo-site/sites/x/?m={k}');await g.wait_for_timeout(6000);fx=await g.evaluate("!!document.querySelector('.fix')")
                r=await g.evaluate("""()=>new Promise(r=>{const D=[],L=SITE.long(),B={};let l=0,t0=0;const f=n=>{if(!t0)t0=n;else{D.push(n-l);const e=[...document.querySelectorAll('section')].find(s=>{const q=s.getBoundingClientRect();return q.top<=innerHeight/2&&q.bottom>innerHeight/2});if(e)(B[e.className]??=[]).push(n-l)}l=n;const e=(n-t0)/14000;scrollTo(0,L*Math.min(1,e));if(e<1)requestAnimationFrame(f);else r([Math.round(1000*D.length/D.reduce((a,b)=>a+b)),Object.entries(B).map(([k,v])=>k+' '+Math.round(1000*v.length/v.reduce((a,b)=>a+b))+' (pire '+Math.round(Math.max(...v))+')').join(', ')])};requestAnimationFrame(f)})""");print('TEL/4' if M else 'ORDI',k,'image fixe' if fx else 'vivante',r,flush=True);await c.close()
        await b.close()
asyncio.run(f())
