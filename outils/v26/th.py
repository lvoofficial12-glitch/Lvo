import subprocess,io,sys,concurrent.futures as cf
from PIL import Image,ImageDraw
def g(x):
    import os
    f=f'th/{x}.jpg'
    if not os.path.exists(f):
        for e in('jpeg','jpg','png'):
            r=subprocess.run(['curl','-s','-m','60',f'https://images.pexels.com/photos/{x}/pexels-photo-{x}.{e}?auto=compress&cs=tinysrgb&w=420'],capture_output=True).stdout
            try: Image.open(io.BytesIO(r)).convert('RGB').save(f);break
            except Exception: pass
L=[l.split() for l in open(sys.argv[1] if len(sys.argv)>1 else 'ids.txt')]
with cf.ThreadPoolExecutor(12) as p: list(p.map(g,[x for l in L for x in l[1:]]))
for l in L:
    c=7;w=290;h=200;S=Image.new('RGB',(c*w,-(-(len(l)-1)//c)*h));D=ImageDraw.Draw(S)
    for i,x in enumerate(l[1:]):
        try: im=Image.open(f'th/{x}.jpg');im.thumbnail((w-4,h-4));S.paste(im,(i%c*w,i//c*h));D.text((i%c*w+4,i//c*h+4),x,fill='yellow',stroke_width=2,stroke_fill='black')
        except Exception: print('KO',x)
    S.save(f'c_{l[0]}.jpg',quality=84)
