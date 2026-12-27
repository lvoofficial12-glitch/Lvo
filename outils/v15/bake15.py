import cv2,numpy as np
from PIL import Image
from cut import full,mask
O='/home/claude/lvo/m120/img/';rng=np.random.default_rng(7)
def noise(h,w,sc,oc=5):
    a=np.zeros((h,w),np.float32);amp=1
    for o in range(oc):
        s=max(2,int(sc/2**o));n=rng.random((h//s+3,w//s+3)).astype(np.float32);a+=amp*cv2.resize(n,(w,h),interpolation=cv2.INTER_CUBIC);amp*=.55
    return (a-a.min())/(a.max()-a.min())
base=lambda x:np.asarray(Image.open(O+f'{x}.webp').convert('RGB'))
def sv(rgb,al,n,q=80,w=None):
    im=Image.fromarray(np.dstack([np.clip(rgb,0,255).astype('uint8'),np.clip(al,0,255).astype('uint8')]) if al is not None else np.clip(rgb,0,255).astype('uint8'))
    if w: im=im.resize((w,im.height*w//im.width),Image.LANCZOS)
    im.save(O+n+'.webp',quality=q,method=5);print(n,im.size)
def main(m): # plus grand morceau
    b=(m>110).astype('uint8');k,l,s,c=cv2.connectedComponentsWithStats(b);i=1+s[1:,4].argmax();return np.where(cv2.dilate((l==i).astype('uint8'),np.ones((9,9)))>0,m,0).astype('uint8')
def cut(x,n,size):
    im=full(x);a=np.asarray(im);m=main(mask(im));m=np.clip((m.astype(np.float32)-50)*1.4,0,255).astype('uint8');ys,xs=np.where(m>90)
    x0,x1,y0,y1=max(xs.min()-6,0),xs.max()+7,max(ys.min()-6,0),ys.max()+7;print(n,'boite',x0/a.shape[1],x1/a.shape[1],y0/a.shape[0],y1/a.shape[0])
    r=np.dstack([a,m])[y0:y1,x0:x1];p=Image.fromarray(r);t=size/max(p.size);p.resize((int(p.width*t),int(p.height*t)),Image.LANCZOS).save(O+n+'.webp',quality=84,method=5);return m,a
# geste : silhouette
cut('40139107','q-geste',1500)
# chien : silhouette + fond sans chien
m,a=cut('29582994','c-chien',1100);w=1000;h=a.shape[0]*w//a.shape[1];s=cv2.resize(a,(w,h),interpolation=cv2.INTER_AREA);mm=cv2.dilate((cv2.resize(m,(w,h))>20).astype('uint8')*255,np.ones((25,25)));f=cv2.inpaint(s,mm,9,cv2.INPAINT_TELEA);bl=cv2.GaussianBlur(f,(0,0),16);k=cv2.GaussianBlur(mm,(0,0),12)[...,None]/255.;f=f*(1-k)+bl*k+rng.normal(0,3,(h,w,1))*k;sv(cv2.resize(np.clip(f,0,255).astype('uint8'),(2000,h*2),interpolation=cv2.INTER_CUBIC),None,'c-pre',78)
# tiroirs redressés
a=np.asarray(full('5825540',3000));h,w=a.shape[:2];print('tiroir',a.shape)
Image.fromarray(a).resize((w//3,h//3)).save('tir.jpg')
# sel sur l'auto
a=base('12066287');h,w=a.shape[:2];m=main(mask(Image.fromarray(a))).astype(np.float32)/255;yy=np.linspace(0,1,h)[:,None]
n1=noise(h,w,260);n2=noise(h,w,26,4);n3=noise(h,w,5,2);st=cv2.GaussianBlur(noise(h,w,14,3),(0,0),sigmaX=1,sigmaY=22);st=(st-st.min())/(st.max()-st.min())
ys=np.where(m.max(1)>.5)[0];t=np.clip((yy*h-ys.min())/(ys.max()-ys.min()),0,1);al=m*np.clip(.22+.62*t+.35*(n1-.5)+.45*(st-.5)+.30*(n2-.5),0,.93)*(.8+.2*n3);l=(a@np.array([.3,.59,.11]))/255
sv(np.dstack([198+38*n2-10*n3,196+36*n2-10*n3,190+34*n2-10*n3])*(.62+.5*np.clip(l*2.2,0,.8))[...,None],al*255,'d-sel',82)
# cuir patiné
a=base('6653224').astype(np.float32);h,w=a.shape[:2];hs=cv2.cvtColor(a.astype('uint8'),cv2.COLOR_RGB2HSV);H,S,V=[hs[...,i].astype(np.float32) for i in range(3)]
reg=((H<14)|(H>174))&(S>120)&(V>95);k=cv2.morphologyEx(reg.astype('uint8')*255,cv2.MORPH_OPEN,np.ones((7,7)));k=cv2.morphologyEx(k,cv2.MORPH_CLOSE,np.ones((9,9)));k=main(k);k=cv2.GaussianBlur(k,(0,0),2.2)
l=a.mean(2)/255;n1=noise(h,w,300);n2=noise(h,w,30,4);old=np.dstack([92*np.ones_like(l),44*np.ones_like(l),22*np.ones_like(l)])*(.35+1.5*l)[...,None]*(.62+.62*n1)[...,None]
ra=np.zeros((h,w),np.float32)
for _ in range(150):
    x,y=rng.integers(0,w),rng.integers(0,h);an=rng.normal(.2,.7);L=rng.integers(20,190);cv2.line(ra,(x,y),(int(x+L*np.cos(an)),int(y+L*np.sin(an))),float(rng.uniform(.2,.8)),1,cv2.LINE_AA)
old=old+cv2.GaussianBlur(ra,(0,0),.8)[...,None]*np.array([70,46,30])+(n2-.5)[...,None]*26;sv(old,k,'l-patine',82);print('cuir',(k>120).mean())
# mur blanc
a=base('7836571');h,w=a.shape[:2];hs=cv2.cvtColor(a,cv2.COLOR_RGB2HSV);l=a.mean(2)
poly=np.zeros((h,w),'uint8');P=[(0,0),(.565,0),(.565,.62),(.70,.66),(1,.72),(1,.93),(.71,.86),(.60,.70),(.30,.66),(.28,.80),(0,.80)];cv2.fillPoly(poly,[np.array([(int(x*w),int(y*h)) for x,y in P])],255)
k=np.clip((l-150)*5,0,255)*(hs[...,1]<34)*(poly>0);fr=[(.228,.08,.345,.375),(.372,.165,.545,.31),(.43,.38,.52,.425)]
for x0,y0,x1,y1 in fr[:1]+fr[2:]: k[int(y0*h):int(y1*h),int(x0*w):int(x1*w)]=0
k=cv2.morphologyEx(k.astype('uint8'),cv2.MORPH_CLOSE,np.ones((3,3)));k=cv2.GaussianBlur(k,(0,0),.9);sv(np.full_like(a,255),k,'e-mur',60)
q=[]
for n,bg in(('q-geste',(230,230,235)),('c-chien',(60,110,60))):
    im=Image.open(O+n+'.webp');z=Image.new('RGB',im.size,bg);z.paste(im,(0,0),im);q.append(z)
q.append(Image.open(O+'c-pre.webp').convert('RGB'))
for b,n in(('12066287','d-sel'),('6653224','l-patine')):
    z=Image.fromarray(base(b));im=Image.open(O+n+'.webp');z.paste(im,(0,0),im);q.append(z)
z=Image.fromarray(base('7836571'));kk=np.asarray(Image.open(O+'e-mur.webp').split()[3])[...,None]/255.;z=np.asarray(z);q.append(Image.fromarray((z*(1-kk)+z*np.array([.36,.52,.50])*kk*1.1).clip(0,255).astype('uint8')));q.append(Image.open('tir.jpg'))
S=Image.new('RGB',(4*480,2*400))
for i,z in enumerate(q): z.thumbnail((476,396));S.paste(z,(i%4*480,i//4*400))
S.save('q.jpg',quality=88)
