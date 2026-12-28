import sys,json
from bake import *
from PIL import ImageFilter,ImageDraw
B=lambda m,s:cv2.GaussianBlur(m,(0,0),s)
def F(x,w=None,big=2400):
    i=full(x) if big==2400 else fullb(x,big)
    if w: i=i.resize((w,round(i.height*w/i.width)),Image.LANCZOS)
    return np.asarray(i).astype(np.float32)
def fullb(x,w):
    import subprocess,os
    f=f'full/{x}b.jpg'
    if not os.path.exists(f): subprocess.run(['curl','-s','-m','90','-o',f,f'https://images.pexels.com/photos/{x}/pexels-photo-{x}.jpeg?cs=srgb&w={w}'])
    return Image.open(f).convert('RGB')
def save(a,n,q=74,s=1,w=800):
    i=Image.fromarray(np.clip(a,0,255).astype('uint8'));i.save(O+n+'.webp',quality=q,method=5)
    if s: i.resize((w,round(i.height*w/i.width)),Image.LANCZOS).save(O+n+'-s.webp',quality=70,method=5)
    print(n,i.size)
def cutc(a,m,n,size,q=80):
    ys,xs=np.where(m>90);x0,x1,y0,y1=max(xs.min()-4,0),xs.max()+5,max(ys.min()-4,0),ys.max()+5
    # couleur de bord nettoyee
    mm=m.astype(np.float32)/255;core=(mm>.95).astype(np.float32);bl=B(a*core[...,None],4)/np.maximum(B(core,4),1e-3)[...,None];rgb=np.where((mm<.95)[...,None]&(B(core,4)>.02)[...,None],bl,a)
    p=Image.fromarray(np.dstack([np.clip(rgb,0,255),m]).astype('uint8')[y0:y1,x0:x1]);t=size/max(p.size);p=p.resize((int(p.width*t),int(p.height*t)),Image.LANCZOS);p.save(O+n+'.webp',quality=q,method=5);print(n,p.size,(x0/a.shape[1],y0/a.shape[0],x1/a.shape[1],y1/a.shape[0]))
def iso(x,n,size=1100,lo=60):
    im=full(x);a=np.asarray(im).astype(np.float32);m=mask(im);b=(m>110).astype('uint8');k,lb,st,ce=cv2.connectedComponentsWithStats(b);c=1+st[1:,4].argmax();m=np.where(cv2.dilate((lb==c).astype('uint8'),np.ones((7,7)))>0,m,0);m=np.clip((m.astype(np.float32)-lo)*1.5,0,255).astype('uint8');cutc(a,m,n,size);return m
def poly(h,w,P,ref,sm=1.2):
    m=Image.new('L',(w*2,h*2),0);ImageDraw.Draw(m).polygon([(x/ref[0]*w*2,y/ref[1]*h*2) for x,y in P],fill=255);return B(np.asarray(m.resize((w,h),Image.LANCZOS)).astype(np.float32),sm)
