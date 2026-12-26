# filme les réalisations image par image, avec une horloge contrôlée
import sys; sys.path.insert(0,'/home/claude/work')
from cap import *
import subprocess
O='/home/claude/lvo/lvo-site/vid/';FPS=30
P={'electricien':'Voltia','tresses':'Couronne','neige':'Blanc Matin','resto':'Braise','fleuriste':'Pivoine','design':'Nordet'}
K=sys.argv[1].split(',') if len(sys.argv)>1 else list(P)
H="(()=>{let q=[],n=0;const t0=1000;self.__t=t0;self.requestAnimationFrame=f=>{q.push(f);return ++n};self.__pas=ms=>{self.__t+=ms;const a=q;q=[];a.forEach(f=>f(self.__t))}})()"
async def f():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A)
        for k in K:
            for t,w,h in(('d',1280,800),('m',390,844)):
                M=t=='m';c=await b.new_context(viewport={'width':w,'height':h},is_mobile=M,has_touch=M);await c.add_init_script(H);g=await c.new_page();g.on('pageerror',lambda e:print(k,e))
                from urllib.parse import quote
                await g.goto(f'http://127.0.0.1:{PORT}/lvo-site/sites/x/?ap&gl&m={k}&nom={quote(P[k])}');await g.wait_for_timeout(3500);L=await g.evaluate('SITE.long()');dur=2.4+L/h/.92+1.2;N=int(dur*FPS)
                ff=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-c:v','mjpeg','-r',str(FPS),'-i','-','-vf',f'scale={960 if not M else 390}:{600 if not M else 844}:flags=lanczos,format=yuv420p','-c:v','libx264','-preset','slow','-crf','28' if not M else '29','-movflags','+faststart',f'{O}{k}-{t}.mp4'],stdin=subprocess.PIPE)
                for i in range(N):
                    s=i/FPS;u=min(1,max(0,(s-2.4)/(dur-3.6)));u=u+0 if 0 else (u*u*(3-2*u))*.25+u*.75
                    await g.evaluate(f'scrollTo(0,{L*u});__pas({1000/FPS})');ff.stdin.write(await g.screenshot(type='jpeg',quality=88))
                    if i==int(2.1*FPS): await g.screenshot(path=f'{O}{k}-{t}.jpg',type='jpeg',quality=80)
                ff.stdin.close();ff.wait();print(k,t,round(dur,1),flush=True);await c.close()
        await b.close()
asyncio.run(f())
