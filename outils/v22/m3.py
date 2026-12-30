from bake20 import *
# --- divan : buse + main detourees, assise propre et sale
im=full('4401538',3000);a=np.asarray(im).astype(np.float32);h,w=a.shape[:2]
P2=lambda L:np.int32([(x*2,y*2) for x,y in L])
def pol(L,s=1.5):
    m=np.zeros((h,w),np.uint8);cv2.fillPoly(m,[P2(L)],255,cv2.LINE_AA);return B(m.astype(np.float32),s)
bu=[(651,606),(655,592),(668,580),(700,561),(760,535),(820,506),(900,473),(1000,435),(1080,402),(1130,385),(1155,379),(1180,381),(1230,389),(1262,384),(1300,374),(1340,352),(1400,328),(1450,300),(1485,255),(1503,228),(1503,556),(1470,556),(1440,545),(1410,558),(1370,552),(1345,540),(1320,540),(1290,528),(1268,505),(1230,492),(1160,480),(1100,486),(1000,520),(900,552),(800,582),(760,593),(700,606),(675,610)]
N_=pol(bu,1.3)
sh=[(700,594),(900,588),(1060,596),(1110,615),(1105,640),(1000,618),(800,612),(660,618),(640,606)]
ho=cv2.dilate(np.maximum(N_,pol(sh,1)),np.ones((19,19)))>30
q=cv2.resize(a.astype('uint8'),None,fx=.33,fy=.33,interpolation=cv2.INTER_AREA);hq=cv2.resize(ho.astype('uint8'),q.shape[1::-1],interpolation=cv2.INTER_NEAREST)
fi=cv2.resize(cv2.inpaint(q,hq,6,cv2.INPAINT_TELEA),(w,h),interpolation=cv2.INTER_CUBIC).astype(np.float32);fi=B(fi,3)
g=a-B(a,16);gr=np.zeros_like(g);gr[1040:1260]=np.roll(g[1240:1460],0,0);gr=np.where((np.arange(h)>1090)[:,None,None],gr,np.roll(g,-330,0)*.6)
assise=pol([(130,716),(200,665),(300,602),(420,552),(550,548),(900,552),(1000,560),(1060,582),(1095,610),(1112,690),(1100,716),(700,715),(300,716)],5)
avant=pol([(130,730),(300,716),(700,715),(1100,718),(1118,705),(1138,760),(1138,955),(1000,945),(400,935),(135,925)],5)

S1=(assise>128);HO=ho.copy();fi=a.copy();low=B(a,3)
for y in range(420,1300):
    z=np.where(HO[y]&S1[y])[0];o=np.where(~HO[y]&S1[y])[0]
    if len(z) and len(o)>30:
        for c in range(3): fi[y,z,c]=np.interp(z,o,low[y,o,c])
    z=np.where(HO[y]&~S1[y])[0];o=np.where(~HO[y]&~S1[y]&(np.arange(w)>1100))[0]
    if len(z) and len(o)>10:
        for c in range(3): fi[y,z,c]=np.interp(z,o,low[y,o,c]) if len(o)>60 else low[y,1040:1180,c].mean()
    elif len(z): fi[y,z]=low[y,1040:1180].mean(0)
f2=B(fi,9)*.7+cv2.GaussianBlur(fi,(0,0),2,sigmaY=14)*.3;g=a-B(a,10);gs=np.zeros_like(g);src=g[1220:1400,400:2000]
gs[1080:1260,600:2200]=src;gp=np.zeros_like(g);pt=g[300:700,1100:2300]
gp[400:800,1100:2300]=pt;gp[800:1200,1100:2300]=pt*.8;gp[400:1200,2300:3000]=gp[400:1200,1300:2000]
sm=(assise/255)[...,None];gr=gs*sm+gp*(1-sm);f3=np.where(S1[...,None],f2,f2);k=B(ho.astype(np.float32),3)[...,None];pr=a*(1-k)+(f3+gr)*k
cr=lambda z:z[250:2000]
save(cr(pr)[:, :3000][::1],'nm-propre0',74,0)
rng=np.random.default_rng(4)
def nz(sc,o=5):
    z=np.zeros((h,w),np.float32);am=1
    for q in range(o): z+=am*cv2.resize(rng.random((max(2,int(h/sc)),max(2,int(w/sc)))).astype(np.float32),(w,h),interpolation=cv2.INTER_CUBIC);sc/=2;am*=.55
    return (z-z.mean())/z.std()
