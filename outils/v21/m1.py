from bake20 import *
# DAN-ZAA : six poses, meme hauteur de sol
G={}
for k,(x,p) in enumerate([('37150534',0),('37150533',0),('37150536',0),('37150531',0),('37150530',0),('37150532',0)],1):
    a=F(x);m=mask(full(x)).astype(np.float32)
    # le voile transparent : ajoute ce qui est plus rouge que le fond bleu
    rg=np.clip((a[...,0]*1.0-a[...,2]*.62-6)*7,0,255);near=B((m>60).astype(np.float32),60);m=np.maximum(m,rg*np.clip(near*5-.2,0,1));m=np.clip((m-40)*1.35,0,255)
    b=(m>70).astype('uint8');n,lb,st,_=cv2.connectedComponentsWithStats(b);keep=cv2.dilate((np.isin(lb,[i for i in range(1,n) if st[i,4]>9000])).astype('uint8'),np.ones((9,9)));m=np.where(keep>0,m,0).astype('uint8')
    a=np.clip(((a/255)**.80)*255*1.16,0,255);a[...,2]*=.93
    ys,xs=np.where(m>90);H=ys.max()-ys.min();foot=xs[ys>ys.max()-H*.03].mean();
    # tete-pied : normalise sur la hauteur de la jambe d'appui via l'image (meme objectif) 
    cutc(a,m,f'z-{k}',1250,q=78);print('pied',(foot-xs.min())/(xs.max()-xs.min()),'H/L',H/(xs.max()-xs.min()),'hautimg',H/a.shape[0],a.shape)
# fond de scene
a=F('37150533');w=a.shape[1];top=a[:, :260].mean(1);im=cv2.resize(top[:,None],(1600,1000),interpolation=cv2.INTER_AREA);im=B(im,14);yy,xx=np.mgrid[0:1000,0:1600];g=np.exp(-(((xx-900)/760)**2+((yy-430)/520)**2));im=im*(.45+1.5*g[...,None])+np.random.default_rng(1).normal(0,1.2,im.shape);save(im,'z-fond',80,0)
# TRUITES
a=F('38310519');m=mask(full('38310519'));lum=a.mean(2);bgm=(B((m>30).astype(np.float32),9)<.02).astype(np.float32);bg=B(a*bgm[...,None],60)/np.maximum(B(bgm,60),1e-3)[...,None]
d=np.clip((bg.mean(2)-lum-10)*6,0,255);mm=np.where(cv2.dilate((m>60).astype('uint8'),np.ones((9,9)))>0,np.maximum(d,m*.0),0).astype(np.float32);mm=np.maximum(mm,np.where(m>150,m,0))
b=(mm>90).astype('uint8');b=cv2.morphologyEx(b,cv2.MORPH_CLOSE,np.ones((7,7)));n,lb,st,ce=cv2.connectedComponentsWithStats(b)
S=Image.new('RGB',(1500,1000),(60,110,90));C=[]
for i in range(1,n):
    X,Y,W_,H_,A=st[i]
    if A<6000 or X<5 or Y<5 or X+W_>2395 or Y+H_>a.shape[0]-5: continue
    ys,xs=np.where(lb==i);c=np.cov(xs,ys);ev,vec=np.linalg.eigh(c);r=np.sqrt(ev[0]/ev[1]);C.append((i,A,round(float(r),3),X,Y,W_,H_,float(np.degrees(np.arctan2(vec[1,1],vec[0,1])))))
C.sort(key=lambda z:z[2]);print(len(C))
x=y=0
for q,(i,A,r,X,Y,W_,H_,an) in enumerate(C[:20]):
    al=np.where(lb==i,mm,0)[Y:Y+H_,X:X+W_];p=Image.fromarray(np.dstack([a[Y:Y+H_,X:X+W_],al]).astype('uint8'));p.thumbnail((360,240));S.paste(p,(q%4*375,q//4*200),p);ImageDraw.Draw(S).text((q%4*375,q//4*200),f'{i} {r}')
S.save('x.jpg');import pickle;pickle.dump(C,open('truites.pkl','wb'))
