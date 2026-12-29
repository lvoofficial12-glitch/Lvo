from bake20 import *
rng=np.random.default_rng(4)
# truites : ton brun-vert
p=np.asarray(Image.open(O+'t-truites.webp')).astype(np.float32);l=p[...,:3].mean(2,keepdims=True);c=l*np.float32([.92,.96,.74])*.62+p[...,:3]*.18;Image.fromarray(np.dstack([np.clip(c,0,255),p[...,3]]).astype('uint8')).save(O+'t-truites.webp',quality=82)
# neige du fond
f=np.asarray(Image.open(O+'s-fond.webp')).astype(np.float32).copy();a=F('15261851');hz=int(a.shape[0]*.594);sn=a[hz:hz+700,0:330];sn=np.hstack([sn,sn[:,::-1]]*4)[:, :2000];sn=cv2.resize(sn,(2000,500));sn=sn*.7+B(sn,30)*.3;f[700:]=sn;f[692:708]=B(f,4)[692:708];save(f,'s-fond',74,0)
# flotteur
im=full('6478110');a=F('6478110');m=mask(im);n,lb,st,_=cv2.connectedComponentsWithStats((m>120).astype('uint8'));i=[k for k in range(1,n) if st[k,4]>150000 and st[k,0]<1000][0];cutc(a,np.where(cv2.dilate((lb==i).astype('uint8'),np.ones((5,5)))>0,m,0),'t-flotteur',700)
# main et truite
im=full('5995690');cutc(F('5995690'),mask(im),'t-main',1500)
# QUILLES
x='7429606';im=full(x);a=F(x);m=mask(im);n,lb,st,ce=cv2.connectedComponentsWithStats((m>120).astype('uint8'));P=sorted([k for k in range(1,n) if st[k,4]>15000],key=lambda k:ce[k][0]);print([tuple(int(v) for v in st[k]) for k in P])
for j,k in enumerate(P):
    al=np.where(cv2.dilate((lb==k).astype('uint8'),np.ones((5,5)))>0,m,0);cutc(a,al,f'q-quille{j+1}',760,q=84)
h,w=a.shape[:2];bas=max(st[k,1]+st[k,3] for k in P);print('bas',bas,h,w)
# fond sans quilles : noir en haut, plancher lisse en bas
b=a.copy();fl=int(np.median([st[k,1]+st[k,3] for k in P]));mk=(cv2.dilate((m>25).astype('uint8'),np.ones((25,25)))>0)
row=np.zeros((h,3),np.float32)
for y in range(h):
    v=np.sort(a[y].reshape(-1,3).mean(1));k=np.abs(a[y].mean(1)-np.percentile(a[y].mean(1),42))<14;row[y]=a[y][k].mean(0) if k.sum()>30 else a[y].mean(0)
