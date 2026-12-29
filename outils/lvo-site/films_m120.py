# filme les sites démonstrations (sites/m) à 60 i/s, horloge contrôlée : on manipule l'objet de l'accueil avec un curseur, puis on descend la page.
# films_m120.py clés [d|m|dm] [essai] ; « essai » : une image sur 30, planche /tmp/essai-<clé>-<d|m>.jpg
import sys,os,base64,time,io,math,subprocess;sys.path.insert(0,'/home/claude/work')
from cap import *
from PIL import Image
R='/home/claude/lvo/lvo-site/';OK='/home/claude/work/okm/';os.makedirs(OK,exist_ok=True);FPS=60;DT=1000/FPS
K=sys.argv[1].split(',');TT=sys.argv[2] if len(sys.argv)>2 else 'dm';ES=len(sys.argv)>3
HQ=set('plomberie coiffure paysagiste garage toiture cafe spa photo electricien boulangerie barbier fleuriste2 neige2 resto2 patisserie construction burger'.split())
H="""(()=>{let q=[],n=0,T=1000,tm=[],id=0;const D0=new Date(2026,5,16,14,20).getTime(),RD=Date;self.requestAnimationFrame=f=>{q.push([++n,f]);return n};self.cancelAnimationFrame=i=>{q=q.filter(x=>x[0]!==i)};
performance.now=()=>T;class D extends RD{constructor(...a){a.length?super(...a):super(D0+T)}static now(){return D0+T}};self.Date=D;
self.setTimeout=(f,d=0,...a)=>{tm.push({i:++id,t:T+(+d||0),f,a});return id};self.setInterval=(f,d=0,...a)=>{tm.push({i:++id,t:T+(+d||1),f,a,r:+d||1});return id};self.clearTimeout=self.clearInterval=i=>{tm=tm.filter(x=>x.i!==i)};
const W=new WeakSet;self.__pas=(ms,y)=>{T+=ms;if(y!==null)scrollTo({top:y,behavior:'instant'});const du=tm.filter(x=>x.t<=T).sort((a,b)=>a.t-b.t);for(const x of du){if(!tm.includes(x))continue;if(x.r)x.t=T+x.r;else tm=tm.filter(z=>z!==x);typeof x.f=='function'&&x.f(...x.a)}
for(const a of document.getAnimations()){if(!W.has(a)){W.add(a);a.pause()}const e=a.effect.getComputedTiming().endTime,c=(a.currentTime||0)+ms;if(c>=e)a.finish();else a.currentTime=c}
const p=q;q=[];p.forEach(f=>f[1](T))}})()"""
CUR="""m=>{const st=document.createElement('style');st.textContent='*{user-select:none!important;-webkit-user-select:none!important}';document.head.append(st);const c=document.createElement('div');c.id='cu_';c.style.cssText='position:fixed;left:0;top:0;z-index:2147483647;pointer-events:none;opacity:0;will-change:transform';c.innerHTML=m?'<b style="display:block;width:46px;height:46px;margin:-23px;border-radius:50%;background:#ffffff66;box-shadow:0 0 0 2px #fff,0 4px 18px #0007"></b>':'<svg width="34" height="37" viewBox="0 0 24 26" style="display:block;filter:drop-shadow(0 3px 5px #0008)"><path d="M2 2l19 9-8.5 2.6L8.6 22z" fill="#0A0F24" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg>';document.documentElement.append(c);self.__cu=(x,y,o,s)=>{c.style.opacity=o;c.style.transform=`translate(${x}px,${y}px) scale(${s})`}}"""
INFO="""()=>{const H=innerHeight,r=e=>{const b=e.getBoundingClientRect();return{x:b.left,y:b.top,w:b.width,h:b.height}},vis=e=>{const b=r(e),s=getComputedStyle(e);return b.w>8&&b.h>8&&b.y>=0&&b.y+b.h<=H&&s.visibility!='hidden'},h=document.querySelector('.h'),o={};
const ra=[...h.querySelectorAll('input[type=range]')].find(vis),sl=[...h.querySelectorAll('[role=slider]')].find(e=>r(e).w>8),tn=h.querySelector('.tn'),bu=[...h.querySelectorAll('button')].filter(b=>vis(b)&&!/Recommencer/.test(b.textContent)),cb=h.querySelector('canvas[role=button]');
if(ra){o.t='range';o.r=r(ra);o.v=(ra.value-ra.min)/(ra.max-ra.min)}else if(sl){const b=r(sl),p=r(sl.parentElement),k=sl.querySelector(':scope>b,.li>span,circle.po,.po')||sl.querySelector('span')||sl;o.t=sl.classList.contains('ca')?'cercle':b.w>b.h*3||sl.matches('.li')||sl.matches('.lg')&&!sl.querySelector('button')&&sl.tagName=='DIV'?'vert':'horiz';o.r=o.t=='cercle'?b:o.t=='vert'?p:r(h);o.k=r(k)}else if(tn){o.t='tenir';o.r=r(tn)}else if(bu.length){o.t='clics';o.L=bu.slice(0,12).map(r)}else if(cb){o.t='clics';o.L=[r(cb)]}else{o.t='rien';o.r=r(h)}
o.c=getComputedStyle(h).cursor;o.S=[...document.querySelectorAll('main>section,main .pin-spacer')].filter(e=>!e.closest('.pin-spacer')||e.matches('.pin-spacer')).map(e=>{const s=e.matches('section')?e:e.querySelector('section')||e,b=e.getBoundingClientRect();return{y:b.top+scrollY,h:b.height,id:s.id,c:s.className}});o.H=document.documentElement.scrollHeight;return o}"""
PRE=dict(renovation=1.25,excavation=.72,menage=1.1,toiture=1.15) # l'entrée est le spectacle : le film commence pendant
ea=lambda u:4*u**3 if u<.5 else 1-(-2*u+2)**3/2
async def film(b,k,t):
    ok=f'{OK}{k}-{t}';o=f'{R}vid/{k}-{t}'
    if os.path.exists(ok) and not ES: return
    M=t=='m';w,h,z=(390,844,1.8 if k in HQ else 1.4) if M else ((1600,1000,1) if k in HQ else (1280,800,1));t0=time.time()
    c=await b.new_context(viewport={'width':w,'height':h},is_mobile=M,has_touch=M,device_scale_factor=z);await c.add_init_script(H);g=await c.new_page();g.on('pageerror',lambda e:print(k,t,'ERR',str(e)[:200],flush=True))
    await g.goto(f'http://127.0.0.1:{PORT}/lvo-site/sites/m/{k}.html');await g.evaluate("()=>{document.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager')}")
    for _ in range(60):
        await g.evaluate('__pas(4,null)');await asyncio.sleep(.1)
        if await g.evaluate("[...document.images].every(i=>i.complete)"): break
    await g.evaluate("Promise.all([...document.images].map(i=>i.decode().catch(()=>0))).then(()=>document.fonts.ready).then(()=>1)")
    # titres et objets de l'accueil déjà en place à la première image
    for i in range(int(PRE.get(k,6.2)*FPS/2)): await g.evaluate(f'__pas({DT*2},null)')
    await g.evaluate(CUR,M);I=await g.evaluate(INFO);cd=await c.new_cdp_session(g)
    clip={}
    if M:
        L0=Image.open(io.BytesIO(base64.b64decode((await cd.send('Page.captureScreenshot',{'format':'jpeg'}))['data']))).size[0]
        if L0<w*z-2: clip={'x':0,'width':w,'height':h,'scale':z}
    P=[];n=[0];S=dict(y=0,x=w*.62,cy=h*1.05,o=0,s=1)
    ff=None if ES else subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-c:v','mjpeg','-r','60','-i','-','-vf','format=yuv420p,scale=trunc(iw/2)*2:trunc(ih/2)*2','-c:v','libx264','-preset','veryfast','-crf','16','-g','60',o+'.t.mp4'],stdin=subprocess.PIPE,stderr=subprocess.DEVNULL)
    async def im(): 
        await g.evaluate(f"__cu({S['x']},{S['cy']},{S['o']},{S['s']});__pas({DT},{S['y']})")
        if not ES or n[0]%30==0:
            r=base64.b64decode((await cd.send('Page.captureScreenshot',{'format':'jpeg','quality':94,'optimizeForSpeed':True,**({'clip':{**clip,'y':round(await g.evaluate('scrollY'))}} if clip else {})}))['data'])
            if ES: P.append(Image.open(io.BytesIO(r)).convert('RGB').resize((160,346) if M else (400,250)))
            else: await asyncio.to_thread(ff.stdin.write,r)
        n[0]+=1
    async def att(s): 
        for _ in range(round(s*FPS)): await im()
    async def va(x,y,s,ex=None):
        x0,y0=S['x'],S['cy'];N=max(1,round(s*FPS))
        for i in range(1,N+1): u=ea(i/N);S['x'],S['cy']=(ex(u) if ex else (x0+(x-x0)*u,y0+(y-y0)*u));await g.mouse.move(S['x'],S['cy']);await im()
    async def mt(a,s):
        o0,N=S['o'],round(s*FPS)
        for i in range(1,N+1): S['o']=o0+(a-o0)*i/N;await im()
    async def bas(): S['s']=.84;await g.mouse.down()
    async def haut(): S['s']=1;await g.mouse.up()
    async def clic(r): await va(r['x']+r['w']*.5,r['y']+r['h']*.55,.55);await bas();await att(.1);await haut()
    async def desc(y,s):
        y0=S['y'];N=round(s*FPS)
        for i in range(1,N+1): S['y']=y0+(y-y0)*ea(i/N);await im()
    T=I['t']
    if k in PRE: T='entree'
    await att(.35 if T!='entree' else 3.4)
    if T!='entree': await mt(1,.15)
    if T=='entree': pass
    elif k=='massage':
        for a,b_ in ((.62,.72),(.46,.62)) if not M else ((.6,.5),(.4,.42)): await va(w*a,h*b_,.7);await bas();await att(.85);await haut();await att(.35)
    elif T=='range':
        r=I['r'];m=min(32,r['h']/2) if k=='plomberie' else 12;X=lambda v:r['x']+m+(r['w']-2*m)*v;Y=r['y']+r['h']/2
        await va(X(I['v']),Y,.6);await bas();L=[1.02] if k=='plomberie' else [.03,.97,.55] if I['v']>.5 else [.97,.3,.7]
        for v in L: await va(X(v),Y,1.15);await att(.15)
        await haut();await att(1.5 if k=='plomberie' else .3)
    elif T in('vert','horiz'):
        q=I['k'];r=I['r'];await va(q['x']+q['w']/2,q['y']+q['h']/2,.6);await bas()
        for v in (.3,.78,.5): await va(*((q['x']+q['w']/2,r['y']+r['h']*v) if T=='vert' else (r['x']+r['w']*(v-.05 if v<.5 else v),q['y']+q['h']/2)),1.1);await att(.12)
        await haut();await att(.3)
    elif T=='cercle':
        r=I['r'];cx,cy,ra=r['x']+r['w']/2,r['y']+r['h']/2,r['w']*.43;F=lambda a:(cx+ra*math.cos(a),cy+ra*math.sin(a));q=I['k'];a0=math.atan2(S['cy']-cy,S['x']-cx)
        await va(*F(-2.6),.6);await bas();await va(0,0,1.7,lambda u:F(-2.6+u*2.6));await att(.25);await va(0,0,1.3,lambda u:F(u*1.5));await att(.3);await haut()
    elif T=='tenir':
        r=I['r'];await va(r['x']+r['w']/2,r['y']+r['h']/2,.6);await bas();await att(3);await haut();await att(.4)
    elif T=='clics':
        L=I['L'];J=[1,2,3] if len(L)>3 else [1,2] if len(L)==3 else [1,0,1] if len(L)==2 else [0]
        if k in('macon','camping'): J=[0,0]
        if k=='bar':
            await va(L[0]['x']+L[0]['w']/2,L[0]['y']+L[0]['h']/2,.6);await bas();await att(2.8);await haut();await att(.6);J=[]
        if k=='gym': J=[1]
        if k=='electricien': J=[0,1,2,0,1,2]
        if k=='patisserie': J=[0,2,4,1]
        if k=='garage': J=[0] if M else [0,1,2]
        if k=='burger':
            for _ in range(2): await va(L[0]['x']+L[0]['w']/2,L[0]['y']+L[0]['h']/2,.5);await bas();await att(.9);await haut();await att(.6)
            J=[]
        for j in [j for j in J if j<len(L)]: await clic(L[j]);await att(.3 if len(J)>4 else .75)
        if len(J)==1: await att(3 if k=='gym' else 1.2)
    elif I['S'][0]['h']<h*1.35:
        await va(w*.08,h*.5,.8);await va(w*.92,h*.36,1.3);await va(w*.5,h*.6,.9)
    await mt(0,.2);A=I['H'];SE=[s for s in I['S'][1:] if s['id']!='questions'];hh=62 if M else 70
    # l'accueil épinglé (déneigement, etc.) se regarde lentement
    if I['S'][0]['h']>h*1.35: await desc(I['S'][0]['h']-h,min(3.4,.9+.75*I['S'][0]['h']/h))
    for s in SE:
        y=s['y']-(0 if s['h']<=h*1.02 or 'm2' in s['c'] else hh*.6);y=max(0,min(y,A-h))
        if s['h']<h*.75: y=max(0,min(s['y']+s['h']/2-h/2,A-h))
        if y>S['y']+40: await desc(y,min(1.75,.85+.42*(y-S['y'])/h));await att(.5)
        if s['id']=='outil':
            B=await g.evaluate("()=>{const e=document.querySelector('#outil'),v=b=>{const r=b.getBoundingClientRect();return r.top>70&&r.bottom<innerHeight-60&&r.width>8?{x:r.left,y:r.top,w:r.width,h:r.height}:null};return[...e.querySelectorAll('.op')].map(o=>v(o.children[1]||o.children[0])).filter(Boolean).slice(0,2)}")
            if B:
                S['x'],S['cy']=B[0]['x']+140,B[0]['y']+190;await mt(1,.12)
                for r in B: await clic(r);await att(.35)
                await mt(0,.15)
        if s['h']>h*1.45: await desc(min(s['y']+(s['h']-h)*(.62 if M else .8),A-h),min(1.9,.5+.5*(s['h']-h)/h));await att(.35)
    await att(1.1)
    if ES:
        a,b_=P[0].size;c_=12 if M else 6;Q=Image.new('RGB',(a*c_,b_*-(-len(P)//c_)));[Q.paste(x,(i%c_*a,i//c_*b_)) for i,x in enumerate(P)];Q.save(f'/tmp/essai-{k}-{t}.jpg',quality=80);print(k,t,T,round(n[0]/60,1),'s',flush=True);await c.close();return
    ff.stdin.close();await asyncio.to_thread(ff.wait);d=n[0]/60
    f=f"[0:v]split=2[a][b];[a]fps=60,format=yuv420p[x];[b]trim=end_frame=1,setpts=PTS-STARTPTS,loop=loop=42:size=1:start=0,setpts=N/60/TB,fps=60,format=yuv420p[y];[x][y]xfade=transition=fade:duration=0.6:offset={d-.6:.4f}[v]"
    subprocess.run(['ffmpeg','-y','-v','error','-i',o+'.t.mp4','-filter_complex',f,'-map','[v]','-an','-c:v','libx264','-preset','medium','-crf','24' if k in HQ else '26','-g','120','-movflags','+faststart',o+'.b.mp4'],check=True)
    os.replace(o+'.b.mp4',o+'.mp4');subprocess.run(['ffmpeg','-y','-v','error','-i',o+'.mp4','-frames:v','1','-q:v','3',o+'.jpg'],check=True);os.remove(o+'.t.mp4');open(ok,'w').close()
    print(k,t,T,round(d,1),'s de film',round(time.time()-t0),'s de travail',os.path.getsize(o+'.mp4')//1000,'ko',flush=True);await c.close()
async def f():
    async with async_playwright() as p:
        for k in K:
            for t in TT:
                b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A)
                try: await film(b,k,t)
                except Exception as e: print(k,t,'ÉCHEC',str(e)[:300],flush=True)
                await b.close()
asyncio.run(f())
