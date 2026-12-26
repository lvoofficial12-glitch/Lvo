import subprocess,io,concurrent.futures as cf
from PIL import Image
OUT='/home/claude/lvo/m100/img/'
J=__import__('json').load(open('p2.json'))
def g(a):
  n,x=a
  for e in('jpeg','jpg','png'):
    r=subprocess.run(['curl','-s','-m','90',f'https://images.pexels.com/photos/{x}/pexels-photo-{x}.{e}?auto=compress&cs=tinysrgb&w=1800'],capture_output=True).stdout
    try: im=Image.open(io.BytesIO(r)).convert('RGB')
    except Exception: continue
    W,H=im.size
    if H>W: im=im.resize((1300,1300*H//W),Image.LANCZOS)
    im.save(OUT+n+'.webp',quality=74,method=5);return n,im.size
  return n,'ECHEC'
with cf.ThreadPoolExecutor(12) as p: print([r for r in p.map(g,J.items()) if r[1]=='ECHEC'] or 'ok',len(J))
