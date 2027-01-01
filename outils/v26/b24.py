import re,os,sys,glob,html,json
_s=open('/home/claude/lvo/outils/v17/b17.py').read().replace('/home/claude/w17','/home/claude/w25').split("for f in sorted(glob.glob('y*.py'))")[0];exec(_s)
_n=open('/home/claude/lvo/outils/v19/b19.py').read();exec(_n[_n.index("G2='''"):_n.index("for f in sorted(glob.glob('y*.py'))")])
_h=open('/home/claude/lvo/outils/v21/b20.py').read();exec(_h[_h.index("HP='"):_h.index("FF.update(Saira")])
HP+='.h:after{content:"";position:absolute;inset:0;z-index:4;pointer-events:none;background:linear-gradient(90deg,rgb(var(--sc)/.80),rgb(var(--sc)/.42) 34%,rgb(var(--sc)/0) 60%),linear-gradient(0deg,rgb(var(--sc)/.62),rgb(var(--sc)/0) 38%),linear-gradient(180deg,rgb(var(--sc)/.55),rgb(var(--sc)/0) 20%)}.h{color:#fff}.h .me{font-size:clamp(20px,1.7vw,27px)!important;min-height:1.35em;font-weight:600}.h .op{display:flex;flex-wrap:wrap;gap:9px}.h .op button{min-height:46px;padding:0 17px;border-radius:var(--br);border:1.5px solid #ffffff80;color:#fff;background:#0000002e;font:inherit;font-size:16px;cursor:pointer;backdrop-filter:blur(6px)}.h .op button[aria-pressed=true]{background:#fff;color:#111;border-color:#fff}.h input[type=range]{width:min(420px,100%)}.h .z-gh{background:#0000003d;border:1.5px solid #ffffffa6;color:#fff}.h .cl{font-size:15px;opacity:.86;margin-bottom:-8px}main h2+.op,main h2+input[type=range]{margin-top:28px}@media(max-width:860px){.h:after{background:linear-gradient(0deg,rgb(var(--sc)/.90),rgb(var(--sc)/.55) 34%,rgb(var(--sc)/0) 62%),linear-gradient(180deg,rgb(var(--sc)/.72),rgb(var(--sc)/.25) 26%,rgb(var(--sc)/0) 44%)}.h .op button{min-height:44px;padding:0 13px;font-size:15px}}'
HX='''const h=A.$('.h'),sm=innerWidth<861,CV=A.$('.h>canvas'),M={x:.6,y:.5,d:0,t:-1e5};const pt=e=>{const r=h.getBoundingClientRect();M.x=(e.clientX-r.left)/r.width;M.y=(e.clientY-r.top)/r.height;if(!e.target.closest('button,input,a,label'))M.t=performance.now()};h.addEventListener('pointermove',pt);h.addEventListener('pointerdown',e=>{pt(e);M.d=e.target.closest('button,input,a,label')?0:1});['pointerup','pointercancel'].forEach(n=>addEventListener(n,()=>M.d=0));let vi=1;new IntersectionObserver(e=>vi=e[0].isIntersecting).observe(h);const tick=f=>gsap.ticker.add((t,dt)=>{if(vi)f(t,Math.min(dt,40)/1000)}),auto=(s=4)=>performance.now()-M.t>s*1000,cva=(w,k)=>{const c=document.createElement('canvas');c.width=w;c.height=k;return c},asp=()=>h.clientWidth/h.clientHeight,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
'''
HE=lambda P,alt,t,en,extra='':H(FX('qf-'+P['slug'],alt)+'<canvas aria-hidden="true"></canvas>'+extra+f'<div class="w c"><h1>{t}</h1><div class="en">{en}</div></div>')
RG=lambda a,b,v,l,s=1,cl='':f'<input type="range" min="{a}" max="{b}" value="{v}" step="{s}" aria-label="{l}" class="{cl}">'
OPB=lambda L,l,c='op':f'<div class="{c}" role="group" aria-label="{l}">'+''.join(f'<button type="button" aria-pressed="{"true" if i==0 else "false"}">{x}</button>' for i,x in enumerate(L))+'</div>'
PR='const pr=(L,i)=>L.forEach((b,j)=>b.setAttribute("aria-pressed",i==j));'
_pg=page
def page(P):
    _pg(P);f=R+P['slug']+'/index.html';h=open(f).read();u=P['fb'];h=h.replace(f'https://www.instagram.com/{P["ig"]}/',u.replace('&','&amp;')).replace('@'+P['ig'],'Facebook').replace('>Instagram<','>Facebook<');assert 'instagram' not in h.lower(),(P['slug'],h.lower().index('instagram'));open(f,'w').write(h)
FF.update(Saira=('saira-stencil-one-latin-400-normal','400'),BigS=('big-shoulders-display-latin-wght-normal','100 900'))
for f in sorted(glob.glob('y*.py')): exec(open(f).read())
for P in PG:
    P['v'].setdefault('sc','0 0 0')
    if len(sys.argv)<2 or P['slug'] in sys.argv[1:]:
        page(P);f=R+P['slug']+'/index.html';x=open(f).read();open(f,'w').write(x.replace('<body id="haut"',f'<body id="haut" data-vie="{P["vie"]}" data-m="{P["pas"]}"').replace('<script src="../m120/a.js">','<script src="../m120/vie.js"></script><script src="../m120/passe.js"></script><script src="../m120/a.js">'))
json.dump([{k:P.get(k,'') for k in('slug','nom','ig','msg')} for P in PG],open('pages.json','w'),ensure_ascii=False);print(len(PG))
