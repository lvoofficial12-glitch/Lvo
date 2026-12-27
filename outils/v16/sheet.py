import sys
from PIL import Image,ImageDraw
O='/home/claude/lvo/m120/img/'
def sh(N,out,cw=250,bg=(150,150,160)):
    c=8;S=Image.new('RGB',(c*cw,((len(N)+c-1)//c)*(cw+4)),bg)
    for k,n in enumerate(N):
        a,*b=n.split('+');i=Image.open(O+a+'.webp').convert('RGBA')
        for x in b: i.alpha_composite(Image.open(O+x+'.webp').convert('RGBA').resize(i.size))
        i.thumbnail((cw-6,cw-6));S.paste(i,(k%c*cw,k//c*(cw+4)),i);ImageDraw.Draw(S).text((k%c*cw+3,k//c*(cw+4)+3),n,fill='yellow')
    S.save(out)
sh(sys.argv[2:],sys.argv[1])
