from bake20 import *
i=full('38549557');W,H=i.size;x0,x1=int(W*.17),int(W*.87);hh=int((x1-x0)/1.6);y0=H-hh-int(H*.02);i=i.crop((x0,y0,x1,y0+hh)).resize((1800,1125),Image.LANCZOS);i.save(O+'p-1.webp',quality=76,method=5);i.resize((900,562)).save(O+'p-1-s.webp',quality=70)
a=F('14694278');h,w=a.shape[:2];s=1180/2350;b=cv2.resize(a[330:2680],(int(w*s),1180),interpolation=cv2.INTER_AREA);bw=b.shape[1];C=np.zeros((1180,1900,3),np.float32);col=B(np.repeat(b[:, :30].mean(1)[:,None],40,1),30)[:,20];X=1900-bw-90;C[:]=col[:,None];C[:,X:X+bw]=b;C[:,X+bw:]=b[:,-1:]
k=np.clip((np.arange(1900)-X)/70,0,1)[None,:,None];base=np.repeat(col[:,None],1900,1);C=np.where(np.arange(1900)[None,:,None]<X+70,base*(1-k)+C*k,C);C[:,X+bw-20:]=B(C[:,X+bw-60:],14)[:,40:];save(C,'a-femme',76,0)
Image.fromarray(np.clip(a[200:3000,250:1900],0,255).astype('uint8')).resize((900,1527),Image.LANCZOS).save(O+'a-femme-s.webp',quality=72)
# givre en portrait
g=full('15111793');print(g.size);g.crop((int(g.width*.0),0,int(g.width*.55),g.height)).resize((900,round(900*g.height/(g.width*.55)))).save(O+'a-givre3-s.webp',quality=72)
# mitaines
a=F('14887144');h,w=a.shape[:2];y0=int(h*.12);a=a[y0:y0+int(w*1.15)];hs=cv2.cvtColor(np.clip(a,0,255).astype('uint8'),cv2.COLOR_RGB2HSV).astype(np.float32);m=np.clip((hs[...,1]-62)/30,0,1)*((hs[...,0]<22)|(hs[...,0]>174));yy,xx=np.mgrid[0:a.shape[0],0:w];z=((xx/w-.57)/.44)**2+((yy/a.shape[0]-.53)/.48)**2<1;m=B(cv2.morphologyEx((m*z).astype(np.float32),cv2.MORPH_CLOSE,np.ones((9,9))),1.6);n,lb,st,_=cv2.connectedComponentsWithStats((m>.4).astype('uint8'));k=1+st[1:,4].argmax();m=m*cv2.dilate((lb==k).astype('uint8'),np.ones((9,9)))
l=a.mean(2);lm=(l*m).sum()/m.sum();r=(l/lm)[...,None]
for n,c,p in (('blanc',(222,212,196),.62),('fauve',(188,132,84),1.0),('brun',(104,70,48),1.05),('noir',(46,43,46),1.0)):
    t=np.float32(c)*np.power(np.clip(r,.05,3),p);o=a*(1-m[...,None])+t*m[...,None];Image.fromarray(np.clip(o,0,255).astype('uint8')).resize((1200,1380),Image.LANCZOS).save(O+f'a-mit-{n}.webp',quality=72)
# feutre : tuile sans joint
f=F('6253680');p=f[60:760,60:760].mean(2);p=p-B(p,40);p=p/p.std();T=512;q=p[:T+64,:T+64].copy();r=np.linspace(0,1,64);q2=q[:T,:T].copy();q2[:64]=q[:64,:T]*r[:,None]+q[T:T+64,:T]*(1-r[:,None]);t2=q2.copy();e=q[:T,T:T+64].copy();q2[:,:64]=t2[:,:64]*r+e*(1-r);Image.fromarray(np.clip(128+q2*9,0,255).astype('uint8')).save(O+'b-feutre.webp',quality=78)
# partage de la main : truite seule
S=Image.new('RGB',(1800,900))
for j,n in enumerate(['a-femme','p-1','a-mit-blanc','a-mit-brun','a-mit-noir','a-femme-s']):
    p=Image.open(O+n+'.webp').convert('RGB');p.thumbnail((595,440));S.paste(p,(j%3*600,j//3*450))
S.save('x1.jpg')
