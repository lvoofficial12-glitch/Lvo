# filme les 58 métiers à 60 images par seconde avec une horloge contrôlée : films.py [clés] ; réalisations avec nom dans P
import sys, os, base64, time, json; sys.path.insert(0,'/home/claude/work')
from cap import *
import subprocess
from urllib.parse import quote
R='/home/claude/lvo/lvo-site/';FPS=60
P={'electricien':'Voltia','tresses':'Couronne','neige':'Blanc Matin','resto':'Braise','fleuriste':'Pivoine','design':'Nordet','glace':'Givrette'}
HQ=set('fleuriste resto design tresses neige glace paysagiste toilettage construction electricien plomberie coiffure garage toiture cafe spa photo patisserie barbier massage'.split())
T=[l.split('|')[0] for l in open('/home/claude/lvo/outils/lvo-site/metiers.txt') if l[0]!='#' and l.strip()]
K=sys.argv[1].split(',') if len(sys.argv)>1 and sys.argv[1] else T
MX=int(sys.argv[2]) if len(sys.argv)>2 else 0
H="(()=>{let q=[],n=0;self.__t=1000;self.requestAnimationFrame=f=>{q.push(f);return ++n};self.__pas=(ms,y)=>{scrollTo(0,y);self.__t+=ms;const a=q;q=[];a.forEach(f=>f(self.__t))}})()"
# la chorégraphie : on s'arrête là où chaque section est belle, puis on glisse vers la suivante. [position, secondes d'arrêt]
ARR="""(()=>{const H=innerHeight,R=[[0,2.5]],b=s=>{const e=document.querySelector(s);if(!e)return null;const r=e.getBoundingClientRect();return{t:r.top+scrollY,h:r.height}},c=(o,p)=>o.t+(o.h-H)*p,l=(o,p)=>o.t-H+(o.h+H)*p;let o;
if(o=b('.li5'))for(const i of [0,1.12,2.12,3.12])R.push([c(o,i/3.45),.8]);if(o=b('.ph'))R.push([o.t+o.h/2-H/2+H*.17,.5]);if(o=b('.hz'))for(const p of [.3,.86])R.push([c(o,p),.75]);if(o=b('.vo'))for(const i of [0,1,3])R.push([c(o,(i+.1)/3.3),.8]);if(o=b('.tr'))R.push([c(o,.13),.55],[c(o,.86),.7]);if(o=b('.cl'))R.push([l(o,.5),.7]);if(o=b('.fi'))R.push([c(o,.97),1.9]);
return R.sort((a,b)=>a[0]-b[0]).map(a=>[Math.max(0,Math.min(a[0],document.documentElement.scrollHeight-H)),a[1]])})()"""
SM=set('fleuriste resto design tresses neige glace paysagiste toilettage'.split()) # sites sur mesure (maquettes.py)
def plan(A,h):
    Y=[];im=[]
    for n,(y,p) in enumerate(A):
        if n:
            d=y-A[n-1][0];m=max(12,int(FPS*min(1.55,.62+.33*abs(d)/h)))
            for i in range(1,m+1):
                u=i/m;u=4*u**3 if u<.5 else 1-(-2*u+2)**3/2;Y.append(A[n-1][0]+d*u);im.append(False)
        k=int(p*FPS)
        for i in range(k): Y.append(y);im.append(n>0 and i>26)
    return Y,im
async def film(b,k,t):
    o=f'{R}vid/{k}-{t}';ok=f'/home/claude/work/ok5/{k}-{t}';os.makedirs('/home/claude/work/ok5',exist_ok=True)
    if os.path.exists(ok) and not MX: return
    M=t=='m';w,h,z=(390,844,1.8 if k in HQ else 1.25) if M else ((1600,1000,1) if k in HQ else (1280,800,1));c=await b.new_context(viewport={'width':w,'height':h},is_mobile=M,has_touch=M,device_scale_factor=z);await c.add_init_script(H);g=await c.new_page();g.on('pageerror',lambda e:print(k,e,flush=True));t0=time.time()
    await g.goto(f'http://127.0.0.1:{PORT}/lvo-site/sites/'+(f'm/{k}.html?ap' if k in SM else f'x/?ap&gl&m={k}&nom={quote(P.get(k,"Votre entreprise"))}'));await g.wait_for_timeout(2000)
    for _ in range(40):
        if await g.evaluate("document.documentElement.classList.contains('pr')&&[...document.images].every(i=>i.complete)"): break
        await g.wait_for_timeout(200)
    Y,fixe=plan(await g.evaluate('ARRETS()' if k in SM else ARR),h)
    if k in SM: fixe=[False]*len(Y)
    N=MX or len(Y);cd=await c.new_cdp_session(g);r=b'';CL={}
    import io;from PIL import Image as Im;L0=Im.open(io.BytesIO(base64.b64decode((await cd.send('Page.captureScreenshot',{'format':'jpeg'}))['data']))).size[0]
    if L0<w*z-2: CL={'clip':{'x':0,'y':0,'width':w,'height':h,'scale':z}}
    ff=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-c:v','mjpeg','-r',str(FPS),'-i','-','-vf','format=yuv420p,scale=trunc(iw/2)*2:trunc(ih/2)*2','-c:v','libx264','-preset','veryfast','-crf','19' if k in HQ else '27','-g','120','-movflags','+faststart',o+'.tmp.mp4'],stdin=subprocess.PIPE,stderr=subprocess.DEVNULL)
    for i in range(N):
        await g.evaluate(f'__pas({1000/FPS},{Y[i]})')
        if not fixe[i] or not r: r=base64.b64decode((await cd.send('Page.captureScreenshot',{'format':'jpeg','quality':94,'optimizeForSpeed':True,**({'clip':{**CL['clip'],'y':round(await g.evaluate('scrollY'))}} if CL else {})}))['data'])
        ff.stdin.write(r)
        if i==int(2.2*FPS): open(o+'.jpg','wb').write(r)
    ff.stdin.close();ff.wait();os.replace(o+'.tmp.mp4',o+'.mp4');open(ok,'w').close();print(k,t,round(N/FPS,1),'s de film',round(time.time()-t0),'s de travail',os.path.getsize(o+'.mp4')//1000,'ko',flush=True);await c.close()
async def f():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A)
        for k in K:
            for t in 'dm': await film(b,k,t)
        await b.close()
asyncio.run(f())
