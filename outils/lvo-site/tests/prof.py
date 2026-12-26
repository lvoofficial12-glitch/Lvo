# coût processeur par section : script, style, mise en page, peinture (ms par image), sans et avec défilement
from cap import *
import sys,json
async def f():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A)
        for M in ([0,1] if len(sys.argv)<2 else [int(sys.argv[1])]):
            c=await b.new_context(viewport={'width':390,'height':844} if M else {'width':1440,'height':900},is_mobile=bool(M),has_touch=bool(M));g=await c.new_page();await g.goto(f'http://127.0.0.1:{PORT}/lvo-site/');await g.wait_for_timeout(5000)
            cd=await c.new_cdp_session(g);await cd.send('Performance.enable')
            async def me(): 
                r=await cd.send('Performance.getMetrics');return {m['name']:m['value'] for m in r['metrics']}
            print('TEL' if M else 'ORDI');H=await g.evaluate('innerHeight')
            for s in ('.hero','.ate','.bd2','.re','.dec','.sv4','.qui','.faq','.so','.pied'):
                t=await g.evaluate(f"(()=>{{const r=document.querySelector('{s}').getBoundingClientRect();return [r.top+scrollY,r.height]}})()");await g.evaluate(f"scrollTo({{top:{t[0]},behavior:'instant'}})");await g.wait_for_timeout(3500 if s=='.ate' else 1500)
                o=[]
                for mode in ('repos','defile'):
                    a=await me();fr=await g.evaluate("""([mode,top,h])=>new Promise(r=>{let n=0,t0=performance.now();const f=()=>{n++;const e=(performance.now()-t0)/2500;if(mode==='defile')scrollTo({top:top+Math.max(0,h-innerHeight*.5)*Math.min(1,e),behavior:'instant'});e<1?requestAnimationFrame(f):r(n)};f()})""",[mode,t[0],t[1]]);z=await me();k=lambda n:round((z[n]-a[n])*1000/fr,1);o.append(f"{mode}: {fr/2.5:.0f} i/s script {k('ScriptDuration')} style {k('RecalcStyleDuration')} page {k('LayoutDuration')} total {k('TaskDuration')}")
                print(f'{s:6}',' | '.join(o),flush=True)
            await c.close()
        await b.close()
asyncio.run(f())
