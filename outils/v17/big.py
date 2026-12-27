import sys
from PIL import Image,ImageOps,ImageDraw
out=sys.argv[1];C=int(sys.argv[2]);N=sys.argv[3:];cw=2000//C;S=Image.new('RGB',(2000,(len(N)+C-1)//C*int(cw*.8)),(60,60,60))
for k,n in enumerate(N):
    i=Image.open(f'full/{n}.jpg');W,H=i.size;i=ImageOps.contain(i,(cw-6,int(cw*.8)-6));d=ImageDraw.Draw(i)
    for q in range(1,10): d.line([(i.width*q//10,0),(i.width*q//10,i.height)],fill=(0,255,255) if q==5 else (0,120,120));d.line([(0,i.height*q//10),(i.width,i.height*q//10)],fill=(0,255,255) if q==5 else (0,120,120))
    d.text((3,3),n,fill='red',font_size=18);S.paste(i,(k%C*cw,k//C*int(cw*.8)))
S.save(out,quality=80)
