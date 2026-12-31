import subprocess,io,sys,concurrent.futures as cf
from PIL import Image,ImageDraw
L=[l.split() for l in open(sys.argv[1])]
def g(x):
    for e in('jpeg','jpg','png'):
        r=subprocess.run(['curl','-s','-m','60',f'https://images.pexels.com/photos/{x}/pexels-photo-{x}.{e}?auto=compress&cs=tinysrgb&w=300'],capture_output=True).stdout
        try: return Image.open(io.BytesIO(r)).convert('RGB')
        except Exception: pass
with cf.ThreadPoolExecutor(12) as p: T=dict(zip([x for l in L for x in l[1:]],p.map(g,[x for l in L for x in l[1:]])))
S=int(sys.argv[2]);k=0;C=16;W=118;H=150
for i in range(0,len(L),S):
    P=L[i:i+S];im=Image.new('RGB',(C*W,len(P)*H),'white');d=ImageDraw.Draw(im)
    for j,l in enumerate(P):
        for n,x in enumerate(l[1:]):
            t=T[x]
            if t: t=t.copy();t.thumbnail((W-4,H-14));im.paste(t,(n*W,j*H+12))
            d.text((n*W,j*H),x,fill='red')
    im.save(f'th/{sys.argv[3]}{k}.jpg',quality=80);k+=1
