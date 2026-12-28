from bake20 import *
# GOLDN : lumiere separee de l'ombre et du verre (repere 1000 x 875)
im=full('4051395').crop((0,1500,2400,3600)).resize((2000,1750),Image.LANCZOS);a=np.asarray(im).astype(np.float32)/255;H,W=a.shape[:2]
yy,xx=np.mgrid[0:H,0:W].astype(np.float32);X=xx/2;Y=yy/2;TB=514
def pm(P,s=6):
    m=Image.new('L',(W,H),0);ImageDraw.Draw(m).polygon([(x*2,y*2) for x,y in P],fill=255);return np.asarray(m)>0
ombre=pm([(40,120),(540,110),(545,215),(330,340),(330,500),(600,570),(600,760),(480,700),(260,540),(250,350),(40,230)])
verre=pm([(455,130),(915,120),(915,215),(730,390),(730,600),(840,650),(840,740),(545,745),(540,640),(640,590),(640,380)])
caus=pm([(690,380),(900,560),(850,640),(690,600)])
def fit(mk,deg=3):
    ys,xs=np.where(mk);r=np.random.RandomState(1).permutation(len(ys))[:60000];u=xs[r]/W*2-1;v=ys[r]/H*2-1;T=[(i,j) for i in range(deg+1) for j in range(deg+1-i)]
    A=np.stack([u**i*v**j for i,j in T],1);C=np.linalg.lstsq(A,a[ys[r],xs[r]],rcond=None)[0];return lambda x,y:np.clip(np.stack([(x/500-1)**i*(y/437.5-1)**j for i,j in T],-1)@C,0,1)
mur=Y<TB-4;tab=Y>TB+5
lb=lambda y:530+np.maximum(y-TB,0)*2.55   # limite de la lumiere sur la table
F_lm=fit(mur&(X<470)&~ombre,2);F_om=fit(mur&(X>585)&~verre&~caus,2)
F_lt=fit(tab&(X<lb(Y)-60)&~ombre&~verre&(Y<860),2);F_ot=fit(tab&(X>lb(Y)+50)&~verre&~caus,1)
def plaque(fm,ft,x,y,x0,x1):
    cx=np.clip(x,x0,x1);w=np.clip((y-(TB-3))/6,0,1)[...,None];return fm(cx,np.minimum(y,TB))*(1-w)+ft(np.clip(x,x0,None if x1>900 else x1),np.maximum(y,TB))*w
L=plaque(F_lm,F_lt,X,Y,15,640);S=plaque(F_om,F_ot,X,Y,560,1000)
# courbe reelle du passage lumiere/ombre
def M(x,y): return 1/(1+np.exp((x-lb(y))/(10+np.maximum(y-TB,0)*.10)))
m=M(X,Y)[...,None];Bf=S+(L-S)*m
R=a/np.maximum(Bf,.02)
Image.fromarray((np.clip(np.hstack([a,Bf]),0,1)*255).astype('uint8')).resize((1600,700)).save('t2.jpg')
np.savez('/tmp/g.npz',R=R,L=L,S=S)
g=pm([(475,166),(480,152.5),(488,154),(515,171),(536,186),(543,174),(552,164),(566,157),(597,151.5),(656,152),(655,186),(676,180),(716,180),(717,168),(729,148),(740,138),(752,131),(772,130),(790,133),(808,144),(833,161),(843,164),(880,184),(893,199),(891,214),(880,226),(840,262),(757,334),(712,378),(701,400),(698,600),(720,622),(805,652),(804,702),(690,726),(562,703),(556,662),(592,636),(656,621),(664,400),(655,367),(635,350),(557,277),(530,251),(505,224.5),(490,207),(478,193)]).astype(np.float32)
g=B(cv2.dilate(g,np.ones((2,2))),1.5);cz=B(caus.astype(np.float32),26)*(X>692)*(Y<600)
Mg=np.maximum(g,np.clip(cz,0,1)*B((X>700).astype(np.float32),2))[...,None]
G=1+(R-1)*Mg
Sh=np.minimum(R,1.0)
flip=lambda A:np.stack([cv2.remap(A[...,c],(2*297*2-xx).astype(np.float32),yy,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE) for c in range(3)],-1)
wm=np.clip((X-304)/5,0,1)[...,None]*(Y<TB)[...,None];Sh=Sh*(1-wm)+np.minimum(flip(Sh),1)*wm
om=B(ombre.astype(np.float32),7)[...,None];om=np.where((Y<TB)[...,None],np.maximum(om,om[:,::1]),om)
# masque du mur : symetrique lui aussi
o2=np.maximum(ombre,cv2.remap(ombre.astype(np.float32),(2*297*2-xx).astype(np.float32),yy,cv2.INTER_LINEAR)>.5)&(Y<TB)|(ombre&(Y>=TB));om=B(o2.astype(np.float32),7)[...,None]
Sh=1+(Sh-1)*om;Sh=np.where(Y[...,None]<TB,np.where(Sh>.965,1-(1-Sh)*.3,Sh),1-(1-Sh)*1.5)*(1-g[...,None]*(Y>=TB)[...,None])+g[...,None]*(Y>=TB)[...,None]
q_=np.clip((Y-TB)/78,0,1);lx=297+q_*212;w_=7+q_*9;Sh=np.minimum(Sh,1-(.20*np.exp(-((X-lx)/w_)**2*.5*4)*(Y>TB-1)*np.clip((600-Y)/14,0,1))[...,None]*np.array([.8,.95,1.15]))
def enc(A,n,x0,x1,y0,y1,q=88,f=1):
    i=Image.fromarray((np.sqrt(np.clip(A/4,0,1))*255).astype('uint8')[y0*2:y1*2,x0*2:x1*2]);i=i.resize((int(i.width*f),int(i.height*f)),Image.LANCZOS);i.save(O+n+'.webp',quality=q,method=5);print(n,i.size,os.path.getsize(O+n+'.webp')//1024)
import os
enc(G,'g-verre',450,1000,110,750,90);enc(Sh,'g-ombre',20,620,100,760,86,.8)
for A,n in((L,'g-clair'),(S,'g-sombre')): i=Image.fromarray((np.clip(A,0,1)*255).astype('uint8')).resize((500,438),Image.LANCZOS);i.save(O+n+'.webp',quality=96);print(n,os.path.getsize(O+n+'.webp')//1024)
