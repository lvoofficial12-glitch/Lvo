from cut import full,mask
import cv2,numpy as np
from PIL import Image,ImageOps
O='/home/claude/lvo/m120/img/'
def S(im,n,w,q=74,s=900):
    im.save(O+n+'.webp',quality=q,method=5) if im.width<=w else im.resize((w,round(im.height*w/im.width)),Image.LANCZOS).save(O+n+'.webp',quality=q,method=5)
    if s: im.resize((s,round(im.height*s/im.width)),Image.LANCZOS).save(O+n+'-s.webp',quality=66,method=5)
    print(n,im.size)
def cr(im,x0,y0,x1,y1): w,h=im.size;return im.crop((int(x0*w),int(y0*h),int(x1*w),int(y1*h)))
S(cr(full(5774156),.12,.1,.88,.9),'q-kimchi',1700)
S(full(41453468),'q-boite',1700)
S(cr(full(7415265),.22,.16,.78,.84),'q-planche',1700)
d=full(13776237);m=mask(d);g=np.asarray(ImageOps.autocontrast(d.convert('L')),float);cl=cv2.createCLAHE(2.6,(6,6)).apply(g.astype('uint8'));cl=cl*(m/255)+255*0*(1-m/255)
im=Image.fromarray(np.dstack([cl.astype('uint8'),m,m]));a=np.where(m>128);y0,y1,x0,x1=a[0].min(),a[0].max(),a[1].min(),a[1].max();print(d.size,x0,x1,y0,y1);im=im.crop((max(0,x0-20),max(0,y0-20),x1+20,y1));S(im,'q-chien',900,82,0)
S(full(15712200),'q-bol',1700)
f=full(8474062);m=mask(f);r=Image.fromarray(np.dstack([np.asarray(f),m]));bb=Image.fromarray(m).point(lambda v:255*(v>60)).getbbox();r=r.crop(bb);S(r,'q-chasen',520,82,0)
S(full(39833406),'q-paratha0',1700,74,0)
S(full(7232404),'q-satin',1400,70,0)
for x,n in((30457747,'q-c1'),(14547414,'q-c2'),(29036785,'q-c3'),(33469585,'q-c4'),(12559391,'q-c5')): S(full(x),n,1500,72)
S(full(6135005),'q-orch-n',1300,72); S(full(5833144),'q-orch-b',1700,74)
f=full(6213672);m=mask(f);S(f,'q-truf0',1600,80,0)
S(full(7479976),'q-peau',1300,70)
S(full(35974258),'q-chat',1800,76);S(full(41495924),'q-chat2',1800,76)
S(full(40444050),'q-bras0',1600,80,0)
S(full(8245689),'q-gateau',1500,78)
S(full(13159087),'q-soldats',1700,78)
f=full(15254125);m=mask(f);r=Image.fromarray(np.dstack([np.asarray(f),m]));r=r.crop(Image.fromarray(m).point(lambda v:255*(v>60)).getbbox());S(r,'q-barre0',900,84,0)
S(full(34548788),'q-vase0',1500,80,0)
S(full(36095035),'q-violet',1500,72)
