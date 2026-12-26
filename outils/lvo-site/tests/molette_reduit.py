from cap import *
import sys,json
# vrais coups de molette : position de la page et des éléments épinglés à chaque image
async def f():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A)
        g=await (await b.new_context(viewport={'width':1920,'height':950},reduced_motion='reduce')).new_page();g.on('pageerror',lambda e:print('ERR',e));q=sys.argv[1] if len(sys.argv)>1 else ''
        await g.goto(f'http://127.0.0.1:{PORT}/lvo-site/{q}');await g.wait_for_timeout(8000);await g.mouse.move(900,500)
        await g.evaluate("""()=>{self.R=[];const C=['.re','.sv5','.et'].map(s=>document.querySelector(s+' .col')).filter(Boolean);const f=t=>{R.push([+t.toFixed(1),Math.round(scrollY*10)/10,...C.map(c=>Math.round(c.getBoundingClientRect().top*10)/10)]);requestAnimationFrame(f)};requestAnimationFrame(f)}""")
        H=await g.evaluate('document.documentElement.scrollHeight')
        while await g.evaluate('scrollY')<H-1000:
            for _ in range(5): await g.mouse.wheel(0,100);await g.wait_for_timeout(70)
            await g.wait_for_timeout(500)
        R=await g.evaluate('R');json.dump(R,open('/tmp/R.json','w'));await b.close()
    v=[(R[i][0],R[i][1],R[i][1]-R[i-1][1],R[i][0]-R[i-1][0]) for i in range(1,len(R))]
    print('images',len(R),'fps',round(1000*len(R)/(R[-1][0]-R[0][0]),1));print('reculs',[(round(a),round(y),round(d,1)) for a,y,d,_ in v if d<-.5][:20]);print('gels',[(round(y),round(t)) for a,y,d,t in v if t>45][:40])
    # à-coups : changement brusque de vitesse
    s=[(round(v[i][1]),round(v[i-1][2],1),round(v[i][2],1),round(v[i+1][2],1)) for i in range(1,len(v)-1) if abs(v[i][2]-(v[i-1][2]+v[i+1][2])/2)>12];print('à-coups',len(s),s[:40])
asyncio.run(f())
