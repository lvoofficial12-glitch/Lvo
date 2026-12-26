from cap import *
import glob
R='/home/claude/lvo/lvo-site/'
P=[x[len(R):] for x in glob.glob(R+'*.html')+glob.glob(R+'en/*.html')]+['sites/x/?m='+l.split('|')[0] for l in open('/home/claude/lvo/outils/lvo-site/metiers.txt') if l[0]!='#' and l.strip()]
async def f():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A);n=0
        for u in P:
            for w,h in((320,640),(390,844),(768,1024),(1024,768),(1920,1080)):
                g=await (await b.new_context(viewport={'width':w,'height':h},is_mobile=w<800,has_touch=w<800)).new_page();E=[]
                g.on('pageerror',lambda e:E.append(str(e)[:150]));g.on('response',lambda r:r.status>399 and E.append(f'{r.status} {r.url}'))
                await g.goto(f'http://127.0.0.1:{PORT}/lvo-site/{u}?calme' if 'sites' not in u else f'http://127.0.0.1:{PORT}/lvo-site/{u}&calme&nom=Plomberie%20Saint-Germain');await g.wait_for_timeout(450)
                r=await g.evaluate("""()=>{const W=innerWidth,o=[];if(document.documentElement.scrollWidth>W)o.push('large '+document.documentElement.scrollWidth);for(const e of document.querySelectorAll('h1,h2,h3,main p,main a.b,main button,label')){const r=e.getBoundingClientRect();if(e.tagName=='H1'&&r.height<20&&!e.closest('[hidden]'))o.push('H1 vide');if(r.width&&(r.right>W+3||r.left<-3)&&!e.closest('.bd2,.ru,.pu,.ra,.som,.re article,.fl,.tr div,.hz,.cl,.rb,.vo,.fi,[aria-hidden]')&&getComputedStyle(e).visibility!='hidden')o.push(e.tagName+' '+e.textContent.trim().slice(0,24)+' '+Math.round(r.left)+'-'+Math.round(r.right))}return o.slice(0,4)}""")
                n+=1
                if r or E: print(u,w,r,E)
                await g.close()
        print('pages',len(P),'essais',n);await b.close()
asyncio.run(f())
