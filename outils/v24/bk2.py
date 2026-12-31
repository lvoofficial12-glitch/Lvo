exec(open('bk1.py').read().split('# 1 tresse')[0])
rng=np.random.default_rng(3)
f=full(36081877);c=f.rotate(90,expand=True);u=A(c);h,w=u.shape[:2];u=u[int(h*.12):int(h*.12)+int(w*.66)];L=lum(u);Lb=cv2.GaussianBlur(L,(0,0),60);d=(L-Lb)
va=cv2.GaussianBlur(rng.random(L.shape).astype(np.float32),(0,0),60);va=(va-va.mean())/va.std();warm=np.array([1.,.93,.80])
o=np.array([.88,.73,.53])*(1+.50*d[...,None])*(1+.035*va[...,None]);dk=np.clip(-d*2.2,0,1)[...,None];o=o*(1-dk)+o*np.array([.86,.70,.52])*dk;S(I(o),'sc-bois',1900,76)
f=full(9348503);u=A(f);h,w=u.shape[:2];base=cv2.GaussianBlur(u,(0,0),70)
sm=np.asarray(f.resize((w//3,h//3),Image.LANCZOS),np.float32)/255;ti=np.concatenate([np.concatenate([sm,sm[:,::-1],sm],1),np.concatenate([sm[::-1],sm[::-1,::-1],sm[::-1]],1),np.concatenate([sm,sm[:,::-1],sm],1)],0);ti=cv2.resize(ti,(w,h));Lt=lum(ti);hp=Lt-cv2.GaussianBlur(Lt,(0,0),16)
xx=np.arange(w)[None]/w;yy=np.arange(h)[:,None]/h;bg=cv2.GaussianBlur(rng.random((h,w)).astype(np.float32),(0,0),50);bg=(bg-bg.mean())/bg.std();ri=np.sin(xx*2*np.pi*15+bg*.5+yy*1.5);
o=(base*.30+np.array([.97,.92,.86])*.70)*(1+.42*hp[...,None]+.022*bg[...,None]+.035*ri[...,None]);S(I(o),'tn-ras',2000,78)
# plancher
f=full(3935327);S(f,'pl-verni',2000,80);u=A(f);h,w=u.shape[:2]
P=np.array([(0,.705),(.055,.688),(.075,.682),(.088,.556),(.345,.543),(.362,.592),(.405,.586),(1,.80),(1,1.02),(0,1.02)])*[w,h]
m=np.zeros((h,w),np.float32);cv2.fillPoly(m,[P.astype(np.int32)],1.);hs=cv2.cvtColor((u*255).astype('uint8'),cv2.COLOR_RGB2HSV);or_=((hs[...,0]>4)&(hs[...,0]<24)&(hs[...,1]>90)).astype('uint8');or_=cv2.morphologyEx(or_,cv2.MORPH_CLOSE,np.ones((61,61)));or_=cv2.morphologyEx(or_,cv2.MORPH_OPEN,np.ones((9,9)));m*=or_;m=cv2.GaussianBlur(m,(0,0),1.6)[...,None]
L=lum(u);Lb=cv2.GaussianBlur(L,(0,0),11);d=np.clip((L-Lb),-.16,.12);lo=cv2.GaussianBlur(L,(0,0),90);lo=lo/lo[int(h*.8)].mean();va=cv2.GaussianBlur(rng.random((h,w)).astype(np.float32),(0,0),45);va=(va-va.mean())/va.std()
li=(.80+.20*np.clip(lo,.4,2))[...,None]
us=np.array([.47,.40,.33])*li*(1+1.5*d[...,None]+.09*va[...,None]);sp=cv2.GaussianBlur((rng.random((h,w))>.99985).astype(np.float32),(0,0),7);us*=1-np.clip(sp*30,0,.45)[...,None]
sa=np.array([.86,.71,.53])*li*(1+1.25*d[...,None]+.02*va[...,None])
S(I(u*(1-m)+us*m),'pl-use',2000,78);S(I(u*(1-m)+sa*m),'pl-sable',2000,78);S(I(np.dstack([m,m,m])),'pl-m',1000,80,0)
# truelle
f=full(38561969,3000);m=mask(f);r=Image.fromarray(np.dstack([np.asarray(f),m]));b=Image.fromarray(m).point(lambda v:255*(v>90)).getbbox();print('tr',b,f.size);r=r.crop((0,b[1],b[2],b[3]));S(r,'pt-truelle',1200,84,0)
# abeilles
f=full(35375188,3000);w,h=f.size;T=[]
for i,(x,y) in enumerate([(.42,.66),(.43,.73),(.375,.86),(.53,.275),(.57,.60),(.475,.87),(.27,.12),(.86,.34)]):
    q=.062;c=f.crop((int((x-q)*w),int(y*h-q*w),int((x+q)*w),int(y*h+q*w)));mm=mask(c);T.append(c.resize((300,300)));T.append(Image.composite(c,Image.new('RGB',c.size,(255,0,255)),Image.fromarray(mm)).resize((300,300)))
Z=Image.new('RGB',(2400,600))
for i,t in enumerate(T):Z.paste(t,(i//2*300,i%2*300))
Z.save('x2.jpg',quality=90)
S(f,'rk-ruche',2200,78)
