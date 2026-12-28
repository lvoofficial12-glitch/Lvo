from bake19 import *
a=F('7932015',1800);H,W=a.shape[:2];L=B(a.min(2),1.2);sand=np.median(a[int(.8*H):].min(2))
base=np.interp(np.arange(W),np.arange(30)*60+10,[.429,.437,.444,.445,.455,.454,.445,.436,.436,.430,.438,.446,.468,.487,.500,.525,.545,.556,.563,.568,.579,.583,.579,.570,.562,.562,.572,.578,.578,.577])*H
yy=np.zeros(W)
for x in range(W):
    b=int(base[x]);c=L[b-50:b+42,x];t=sand+42;k=np.where(c>t)[0];yy[x]=b-50+k[-1] if len(k) else b
yy=cv2.GaussianBlur(cv2.medianBlur(yy.astype(np.float32).reshape(1,-1),5),(0,0),7)[0]
T=int(.60*H);mx,my=np.meshgrid(np.arange(W,dtype=np.float32),np.arange(H,dtype=np.float32));o=cv2.remap(a,mx,my+(yy-T)[None,:].astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
o=o[:int(.66*H)];save(o,'p-eau',72);Image.fromarray(o.astype('uint8')).save('h1.jpg');print(T/o.shape[0])
# texte coque
A=F('15556999',2000).clip(0,255).astype('uint8').copy();h,w=A.shape[:2];g=cv2.cvtColor(A,cv2.COLOR_RGB2GRAY).astype(np.float32);bg=cv2.morphologyEx(g,cv2.MORPH_CLOSE,np.ones((9,9)));m=np.zeros((h,w),'uint8')
for x in range(1562,1688): 
    y1=int(853.5-(x-1562)*.055);y0=836-int((x-1562)*.05);m[y0:y1,x]=((bg-g)[y0:y1,x]>9)*255
m=cv2.dilate(m,np.ones((3,3)));
for x in range(1562,1688): m[int(853.5-(x-1562)*.055):,x]=0
A=cv2.inpaint(A,m,3,cv2.INPAINT_TELEA);save(A.astype(np.float32),'m-cour',72);Image.fromarray(A[780:900,1450:1800]).resize((1400,480)).save('h2.jpg')
