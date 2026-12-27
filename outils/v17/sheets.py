import subprocess,sys,os,concurrent.futures as c
from PIL import Image,ImageDraw,ImageOps
# lignes: groupe id id ; plusieurs lignes par groupe
G={}
for l in open(sys.argv[1]):
    p=l.split()
    if p: G.setdefault(p[0],[]).extend(p[1:])
def g(i):
    f=f'th/{i}.jpg'
    if not os.path.exists(f) or os.path.getsize(f)<900: subprocess.run(['curl','-s','-m','40','-o',f,f'https://images.pexels.com/photos/{i}/pexels-photo-{i}.jpeg?auto=compress&w=420'])
with c.ThreadPoolExecutor(16) as e: list(e.map(g,{i for v in G.values() for i in v}))
for n,I in G.items():
    I=list(dict.fromkeys(I));C=11;cw,ch=182,166;S=Image.new('RGB',(C*cw,(len(I)+C-1)//C*ch),'white')
    for k,i in enumerate(I):
        try: m=Image.open(f'th/{i}.jpg').convert('RGB')
        except Exception: continue
        w,h=m.size;m=ImageOps.contain(m,(cw-4,ch-18));x,y=k%C*cw,k//C*ch;S.paste(m,(x,y));ImageDraw.Draw(S).text((x+2,y+ch-17),i,fill='red',font_size=15)
    S.save(f'sh-{n}.jpg',quality=82);print(n,len(I),S.size)
