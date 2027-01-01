# images calculees -> pages du lot 26
import os
from PIL import Image
O='/home/claude/r3d/o26/';R='/home/claude/lvo/'
def s(n,d,o,q=88,a=0):
    if os.path.exists(O+n+'.png'):os.makedirs(R+d,exist_ok=True);Image.open(O+n+'.png').convert('RGBA' if a else 'RGB').save(R+d+'/'+o+'.webp',quality=q,method=5)
s('coffre','serrurier-n-blais','porte');s('coffrev','serrurier-n-blais','volant',90,1);s('etampe','etampes-spc','etampe',90,1)
s('theiere','placage-royal-quebec','poli');s('theieret','placage-royal-quebec','terne');s('orgue','ateliers-bellavance','nuit');s('orgueb','ateliers-bellavance','jour');s('glace','glace-carnaval','dur');s('glacef','glace-carnaval','fond')
i=Image.open('/home/claude/ph26/5484556.jpg').convert('RGB');i.save(R+'placage-royal-quebec/p1.webp',quality=82)
i=Image.open('/home/claude/ph26/4558718.jpg').convert('RGB');w,h=i.size;i.crop((0,int(h*.18),w,int(h*.90))).resize((1200,int(1200*.72*h/w))).save(R+'ateliers-bellavance/p1.webp',quality=82)
