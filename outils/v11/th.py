import subprocess,io,sys,concurrent.futures as cf
from PIL import Image,ImageDraw
ids=sys.argv[2:];
def g(x):
  for e in('jpeg','jpg','png'):
    r=subprocess.run(['curl','-s','-m','60',f'https://images.pexels.com/photos/{x}/pexels-photo-{x}.{e}?auto=compress&cs=tinysrgb&w=420'],capture_output=True).stdout
    try: return x,Image.open(io.BytesIO(r)).convert('RGB')
    except Exception: pass
  return x,None
with cf.ThreadPoolExecutor(12) as p: R=[r for r in p.map(g,ids)]
n=len(R);c=10;C=Image.new('RGB',(c*190,((n+c-1)//c)*215),'#222');d=ImageDraw.Draw(C)
for i,(x,im) in enumerate(R):
  X,Y=i%c*190,i//c*215
  if im: im.thumbnail((184,194));C.paste(im,(X+3,Y+16))
  d.text((X+4,Y+2),x+('' if im else ' ECHEC'),fill='#fff')
C.save(sys.argv[1],quality=80)
