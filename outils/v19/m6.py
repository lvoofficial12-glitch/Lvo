from bake19 import *
import json
a=F('6677376',1800).clip(0,255).astype('uint8').copy();h,w=a.shape[:2];k=w/1400;m=np.zeros((h,w),'uint8')
for x0,y0,x1,y1 in((55,1942,90,1976),(126,2010,162,2052),(528,1940,566,1980),(658,1949,695,1984),(720,2005,756,2048),(850,1856,886,1892),(833,1880,877,1922),(1074,2023,1112,2064),(1215,1953,1254,1992),(1270,1964,1309,2004)): m[int(y0*k):int(y1*k),int(x0*k):int(x1*k)]=255
D=json.load(open('prises.json'));srt=lambda c:sorted(D[c],key=lambda q:-q[1])
RT=dict(rose=list(range(18)),bleu=[0,1,2,3,4,5,6,8,10,11,13,15,16,18,19],jaune=[0,1,2,4,5,8,12,14,17,18,21,27],vert=[1,2,4,7,9,10,12,14,15,17,19,22,23,26,28,32,34,37,40,43],rouge=[1,4,7,8,9,11,12,14,16,19,21,23,24,25,27,30,32,33,36,37,38])
raw=a.astype(np.float32);hsv=cv2.cvtColor(a,cv2.COLOR_RGB2HSV).astype(int);sat=hsv[...,1]
wall=np.median(a.reshape(-1,3)[::97],0);dist=np.abs(raw-B(raw,60)).sum(2)
ms=[]
for c in RT:
    q=np.zeros((h,w),'uint8')
    for n in RT[c]:
        x,y,r=srt(c)[n];X,Y,R=int(x*w),int(y*h),int((r+.012)*w);x0,x1,y0,y1=max(X-R,0),min(X+R,w),max(Y-R,0),min(Y+R,h)
        s=raw[y0:y1,x0:x1];d=np.abs(s-wall).sum(2);b=(sat[y0:y1,x0:x1]>72).astype('uint8');b=cv2.morphologyEx(b,cv2.MORPH_OPEN,np.ones((5,5)));kk,lb,st,ce=cv2.connectedComponentsWithStats(b);cc=np.zeros_like(b);cv2.circle(cc,(X-x0,Y-y0),int(r*w*.7),1,-1)
        ids=np.unique(lb[(cc>0)&(b>0)]);ids=ids[ids>0]
        if len(ids): j=max(ids,key=lambda i:st[i,4]);ct_,_=cv2.findContours((lb==j).astype('uint8'),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);hu=cv2.convexHull(np.concatenate(ct_));z_=np.zeros_like(b);cv2.drawContours(z_,[hu],-1,1,-1);q[y0:y1,x0:x1]|=cv2.dilate(z_,np.ones((7,7)))*255
    ms.append(q)
im=a.copy();nl,lb,st,ce=cv2.connectedComponentsWithStats(m)
for i in range(1,nl):
    x,y,W_,H_=[int(v) for v in st[i,:4]];nw=835<x/k<850 or 830<x/k<836;x-=5;y-=20;W_+=14;H_=min(H_+25,h-y);best=None
    for dy in range(-140,141,12):
        for dx in range(-200,201,12):
            X,Y=x+dx,y+dy
            if X<0 or Y<0 or X+W_>w or Y+H_>h or (abs(dx)<W_ and abs(dy)<H_): continue
            v=raw[Y:Y+H_,X:X+W_];e=np.abs(v-wall).sum(2).max()+np.abs(v-wall).sum(2).mean()*6
            if best is None or e<best[0]: best=(e,X,Y)
    _,X,Y=best;s_=raw[y:y+H_,x:x+W_];tag=((hsv[y:y+H_,x:x+W_,1]<46)&(hsv[y:y+H_,x:x+W_,2]>120)|(m[y:y+H_,x:x+W_]>0)&(hsv[y:y+H_,x:x+W_,1]<60)).astype('uint8')
    v_=hsv[y:y+H_,x:x+W_];top=np.zeros_like(tag);top[:20]=1;tag=np.where(top>0,((v_[...,1]<34)&(v_[...,2]>196)).astype('uint8'),tag)
    if 830*k<x+5<836*k: tag[max(0,int(1876*k)-y):]=1
    f=B(cv2.dilate(tag,np.ones((3,3))).astype(np.float32),1.2)[...,None];im[y:y+H_,x:x+W_]=(s_*(1-f)+raw[Y:Y+H_,X:X+W_]*f).astype('uint8')
hold=np.max(ms,0);im=np.where(((m>0)&(hold>0))[...,None],im,im)
save(im,'r-mur',70)
z=np.zeros_like(ms[0]);T=np.concatenate([np.dstack(ms[:3]),np.dstack([ms[3],ms[4],z])],1);T=cv2.resize(T,(1200,900),interpolation=cv2.INTER_AREA);Image.fromarray(T).save(O+'r-voies.webp',quality=72,method=5)
json.dump({c:[srt(c)[n] for n in RT[c]] for c in RT},open('voies.json','w'));Image.fromarray(T).save('h1.jpg');i=Image.open(O+'r-mur.webp');i.crop((0,2200,1800,2700)).save('h2.jpg')
