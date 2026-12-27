from bake15f import *
import os
f=np.asarray(full('29582994').resize((2000,1125),Image.LANCZOS));m=main(mask(full('29582994')));m=cv2.resize(m,(2000,1125));k=cv2.dilate((m>15).astype('uint8')*255,np.ones((45,45)));ys,xs=np.where(k>0);ax=2*xs.min();src=f[:,np.clip(ax-np.arange(2000),0,1999)];c=((xs.min()+xs.max())//2,(ys.min()+ys.max())//2)
o=cv2.seamlessClone(src,f,k,c,cv2.NORMAL_CLONE);sv(o,None,'c-pre',78)
if os.path.exists('full/6653224.jpg'): os.remove('full/6653224.jpg')
b=np.asarray(full('6653224',6000));H,W=b.shape[:2];print(W,H);a=b[int(.66*H):int(.985*H),int(.10*W):int(.60*W)];a=cv2.resize(a,(2000,int(a.shape[0]*2000/a.shape[1])),interpolation=cv2.INTER_AREA)[:1300].astype(np.float32);h,w=a.shape[:2];print(h,w)
bl=cv2.GaussianBlur(a,(0,0),200);t=a/bl;t=1+(t-1)*1.7;g=.86+.28*(bl.mean(2)/bl.mean())[...,None]-.14;new=t*g*np.array([190,106,56])
l=t.mean(2);n1=noise(h,w,560);n2=noise(h,w,50,4);old=np.array([84,40,22])*(l[...,None]**1.5)*(.5+.95*n1)[...,None]*(.85+.3*n2)[...,None]
ra=np.zeros((h,w),np.float32)
for _ in range(190):
    x,y=rng.integers(0,w),rng.integers(0,h);an=rng.normal(.25,.6);L=rng.integers(25,300);cv2.line(ra,(x,y),(int(x+L*np.cos(an)),int(y+L*np.sin(an))),float(rng.uniform(.15,.8)),1,cv2.LINE_AA)
old+=cv2.GaussianBlur(ra,(0,0),.8)[...,None]*np.array([84,54,32]);sv(new,None,'l-neuf',80);sv(old,None,'l-patine',80)
S=Image.new('RGB',(1500,420))
for i,n in enumerate(('l-neuf','l-patine','c-pre')): S.paste(Image.open(O+n+'.webp').convert('RGB').resize((490,300)),(i*500,0))
S.save('q.jpg',quality=88)
