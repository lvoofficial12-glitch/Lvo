import subprocess,io,os,json,concurrent.futures as cf
from PIL import Image
O='/home/claude/lvo/m120/img/';ids=[x for l in open('/home/claude/w14/pick.txt') for x in l.split()[1:]]
def g(x):
    if os.path.exists(O+x+'.webp'): return Image.open(O+x+'.webp').size
    for e in('jpeg','jpg','png'):
        r=subprocess.run(['curl','-s','-m','90',f'https://images.pexels.com/photos/{x}/pexels-photo-{x}.{e}?auto=compress&cs=tinysrgb&w=2000'],capture_output=True).stdout
        try: im=Image.open(io.BytesIO(r)).convert('RGB');break
        except Exception: im=None
    if im is None: print('KO',x);return
    if im.width<1900: print('petit',x,im.size)
    if im.height>1400: t=(im.height-1400)//2;im=im.crop((0,t,im.width,t+1400))
    im.save(O+x+'.webp',quality=76,method=5);w=900;im.resize((w,im.height*w//im.width),Image.LANCZOS).save(O+x+'-s.webp',quality=74,method=5)
    return im.size
with cf.ThreadPoolExecutor(8) as p: S=dict(zip(ids,p.map(g,ids)))
json.dump(S,open('/home/claude/w14/sizes.json','w'));print(len(S))
