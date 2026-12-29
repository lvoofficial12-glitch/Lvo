from bake20 import *
rng=np.random.default_rng(4)
a=F('7429606');h,w=a.shape[:2];row=np.median(a[:,15:240],1);fl=.574
row[:int(h*.5)]=np.percentile(a[:int(h*.5),15:240],25,axis=1);fd=cv2.GaussianBlur(row[:,None],(0,0),1,sigmaY=2.2);fd=np.repeat(fd,w,1);xx=np.arange(w);g=(1.22-.5*np.abs(xx/w-.5)*2)[None,:,None]
gr=cv2.resize(rng.normal(0,1,(h//2,40)).astype(np.float32),(w,h),interpolation=cv2.INTER_CUBIC);yy=np.arange(h)[:,None]
u=(xx-w/2)[None]/(1+.0011*(yy-h*fl));pl=(np.abs(u%84-42)>40.8)&(yy>h*fl);ton=1+.05*np.sin(np.floor(u/84)*12.9);fd=fd*g*np.where(yy>h*fl,ton,1)[...,None]+gr[...,None]*1.4;fd=np.where(pl[...,None],fd*.9,fd);save(fd,'q-fond',80,0)
# clown et ciel
im=full('18294173');a=F('18294173');m=mask(im);h,w=m.shape;m=np.clip((m.astype(np.float32)-40)*1.4,0,255);pg=poly(h,w,[(95,236),(265,236),(290,238),(292,292),(18,292)],(408,291.4));m=np.maximum(m,pg);Image.fromarray(np.dstack([a,np.clip(m,0,255)]).astype('uint8')).resize((1700,round(1700*h/w)),Image.LANCZOS).save(O+'g-clown.webp',quality=80)
sky=(cv2.dilate((m>4).astype('uint8'),np.ones((95,95)))==0).astype(np.float32);sky[int(h*.80):]=0
sm=cv2.resize(a*sky[...,None],(400,286),interpolation=cv2.INTER_AREA);sk=cv2.resize(sky,(400,286),interpolation=cv2.INTER_AREA);fill=np.zeros_like(sm);fw=np.zeros_like(sk)
for sgm in (6,16,40,90): bb=B(sm,sgm);bw=B(sk,sgm);k=np.clip(bw*12,0,1)*(1-fw);fill+=k[...,None]*bb/np.maximum(bw,1e-4)[...,None];fw+=k
fill=fill/np.maximum(fw,1e-3)[...,None];fill=B(fill,8);fill=cv2.resize(fill,(w,h),interpolation=cv2.INTER_CUBIC);k=B(cv2.erode(sky,np.ones((25,25))),14)[...,None];save(a*k+fill*(1-k),'g-ciel',74,0)
# CRABE, CREVETTES, MORUE sous glace pilee
for n,x,c in (('p-1','38549557',None),('p-2','6372957',None),('p-3','8351639',None)):
    i=full(x);W,H=i.size;t=min(W/1.6,H);cw,ch=int(t*1.6),int(t);i=i.crop(((W-cw)//2,(H-ch)//2,(W+cw)//2,(H+ch)//2)).resize((1800,1125),Image.LANCZOS);i.save(O+n+'.webp',quality=74,method=5);i.resize((900,562)).save(O+n+'-s.webp',quality=68)
g=F('20312244',2000);print('glace',g.shape);g=g[300:1550];l=g.mean(2,keepdims=True);lo=B(l[...,0],120)[...,None];l=np.clip((l/lo)*150,0,255);l=np.clip((l-150)*1.35+158,0,255);g=l*np.float32([.96,1.0,1.03])
g=np.asarray(Image.fromarray(np.clip(g,0,255).astype('uint8')).resize((1700,1063),Image.LANCZOS)).astype(np.float32);save(g,'p-glace',72)
# NEIGE
s=F('6609916',2000);print('neige',s.shape);l=s.mean(2);l=l-B(l,50)+128;save(np.repeat(np.clip((l-128)*1.2+128,0,255)[...,None],3,2),'m-neige',70)
# GIVRE
for n,x in (('a-givre','279366'),('a-givre2','34863744'),('a-givre3','15111793')):
    v=F(x,1900);save(v,n,72)
im=full('14694278');print(im.size)
c=im.crop((0,int(im.height*.10),2400,int(im.height*.10)+1500));c.resize((1800,1125),Image.LANCZOS).save(O+'a-femme.webp',quality=74);im.crop((250,200,2150,3500)).resize((900,1563),Image.LANCZOS).save(O+'a-femme-s.webp',quality=70)
# MITAINES en quatre laines naturelles
im=full('14887144');a=F('14887144');h,w=a.shape[:2];y0=int(h*.12);a=a[y0:y0+int(w*1.15)];print(a.shape);hs=cv2.cvtColor(np.clip(a,0,255).astype('uint8'),cv2.COLOR_RGB2HSV);Image.fromarray(a.astype('uint8')).resize((700,805)).save('x3.jpg')
# FEUTRE
f=F('36186302');print('feutre',f.shape);p=f[200:1300,1300:2300];Image.fromarray(np.clip(p,0,255).astype('uint8')).resize((600,660)).save('x4.jpg')
f=F('6253680');print(f.shape);p=f[60:760,60:760];Image.fromarray(np.clip(p,0,255).astype('uint8')).save('x5.jpg')
# SALLE
i=full('16268506');print('salle',i.size);i.resize((1800,round(1800*i.height/i.width)),Image.LANCZOS).save(O+'d-salle.webp',quality=74)
