from bake20 import *
import pickle
# pose 3 et 5 : voile plein
for k,x in ((3,'37150536'),(5,'37150530')):
    a=F(x);m=mask(full(x)).astype(np.float32);m2=np.clip((B(m,2)-6)*9,0,235);m=np.maximum(np.clip((m-40)*1.35,0,255),m2)
    b=(m>70).astype('uint8');n,lb,st,_=cv2.connectedComponentsWithStats(b);keep=cv2.dilate((np.isin(lb,[i for i in range(1,n) if st[i,4]>9000])).astype('uint8'),np.ones((9,9)));m=np.where(keep>0,m,0).astype('uint8')
    a=np.clip(((a/255)**.80)*255*1.16,0,255);a[...,2]*=.93;ys,xs=np.where(m>90);H=ys.max()-ys.min();foot=xs[ys>ys.max()-H*.03].mean();cutc(a,m,f'z-{k}',1250,q=78);print('pied',(foot-xs.min())/(xs.max()-xs.min()))
# truites
a=F('38310519');m=mask(full('38310519'));lum=a.mean(2);bgm=(B((m>30).astype(np.float32),9)<.02).astype(np.float32);bg=B(a*bgm[...,None],60)/np.maximum(B(bgm,60),1e-3)[...,None]
d=np.clip((bg.mean(2)-lum-10)*6,0,255);mm=np.where(cv2.dilate((m>60).astype('uint8'),np.ones((9,9)))>0,d,0).astype(np.float32);mm=np.maximum(mm,np.where(m>150,m,0));b=cv2.morphologyEx((mm>90).astype('uint8'),cv2.MORPH_CLOSE,np.ones((7,7)));n,lb,st,ce=cv2.connectedComponentsWithStats(b)
C={z[0]:z for z in pickle.load(open('truites.pkl','rb'))};out=[]
for i in (4,27,32,23,38,16):
    _,A,r,X,Y,W_,H_,an=C[i];al=B(np.where(lb==i,np.maximum(mm,200),0).astype(np.float32),1.6);S=900;c=np.zeros((S,S,4),np.float32);cx,cy=ce[i];M=cv2.getRotationMatrix2D((float(cx),float(cy)),an if abs(an)<90 else an-180,1);M[:,2]+=[S/2-cx,S/2-cy]
    f=np.clip((a-np.float32([40,80,60]))*1.35+np.float32([28,34,26]),0,255);f=np.clip((f-70)*1.1+62,0,255)
    c=cv2.warpAffine(np.dstack([f,al]),M,(S,S),flags=cv2.INTER_CUBIC);ys,xs=np.where(c[...,3]>60);p=Image.fromarray(np.clip(c[ys.min():ys.max()+1,xs.min():xs.max()+1],0,255).astype('uint8'));p=p.resize((420,int(p.height*420/p.width)),Image.LANCZOS);out.append(p);print(p.size)
A_=Image.new('RGBA',(420,6*130),(0,0,0,0))
for k,p in enumerate(out): p=p.crop((0,max(0,(p.height-130)//2),420,max(0,(p.height-130)//2)+min(130,p.height)));A_.paste(p,(0,k*130+(130-p.height)//2))
A_.save(O+'t-truites.webp',quality=82)
# etang : fond d'eau
w=cv2.resize(bg,(1600,1100));w=B(w,20);w=w/w.mean((0,1))*np.float32([34,66,56]);yy,xx=np.mgrid[0:1100,0:1600];rng=np.random.default_rng(3)
def nz(sc,o=4):
    z=np.zeros((1100,1600),np.float32);am=1
    for q in range(o): z+=am*cv2.resize(rng.random((max(2,int(1100/sc)),max(2,int(1600/sc)))).astype(np.float32),(1600,1100),interpolation=cv2.INTER_CUBIC);sc/=2;am*=.55
    return (z-z.mean())/z.std()
v=1+.13*nz(420)+.05*nz(60);w=w*v[...,None]*(1.25-.5*np.clip(((xx-800)/1000)**2+((yy-550)/760)**2,0,1))[...,None];save(w,'t-eau',72,0)
# flotteur
im=full('6478110');m=mask(im);n,lb,st,_=cv2.connectedComponentsWithStats((m>120).astype('uint8'));print('flotteurs',[tuple(s) for s in st[1:] if s[4]>5000],im.size)
# SAPIN
im=full('15261851');a=F('15261851');m=mask(im).astype(np.float32);h,w=m.shape;print('sapin',a.shape)
g=a.mean(2);dk=np.clip((118-g)*5,0,255);yy,xx=np.mgrid[0:h,0:w]
save_=m.copy();m=np.clip((m-30)*1.25,0,255).astype('uint8');cutc(a,m,'s-arbre',1700,q=74)
# fond : ciel + neige sans arbre
bgm=(cv2.dilate((m>12).astype('uint8'),np.ones((41,41)))==0).astype(np.float32);hz=int(h*.594);W,H=2000,1200
sky=[];L=np.zeros((h,3),np.float32)
for y in range(h):
    k=bgm[y]>0;L[y]=a[y][k].mean(0) if k.sum()>20 else L[y-1]
L=cv2.GaussianBlur(L[:,None],(0,0),1,sigmaY=6)[:,0]
top=cv2.resize(L[int(h*.1):hz][:,None],(W,700),interpolation=cv2.INTER_AREA);sn=a[hz:hz+900, :520];sn=np.hstack([sn,sn[:,::-1]]);sn=np.hstack([sn,sn])[:, :2080];sn=cv2.resize(sn,(W,500),interpolation=cv2.INTER_AREA)
rng=np.random.default_rng(5);cl=cv2.resize(rng.random((7,12)).astype(np.float32),(W,700),interpolation=cv2.INTER_CUBIC);top=top*(1+.10*(B(cl,40)-.5))[...,None]
f=np.vstack([top,sn]);f[690:712]=B(f,5)[690:712];save(f+rng.normal(0,1,f.shape),'s-fond',74,0)
# maison : version eteinte
a=F('41746886',1900);g=a.max(2);lum=B(a,60);warm=np.clip((a[...,0]-a[...,2])/120,0,1);off=cv2.inpaint(a.astype('uint8'),cv2.dilate((g>150).astype('uint8'),np.ones((9,9))),7,cv2.INPAINT_TELEA).astype(np.float32);off=off/np.maximum(B(off,50).mean(2,keepdims=True),6)*18;gr=off.mean(2,keepdims=True);off=(gr*.8+off*.2)*np.float32([.62,.8,1.25]);off=np.clip(off,0,120);save(a,'s-maison1',74);save(off,'s-maison0',74)
