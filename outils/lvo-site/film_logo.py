# filme le logo 3D (js/logo3d.js) : 3 s d'entrée + 8 s de boucle parfaite, pour les appareils sans carte graphique
import sys, base64; sys.path.insert(0,'/home/claude/work')
from cap import *
import subprocess
O='/home/claude/lvo/lvo-site/vid/';F=60
PG='<!DOCTYPE html><body style="margin:0;background:#07080D;overflow:hidden"><div id="c" style="position:fixed;inset:0"></div><script>let q=[],n=0;self.__t=1000;self.requestAnimationFrame=f=>{q.push(f);return ++n};performance.now=()=>self.__t;self.__pas=ms=>{self.__t+=ms;const a=q;q=[];a.forEach(f=>f(self.__t))}</script><style>canvas{position:absolute;inset:0;width:100%;height:100%}</style><script type="module">import("/lvo-site/js/logo3d.js").then(m=>{m.lance(document.getElementById("c"),1);self.ok=1})</script></body>'
open('/home/claude/lvo/lvo-site/_logo.html','w').write(PG)
async def f():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A)
        for t,w,h,z in(('d',1440,476,1),('m',390,150,2)):
            c=await b.new_context(viewport={'width':w,'height':h},device_scale_factor=z);g=await c.new_page();g.on('pageerror',lambda e:print(e));await g.goto(f'http://127.0.0.1:{PORT}/lvo-site/_logo.html');await g.wait_for_timeout(5000);cd=await c.new_cdp_session(g)
            ff=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-c:v','mjpeg','-r',str(F),'-i','-','-vf','scale=trunc(iw/2)*2:trunc(ih/2)*2,format=yuv420p','-c:v','libx264','-preset','slow','-crf','22','-g','60','-movflags','+faststart',f'{O}logo-{t}.mp4'],stdin=subprocess.PIPE)
            for i in range(11*F):
                await g.evaluate(f'__pas({1000/F})');d=await cd.send('Page.captureScreenshot',{'format':'jpeg','quality':95,'optimizeForSpeed':True});ff.stdin.write(base64.b64decode(d['data']))
            ff.stdin.close();ff.wait();subprocess.run(['ffmpeg','-y','-v','error','-ss','4','-i',f'{O}logo-{t}.mp4','-frames:v','1','-q:v','4',f'{O}logo-{t}.jpg']);print(t,'ok',flush=True);await c.close()
        await b.close()
asyncio.run(f())
import os;os.remove('/home/claude/lvo/lvo-site/_logo.html')
