import subprocess,concurrent.futures as c,os
from PIL import Image,ImageDraw,ImageOps
L=[l.split() for l in open('c.txt')]
def g(i):
    f=f'th/{i}.jpg'
    if not os.path.exists(f): subprocess.run(['curl','-s','-o',f,f'https://images.pexels.com/photos/{i}/pexels-photo-{i}.jpeg?auto=compress&w=500'])
with c.ThreadPoolExecutor(12) as e: list(e.map(g,[i for l in L for i in l[1:]]))
for n,*I in L:
    S=Image.new('RGB',(8*250,((len(I)+7)//8*200)),'white')
    for k,i in enumerate(I):
        try: m=Image.open(f'th/{i}.jpg').convert('RGB')
        except: print('x',i);continue
        w,h=m.size;m=ImageOps.contain(m,(246,182));x,y=k%8*250,k//8*200;S.paste(m,(x,y));ImageDraw.Draw(S).text((x+3,y+182),f'{i} {w}x{h}',fill='red',font_size=15)
    S.save(f'sh-{n}.jpg',quality=80)
