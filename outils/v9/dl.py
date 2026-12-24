import subprocess,os,io,concurrent.futures as cf
from PIL import Image
OUT='/home/claude/lvo/m100/img';os.makedirs(OUT,exist_ok=True)
jobs={}
for l in open('photos.txt'):
    s,*i=l.split()
    assert len(i)==6,l
    for n,x in enumerate(i): jobs.setdefault(x,set()).add('h' if n==0 else 'x' if n<3 else 'g')
def one(a):
    x,k=a
    f=f'{OUT}/{x}.webp'
    if os.path.exists(f): return
    w=1700 if 'h' in k else 1500 if 'x' in k else 1100
    for q in (f'?auto=compress&cs=tinysrgb&w={w}',f'?w={w}'):
      for ext in('jpeg','jpg','png'):
        r=subprocess.run(['curl','-s','-m','60',f'https://images.pexels.com/photos/{x}/pexels-photo-{x}.{ext}{q}'],capture_output=True).stdout
        try: im=Image.open(io.BytesIO(r)).convert('RGB')
        except Exception: continue
        W,H=im.size
        if H>W*.8: # recadre
            nh=int(W*.8);t=int((H-nh)*.35);im=im.crop((0,t,W,t+nh))
        im.save(f,quality=72,method=5)
        im.resize((760,int(760*im.size[1]/im.size[0]))).save(f'{OUT}/{x}-s.webp',quality=68)
        return
    print('ECHEC',x)
with cf.ThreadPoolExecutor(10) as p: list(p.map(one,jobs.items()))
print(len(jobs))
