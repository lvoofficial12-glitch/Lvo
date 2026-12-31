from cut import full,mask
import cv2,numpy as np
from PIL import Image,ImageOps
O='/home/claude/lvo/m120/img/'
W0,H0,W1,H1=2000,1250,900,1560
def geo(im,sx,sy,sc,tx,ty,W,H,rot=0):
    w,h=im.size;s=sc*W/w;c,d=np.cos(np.radians(rot))*s,np.sin(np.radians(rot))*s
    return np.array([[c,-d,tx*W-(c*sx*w-d*sy*h)],[d,c,ty*H-(d*sx*w+c*sy*h)]],float)
def put(a,M,W,H,feather=150,bl=46):
    a=np.asarray(a);s=np.hypot(M[0,0],M[1,0])
    if s<.8: a=cv2.GaussianBlur(a,(0,0),.42/s)
    r=cv2.warpAffine(a,M,(W,H),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE).astype('float32')
    c=cv2.warpAffine(np.full(a.shape[:2],255,'uint8'),M,(W,H))
    if c.min()<250:
        pad=cv2.copyMakeBorder((c>250).astype('uint8'),1,1,1,1,cv2.BORDER_REPLICATE);D=cv2.distanceTransform(pad,cv2.DIST_L2,5)[1:-1,1:-1];k=np.clip(D/feather,0,1);k=(k*k*(3-2*k))[...,None]
        b=cv2.GaussianBlur(r,(0,0),bl);b=cv2.GaussianBlur(b,(0,0),bl);b+=np.random.default_rng(1).normal(0,1.6,b.shape[:2])[...,None];r=r*k+b*(1-k)
    return np.clip(r,0,255).astype('uint8')
def pm(m,M,W,H):
    s=np.hypot(M[0,0],M[1,0]);m=np.asarray(m)
    if s<.8: m=cv2.GaussianBlur(m,(0,0),.42/s)
    return cv2.warpAffine(m,M,(W,H),flags=cv2.INTER_LINEAR,borderValue=0)
def sv(a,n,q=78): Image.fromarray(a).save(O+n+'.webp',quality=q,method=5)
def duo(n,im,wide,tel,masks=(),q=78,extra={}):
    """wide/tel = (sx,sy,sc,tx,ty[,rot]) ; masks = jusqu'a 3 calques -> n-m"""
    G={}
    for suf,g,W,H in(('',wide,W0,H0),('-s',tel,W1,H1)):
        M=geo(im,*g[:5],W,H,*g[5:]);G[suf]=M;sv(put(im,M,W,H),n+suf,q)
        for k,v in extra.items(): sv(put(v,M,W,H),k+suf,q)
        if masks:
            L=[pm(m,M,W,H) for m in masks]
            while len(L)<3: L.append(np.zeros((H,W),'uint8'))
            f=2;sv(cv2.resize(np.dstack(L),(W//f,H//f),interpolation=cv2.INTER_AREA),n+'-m'+suf,86)
    return G
def big(m,n=1):
    k,l,st,_=cv2.connectedComponentsWithStats(m.astype('uint8'));o=np.zeros_like(m,'uint8')
    for i in sorted(range(1,k),key=lambda i:-st[i,4])[:n]: o|=(l==i).astype('uint8')
    return o
def soft(m,s=2): return cv2.GaussianBlur(m.astype('float32')*255,(0,0),s).astype('uint8')
def poly(sh,P):
    h,w=sh[:2];z=np.zeros((h,w),'uint8');cv2.fillPoly(z,[np.array([[int(x*w),int(y*h)] for x,y in P])],1);return z
hsv=lambda im:cv2.cvtColor(np.asarray(im),cv2.COLOR_RGB2HSV)
def wall(names,out,cw=620):
    T=[]
    for n in names:
        i=Image.open(O+n+'.webp').convert('RGB');i.thumbnail((cw,420));T.append(i)
    S=Image.new('RGB',(3*cw,((len(T)+2)//3)*424),(60,0,60))
    for k,i in enumerate(T): S.paste(i,(k%3*cw,k//3*424))
    S.save(out,quality=80)