fd=cv2.GaussianBlur(row[:,None],(0,0),1,sigmaY=3);fd=np.repeat(fd,w,1);xx=np.arange(w);g=(1.12-.42*np.abs(xx/w-.5)*2)[None,:,None]
gr=cv2.resize(rng.normal(0,1,(h//2,40)).astype(np.float32),(w,h),interpolation=cv2.INTER_CUBIC);fd=fd*g+gr[...,None]*1.3
planche=(np.abs(((xx-w/2)[None]/(1+.0009*(np.arange(h)[:,None]-fl)))%92-46)<1.2);sol=(np.arange(h)>fl-10)[:,None];fd=np.where((planche&sol)[...,None],fd*.9,fd)
save(fd,'q-fond',80,0);print('ligne',fl/h)
# BOULE qui roule : 32 vues d'une vraie texture de boule
t=F('7429410');tx=t[int(t.shape[0]*.42):int(t.shape[0]*.98),int(t.shape[1]*.18):int(t.shape[1]*.95)];tx=cv2.resize(tx,(1024,512));tx=np.hstack([tx[:,:512],tx[:,:512][:,::-1]]);lo=B(tx,60);tx=np.clip(tx/np.maximum(lo,8)*np.float32([150,18,26]),0,255);tx=tx*.75+np.float32([150,18,26])*.25
S=300;yy,xx=np.mgrid[0:S,0:S];X=(xx+.5)/S*2-1;Y=(yy+.5)/S*2-1;R2=X*X+Y*Y;Z=np.sqrt(np.clip(1-R2,0,1));N=np.dstack([X,Y,Z]);al=np.clip((1-np.sqrt(R2))*S/2,0,1)
holes=[np.array(v,float)/np.linalg.norm(v) for v in ([-.13,-.86,.5],[.13,-.86,.5],[0,-.60,.80])]
A=Image.new('RGBA',(S*8,S*4));env=np.zeros((S,S),np.float32)
Lz=np.array([-.35,-.75,.56]);Lz/=np.linalg.norm(Lz);dif=np.clip(N@Lz,0,1);rf=2*Z*N[...,0],2*Z*N[...,1],2*Z*Z-1;strip=np.exp(-((rf[1]+.80)/.07)**2)*(np.abs(rf[0])<.55)+.6*np.exp(-((rf[1]+.55)/.03)**2)*(np.abs(rf[0])<.42);fr=(1-Z)**3
for k in range(32):
    th=-k/32*2*np.pi;c,s=np.cos(th),np.sin(th);M=np.array([[1,0,0],[0,c,-s],[0,s,c]]);Q=N@M;u=(np.arctan2(Q[...,0],Q[...,2])/(2*np.pi)+.5)*1023;v=(np.arcsin(np.clip(Q[...,1],-1,1))/np.pi+.5)*511
    col=cv2.remap(tx.astype(np.float32),u.astype(np.float32),v.astype(np.float32),cv2.INTER_LINEAR)
    for ho in holes:
        dd=np.arccos(np.clip(Q@ho,-1,1));e=np.clip((dd-.085)/.02,0,1);col=col*(e*.96+.04)[...,None]+np.float32([120,60,60])*(np.exp(-((dd-.10)/.012)**2)*.35)[...,None]
    o=col*(.16+1.0*dif+.10*Z)[...,None]+np.float32([255,240,220])*(strip*.72)[...,None]+np.float32([120,90,70])*(fr*.45*np.clip(Y,0,1))[...,None]
    A.paste(Image.fromarray(np.dstack([np.clip(o,0,255),al*255]).astype('uint8')),(k%8*S,k//8*S))
A.save(O+'q-boule.webp',quality=82);A.crop((0,0,1200,300)).save('x2.png')
# CLOWN
im=full('18294173');a=F('18294173');m=mask(im);m=np.clip((m.astype(np.float32)-40)*1.4,0,255);h,w=m.shape;mm=np.clip(m,0,255).astype('uint8');Image.fromarray(np.dstack([a,mm]).astype('uint8')).resize((1700,round(1700*h/w)),Image.LANCZOS).save(O+'g-clown.webp',quality=80);print('clown',h,w)
sky=(cv2.dilate((m>10).astype('uint8'),np.ones((45,45)))==0).astype(np.float32);sm=cv2.resize(a*sky[...,None],(400,286),interpolation=cv2.INTER_AREA);sk=cv2.resize(sky,(400,286),interpolation=cv2.INTER_AREA);r=sm.copy();ww=sk.copy()
fill=np.zeros_like(sm);fw=np.zeros_like(sk)
for sgm in (4,10,25,60): bb=B(sm,sgm);bw=B(sk,sgm);k=np.clip(bw*20,0,1)*(1-fw);fill+=k[...,None]*bb/np.maximum(bw,1e-4)[...,None];fw+=k
fill=cv2.resize(fill,(w,h),interpolation=cv2.INTER_CUBIC);k=B(sky,14)[...,None]*0+B(cv2.erode(sky,np.ones((25,25))),12)[...,None];save(a*k+fill*(1-k),'g-ciel',74,0)
