from bake19 import *
a=F('8349182',2000);h,w=a.shape[:2];a=a[int(.27*h):int(.985*h)];H0=a.shape[0];ex=560
def mir(e,k): e=cv2.resize(e,(int(ex),H0),interpolation=cv2.INTER_AREA);return e
n=430
L_=mir(a[:,1:n+1][:,::-1],1);R_=mir(a[:,-n-1:-1][:,::-1],1);A=np.concatenate([L_,a,R_],1);W=A.shape[1];k=W/2464
P=[(735,1520),(800,1395),(900,1225),(960,1115),(990,1040),(995,1026),(1015,990),(1040,935),(1062,908),(1090,897),(1120,900),(1140,918),(1155,950),(1172,990),(1182,1018),(1179,1028),(1215,1110),(1270,1240),(1340,1380),(1402,1520)]
m=poly(H0,W,P,(2464,H0/k),1.6)
g=A.copy()
# reste de canot en bas a gauche
z=np.zeros((H0,W),np.float32);z[int(1170*k):,:int(330*k)]=1;z=B(z,40)[...,None];sh=np.roll(A,-int(330*k),1);g=g*(1-z)+sh*z
A=g.copy()
for y in range(int(860*k),H0):
    t=(y/k-860);x0=int((1090-t*.60-60)*k);x1=int((1100+t*.52+60)*k);x0=max(x0,20);l=A[y,x0-16:x0].mean(0);r=A[y,x1:x1+16].mean(0);u=np.linspace(0,1,x1-x0)[:,None];u=u*u*(3-2*u);g[y,x0:x1]=l*(1-u)+r*u
M=np.zeros((H0,W),np.float32);M=cv2.dilate((m>2).astype('uint8'),np.ones((60,60))).astype(np.float32);M=B(M,14)[...,None];bg=A*(1-M)+B(g,3)*M+rng.normal(0,1.2,A.shape)*M
s=(2000,round(H0*2000/W));save(cv2.resize(bg,s,interpolation=cv2.INTER_AREA),'c-lac',78)
sc=2000/W;rgb=cv2.resize(A,s,interpolation=cv2.INTER_AREA);mm=cv2.resize(m,s,interpolation=cv2.INTER_AREA);print(s,(1100*k*sc,897*k*sc));cutc(rgb,np.clip(mm,0,255).astype('uint8'),'c-proue',900,86)
# plage : photo entiere + front de vague
a=F('7932015',1800);save(a,'p-vague',70);L=a.mean(2);print(a.shape)
bl=B(L,2);H,W=L.shape
fr=[]
for x in range(0,W,60):
    c=bl[int(.3*H):int(.72*H),x:x+20].mean(1);y=np.where(c>c.max()-25)[0].max();fr.append(round((y+.3*H)/H,3))
print(fr)
