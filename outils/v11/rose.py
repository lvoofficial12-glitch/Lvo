import cv2,numpy as np
im=cv2.imread('cut/38055799.png',-1);a=im[:,:,3];y,x=np.where(a>128);im=im[y.min()-6:y.max()+6,x.min()-6:x.max()+6]
h,w=im.shape[:2];m=max(h,w);sq=np.zeros((m,m,4),np.uint8);sq[(m-h)//2:(m-h)//2+h,(m-w)//2:(m-w)//2+w]=im;sq=cv2.resize(sq,(640,640),interpolation=cv2.INTER_AREA)
g=cv2.cvtColor(sq[:,:,:3],cv2.COLOR_BGR2LAB)[:,:,0].astype(np.float32)/255;al=sq[:,:,3:]
v=g[al[:,:,0]>200];lo,hi=np.percentile(v,1),np.percentile(v,99.3);t=np.clip((g-lo)/(hi-lo),0,1)
R={'rouge':['#25020a','#7d0716','#c21a2b','#ee6a6c'],'rose':['#7a2440','#d0688c','#f2a3ba','#ffe3ea'],'jaune':['#8a4a05','#dd9a18','#f8ca45','#fff2b8'],'peche':['#9a4a2c','#e0906a','#f7bd9b','#ffeadb'],'mauve':['#3d2358','#8a63ac','#bfa0d8','#efe4f8'],'blanc':['#8d8a7c','#cfccc0','#f0eee6','#ffffff']}
hx=lambda s:np.array([int(s[i:i+2],16) for i in(5,3,1)],np.float32)
for n,c in R.items():
  c=np.array([hx(q) for q in c]);p=np.array([0,.34,.68,1.]);o=np.dstack([np.interp(t,p,c[:,k]) for k in range(3)])
  cv2.imwrite(f'/home/claude/lvo/m100/img/v-r-{n}.webp',np.dstack([o.astype(np.uint8),al]),[cv2.IMWRITE_WEBP_QUALITY,82])
