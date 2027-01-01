exec(open('/home/claude/w24/bk1.py').read().split('# 1 tresse')[0])
import cv2
def bl(a,s): return cv2.GaussianBlur(a.astype(np.float32),(0,0),s)
def cut(im,name,w,box=None,q=84,pad=10,thr=60,alpha=None):
    m=mask(im) if alpha is None else alpha
    if box: im=im.crop(box);m=m[box[1]:box[3],box[0]:box[2]]
    b=Image.fromarray(m).point(lambda v:255*(v>thr)).getbbox();b=(max(0,b[0]-pad),max(0,b[1]-pad),min(im.width,b[2]+pad),min(im.height,b[3]+pad))
    r=Image.fromarray(np.dstack([np.asarray(im),m])).crop(b);S(r,name,w,q,0);print(name,b,r.size)
# 1 fer
f=full(11756275);S(f,'fe-h',2200,78);u=A(f);H,W=u.shape[:2];c=u[200:1050,800:1600];hs=cv2.cvtColor((c*255).astype('uint8'),cv2.COLOR_RGB2HSV)
yy,xx=np.mgrid[0:850,0:800];e=((xx-380)/268.)**2+((yy-480)/272.)**2;e2=((xx-365)/205.)**2+((yy-430)/215.)**2
ri=((e<1.02)&(e2>1.0)&(yy>195)).astype(np.float32);ri*=np.clip((yy-195)/60,0,1);ri=bl(ri,5)
m=np.zeros((H,W),np.float32);m[200:1050,800:1600]=ri;ho=np.zeros((H,W),np.float32);ho[200:1050,800:1600]=bl((e<1.0).astype(np.float32),8)
S(I(np.dstack([m,ho,m*0])),'fe-m',1100,80,0)
I(np.clip(c*.5+np.dstack([ri*.5,ri*0,ri*0]),0,1)).save('t1.jpg')
# 3 bison
f=full(20853947);cut(f,'bi-c',1500)
# 5 glace
S(full(6830990),'gl-h',2200,76);f=full(6830975);cut(f,'gl-br',900)
# 6 leurres
f=full(6478099,4200);mm=mask(f.resize((2400,1600)));mm=cv2.resize(mm,f.size,interpolation=cv2.INTER_CUBIC);k=f.width/2400
for i,(x0,y0,x1,y1) in enumerate([(700,180,1360,520),(770,500,1340,840),(780,830,1560,1120),(720,1110,1580,1390)]):
    cut(f,f'le-{i}',900,tuple(int(v*k) for v in(x0,y0,x1,y1)),86,alpha=mm)
# 7 cornet
f=full(1294943);S(f,'cr-h',2200,84);u=A(f);hs=cv2.cvtColor((u*255).astype('uint8'),cv2.COLOR_RGB2HSV);sil=np.zeros(u.shape[:2],np.uint8)
g=np.full(u.shape[:2],cv2.GC_PR_BGD,np.uint8);P=np.array([(1110,575),(1180,590),(1290,770),(1350,860),(1440,900),(1490,1000),(1505,1150),(1490,1230),(1400,1330),(1380,1340),(1290,1800),(1040,1800),(965,1290),(900,1250),(855,1180),(860,1130),(890,1000),(940,830),(1060,760)]);cv2.fillPoly(sil,[P.astype(np.int32)],1);sil=bl(sil.astype(np.float32),5)
S(I(np.dstack([sil,sil,sil])),'cr-m',1100,80,0);I(u*.5+.5*np.dstack([sil,u[...,1],u[...,2]])).resize((900,675)).save('t2.jpg')
# 8 pare-brise
S(full(2930115),'pb-h',2200,78)
# 9 feux : crepuscule sans feux
f=full(2272123);u=A(f);h,w=u.shape[:2];a=u[:,:int(w*.455)];b=np.concatenate([a,a[:,::-1]],1);S(I(b),'fa-h',2000,80)
# 10 kayak
f=full(14622038);cut(f,'ka-c',1600);u=A(f);h,w=u.shape[:2];S(I(u[:int(h*.345)]),'ka-ciel',1600,80);S(I(u[int(h*.40):]),'ka-eau0',100,60)
