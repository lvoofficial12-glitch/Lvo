from bake20 import *
from cut import full,mask
def lum(a): return a@np.array([.3,.59,.11],np.float32)
# frange
a=np.asarray(full(15336533).crop((560,1440,1860,3500))).astype(np.float32);a=a[86:2040,190:1130]
d=B(a[...,0]-a[...,2],1.6);L=lum(a);h=len(a);yy=np.arange(h)[:,None]/h
al=np.clip((d+9)/9,0,1);al=np.maximum(al,np.clip((.70-yy)/.06,0,1))
L2=L/np.maximum(B(L,45),1)*.86;t=np.clip((L2-.62)/.36,0,1.12)**1.15
ov=110;w=a.shape[1]-ov;k=np.linspace(0,1,ov);
def per(x):
    o=x[:,:w].copy();o[:,:ov]=x[:,:ov]*k+x[:,w:w+ov]*(1-k);return o
t=per(t);al=per(al);t=t[:int(h*.655)];im=Image.fromarray(np.dstack([np.clip(t*225,0,255)]*3).astype('uint8'));im=im.resize((640,round(im.height*640/im.width)),Image.LANCZOS);im.save(O+'n-frange.webp',quality=76,method=5);print(im.size);bg=im
# assiette
f=full(4663250);a=np.asarray(f);R=(1300,868)
def gc(P,n,size,it=5,gro=10):
    P=[(x*2400/1300,y*2400/1300) for x,y in P];xs=[p[0] for p in P];ys=[p[1] for p in P];x0,x1,y0,y1=int(max(min(xs)-40,0)),int(min(max(xs)+40,2400)),int(max(min(ys)-40,0)),int(min(max(ys)+40,a.shape[0]));c=a[y0:y1,x0:x1]
    m=Image.new('L',(x1-x0,y1-y0),0);ImageDraw.Draw(m).polygon([(x-x0,y-y0) for x,y in P],fill=255);m=np.asarray(m);K=np.ones((gro*2+1,)*2);
    g=np.where(cv2.erode(m,K)>0,1,np.where(cv2.dilate(m,K)>0,np.where(m>0,3,2),0)).astype('uint8');cv2.grabCut(c[...,::-1].copy(),g,None,np.zeros((1,65)),np.zeros((1,65)),it,cv2.GC_INIT_WITH_MASK);b=np.where((g==1)|(g==3),255,0).astype('uint8');b=cv2.morphologyEx(b,cv2.MORPH_OPEN,np.ones((5,5)));b=cv2.erode(b,np.ones((3,3)));b=np.clip(B(b.astype(np.float32),1.5),0,255);cutc(c.astype(np.float32),b.astype('uint8'),n,size)
gc([(427,625),(425,560),(430,440),(480,390),(560,300),(640,245),(740,195),(840,163),(880,165),(915,190),(930,230),(925,270),(905,320),(885,370),(875,430),(840,490),(790,550),(740,605),(660,655),(580,678),(540,675),(500,640),(455,640)],'c-saumon',900)
def chro(x0,y0,x1,y1,n,size,fn):
    c=a[y0:y1,x0:x1].astype(np.float32);b=(np.clip(fn(c),0,1)*255);bb=(b>110).astype('uint8');k,lb,st,_=cv2.connectedComponentsWithStats(cv2.morphologyEx(bb,cv2.MORPH_OPEN,np.ones((5,5))));i=1+st[1:,4].argmax();b=np.where(cv2.dilate((lb==i).astype('uint8'),np.ones((7,7)))>0,b,0);cutc(c,b.astype('uint8'),n,size)
s=1300/2400
bl=lambda c:B((c[...,2]-c[...,1]-22)/26,1.1)
def vio(c):
    v=np.clip((c[...,2]-c[...,1]-24)/22,0,1);v=np.maximum(v,(c.max(-1)<95));b=(v>.5).astype('uint8');cs,_=cv2.findContours(b,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);o=np.zeros(b.shape,'uint8');cv2.drawContours(o,[max(cs,key=cv2.contourArea)],-1,1,-1);return B(cv2.erode(o,np.ones((3,3))).astype(np.float32),1.2)
