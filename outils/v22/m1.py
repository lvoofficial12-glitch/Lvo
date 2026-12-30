from bake20 import *
# --- traineau
im=full('2531014');a=np.asarray(im).astype(np.float32);m=mask(im).astype(np.float32);h,w=m.shape
C=lambda p:(int(800+p[0]*2.2),int(1350+p[1]*2.2))
ex=np.zeros((h,w),np.uint8)
for p,q in (((252,112),(238,250)),((206,160),(236,244)),((326,112),(246,262)),((240,240),(243,300))): cv2.line(ex,C(p),C(q),255,5,cv2.LINE_AA)
yy,xx=np.mgrid[0:h,0:w]
m[(yy<1420)]=0
# ombres retirees du masque : neige claire/bleue sous le chien de droite
lum=a.mean(2);sat=a[...,2]-a[...,0]
omb=(yy>1690)&(yy<1870)&(xx>1440)&(sat>18);m[omb]*=.0
omb2=(yy>=1870)&(xx>1730)&(sat>18)&(yy<2200);m[omb2]=0
al=np.maximum(np.clip((m-50)*1.5,0,255),ex*.8);al=B(al,1.1)
inp=cv2.dilate((np.maximum(m,ex)>25).astype('uint8'),np.ones((17,17)))
s=.5;sm=cv2.resize(a.astype('uint8'),None,fx=s,fy=s,interpolation=cv2.INTER_AREA);im2=cv2.resize(inp,None,fx=s,fy=s,interpolation=cv2.INTER_NEAREST)
fi=cv2.resize(cv2.inpaint(sm,im2,9,cv2.INPAINT_TELEA),(w,h),interpolation=cv2.INTER_CUBIC).astype(np.float32)
# grain de neige a remettre dans les trous
g=a-B(a,14);gr=np.roll(g,(0,-760),(0,1));k=B((inp>0).astype(np.float32),5)[...,None]
pi=a*(1-k)+(fi+gr*.9)*k
W=2200;H=1650
P=cv2.resize(pi,(W,H),interpolation=cv2.INTER_AREA);save(P,'va-piste',70)
lo=cv2.resize(B(pi,26),(500,375),interpolation=cv2.INTER_AREA);save(lo,'va-bas',82,0)
rg=cv2.resize(np.dstack([np.where((al>250)[...,None],a,a*.96),al]),(W,H),interpolation=cv2.INTER_AREA);y0=int(H*.6)
Image.fromarray(np.clip(rg[y0:],0,255).astype('uint8')).save(O+'va-avant.webp',quality=78,method=5)
# --- cheval
im=full('6339422');a=np.asarray(im).astype(np.float32);m=mask(im).astype(np.float32);m=np.clip((m-40)*1.35,0,255);a=(a/255)**.82*255*1.05
r=np.dstack([a,m])[:,::-1];r=cv2.resize(r,(1900,1267),interpolation=cv2.INTER_AREA);Image.fromarray(np.clip(r,0,255).astype('uint8')).save(O+'el-cheval.webp',quality=80,method=5)
# --- courge
im=full('9831442',2600);a=np.asarray(im).astype(np.float32);m=mask(im);save(cv2.resize(a,(2000,1652),interpolation=cv2.INTER_AREA),'bv-courge',76);Image.fromarray(cv2.resize(m,(500,413),interpolation=cv2.INTER_AREA)).convert('RGB').save(O+'bv-m.webp',quality=80)
# --- feuilles
im=full('7561398',2600);a=np.asarray(im).astype(np.float32);m=mask(im).astype(np.float32);b=(m>120).astype('uint8');n,lb,st,_=cv2.connectedComponentsWithStats(b);hh,ww=b.shape
L=[i for i in range(1,n) if st[i,4]>40000 and st[i,0]>4 and st[i,0]+st[i,2]<ww-4];print('feuilles',len(L))
S=Image.new('RGBA',(4*380,3*380),(0,0,0,0))
for k,i in enumerate(L[:12]):
    q=np.where(cv2.dilate((lb==i).astype('uint8'),np.ones((5,5)))>0,m,0);q=np.clip((q-60)*1.5,0,255);x,y,w_,h_=st[i,:4];p=np.dstack([np.clip(a*1.08,0,255),q])[max(0,y-3):y+h_+3,max(0,x-3):x+w_+3];p=Image.fromarray(p.astype('uint8'));p.thumbnail((370,370),Image.LANCZOS);S.paste(p,(k%4*380+(380-p.width)//2,k//4*380+(380-p.height)//2))
S.save(O+'ch-feuilles.webp',quality=82,method=5)
# --- bleuets
im=Image.open('full/4397052b.jpg').convert('RGB');a=np.asarray(im).astype(np.float32);g=a.mean(2);b=(B(g,3)<150).astype('uint8');b=cv2.morphologyEx(b,cv2.MORPH_OPEN,np.ones((25,25)));n,lb,st,ce=cv2.connectedComponentsWithStats(b)
L=[i for i in range(1,n) if st[i,4]>12000 and .86<st[i,2]/st[i,3]<1.16 and st[i,0]>8 and st[i,1]>8 and st[i,4]/(st[i,2]*st[i,3])>.7];print('bleuets',len(L),[tuple(st[i,2:4]) for i in L])
S=Image.new('RGBA',(4*240,3*240),(0,0,0,0))
for k,i in enumerate(L[:12]):
    x,y,w_,h_=st[i,:4];q=(lb==i).astype('uint8')*255;c=cv2.findContours(q[y-6:y+h_+6,x-6:x+w_+6],0,2)[0];c=max(c,key=cv2.contourArea);hu=np.zeros((h_+12,w_+12),np.uint8);cv2.drawContours(hu,[cv2.convexHull(c)],-1,255,-1);hu=B(cv2.erode(hu,np.ones((9,9))).astype(np.float32),2.2)
    p=a[y-6:y+h_+6,x-6:x+w_+6];p=np.clip((p/255)**.86*255*np.float32([1.02,1.06,1.16]),0,255);p=Image.fromarray(np.dstack([p,hu]).astype('uint8')).resize((236,236),Image.LANCZOS);S.paste(p,(k%4*240+2,k//4*240+2))
S.save(O+'ba-bleuets.webp',quality=84,method=5)
