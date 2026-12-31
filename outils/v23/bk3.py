from cut import full
from bk1h import S
import cv2,numpy as np
from PIL import Image
O='/home/claude/lvo/m120/img/';rng=np.random.default_rng(3)
f=full(6213672);k=2400/230;L=[(143,33,30),(101,83,33),(198,79,27),(153,122,31),(49,137,33),(101,188,33)];out=[]
for x,y,r in L:
    x,y,r=x*k,y*k,r*k;im=np.asarray(f.crop((int(x-r),int(y-r),int(x+r),int(y+r))).resize((400,400),Image.LANCZOS)).copy();q=im.astype(int);sat=q.max(2)-q.min(2);b=((sat>38)|(q.sum(2)<250)).astype('uint8');b=cv2.morphologyEx(b,cv2.MORPH_CLOSE,np.ones((15,15)));b=cv2.morphologyEx(b,cv2.MORPH_OPEN,np.ones((25,25)));c=max(cv2.findContours(b,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)[0],key=cv2.contourArea);z=np.zeros((400,400),'uint8');cv2.drawContours(z,[c],-1,255,-1);z=cv2.GaussianBlur(cv2.erode(z,np.ones((7,7))),(0,0),1.5)
    ys,xs=np.where(z>127);cx,cy=(xs.min()+xs.max())/2,(ys.min()+ys.max())/2;R=max(np.ptp(xs),np.ptp(ys))/2+3;M=np.float32([[160/R,0,160-cx*160/R],[0,160/R,160-cy*160/R]]);rg=cv2.warpAffine(np.dstack([im,z]),M,(320,320),flags=cv2.INTER_AREA);out.append(rg)
S(Image.fromarray(np.hstack(out)),'q-truffes',1920,84,0)
f=full(40444050);a=np.asarray(f).astype('float32');h,w=a.shape[:2];yy,xx=np.mgrid[0:h,0:w].astype('float32')
# interpolation le long du bras
t=np.deg2rad(-37);cx,cy=.505*w,.492*h;u=(xx-cx)*np.cos(t)+(yy-cy)*np.sin(t);v=-(xx-cx)*np.sin(t)+(yy-cy)*np.cos(t);U0=340
lo=cv2.GaussianBlur(a,(0,0),10)
def at(uu,vv): X=cx+uu*np.cos(t)-vv*np.sin(t);Y=cy+uu*np.sin(t)+vv*np.cos(t);return cv2.remap(lo,X.astype('float32'),Y.astype('float32'),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
s=np.clip((u+U0)/(2*U0),0,1)[...,None];fi=at(np.full_like(u,-U0),v)*(1-s)+at(np.full_like(u,U0),v)*s
hf=a-lo;X=np.clip(cx+(u-620)*np.cos(t)-v*np.sin(t),0,w-1).astype('float32');Y=np.clip(cy+(u-620)*np.sin(t)+v*np.cos(t),0,h-1).astype('float32');fi+=cv2.remap(hf,X,Y,cv2.INTER_LINEAR)
m=np.clip((1-np.maximum(abs(u)/330,abs(v)/300))*9,0,1)[...,None];S(Image.fromarray(np.clip(a*(1-m)+fi*m,0,255).astype('uint8')),'q-bras',1500,80)
f=full(34548788);a=np.asarray(f).astype('float32');mk=np.asarray(Image.open(O+'q-vase.webp').resize(f.size))[...,3];h,w=mk.shape;md=cv2.dilate((mk>8).astype('uint8'),np.ones((61,61)));l2=cv2.GaussianBlur(a,(0,0),14);b=a.copy()
for y in range(h):
    x=np.where(md[y])[0]
    if y>.86*h: x=np.arange(int(.28*w),int(.80*w)) if y<.95*h else x
    if len(x)<2: continue
    p,q=max(0,x[0]-6),min(w-1,x[-1]+6);t2=np.linspace(0,1,q-p)[:,None];b[y,p:q]=l2[y,p]*(1-t2)+l2[y,q]*t2;md[y,p:q]=1
bl=cv2.GaussianBlur(b,(0,0),26);e=cv2.GaussianBlur(md.astype('float32'),(0,0),16)[...,None];S(Image.fromarray((b*(1-e)+bl*e).clip(0,255).astype('uint8')),'q-vasebg',1000,72,0)
b=np.asarray(Image.open('barre.png').resize((900,1046)));cx,cy=463,511
def rot(d): return cv2.warpAffine(b,cv2.getRotationMatrix2D((cx,cy),d,1),(900,1046),flags=cv2.INTER_CUBIC)
yy,xx=np.mgrid[0:1046,0:900];an=np.degrees(np.arctan2(yy-cy,xx-cx));r=np.hypot(xx-cx,yy-cy);sec=(an>14)&(an<50)&(r>352);rr=rot(-61);o=b.copy();o[sec]=rr[sec];Image.fromarray(o).save(O+'q-barre.webp',quality=86)
P=[]
for n in 'q-vasebg q-barre q-bras q-truffes'.split():
    i=Image.open(O+n+'.webp').convert('RGBA');g=Image.new('RGBA',i.size,(90,120,150,255));g.alpha_composite(i);g=g.convert('RGB');g.thumbnail((460,460));P.append(g)
Z=Image.new('RGB',(1880,470));[Z.paste(p,(i*470,0)) for i,p in enumerate(P)];Z.save('v1.jpg')
