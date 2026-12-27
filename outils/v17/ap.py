import sys
from PIL import Image,ImageOps
O='/home/claude/lvo/m120/img/';out,C,*N=sys.argv[1:];C=int(C);cw=2000//C;ch=int(cw*.75);S=Image.new('RGB',(2000,(len(N)+C-1)//C*ch),(90,110,150))
for k,n in enumerate(N):
    b,*l=n.split('+');i=Image.open(O+b+'.webp').convert('RGBA')
    for x in l: i.alpha_composite(Image.open(O+x+'.webp').convert('RGBA').resize(i.size))
    i=ImageOps.contain(i,(cw-6,ch-6));S.paste(i,(k%C*cw,k//C*ch),i)
S.save(out,quality=82)
