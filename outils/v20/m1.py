from bake20 import *
def etend(a,M,W,H,y0,h,vx):
    m=cv2.warpAffine(a,M,(W,H),borderMode=cv2.BORDER_REPLICATE).astype(np.float32);v=cv2.resize(a[:,vx[0]:vx[1]],(W,h));v=np.vstack([v[::-1],v,v[::-1]]);o=int(h-y0) ;v=v[o:o+H]
    g=lambda z:cv2.resize(cv2.resize(z,(8,16),interpolation=cv2.INTER_AREA),(W,H),interpolation=cv2.INTER_CUBIC)
    y=np.arange(H,dtype=np.float32);k=np.clip((y-y0)/130,0,1)*np.clip((y0+h-y)/130,0,1);k=(k*k*(3-2*k))[:,None,None]
    e1=m[int(y0)+60:int(y0)+130].mean((0,1));e2=m[int(y0+h)-130:int(y0+h)-60].mean((0,1));z1=v[max(0,int(y0)-10):int(y0)+130].mean((0,1));z2=v[int(y0+h)-130:].mean((0,1));f=np.clip(y/H,0,1)[:,None,None];v=v*((e1/z1)*(1-f)+(e2/z2)*f)
    return m*k+v*(.72 if a.mean()<80 else 1)*(1-k)
# EDNA
a=F('30862321');h,w=a.shape[:2]
def pose(W,H,s,cx,cy,n,q=74):
    b=cv2.resize(a,(int(w*s),int(h*s)),interpolation=cv2.INTER_AREA);bh,bw=b.shape[:2];x0=int(cx-1175*s);y0=int(cy-775*s)
    M=np.float32([[1,0,x0],[0,1,y0]]);R=cv2.warpAffine(b,M,(W,H),borderMode=cv2.BORDER_REFLECT_101)
    yy,xx=np.mgrid[0:H,0:W].astype(np.float32);d=np.maximum(np.maximum(x0-xx,xx-(x0+bw)),np.maximum(y0-yy,yy-(y0+bh)));dd=np.hypot((xx-cx)/s,(yy-cy)/s)
    k=np.clip(1-(dd-560)/900,0,1)**1.3;bg=np.array([15,15,17],np.float32);R=bg+(R-bg)*(np.where(dd<620,1,np.clip(k,0,1))*np.where(dd<600,1,np.clip(-d/(230*s),0,1)))[...,None]
    i=Image.fromarray(np.clip(R,0,255).astype('uint8'));i.save(O+n+'.webp',quality=q,method=5);print(n,i.size,'centre',cx/W,cy/H,'r',525*s/H)
pose(2300,1380,1.02,1560,700,'e-pain');pose(1000,1900,.86,500,660,'e-painm')
# CAFE CARAMEL
c=F('11385490')[:,::-1];cx,cy=1551.4,850
i=Image.fromarray(c.astype('uint8'));i.resize((1900,1267),Image.LANCZOS).save(O+'k-table.webp',quality=74,method=5)
W,H=1060,2290;ty=1290;M=np.float32([[1,0,W/2-cx],[0,1,ty-cy]]);m=etend(c,M,W,H,ty-cy,1600,(0,980));Image.fromarray(np.clip(m,0,255).astype('uint8')).resize((850,1836),Image.LANCZOS).save(O+'k-tablem.webp',quality=70,method=5)
r=384;s=c[int(cy-r):int(cy+r),int(cx-r):int(cx+r)];Image.fromarray(s.astype('uint8')).save(O+'k-mousse.webp',quality=86,method=5);print('mousse',s.shape)
# JJ : quatre feuilles
for k,(x,y0,y1) in enumerate([('23549101',1200,2588),('33349623',880,2380),('13851883',650,2150),('5335370',980,2480)],1):
    f=full(x);l=f.crop((0,y0,f.width,y1)).resize((1800,round(1800*(y1-y0)/f.width)),Image.LANCZOS);l.save(O+f'j-{k}.webp',quality=70,method=5)
    p=f.crop((0,int(f.height*.12),f.width,int(f.height*.98)));t=1500/p.height;p=p.resize((int(p.width*t),1500),Image.LANCZOS);W=min(p.width,900);x0={1:int((p.width-W)*.8),2:(p.width-W)//2,3:(p.width-W)//2,4:(p.width-W)//2}[k];p.crop((x0,0,x0+W,1500)).save(O+f'j-{k}-s.webp',quality=66,method=5);print(k,l.size,p.size)
# NADINE : corps du sac en niveaux de gris
n=cv2.cvtColor(F('11016036').astype('uint8'),cv2.COLOR_RGB2GRAY).astype(np.float32);b=B(n,160);n=n/b*118;n=np.clip((n-118)*1.12+118,0,255);Image.fromarray(n.astype('uint8')).resize((1900,1425),Image.LANCZOS).save(O+'n-sac.webp',quality=72,method=5)
# BAZAR
D=F('3339214');q=2.4;src=np.float32([[200*q,48*q],[1000*q-1,86*q],[1000*q-1,452*q],[200*q,338*q]]);W,H=2000,720;T=cv2.warpPerspective(D,cv2.getPerspectiveTransform(src,np.float32([[0,0],[W,0],[W,H],[0,H]])),(W,H),flags=cv2.INTER_CUBIC);T=np.clip(T*1.22,0,255);save(T,'b-cadran',76,1,1000)
for k,(x,bx) in enumerate([('34246707',(0,0,2400,1500)),('17732203',(0,1250,2400,2750)),('19295116',(0,60,2400,1560)),('40897605',(0,60,2400,1560)),('28805061',(0,500,2400,2000))],1):
    f=full(x).crop(bx).resize((1700,1062),Image.LANCZOS);f.save(O+f'b-{k}.webp',quality=68,method=5);f.crop((500,0,1200,1062)).save(O+f'b-{k}-s.webp',quality=62,method=5)
# BRH
f=full('29579393');f.crop((0,560,2000,1810)).save(O+'r-cou.webp',quality=76,method=5);f.crop((0,330,2000,3000)).crop((230,0,1770,2670)).resize((900,1560),Image.LANCZOS).save(O+'r-cou-s.webp',quality=70,method=5)
# CERCLE : table
f=F('12310576');Image.fromarray(f.astype('uint8')).resize((1900,1267),Image.LANCZOS).save(O+'c-table.webp',quality=74,method=5)
W,H=1240,2684;px,py=1500,765;m=etend(f,np.float32([[1,0,W/2-px],[0,1,1180-py]]),W,H,1180-py,1600,(0,900));Image.fromarray(np.clip(m,0,255).astype('uint8')).resize((900,1948),Image.LANCZOS).save(O+'c-tablem.webp',quality=70,method=5)