n1=nz(300);n2=nz(70);yy,xx=np.mgrid[0:h,0:w]
d=np.clip(.40+.10*n1+.05*n2,0,1)
def tache(cx,cy,rx,ry,f):
    r=np.sqrt(((xx-cx)/rx)**2+((yy-cy)/ry)**2)+.10*n1+.05*n2;return f*(np.clip((1.02-r)*7,0,1)*(.45+.55*np.clip((r-.72)*4,0,1)))
for t in ((820,1270,250,62,.75),(1350,1330,330,58,.62),(1780,1230,220,50,.8),(1120,1170,130,26,.6),(1960,1370,150,36,.55),(560,1600,150,95,.5),(1500,1640,210,120,.45)): d=np.maximum(d,tache(*t))
d*=np.maximum(assise/255,avant/255*.85);d=np.clip(d*1.12,0,.92)[...,None]
br=pr.mean(2,keepdims=True)*np.float32([.50,.36,.24]);sa=pr*(1-d)+br*d
W=2200;H_=round(1750*W/3000)
R_=lambda z:cv2.resize(cr(z),(W,H_),interpolation=cv2.INTER_AREA)
save(R_(pr),'nm-propre',76);save(R_(sa),'nm-sale',76)
Image.fromarray(np.dstack([assise,np.maximum(assise,avant),assise*0]).astype('uint8')[250:2000]).resize((500,292)).save(O+'nm-m.webp',quality=85)
vert=np.clip(((a[...,1]-a[...,2])-26)/14,0,1);N_=N_*(1-B(vert,1.2)*(np.arange(w)[None]<1700));b=np.dstack([a,N_])[430:1240,1280:3000];b=cv2.resize(b,(1300,int(810*1300/1720)),interpolation=cv2.INTER_AREA);Image.fromarray(np.clip(b,0,255).astype('uint8')).save(O+'nm-buse.webp',quality=82,method=5);print('buse',b.shape,'pointe',((651*2-1280)/1720,(606*2-430)/810),'largeur rel',1720/3000)
os_=O+'nm-propre0.webp'
import os;os.remove(os_)
# --- metier : tuile de guenille ecrue, brins etiquetes
im=full('35533116',3000);a=np.asarray(im).astype(np.float32)[2760:3480,350:2650];g=a.mean(2)
Image.fromarray(a.astype('uint8')).save('tis.png')

bl=cv2.GaussianBlur(g,(0,0),22,sigmaY=9);mx=cv2.dilate(bl,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(105,45)));pk=(bl==mx)&(bl>125);n,mk,st,ce=cv2.connectedComponentsWithStats(pk.astype('uint8'));mk=cv2.dilate(mk.astype(np.float32),np.ones((13,45))).astype(np.int32)
g2=cv2.GaussianBlur(g,(0,0),4,sigmaY=2);hh=np.clip(g2,0,255).astype('uint8');lab=cv2.watershed(cv2.cvtColor(255-hh,cv2.COLOR_GRAY2BGR),mk.copy());print('brins',n-1)
v=a.copy();v[cv2.dilate((lab==-1).astype('uint8'),np.ones((3,3)))>0]=(255,0,0);v[cv2.dilate(pk.astype('uint8'),np.ones((13,13)))>0]=(0,120,255)
np.savez('tis.npz',lab=lab,ce=ce)
S=Image.new('RGB',(1840,1010));t=Image.fromarray(v.astype('uint8'));t.thumbnail((1840,600));S.paste(t,(0,0))
for k,n_ in enumerate(('nm-propre','nm-sale','nm-buse')):
    i=Image.open(O+n_+'.webp').convert('RGBA');i.thumbnail((610,390));S.paste(i,(k*612,600),i)
S.save('x1.jpg',quality=88)
