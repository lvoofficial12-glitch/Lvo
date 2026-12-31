import sys
from PIL import Image,ImageDraw
L=[l.split() for l in open('pick.txt')];O='/home/claude/lvo/m120/img/'
def sh(ks,out):
    R=[l for l in L if l[0] in ks];s=Image.new('RGB',(13*150,len(R)*172),(30,30,30));d=ImageDraw.Draw(s)
    for y,l in enumerate(R):
        for x,i in enumerate(l[1:14]):
            im=Image.open(O+i+'.webp').convert('RGB');im.thumbnail((146,150));s.paste(im,(x*150,y*172+14));d.text((x*150+2,y*172),i,fill='white')
        d.text((x*150+60 if 0 else 1900,y*172+80),l[0],fill='yellow')
    s.save(out)
sh('cs gm pb wm ah ev lt rd ac gt'.split(),'P1.png');sh('ce vs sk sb mm au cd sy ab ms'.split(),'P2.png')
