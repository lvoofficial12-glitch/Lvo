from bake20 import *
im=full('35533116',3000).crop((930,60,2830,470));a=np.asarray(im).astype(np.float32)
f=((a[...,2]>95)|(a.min(2)>90)).astype('uint8');f=cv2.dilate(f,np.ones((9,25)));q=a.copy()
low=a.copy();ok=f==0
for y in range(a.shape[0]):
    o=np.where(ok[y])[0];z=np.where(~ok[y])[0]
    for c in range(3): q[y,z,c]=np.interp(z,o,a[y,o,c])
g=a-B(a,6);g=np.roll(g,60,1);gm=np.where(np.roll(f,60,1)>0,0,1)*f;q+=g*gm[...,None]*.9
# joint de planche et poussiere : adouci
q=cv2.medianBlur(np.clip(q,0,255).astype('uint8'),5).astype(np.float32)*.6+q*.4;m=B(q,90);q=q/m*m.mean((0,1));save(cv2.resize(q,(1600,345),interpolation=cv2.INTER_AREA),'tc-bois',74,0)