chro(int(262/s),int(555/s),int(402/s),int(678/s),'c-v1',360,vio);0 and chro(int(992/s),int(228/s),int(1120/s),int(352/s),'c-v2',360,vio)
sau=lambda c:B(np.clip((c[...,0]-c[...,2]-34)/80,0,1)*((c[...,0]-c[...,1])>8),1.1)
m=poly(1603,2400,[(905,690),(960,650),(1005,615),(1035,588),(1150,625),(1235,665),(1290,735),(1290,760),(1240,830),(1200,868),(1160,868),(1040,820),(950,770)],R,1);m=cv2.resize(m,(2400,1603))/255
x0,y0,x1,y1=[int(q/s) for q in(890,580,1300,868)];c=a[y0:y1,x0:x1].astype(np.float32);b=sau(c)*m[y0:y1,x0:x1];cs,_=cv2.findContours((b>.5).astype('uint8'),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);oo=np.zeros(b.shape,'uint8');cv2.drawContours(oo,[max(cs,key=cv2.contourArea)],-1,1,-1);b=np.maximum(b,cv2.erode(oo,np.ones((9,9))));cutc(c,(b*255).astype('uint8'),'c-sauce',900)
# basilic, sauge
g=np.asarray(full(5202103)).astype(np.float32);H,W=g.shape[:2];v=B(np.clip((g[...,1]-g[...,2]-22)/26,0,1),1.2);kk,lb,st,_=cv2.connectedComponentsWithStats((v>.5).astype('uint8'))
vv=(v>.5).astype('uint8')
for n,(x0,x1) in enumerate([(640,1035),(1030,1390),(1395,1740)]):
    c=np.zeros(vv.shape,'uint8');c[1330:2380,x0:x1]=vv[1330:2380,x0:x1];c=cv2.morphologyEx(c,cv2.MORPH_CLOSE,np.ones((31,31)));cs,_=cv2.findContours(c,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);o=np.zeros(c.shape,'uint8');cv2.drawContours(o,[max(cs,key=cv2.contourArea)],-1,1,-1);cutc(g,(B(cv2.erode(o,np.ones((3,3))).astype(np.float32),1.2)*255).astype('uint8'),f'c-b{n}',520)
S=Image.new('RGB',(1900,1100),(225,225,228));x=0;y=0
for n in['c-saumon','c-sauce','c-v1','c-b0','c-b1','c-b2']:
    p=Image.open(O+n+'.webp');p.thumbnail((470,470));S.paste(p,(x,y),p);x+=475
    if x>1500:x=0;y+=480
S.paste(bg.resize((250,int(250*bg.height/bg.width))),(1640,560));S.save('x.jpg')
def cache(n,Ps,dst):
    p=Image.open(O+n+'.webp').convert('RGBA');z=520/464;m=Image.new('L',p.size,255);d=ImageDraw.Draw(m)
    for P in Ps: d.polygon([(x*z,y*z) for x,y in P],fill=0)
    al=np.minimum(np.asarray(p)[...,3],B(np.asarray(m).astype(np.float32),1)).astype('uint8');b=(al>90).astype('uint8');k,lb,st,_=cv2.connectedComponentsWithStats(b);i=1+st[1:,4].argmax();al=np.where(cv2.dilate((lb==i).astype('uint8'),np.ones((5,5)))>0,al,0);q=np.asarray(p).copy();q[...,3]=al;Image.fromarray(q).save(O+dst+'.webp',quality=82,method=5)
cache('c-b0',[[(198,-5),(240,-5),(240,278),(200,272),(200,180)]],'c-b0')
cache('c-b2',[[(-5,-5),(66,-5),(50,60),(36,115),(20,160),(8,215),(6,280),(24,345),(-5,380)]],'c-b2')
import os;os.remove(O+'c-b1.webp')
S=Image.new('RGB',(600,520),(225,)*3)
for i,n in enumerate(['c-b0','c-b2']): p=Image.open(O+n+'.webp');S.paste(p,(i*300,0),p)
S.save('x1.jpg')
# zellige : une plaque de vraie glacure sans joint, en gris
g=np.asarray(full(4917734)).astype(np.float32);z=2400/900
o=[]
for cx in range(9):
    for cy in range(3):
        x0,y0=(29+cx*84.2+5)*z,(64+[0,124,248][cy]+6)*z;p=g[int(y0):int(y0)+int(72*z),int(x0):int(x0)+int(72*z)];o.append(cv2.resize(p,(200,200)))
o=[q for i,q in enumerate(o) if i not in(9,12,15,21,6)];o=(o+o)[:24];A=np.vstack([np.hstack(o[r*6:r*6+6]) for r in range(4)]);L=lum(A);print(A.shape,L.mean());L=np.clip((L-L.mean())*1.25+140,0,255);Image.fromarray(L.astype('uint8')).save(O+'f-glacure.webp',quality=82,method=5);Image.fromarray(L.astype('uint8')).save('x2.jpg')

# table de ftour
f=full(38855294);W=f.width
i=f.crop((0,560,2400,3560));i=i.crop((0,560,2400,560+1500)).resize((1900,1188),Image.LANCZOS);i.save(O+'f-table.webp',quality=74,method=5)
f.crop((0,300,1900,3560)).resize((900,1544),Image.LANCZOS).save(O+'f-table-s.webp',quality=72,method=5)
# cornet
iso(16962446,'t-cornet',1100)
S=Image.new('RGB',(1500,700),(30,120,125));p=Image.open(O+'t-cornet.webp');print(p.size);p.thumbnail((600,690));S.paste(p,(0,0),p);q=Image.open(O+'f-table.webp');q.thumbnail((640,600));S.paste(q,(420,0));q=Image.open(O+'f-table-s.webp');q.thumbnail((420,690));S.paste(q,(1080,0));S.save('x.jpg')
