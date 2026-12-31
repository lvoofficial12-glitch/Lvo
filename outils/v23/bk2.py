from cut import full,mask
from bk1h import S,cr
import cv2,numpy as np
from PIL import Image,ImageFilter
rng=np.random.default_rng(3)
def A(rgb,al): return Image.fromarray(np.dstack([np.clip(rgb,0,255).astype('uint8'),np.clip(al,0,255).astype('uint8')]))
# vase
f=full(34548788);m=mask(f);a=np.asarray(f);h,w=m.shape
S(A(a,m),'q-vase',1200,84,0)
k=8;sm=cv2.resize(a,(w//k,h//k),interpolation=cv2.INTER_AREA);mm=cv2.dilate((cv2.resize(m,(w//k,h//k))>8).astype('uint8'),np.ones((9,9)))
bg=cv2.inpaint(sm,mm*255,9,cv2.INPAINT_TELEA);b2=cv2.GaussianBlur(bg,(0,0),9);mf=cv2.GaussianBlur(mm.astype('float32'),(0,0),4)[...,None];bg=bg*(1-mf)+b2*mf;big=cv2.resize(bg.astype('uint8'),(w,h),interpolation=cv2.INTER_CUBIC);md=cv2.GaussianBlur(cv2.resize(mm.astype('float32'),(w,h)),(0,0),20)[...,None];S(Image.fromarray((a*(1-md)+big*md).astype('uint8')),'q-vasebg',1000,72,0)
# barre
f=Image.open('/home/claude/lvo/m120/img/q-barre0.webp');a=np.asarray(f).copy();n,l,st,ce=cv2.connectedComponentsWithStats((a[...,3]>90).astype('uint8'));i=1+st[1:,4].argmax();kp=cv2.dilate((l==i).astype('uint8'),np.ones((3,3)));a[...,3]=np.where(kp>0,a[...,3],0);hsv=a[...,1].astype(int)-np.maximum(a[...,0],a[...,2]);a[...,3]=np.where(hsv>12,0,a[...,3]);print('barre centre',ce[i],a.shape);Image.fromarray(a).save('barre.png')
# bras sans tatouage
f=full(40444050);a=np.asarray(f);h,w=a.shape[:2];g=cv2.cvtColor(a,cv2.COLOR_RGB2GRAY).astype('float32');M=np.zeros((h,w),'uint8');M[int(.44*h):int(.58*h),int(.38*w):int(.62*w)]=1
dk=((cv2.GaussianBlur(g,(0,0),40)-g)>9)&(M>0);dk=cv2.dilate(dk.astype('uint8'),np.ones((13,13)));b=cv2.inpaint(a,dk*255,12,cv2.INPAINT_TELEA).astype('float32');nz=cv2.GaussianBlur(rng.normal(0,1,(h,w)).astype('float32'),(0,0),1.6);lo=cv2.GaussianBlur(b,(0,0),14);df=cv2.GaussianBlur(cv2.dilate(dk,np.ones((25,25))).astype('float32'),(0,0),9)[...,None];b=b*(1-df)+(lo+nz[...,None]*9)*df;S(Image.fromarray(np.clip(b,0,255).astype('uint8')),'q-bras',1500,80)
# truffes
f=full(6213672);m=mask(f);w,h=f.size;ga=np.asarray(f).astype(int);br=((ga.sum(2)<430)).astype('uint8');br=cv2.morphologyEx(br,cv2.MORPH_OPEN,np.ones((25,25)));n,l,st,ce=cv2.connectedComponentsWithStats(br);k=0
for i in sorted(range(1,n),key=lambda i:-st[i,4])[:6]:
    x,y,ww,hh,ar=st[i];print(x,y,ww,hh,ar)
    if ar<60000: continue
    r=max(ww,hh)/2*1.02;cx,cy=x+ww/2,y+hh/2;im=f.crop((int(cx-r),int(cy-r),int(cx+r),int(cy+r))).resize((420,420),Image.LANCZOS);mk=Image.fromarray(((l==i)*255).astype('uint8')).crop((int(cx-r),int(cy-r),int(cx+r),int(cy+r))).resize((420,420)).filter(ImageFilter.GaussianBlur(1.5))
    c=np.asarray(mk).astype('uint8');cc=[cv2.convexHull(max(cv2.findContours((c>127).astype('uint8'),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)[0],key=len))];z=np.zeros((420,420),'uint8');cv2.drawContours(z,cc,-1,255,-1);z=cv2.GaussianBlur(cv2.erode(z,np.ones((5,5))),(0,0),1.4);A(np.asarray(im),z).save(f'truf{k}.png');k+=1
S(Image.fromarray(np.hstack([np.asarray(Image.open(f'truf{i}.png')) for i in range(k)])),'q-truffes',2520,84,0)
# bol, paratha
S(cr(full(15712200),0,0,1,.62),'q-bol',1500,76);S(full(39833406).crop((0,300,2400,3500)),'q-paratha',1500,78)
# piece de monnaie : relief calcule, eclaire
N=420;yy,xx=np.mgrid[0:N,0:N]/(N-1)*2-1;R=np.hypot(xx,yy);T=np.arctan2(yy,xx)
H=np.zeros((N,N))
st8=lambda r,t:r*np.maximum(np.maximum(abs(np.cos(t)),abs(np.sin(t))),np.maximum(abs(np.cos(t+np.pi/4)),abs(np.sin(t+np.pi/4))))
ss=lambda v,a,b:(lambda q:q*q*(3-2*q))(np.clip((v-a)/(b-a),0,1))
H+=ss(R,.82,.86)*ss(.97-R,0,.05)*1.1
H+=(np.cos(T*36)*.5+.5)*ss(R,.70,.73)*ss(.80-R,0,.03)*.6
sq1=np.maximum(abs(xx),abs(yy));c,s=np.cos(np.pi/4),np.sin(np.pi/4);sq2=np.maximum(abs(xx*c-yy*s),abs(xx*s+yy*c))
star=np.minimum(sq1,sq2);H+=ss(.47-star,0,.03)*.75;H-=ss(.40-star,0,.03)*.5
H+=(np.cos(T*8)*.10+.22-R>0)*.6*1.0;H+=ss(.10-R,0,.03)*.4
nz=cv2.GaussianBlur(rng.normal(0,1,(N,N)),(0,0),2.2);nz2=cv2.GaussianBlur(rng.normal(0,1,(N,N)),(0,0),14);H=cv2.GaussianBlur(H,(0,0),1.6)+nz*.10+nz2*.5
gy,gx=np.gradient(H*9);nn=np.dstack([-gx,-gy,np.ones((N,N))]);nn/=np.linalg.norm(nn,axis=2)[...,None]
L=np.array([-.45,-.62,.64]);d=np.clip((nn*L).sum(2),0,1);hv=L+[0,0,1];hv/=np.linalg.norm(hv);sp=np.clip((nn*hv).sum(2),0,1)
env=.5+.5*np.sin(3.2*nn[...,1]*3+xx*1.3-yy*1.9)
col=np.array([[70,38,8],[176,112,28],[236,184,84],[255,238,190]],float);v=np.clip(.12+d*.62+env*.28+.75*sp**28-.10*ss(R,.86,1.)+nz2*.8,0,1)*3;i0=np.clip(v.astype(int),0,2);fr=(v-i0)[...,None];rgb=col[i0]*(1-fr)+col[i0+1]*fr
al=255*np.clip((.985-R)*N/2,0,1)*np.clip((np.hypot(xx,yy+.80)-.055)*N/2,0,1);A(rgb,al).resize((210,210),Image.LANCZOS).save('/home/claude/lvo/m120/img/q-piece.webp',quality=90)
