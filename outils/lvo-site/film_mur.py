# filme le mur de sites (js/mur.js) en boucle, ordinateur et téléphone, français et anglais identiques
import sys, base64; sys.path.insert(0,'/home/claude/work')
from cap import *
import subprocess
O='/home/claude/lvo/lvo-site/vid/';F=60;D=12;X=1.5
PG='<!DOCTYPE html><html data-base="/lvo-site/"><body style="margin:0;height:100vh;background:linear-gradient(0deg,#1F35F0 1%,#1F35F000 24%),radial-gradient(58% 70% at 100% 0%,#17C3DC,#17C3DC00 76%),radial-gradient(46% 52% at 66% 104%,#1796E0,#1796E000 76%),linear-gradient(112deg,#0A1470,#1F35F0 56%,#1C5BEF);overflow:hidden"><canvas id="c" style="position:fixed;left:0;top:0"></canvas><script>let q=[],n=0;self.__t=1000;self.requestAnimationFrame=f=>{q.push(f);return ++n};performance.now=()=>self.__t;self.__pas=ms=>{self.__t+=ms;const a=q;q=[];a.forEach(f=>f(self.__t))}</script><script src="/lvo-site/js/mur.js"></script><script>self.m=MUR(document.getElementById("c"),{fixe:false,etat:()=>({k:0,r:null,vu:true}),vol:-1,site:"",calme:false,souris:false})</script></body></html>'
open('/home/claude/lvo/lvo-site/_mur.html','w').write(PG)
async def f():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A)
        for t,w,h,z in(('d',1600,900,1.2),('m',430,860,1.8)):
            c=await b.new_context(viewport={'width':w,'height':h},device_scale_factor=z);g=await c.new_page();g.on('pageerror',lambda e:print(e));await g.goto(f'http://127.0.0.1:{PORT}/lvo-site/_mur.html');await g.wait_for_timeout(7000)
            await g.evaluate("(()=>{for(let i=0;i<20;i++)__pas(200);m.nom(1,false)})()")
            for _ in range(12): await g.evaluate('__pas(120)');await g.wait_for_timeout(120)
            await g.evaluate("(()=>{m.nom(0,false);for(let i=0;i<20;i++)__pas(120)})()");cd=await c.new_cdp_session(g);N=int((D+X)*F);vf=f'[0]trim=0:{X},setpts=PTS-STARTPTS[a];[0]trim={X}:{D+X},setpts=PTS-STARTPTS[b];[b]trim=0:{D-X},setpts=PTS-STARTPTS[b1];[0]trim={D}:{D+X},setpts=PTS-STARTPTS[b2];[b2][a]xfade=transition=fade:duration={X}:offset=0[f];[b1][f]concat=n=2,format=yuv420p,scale=trunc(iw/2)*2:trunc(ih/2)*2'
            ff=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-c:v','mjpeg','-r',str(F),'-i','-','-c:v','libx264','-preset','veryfast','-crf','14','/tmp/mur18.mp4'],stdin=subprocess.PIPE,stderr=subprocess.DEVNULL)
            for i in range(N):
                if i==int(3*F): await g.evaluate('m.nom(1,true)')
                if i==int(8*F): await g.evaluate('m.nom(0,true)')
                await g.evaluate(f'__pas({1000/F})');d=await cd.send('Page.captureScreenshot',{'format':'jpeg','quality':95,'optimizeForSpeed':True});ff.stdin.write(base64.b64decode(d['data']))
            ff.stdin.close();ff.wait();r=subprocess.run(['ffmpeg','-y','-v','error','-i','/tmp/mur18.mp4','-filter_complex',vf,'-c:v','libx264','-preset','veryfast','-crf','21','-g','120','-movflags','+faststart',f'{O}mur-{t}.mp4'],capture_output=True,text=True);print(r.stderr[-400:]);subprocess.run(['ffmpeg','-y','-v','error','-i',f'{O}mur-{t}.mp4','-frames:v','1','-q:v','4',f'{O}mur-{t}.jpg']);print(t,'ok',flush=True);await c.close()
        await b.close()
asyncio.run(f())
