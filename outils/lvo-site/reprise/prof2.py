# fluidité : images par seconde, pires images et tâches longues, avec un vrai défilement à la molette / au doigt (compositeur)
from cap import *
import sys
async def f():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A)
        for M,cpu in [((0,1),(1,1),(1,4))[int(x)] for x in (sys.argv[2] if len(sys.argv)>2 else '012')]:
            c=await b.new_context(viewport={'width':390,'height':844} if M else {'width':1440,'height':900},is_mobile=bool(M),has_touch=bool(M));g=await c.new_page()
            await g.add_init_script("self.LT=[];new PerformanceObserver(l=>l.getEntries().forEach(e=>LT.push(Math.round(e.duration)))).observe({type:'longtask',buffered:true})")
            cd=await c.new_cdp_session(g);await cd.send('Emulation.setCPUThrottlingRate',{'rate':cpu});await cd.send('Performance.enable');await g.goto(f'http://127.0.0.1:{PORT}/lvo-site/'+(sys.argv[1] if len(sys.argv)>1 else ''));await g.wait_for_timeout(7000);print('TEL' if M else 'ORDI','processeur /',cpu,'| au chargement, tâches longues:',await g.evaluate('LT.splice(0)'))
            async def me(): return {m['name']:m['value'] for m in (await cd.send('Performance.getMetrics'))['metrics']}
            for s in (sys.argv[3].split(',') if len(sys.argv)>3 else ('.hero','.ate','.bd2','.pile','.mg','.sv5','.qui','.faq','.so','.pied')):
                t=await g.evaluate(f"(()=>{{const r=document.querySelector('{s}').getBoundingClientRect();return [r.top+scrollY,r.height]}})()");await g.evaluate(f"scrollTo({{top:{max(0,t[0]-400)},behavior:'instant'}})");await g.wait_for_timeout(1500);await g.evaluate('LT.splice(0)');a=await me()
                r=await g.evaluate("""([top,h])=>new Promise(r=>{const D=[];let l=0,t0=0;const T=Math.max(2500,h/innerHeight*900);const f=n=>{if(!t0)t0=n;else D.push(n-l);l=n;const e=(n-t0)/T;scrollTo({top:top-300+(h)*Math.min(1,e),behavior:'instant'});if(e<1)requestAnimationFrame(f);else{D.sort((a,b)=>a-b);r([Math.round(1000*D.length/D.reduce((a,b)=>a+b)),Math.round(D[Math.floor(D.length*.95)]),Math.round(D.at(-1))])}};requestAnimationFrame(f)})""",t);z=await me()
                print(f'  {s:6} {r[0]} i/s, 95 % sous {r[1]} ms, pire {r[2]} ms, script+style+page {round((z["ScriptDuration"]+z["RecalcStyleDuration"]+z["LayoutDuration"]-a["ScriptDuration"]-a["RecalcStyleDuration"]-a["LayoutDuration"])*1000/max(1,r[0]*2.5),2)} ms/image, longues {await g.evaluate("LT.splice(0)")}',flush=True)
            await c.close()
        await b.close()
asyncio.run(f())
