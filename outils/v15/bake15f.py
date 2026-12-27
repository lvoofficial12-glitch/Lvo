import cv2,numpy as np
from PIL import Image
from cut import full,mask
O='/home/claude/lvo/m120/img/';rng=np.random.default_rng(7)
def noise(h,w,sc,oc=5):
    a=np.zeros((h,w),np.float32);amp=1
    for o in range(oc):
        s=max(2,int(sc/2**o));n=rng.random((h//s+3,w//s+3)).astype(np.float32);a+=amp*cv2.resize(n,(w,h),interpolation=cv2.INTER_CUBIC);amp*=.55
    return (a-a.min())/(a.max()-a.min())
base=lambda x:np.asarray(Image.open(O+f'{x}.webp').convert('RGB'))
def sv(rgb,al,n,q=80,w=None):
    im=Image.fromarray(np.dstack([np.clip(rgb,0,255).astype('uint8'),np.clip(al,0,255).astype('uint8')]) if al is not None else np.clip(rgb,0,255).astype('uint8'))
    if w: im=im.resize((w,im.height*w//im.width),Image.LANCZOS)
    im.save(O+n+'.webp',quality=q,method=5);print(n,im.size)
def main(m): # plus grand morceau
    b=(m>110).astype('uint8');k,l,s,c=cv2.connectedComponentsWithStats(b);i=1+s[1:,4].argmax();return np.where(cv2.dilate((l==i).astype('uint8'),np.ones((9,9)))>0,m,0).astype('uint8')
def cut(x,n,size):
    im=full(x);a=np.asarray(im);m=main(mask(im));m=np.clip((m.astype(np.float32)-50)*1.4,0,255).astype('uint8');ys,xs=np.where(m>90)
    x0,x1,y0,y1=max(xs.min()-6,0),xs.max()+7,max(ys.min()-6,0),ys.max()+7;print(n,'boite',x0/a.shape[1],x1/a.shape[1],y0/a.shape[0],y1/a.shape[0])
    r=np.dstack([a,m])[y0:y1,x0:x1];p=Image.fromarray(r);t=size/max(p.size);p.resize((int(p.width*t),int(p.height*t)),Image.LANCZOS).save(O+n+'.webp',quality=84,method=5);return m,a
