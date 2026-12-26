# filme les 58 métiers à 60 images par seconde avec une horloge contrôlée : films.py [clés] ; réalisations avec nom dans P
import sys, os, base64, time, json; sys.path.insert(0,'/home/claude/work')
from cap import *
import subprocess
from urllib.parse import quote
R='/home/claude/lvo/lvo-site/';FPS=60
P={'electricien':'Voltia','tresses':'Couronne','neige':'Blanc Matin','resto':'Braise','fleuriste':'Pivoine','design':'Nordet'}
T=[l.split('|')[0] for l in open('/home/claude/lvo/outils/lvo-site/metiers.txt') if l[0]!='#' and l.strip()]
K=sys.argv[1].split(',') if len(sys.argv)>1 and sys.argv[1] else T
MX=int(sys.argv[2]) if len(sys.argv)>2 else 0
H="(()=>{let q=[],n=0;self.__t=1000;self.requestAnimationFrame=f=>{q.push(f);return ++n};self.__pas=(ms,y)=>{scrollTo(0,y);self.__t+=ms;const a=q;q=[];a.forEach(f=>f(self.__t))}})()"
async def film(b,k,t):
    o=f'{R}vid/{k}-{t}'
    if os.path.exists(o+'.ok') and not MX: return
    M=t=='m';w,h,z=(390,844,1) if M else (1280,800,.75);c=await b.new_context(viewport={'width':w,'height':h},is_mobile=M,has_touch=M,device_scale_factor=z);await c.add_init_script(H);g=await c.new_page();g.on('pageerror',lambda e:print(k,e,flush=True));t0=time.time()
    await g.goto(f'http://127.0.0.1:{PORT}/lvo-site/sites/x/?ap&gl&m={k}&nom={quote(P.get(k,"Votre entreprise"))}');await g.wait_for_timeout(2500)
    for _ in range(40):
        if await g.evaluate("document.documentElement.classList.contains('pr')&&[...document.images].every(i=>i.complete)"): break
        await g.wait_for_timeout(200)
    L=await g.evaluate('SITE.long()');dur=2+L/h/1.02+1;N=MX or int(dur*FPS);cd=await c.new_cdp_session(g)
    ff=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-c:v','mjpeg','-r',str(FPS),'-i','-','-vf','format=yuv420p,scale=trunc(iw/2)*2:trunc(ih/2)*2','-c:v','libx264','-preset','veryfast','-crf','29','-g','120','-movflags','+faststart',o+'.mp4'],stdin=subprocess.PIPE,stderr=subprocess.DEVNULL)
    for i in range(N):
        s=i/FPS;u=min(1,max(0,(s-2)/(dur-3)));u=(u*u*(3-2*u))*.2+u*.8
        await g.evaluate(f'__pas({1000/FPS},{L*u})');d=await cd.send('Page.captureScreenshot',{'format':'jpeg','quality':86,'optimizeForSpeed':True});r=base64.b64decode(d['data']);ff.stdin.write(r)
        if i==int(1.9*FPS): open(o+'.jpg','wb').write(r)
    ff.stdin.close();ff.wait();open(o+'.ok','w').close();print(k,t,round(dur,1),'s de film',N,'images',round(N/(time.time()-t0),1),'i/s',os.path.getsize(o+'.mp4')//1000,'ko',flush=True);await c.close()
async def f():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A)
        for k in K:
            for t in 'dm': await film(b,k,t)
        await b.close()
asyncio.run(f())
