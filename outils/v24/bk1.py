from cut import full,mask
import cv2,numpy as np
from PIL import Image,ImageOps
O='/home/claude/lvo/m120/img/'
def S(im,n,w,q=74,s=900):
    if im.width>w: im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)
    im.save(O+n+'.webp',quality=q,method=5)
    if s: im.resize((s,round(im.height*s/im.width)),Image.LANCZOS).save(O+n+'-s.webp',quality=66,method=5)
    print(n,im.size)
A=lambda im:np.asarray(im,np.float32)/255
I=lambda a:Image.fromarray((np.clip(a,0,1)*255).astype('uint8'))
lum=lambda a:(a*[.3,.59,.11]).sum(2).astype(np.float32)
def crop(im,x0,y0,x1,y1): w,h=im.size;return im.crop((int(x0*w),int(y0*h),int(x1*w),int(y1*h)))
# 1 tresse
f=full(13430729,3000);c=crop(f,.33,.035,.68,.965);m=mask(c);r=Image.fromarray(np.dstack([np.asarray(c),m]));S(r,'ga-tresse',760,84,0);c.save('t_tr.jpg')
# 2 asphalte
f=full(29677628);c=f.rotate(90,expand=True);w,h=c.size;c=crop(c,0,.05,1,.80);u=A(c);S(I(u*1.12+.02),'as-use',1900,72)
g=A(full(4040619).resize(c.size));L=lum(u);Lb=cv2.GaussianBlur(L,(0,0),30);cr=np.clip((Lb-L-.10)*5,0,1);cr=cv2.GaussianBlur(cr.astype(np.float32),(0,0),2)
n=lum(g);n=(n-n.mean())/n.std();b=np.clip(.085+.042*n,0,1)[...,None]*np.array([.93,.97,1.06]);b*=1-.35*cr[...,None];S(I(b),'as-noir',1900,74);S(I(np.dstack([cr,cr,cr])),'as-m',1100,70,0)
# 3 scie
f=full(37024589);S(f,'sc-ecorce',1900,74)
f=full(36081877);c=f.rotate(90,expand=True);u=A(c);h,w=u.shape[:2];u=u[int(h*.12):int(h*.12)+int(w*.66)];L=lum(u);Lb=cv2.GaussianBlur(L,(0,0),60);d=(L-Lb)
ba=np.array([.86,.70,.50]);o=ba*(1+.55*d[...,None])*(.92+.16*cv2.GaussianBlur(np.random.default_rng(2).random(L.shape).astype(np.float32),(0,0),40)[...,None])
rng=np.random.default_rng(1);ln=cv2.GaussianBlur(rng.random((1,w)).astype(np.float32),(0,0),1.2);ln=(ln-ln.mean())/ln.std();o*=1+.018*ln[...,None];S(I(o),'sc-bois',1900,76)
# 4 pizza
f=full(905847);S(f,'pz-four',2000,78);u=A(f.resize((1000,668)));yy,xx=np.mgrid[0:668,0:1000]/np.array([668,1000]).reshape(2,1,1);L=lum(u)
fl=np.clip((L-.62)*3.4,0,1)*(yy<.27);fl=cv2.GaussianBlur(cv2.dilate(fl.astype(np.float32),np.ones((9,9))),(0,0),7)
e=((xx-.448)/.345)**2+((yy-.52+(xx-.448)*.16)/.185)**2;pz=np.clip((1.06-e)*7,0,1).astype(np.float32);S(I(np.dstack([fl,pz,pz*0])),'pz-m',1000,80,0)
o=u*.0+u;o[...,1]=pz*.6+u[...,1]*.4;I(o).save('t_pz.jpg')
# 6 beignes
f=full(17327827);S(f,'bg-huile',1800,76);u=A(f.resize((900,1200)));hs=cv2.cvtColor((u*255).astype('uint8'),cv2.COLOR_RGB2HSV);k=((hs[...,0]>10)&(hs[...,0]<30)&(hs[...,1]>105)).astype('uint8');k=cv2.morphologyEx(k,cv2.MORPH_OPEN,np.ones((7,7)));k=cv2.morphologyEx(k,cv2.MORPH_CLOSE,np.ones((23,23)));k=cv2.GaussianBlur(k.astype(np.float32),(0,0),4);S(I(np.dstack([k,k,k])),'bg-m',900,80,0)
I(u*(.35+.65*k[...,None])).save('t_bg.jpg')
# 7 toison
f=full(9348503);S(f,'tn-toison',2000,78);u=A(f);h,w=u.shape[:2];base=cv2.GaussianBlur(u,(0,0),70);rng=np.random.default_rng(3);z=rng.random((h,w)).astype(np.float32);fi=cv2.GaussianBlur(z,(0,0),sigmaX=1.1,sigmaY=5);fi=(fi-fi.mean())/fi.std();bg=cv2.GaussianBlur(rng.random((h,w)).astype(np.float32),(0,0),14);bg=(bg-bg.mean())/bg.std()
xx=np.arange(w)[None]/w;ri=np.sin(xx*2*np.pi*46+bg*.25)
o=(base*.35+np.array([.95,.90,.83])*.65)*(1+.060*fi[...,None]+.018*bg[...,None]+.030*ri[...,None]);S(I(o),'tn-ras',2000,78)
