# images calculees -> webp des pages (HD si presentes)
import os,json,shutil,sys
from PIL import Image
import numpy as np
R='/home/claude/lvo/';A='/home/claude/r3d/'
def f(n): return A+('hd/' if os.path.exists(A+'hd/'+n) else 'o/')+n
def ok(d): os.makedirs(R+d,exist_ok=True);return R+d+'/'
def sv(n,o,q=88,m='RGB'): Image.open(f(n)).convert(m).save(o,quality=q,method=5)
if os.path.exists(A+'hd/verreg_13.png'):
    d=ok('feu-verre');w,h=560,644
    for n,o in(('verre','clair'),('verreg','dense')):
        a=Image.new('L',(w*5,h*3))
        for i in range(14):a.paste(Image.open(A+f'hd/{n}_{i:02d}.png').convert('L').resize((w,h),Image.LANCZOS),((i%5)*w,i//5*h))
        a.save(d+o+'.webp',quality=90,method=5)
d=ok('reliures-caron-letourneau');sv('livre.png',d+'livre.webp',90);sv('livre_m.png',d+'livre_m.webp',85,'L');shutil.copy(f('livre.json'),d)
i=Image.open(f('livre.png')).convert('RGB');W,H=i.size;a=np.asarray(i).astype(float)/255;m=np.asarray(Image.open(f('livre_m.png')).convert('L').resize((W,H)))[...,None]/255.;l=a**2.2;le=l*np.array([.40,.04,.06])*1.05+l**2.2*.2;x=np.clip((l*(1-m)+le*m)*1.5,0,1)**.4545;Image.fromarray((x*255).astype('uint8')).crop((int(W*.38),int(H*.06),int(W*.66),int(H*.62))).save(d+'d1.webp',quality=86)
d=ok('horlogerie-outaouais');sv('horloge.png',d+'fond.webp',90);b=Image.open(f('horlogeb.png')).convert('RGBA');z=np.asarray(b).astype(float);rgb=z[...,:3].copy();rgb[z[...,3]<8]=[60,38,14];Image.fromarray(rgb.astype('uint8')).save(d+'bal.webp',quality=92);b.split()[3].save(d+'bal_a.webp',quality=92);shutil.copy(f('horloge.json'),d)
i=Image.open(f('horloge.png')).convert('RGB');W,H=i.size;i.crop((int(W*.50),0,int(W*.88),int(H*.34))).save(d+'d1.webp',quality=88)
d=ok('audiophonie');sv('hp.png',d+'hp.webp',90);shutil.copy(f('hp.json'),d)
d=ok('perron-et-fils-ferblantier')
for n,o in(('cuivre.png','neuf'),('cuivreb.png','brun'),('cuivrev.png','vert')):
    p=Image.open(f(n)).convert('RGBA');g=Image.new('RGBA',p.size,(130,120,105,255));g.alpha_composite(p);g.convert('RGB').save(d+o+'.webp',quality=86,method=5)
al=Image.open(f('cuivre.png')).convert('RGBA').split()[3];k=Image.open(f('cuivre_m.png')).convert('L').resize(al.size);Image.merge('RGB',(k,al,k)).save(d+'m.webp',quality=90)
i=Image.open(d+'neuf.webp').convert('RGB');W,H=i.size;i.crop((int(W*.02),int(H*.38),int(W*.52),int(H*.98))).save(d+'d1.webp',quality=86)
d=ok('lipari-terrazzo');sv('terrazzou.png',d+'terne.webp',88);sv('terrazzo.png',d+'poli.webp',88);i=Image.open(f('terrazzo.png')).convert('RGB');W,H=i.size;i.crop((int(W*.22),int(H*.66),int(W*.72),H)).save(d+'d1.webp',quality=88)
