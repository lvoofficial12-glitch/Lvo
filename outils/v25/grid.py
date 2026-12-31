from cut import full
from PIL import Image,ImageDraw
import sys
def g(x,b,w=900):
    im=full(x);W,H=im.size;c=im.crop((int(b[0]*W),int(b[1]*H),int(b[2]*W),int(b[3]*H)));c=c.resize((w,round(c.height*w/c.width)));d=ImageDraw.Draw(c)
    for i in range(1,20):
        t=i*.05
        if b[0]<t<b[2]: X=(t-b[0])/(b[2]-b[0])*w;d.line((X,0,X,c.height),fill=(255,0,255) if i%2 else (0,255,255));d.text((X+2,2),f'{t:.2f}',fill='yellow')
        if b[1]<t<b[3]: Y=(t-b[1])/(b[3]-b[1])*c.height;d.line((0,Y,w,Y),fill=(255,0,255) if i%2 else (0,255,255));d.text((2,Y+2),f'{t:.2f}',fill='yellow')
    return c
L=[g(12973203,(.35,.28,.9,.62)),g(6252088,(0,0,1,1)),g(31780664,(0,.12,1,.85)),g(3762402,(.2,.3,.62,.7)),g(7290083,(.2,.35,.75,.8)),g(40440114,(0,.3,1,1))]
S=Image.new('RGB',(1810,sum(max(L[i].height,L[i+1].height)+8 for i in(0,2,4))));y=0
for i in(0,2,4): S.paste(L[i],(0,y));S.paste(L[i+1],(908,y));y+=max(L[i].height,L[i+1].height)+8
S.save('G.jpg',quality=80)
