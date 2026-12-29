import subprocess,os,io,concurrent.futures as cf
from PIL import Image,ImageDraw
L=[l.split() for l in open('c.txt') if l.strip()];ids=sorted({x for l in L for x in l[1:]})
def g(x):
    f=f'th/{x}.jpg'
    if os.path.exists(f): return
    for e in('jpeg','jpg','png'):
        r=subprocess.run(['curl','-s','-m','40',f'https://images.pexels.com/photos/{x}/pexels-photo-{x}.{e}?auto=compress&cs=tinysrgb&w=260'],capture_output=True).stdout
        try: Image.open(io.BytesIO(r)).convert('RGB').save(f);return
        except Exception: pass
with cf.ThreadPoolExecutor(12) as p: list(p.map(g,ids))
for k in range(0,len(L),5):
    S=Image.new('RGB',(11*176,5*2*142),'#222');d=ImageDraw.Draw(S)
    for r,l in enumerate(L[k:k+5]):
        for c,x in enumerate(l[1:23]):
            try: i=Image.open(f'th/{x}.jpg')
            except Exception: continue
            i.thumbnail((174,140));X=(c%11)*176;Y=(r*2+c//11)*142;S.paste(i,(X,Y));d.rectangle((X,Y,X+56,Y+11),fill='black');d.text((X+1,Y),x,fill='yellow')
    S.save(f'p{k//5}.jpg')
print(len(ids))
