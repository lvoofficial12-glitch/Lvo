from bk import *
for su in('','-s'):
    a=np.asarray(Image.open(O+f'qa-ongles{su}.webp').convert('RGB')).astype('float32');H,L=a.shape[:2];o=np.asarray(Image.open(O+f'qa-ongles-m{su}.webp').convert('RGB').resize((L,H),0))
    b=cv2.GaussianBlur(a,(0,0),1);r,g,bl=b[...,0],b[...,1],b[...,2]
    m=((g<.42*r)&(r>45)&(g<62)).astype('uint8');near=cv2.dilate((o[...,0]>128).astype('uint8'),np.ones((55,55) if su=='' else (41,41)));m&=near
    m=cv2.morphologyEx(m,2,np.ones((5,5)));k,l,st,ce=cv2.connectedComponentsWithStats(m);out=np.zeros((H,L,3),'float32');n=0
    idm=np.zeros((H,L),'float32')
    for i in range(1,k):
        if st[i,4]<(3000 if su=='' else 900): continue
        z=(l==i).astype('uint8');s=61 if su=='' else 41;z=cv2.morphologyEx(np.pad(z,80),3,cv2.getStructuringElement(2,(s,s)))[80:-80,80:-80]
        v=o[...,1][(z>0)&(o[...,0]>128)];iid=round(float(np.median(v))/60);print(su,iid,st[i,4]);n+=1
        z2=cv2.dilate(z,np.ones((3,3)));out[...,0]=np.maximum(out[...,0],cv2.GaussianBlur(z2.astype('float32'),(0,0),1.6)*255);idm[cv2.dilate(z,np.ones((25,25)))>0]=iid*60
    out[...,1]=idm;Image.fromarray(np.clip(out,0,255).astype('uint8')).resize((L//2,H//2),Image.LANCZOS if 0 else Image.BILINEAR).save(O+f'qa-ongles-m{su}.webp',quality=95)
