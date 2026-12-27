import cv2,numpy as np
from PIL import Image
from bake15f import *
im=np.asarray(Image.open('full/5825540.jpg'));K=3950/1400
Q=[((75,318),(828,48),(828,320),(75,655)),((75,672),(828,334),(828,586),(75,993)),((75,1012),(828,600),(828,836),(75,1350))]
for i,q in enumerate(Q):
    s=np.float32([(x*K+500,y*K+350) for x,y in q]);M=cv2.getPerspectiveTransform(s,np.float32([(0,0),(1800,0),(1800,460),(0,460)]));o=cv2.warpPerspective(im,M,(1800,460),flags=cv2.INTER_AREA).astype(np.float32)
    x=np.linspace(0,1,1800);g=cv2.GaussianBlur(o.mean(0).mean(1)[None].astype(np.float32),(0,0),160)[0];o=o*(np.clip(62/g,.7,1.9))[None,:,None]
    sv(o,None,f'e-tiroir{i+1}',84)
a=np.asarray(Image.open(O+'7479965.webp').convert('RGB')).astype(np.float32);h,w=a.shape[:2];bl=cv2.GaussianBlur(a,(0,0),90);a=a/bl*np.array([196,120,66]);l=a.mean(2)/127
n1=noise(h,w,520);n2=noise(h,w,60,4);old=np.array([74,34,18])*(l[...,None]**1.7)*(.58+.85*n1)[...,None]*(.85+.3*n2)[...,None]
ra=np.zeros((h,w),np.float32)
for _ in range(210):
    x,y=rng.integers(0,w),rng.integers(0,h);an=rng.normal(.25,.6);L=rng.integers(25,260);cv2.line(ra,(x,y),(int(x+L*np.cos(an)),int(y+L*np.sin(an))),float(rng.uniform(.2,.9)),1,cv2.LINE_AA)
old+=cv2.GaussianBlur(ra,(0,0),.8)[...,None]*np.array([84,54,32]);sv(a,None,'l-neuf',80);sv(old,None,'l-patine',80)
# fond du chien : emprunter l'herbe voisine
f=np.asarray(full('29582994').resize((2000,1125),Image.LANCZOS));m=main(mask(full('29582994')));m=cv2.resize(m,(2000,1125));k=cv2.dilate((m>15).astype('uint8')*255,np.ones((55,55)));src=np.roll(f,820,1);ys,xs=np.where(k>0);c=((xs.min()+xs.max())//2,(ys.min()+ys.max())//2)
o=cv2.seamlessClone(src,f,k,c,cv2.NORMAL_CLONE);sv(o,None,'c-pre',78)
S=Image.new('RGB',(1500,900))
for i,(n,z) in enumerate((('e-tiroir1',(740,200)),('e-tiroir2',(740,200)),('e-tiroir3',(740,200)),('l-neuf',(480,300)),('l-patine',(480,300)),('c-pre',(480,300)))):
    S.paste(Image.open(O+n+'.webp').convert('RGB').resize(z),((i%2*750,i//2*210) if i<3 else ((i-3)*495,500)))
S.save('q.jpg',quality=88)
