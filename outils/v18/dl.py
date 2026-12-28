import subprocess,io,os,json,concurrent.futures as cf
from PIL import Image
O='/home/claude/lvo/m120/img/';HE='34004193 13834526 8287353 19950747 41333357 40053441 631411 40453009 33115768 7118799 5640509 18468413 34227572'.split()
ids=[x for l in open('pick.txt') for x in l.split()[1:]]
def g(x):
    if os.path.exists(O+x+'.webp'): return Image.open(O+x+'.webp').size
    im=None
    for e in('jpeg','jpg','png'):
        r=subprocess.run(['curl','-s','-m','90',f'https://images.pexels.com/photos/{x}/pexels-photo-{x}.{e}?auto=compress&cs=tinysrgb&w=2000'],capture_output=True).stdout
        try: im=Image.open(io.BytesIO(r)).convert('RGB');break
        except Exception: im=None
    if im is None: print('KO',x);return
    W=1900 if x in HE else 1400;H=round(W*.72);q=74 if x in HE else 66
    if im.width>W: im=im.resize((W,round(im.height*W/im.width)),Image.LANCZOS)
    H=max(H,1100) if im.height>im.width else round(W*.75)
    if im.height>H: t=(im.height-H)//2;im=im.crop((0,t,im.width,t+H))
    im.save(O+x+'.webp',quality=q,method=5);im.resize((800,im.height*800//im.width),Image.LANCZOS).save(O+x+'-s.webp',quality=66,method=5)
    return im.size
with cf.ThreadPoolExecutor(8) as p: S=dict(zip(ids,p.map(g,ids)))
print(len(S),[k for k,v in S.items() if not v])
