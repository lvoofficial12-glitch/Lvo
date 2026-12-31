from bk import *
K=np.ones
# 1 barbe a papa
f=full(10749212);h=hsv(f);m=((h[...,0]>88)&(h[...,0]<118)&(h[...,1]>32)).astype('uint8');m[int(.56*m.shape[0]):]=0;m=cv2.morphologyEx(big(cv2.morphologyEx(m,2,K((9,9)))),3,K((41,41)));m=cv2.dilate(m,K((9,9)))
a=np.asarray(f).astype('float32');md=cv2.dilate(m,K((71,71)));md[int(.512*md.shape[0]):]=0;xs=np.where(md.any(0))[0];x0,x1=xs[0]-20,xs[-1]+20;ys=np.where(md.any(1))[0]
L=cv2.GaussianBlur(a[:,max(0,x0-60):x0].mean(1)[:,None],(0,0),40);Rr=cv2.GaussianBlur(a[:,x1:x1+60].mean(1)[:,None],(0,0),40);t=np.linspace(0,1,x1-x0)[None,:,None];bg=a.copy();bg[:,x0:x1]=L*(1-t)+Rr*t;z=cv2.GaussianBlur(md.astype('float32'),(0,0),16)[...,None];z[int(.512*len(z)):]=0;b0=np.clip(a*(1-z)+bg*z,0,255).astype('uint8')
duo('qa-candy',f,(.46,.36,.52,.72,.40),(.46,.36,1.08,.50,.42),[soft(m,5)],extra={'qa-candy0':Image.fromarray(b0)})
# 2 dents
f=full(3762402);h=hsv(f);p=poly(h.shape,[(.275,.49),(.32,.455),(.40,.44),(.44,.42),(.52,.40),(.535,.42),(.52,.46),(.46,.49),(.40,.52),(.34,.535),(.29,.52)]);m=((h[...,1]<62)&(h[...,2]>120)).astype('uint8')&p;m=cv2.morphologyEx(cv2.morphologyEx(m,3,K((9,9))),2,K((7,7)))
duo('qa-dents',f,(.40,.49,1.62,.63,.53),(.40,.49,2.7,.5,.46),[soft(m,3)])
# 4 mochi
f=full(17942041);duo('qa-mochi',f,(.51,.57,.68,.715,.52),(.51,.57,1.35,.5,.50))
# 5 bougie
f=full(34455611);duo('qa-bougie',f,(.44,.35,1.15,.70,.34),(.44,.35,2.4,.5,.20),q=74)
# 6 lame
f=full(16705735);a=np.asarray(f);h=hsv(f);m=mask(f)>120;m=(m&(h[...,1]<75)).astype('uint8');m=big(cv2.morphologyEx(m,3,K((25,25))));m=cv2.morphologyEx(m,2,K((9,9)))
H,W=m.shape;yy,xx=np.mgrid[0:H,0:W];m[((xx/W-.118)*(.90-.74)-(yy/H-.74)*(.178-.118))<0]=0;an=-32.5;R=cv2.getRotationMatrix2D((1200,800),an,1);R[:,2]+=[300,500];q=cv2.warpAffine(a,R,(3000,2600)).astype('float32');mq=cv2.warpAffine(m,R,(3000,2600)).astype('float32')
bl=cv2.GaussianBlur(q*mq[...,None],(0,0),sigmaX=85,sigmaY=7)/np.maximum(cv2.GaussianBlur(mq,(0,0),sigmaX=85,sigmaY=7),.02)[...,None]
g=cv2.GaussianBlur(np.random.default_rng(4).normal(0,1,(2600,3000)).astype('float32'),(0,0),sigmaX=60,sigmaY=.8);bl=bl*1.18+g[...,None]*46+10
Ri=cv2.invertAffineTransform(R);bl=cv2.warpAffine(bl,Ri,(a.shape[1],a.shape[0]));z=cv2.GaussianBlur(m.astype('float32'),(0,0),2)[...,None];pol=np.clip(a*(1-z)+np.clip(bl,0,255)*z,0,255).astype('uint8')
gr=cv2.createCLAHE(3.2,(10,6)).apply(cv2.cvtColor(a,cv2.COLOR_RGB2GRAY)).astype('float32');et=np.clip(a*(1-z)+(gr[...,None]*[.98,1.,1.05]*1.02-6)*z,0,255).astype('uint8')
duo('qa-lame',Image.fromarray(et),(.5,.5,1.12,.64,.52),(.42,.52,1.75,.52,.47,-28),[soft(m,2)],extra={'qa-lame0':Image.fromarray(pol)},q=82)
# 8 dreads
f=full(4315845);a=np.asarray(f);m=((a.max(2)<92)).astype('uint8');m=big(cv2.morphologyEx(m,3,K((7,7))));duo('qa-dread',f,(.70,.55,1.12,.72,.55),(.70,.55,2.15,.52,.52),[soft(m,2)])
# 9 ongles
f=full(14715891);h=hsv(f);m=(((h[...,0]<8)|(h[...,0]>168))&(h[...,1]>125)&(h[...,2]>45)).astype('uint8');m[:int(.55*m.shape[0])]=0;m=cv2.morphologyEx(m,2,K((31,31)));q=big(m,4);k,l,_,_=cv2.connectedComponentsWithStats(q);m=np.zeros_like(q);[cv2.fillPoly(m,[cv2.convexHull(cv2.findContours((l==i).astype('uint8'),0,1)[0][0])],i) for i in range(1,k)];idm=m.copy();m=(m>0).astype('uint8');duo('qa-ongles',f,(.60,.69,1.45,.70,.60),(.60,.69,2.5,.5,.52),[soft(m,2),(idm*60).astype('uint8')])
wall(['qa-candy','qa-candy0','qa-candy-m','qa-dents','qa-dents-m','qa-mochi','qa-bougie','qa-lame','qa-lame0','qa-lame-m','qa-dread','qa-dread-m','qa-ongles','qa-ongles-m','qa-lame-s'],'A.jpg')
wall(['qa-candy-s','qa-dents-s','qa-mochi-s','qa-bougie-s','qa-lame0-s','qa-dread-s','qa-ongles-s'],'As.jpg')
