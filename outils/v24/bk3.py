exec(open('bk1.py').read().split('# 1 tresse')[0])
rng=np.random.default_rng(3)
def bl(a,s): return cv2.GaussianBlur(a.astype(np.float32),(0,0),s)
# mur de grange sombre
u=A(full(10899603));h,w=u.shape[:2];S(I(u[:int(h*.80)]*np.array([.62,.60,.62])),'ga-mur',2000,74)
# bois frais : meme planche, eclaircie
f=full(10899603);c=u[int(.035*h):int(.235*h),int(.0*w):];L=lum(c);d=L-bl(L,50);o=np.array([.89,.735,.53])*(1+.62*np.clip(d,-.22,.1)[...,None])*(1+.5*(bl(L,50)-L.mean())[...,None]);S(I(o),'sc-bois',2000,80,0);print(o.shape)
# mouton ras
f=full(9348503);v=A(f);H,W=v.shape[:2];base=bl(v,60);z=rng.random((H,W));k=np.zeros((25,25),np.float32);cv2.line(k,(8,2),(16,22),1.,1);k=bl(k,.6);k/=k.sum();z1=cv2.filter2D(z.astype(np.float32),-1,k);k2=k[:,::-1];z2=cv2.filter2D(rng.random((H,W)).astype(np.float32),-1,k2);sw=np.clip((bl(rng.random((H,W)),18)-.5)*60+.5,0,1);q=z1*sw+z2*(1-sw);q=(q-q.mean())/q.std();g=bl(rng.random((H,W)),9);g=(g-g.mean())/g.std();sh=bl(rng.random((H,W)),70);sh=(sh-sh.mean())/sh.std()
o=(base*.4+np.array([.96,.90,.83])*.6)*(1+.085*q[...,None]+.030*g[...,None]+.045*sh[...,None]);S(I(o),'tn-ras',2000,78)
# plancher
f=full(3935327);u=A(f);h,w=u.shape[:2];L=lum(u)
P=np.array([(0,.705),(.055,.688),(.080,.683),(.088,.553),(.262,.527),(.345,.547),(.362,.592),(.405,.586),(1,.80),(1,1.02),(0,1.02)])*[w,h];m=np.zeros((h,w),np.float32);cv2.fillPoly(m,[P.astype(np.int32)],1.);hs=cv2.cvtColor((u*255).astype('uint8'),cv2.COLOR_RGB2HSV);or_=((hs[...,0]>4)&(hs[...,0]<20)&(hs[...,1]>120)).astype('uint8');or_=cv2.morphologyEx(or_,cv2.MORPH_CLOSE,np.ones((41,41)));yy,xx=np.mgrid[0:h,0:w];yy=yy/h;xx=xx/w
edge=(yy<(.61+ (xx>.405)*(xx-.405)*.37))|((xx<.09)&(yy<.72));keep=np.where((xx<.09)&(yy<.685),or_,1);m*=keep;m=bl(m,1.5)[...,None]
d=np.clip(L-bl(L,9),-.13,.09);d*=1/np.clip(.45+1.1*bl(L,30),.5,1.6)
va=bl(rng.random((h,w)),45);va=(va-va.mean())/va.std();li=(.86+.20*np.clip(1-abs(yy-.75)*1.4,0,1)*(1-.25*abs(xx-.45)))[...,None]
us=np.array([.45,.385,.32])*li*(1+2.0*d[...,None]+.10*va[...,None]);sp=bl(rng.random((h,w))>.99985,7);us*=1-np.clip(sp*30,0,.45)[...,None]
sa=np.array([.86,.72,.55])*li*(1+1.7*d[...,None]+.02*va[...,None])
S(I(u*(1-m)+us*m),'pl-use',2000,78);S(I(u*(1-m)+sa*m),'pl-sable',2000,78);S(I(np.dstack([m,m,m])),'pl-m',1000,80,0)
# pizza masque
f=full(905847);mm=A(Image.fromarray(mask(f)).convert('RGB').resize((1000,668)))[...,0];u=A(f.resize((1000,668)));yy,xx=np.mgrid[0:668,0:1000]/np.array([668,1000]).reshape(2,1,1)
hs=cv2.cvtColor((u*255).astype('uint8'),cv2.COLOR_RGB2HSV);e=((xx-.448)/.345)**2+((yy-.525+(xx-.448)*.16)/.19)**2
top=np.interp(xx[0],[.10,.16,.2,.28,.36,.42,.5,.56,.62,.67,.72,.76,.79],[.60,.55,.46,.44,.415,.395,.40,.37,.365,.335,.37,.42,.50]);bo=np.interp(xx[0],[.10,.16,.25,.35,.45,.55,.65,.72,.78],[.60,.65,.68,.69,.685,.66,.62,.58,.50])
pz=((yy>top[None])&(yy<bo[None])&(xx>.11)&(xx<.782)).astype(np.float32);pz=bl(pz,4);fl=np.clip((lum(u)-.62)*3.4,0,1)*(yy<.27);fl=bl(cv2.dilate(fl.astype(np.float32),np.ones((9,9))),7);S(I(np.dstack([fl,pz,pz*0])),'pz-m',1000,80,0);o=u.copy();o[...,1]=pz*.5+u[...,1]*.5;I(o).save('t_pz.jpg')
# main + spatule
f=full(5691603);c=crop(f,0,.12,1,.49);m=mask(c);b=Image.fromarray(m).point(lambda v:255*(v>90)).getbbox();print('main',b,c.size);r=Image.fromarray(np.dstack([np.asarray(c),m])).crop((max(0,b[0]-20),max(0,b[1]-20),c.width,min(c.height,b[3]+20)));S(r,'pt-main',1700,84,0)
# abeilles : grabcut
f=full(35375188,3000);w,h=f.size;Q=[]
for i,(x,y,cx,cy,rx,ry,an) in enumerate([(.43,.73,.47,.47,.42,.20,8),(.375,.86,.44,.43,.42,.19,-28),(.57,.60,.40,.68,.42,.18,-48)]):
    q=.055;c=np.asarray(f.crop((int((x-q)*w),int(y*h-q*w),int((x+q)*w),int(y*h+q*w))).resize((400,400),Image.LANCZOS));g=np.full((400,400),2,np.uint8);t=np.zeros((400,400),np.uint8)
    cv2.ellipse(t,(int(cx*400),int(cy*400)),(int(rx*440),int(ry*460)),an,0,360,1,-1);g[t==0]=0;t2=t*0;cv2.ellipse(t2,(int(cx*400),int(cy*400)),(int(rx*300),int(ry*230)),an,0,360,1,-1);g[(t==1)]=3;g[t2==1]=1
    cv2.grabCut(cv2.cvtColor(c,cv2.COLOR_RGB2BGR),g,None,np.zeros((1,65)),np.zeros((1,65)),6,cv2.GC_INIT_WITH_MASK);mm=((g==1)|(g==3)).astype(np.float32);mm=bl(cv2.morphologyEx(mm,cv2.MORPH_OPEN,np.ones((5,5))),1.6);r=np.dstack([c,(mm*255).astype('uint8')]);Image.fromarray(r).save(f'ab{i}.png');Q.append(c);bg=np.zeros((400,400,3))+[255,0,255];Q.append((c*mm[...,None]+bg*(1-mm[...,None])).astype('uint8'))
Image.fromarray(np.hstack(Q)).save('x2.jpg')
