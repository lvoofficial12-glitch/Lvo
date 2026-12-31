from cut import full,mask
import numpy as np,cv2
from PIL import Image
O='/home/claude/lvo/m120/img/'
def carre(rgb,al,n,N=860):
    ys,xs=np.where(al>120);y0,y1,x0,x1=ys.min(),ys.max(),xs.min(),xs.max();s=max(y1-y0,x1-x0)*1.04;cx,cy=(x0+x1)/2,(y0+y1)/2;M=np.float32([[N/s,0,N/2-cx*N/s],[0,N/s,N/2-cy*N/s]]);Image.fromarray(cv2.warpAffine(np.dstack([np.clip(rgb,0,255).astype('uint8'),al.astype('uint8')]),M,(N,N),flags=cv2.INTER_AREA)).save(O+n+'.webp',quality=84,method=5)
f=full(6135005);w,h=f.size;c=f.crop((int(.14*w),int(.09*h),int(.99*w),int(.57*h)));m=mask(c);a=np.asarray(c).astype(float);g=(a/255)**.72*255*1.12
m=cv2.GaussianBlur(cv2.erode(m,np.ones((5,5))),(0,0),1.5);carre(g,m,'q-fl1')
f=full(12142117);w,h=f.size;c=f.crop((int(.22*w),int(.215*h),int(.86*w),int(.69*h)));a=np.asarray(c).astype(int);s=np.minimum(a[...,0],a[...,2])-a[...,1];b=((s>55)&(a[...,0]>90)).astype('uint8');b=cv2.morphologyEx(b,cv2.MORPH_CLOSE,np.ones((9,9)));n,l,st,_=cv2.connectedComponentsWithStats(b);k=np.isin(l,[i for i in range(1,n) if st[i,4]>9000]).astype('uint8')*255
grn=((a[...,1]>a[...,2]+18)&(a.sum(2)>170)&(cv2.dilate(k,np.ones((25,25)))>0)).astype('uint8')*255
k=np.maximum(k,cv2.morphologyEx(grn,cv2.MORPH_OPEN,np.ones((5,5))));k=cv2.GaussianBlur(k,(0,0),2.2);carre(np.clip(a*1.12,0,255),k,'q-fl2')
for i,n in enumerate(['q-fl1','q-fl2']):
    x=Image.open(O+n+'.webp');g=Image.new('RGBA',x.size,(40,25,50,255));g.alpha_composite(x);g.convert('RGB').save(f'z{i}.jpg')
