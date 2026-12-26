import subprocess,io,concurrent.futures as cf
from PIL import Image,ImageDraw
L=[l.split() for l in open('cand.txt')]
def g(x):
    f=f'th/{x}.jpg'
    try: return Image.open(f).convert('RGB')
    except: pass
    r=subprocess.run(['curl','-s','-m','40',f'https://images.pexels.com/photos/{x}/pexels-photo-{x}.jpeg?auto=compress&cs=tinysrgb&w=420'],capture_output=True).stdout
    try: im=Image.open(io.BytesIO(r)).convert('RGB');im.save(f);return im
    except Exception: return None
ids=[x for l in L for x in l[1:]]
with cf.ThreadPoolExecutor(12) as p: D=dict(zip(ids,p.map(g,ids)))
print('ko',[k for k,v in D.items() if v is None])
for n in range(0,len(L),2):
    W=9*212;S=Image.new('RGB',(W,4*160+4),'#222')
    for a,l in enumerate(L[n:n+2]):
        for i,x in enumerate(l[1:]):
            im=D[x]
            if not im: continue
            im=im.copy();im.thumbnail((208,142));X=i%9*212;Y=(a*2+i//9)*160;S.paste(im,(X,Y+14));ImageDraw.Draw(S).text((X+2,Y+1),x+' '+l[0],fill='#fff')
    S.save(f'sheet{n//2}.jpg',quality=80)
