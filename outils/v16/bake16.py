import cv2,numpy as np,sys
from PIL import Image,ImageDraw,ImageFont
from bake import *
cl=lambda a:np.clip(a,0,255)
def save(rgb,n,q=80): Image.fromarray(cl(rgb).astype('uint8')).save(O+n+'.webp',quality=q,method=5);print(n,rgb.shape)
def F(x,w=2400): return np.asarray(full(x,w)).astype(np.float32)
def M(x): return np.asarray(Image.open(f'raw/m-{x}.png')).astype(np.float32)
def ramp(l,K,g=1):
    K=np.array(K,np.float32);t=np.clip(l,0,1)**g*(len(K)-1);i=np.clip(t.astype(int),0,len(K)-2);f=(t-i)[...,None];return K[i]*(1-f)+K[i+1]*f
def tight(rgb,al,n,size,q=82):
    ys,xs=np.where(al>90);x0,x1,y0,y1=max(0,xs.min()-4),xs.max()+5,max(0,ys.min()-4),ys.max()+5
    p=Image.fromarray(np.dstack([cl(rgb),cl(al)]).astype('uint8')[y0:y1,x0:x1]);t=size/max(p.size);p=p.resize((int(p.width*t),int(p.height*t)),Image.LANCZOS);p.save(O+n+'.webp',quality=q,method=5);print(n,p.size)
def noren():
    W,H=560,940;ft=ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSerifCJK-Bold.ttc',360,index=0)
    for k,c in enumerate('ラーメン'):
        T=np.zeros((H,W),np.uint8);im=Image.fromarray(T);d=ImageDraw.Draw(im);b=d.textbbox((0,0),c,font=ft)
        if c=='ー': im=Image.new('L',(W,H));t=Image.new('L',(500,500));ImageDraw.Draw(t).text((250-(b[0]+b[2])/2,250-(b[1]+b[3])/2),c,font=ft,fill=255);im.paste(t.rotate(90),(30,220))
        else: d.text((W/2-(b[0]+b[2])/2,H/2-(b[1]+b[3])/2),c,font=ft,fill=255)
        t=cv2.GaussianBlur(np.asarray(im).astype(np.float32)/255,(0,0),1.2)
        x=np.arange(W)[None];y=np.arange(H)[:,None];wv=.5+.25*np.sin(x*2.1+noise(H,W,60)*3)+.25*np.sin(y*2.1+noise(H,W,50)*3);sl=cv2.resize(rng.random((H//9,W)).astype(np.float32),(W,H))*.5+cv2.resize(rng.random((H,W//12)).astype(np.float32),(W,H))*.5
        fold=0;yy=y/H
        for _ in range(4): fold=fold+rng.uniform(.4,1)*np.sin(x/W*6.28*rng.uniform(.6,2.3)+rng.uniform(0,6)+yy*rng.uniform(-1.2,1.2))
        fold=fold/3*(.25+.75*yy);sh=1+.34*fold
        ink=np.array([24,38,74.])[None,None]*(1+.5*(wv-.5)[...,None]+.55*(sl-.5)[...,None]);wh=np.array([236,230,214.])[None,None]*(1+.16*(wv-.5)[...,None]+.12*(sl-.5)[...,None])
        t2=np.clip(t*(1.02-.16*(sl>.62)),0,1)[...,None];r=ink*(1-t2)+wh*t2;r=r*sh[...,None]
        r[:46]*=.72;r[46:49]*=.5;r[-26:]*=.86;r[-28:-25]*=.6;e=np.minimum(x,W-1-x);r*=np.clip(.72+e/40,0,1)[...,None]
        al=np.full((H,W),255.);al[:,:3]=0;al[:,-3:]=0;sv(r,al,f'n-noren{k+1}',84)
def churros():
    im=full('36361401').crop((380,300,1600,1594));m=mask(im).astype(np.float32);a=np.asarray(im).astype(np.float32);pp=np.zeros(m.shape,'uint8');cv2.fillPoly(pp,[np.array([(92,848),(1150,790),(1110,1294),(352,1294)])],255);m2=np.maximum(np.where(np.arange(m.shape[0])[:,None]>870,0,m),cv2.GaussianBlur(pp,(0,0),1.5))
    a=a[::-1,::-1];m2=m2[::-1,::-1];h,w=m2.shape;l=L(a)/255;l=np.clip(l*1.15+.06,0,1);sm=cv2.GaussianBlur(l,(0,0),9);y=np.arange(h)[:,None]
    nx=noise(1,w,90,3)[0] if 0 else cv2.GaussianBlur(noise(8,w,120,4),(0,0),6)[4];ed=(.70+.10*(nx-.5))*h
    for _ in range(9):
        cx=rng.uniform(.08,.92)*w;ed=ed-rng.uniform(20,75)*np.exp(-((np.arange(w)-cx)/rng.uniform(14,24))**2)
    al=np.clip((y-ed[None])/5,0,1)*m2
    t=ed.min();
    ys,xs=np.where(m2>90);bx=(max(0,xs.min()-4),0,xs.max()+5,h)
    def out(r,al,n):
        p=Image.fromarray(np.dstack([cl(r),cl(al)]).astype('uint8')).crop(bx);p=p.resize((int(p.width*1200/p.height),1200),Image.LANCZOS);p.save(O+n+'.webp',quality=84,method=5);print(n,p.size)
    out(np.clip(a*1.12,0,255),m2,'k-churros')
    gy=cv2.Sobel(sm,cv2.CV_32F,1,0,ksize=5);sp=np.clip(gy*3,0,1)**1.5+np.clip((sm-.5)*3,0,1)*.4
    lipe=np.exp(-((y-ed[None]-7)/6)**2)
    for n,K in(('dulce',[(70,26,6),(150,72,18),(196,112,38),(226,156,80)]),('nutella',[(24,9,4),(66,30,14),(112,62,34),(168,112,74)])):
        r=ramp(np.clip(sm*1.5-.08,0,1),K);r=r+sp[...,None]*np.array([120,105,85])*.7+lipe[...,None]*40;out(r,al,'k-ch-'+n)
    p=F('8611766');p=p[300:1250,600:1800];l=L(p)/255;l=(l-l.min())/(l.max()-l.min());l=cv2.resize(cv2.GaussianBlur(l,(0,0),5),(2000,900));l=np.clip(l+np.clip((l-cv2.GaussianBlur(l,(0,0),40))*1.4,0,1),0,1)
    for n,K in(('dulce',[(84,32,6),(168,84,22),(214,132,52),(250,206,140)]),('nutella',[(26,10,5),(66,31,16),(100,54,32),(190,140,104)])): save(ramp(l,K),'p-'+n)
def thai():
    for n,x,c in(('padthai','11292523',(1200,900,690)),('curry','37279442',(1388,588,300)),('basilic','7968591',(658,632,322)),('wonton','37279450',(1274,908,402)),('legumes','37279450',(552,642,366))): cutsq(x,'k-th-'+n,circ=c,size=900)
    cutsq('8923092','k-th-riz',size=800)
def flor():
    cutsq('7936727','k-fl-toast',circ=(1200,2066,1185),size=1300);cutsq('8111641','k-fl-cafe',circ=(1178,1200,560),size=900)
    cutsq('39428172','k-fl1',size=700);cutsq('39319510','k-fl2',size=700);cutsq('29856912','k-fl3',size=700);cutsq('37526615','k-fl4',size=700)
    a=np.asarray(Image.open(O+'k-fl1.webp')).copy();h=cv2.cvtColor(a[...,:3],cv2.COLOR_RGB2HSV).astype(int);h[...,0]=(h[...,0]+24)%180;Image.fromarray(np.dstack([cv2.cvtColor(h.astype('uint8'),cv2.COLOR_HSV2RGB),a[...,3]])).save(O+'k-fl5.webp',quality=82)
def florea():
    a=base('15964006');h,w=a.shape[:2];H=full('15964006');t=int(H.height*w/H.width-h)//2;m=np.asarray(Image.open('raw/m-15964006.png').resize((w,int(H.height*w/H.width))))[t:t+h].astype(np.float32)
    hsv=cv2.cvtColor(a.astype('uint8'),cv2.COLOR_RGB2HSV).astype(np.float32);l=L(a)/255
    sm=cv2.GaussianBlur(a,(0,0),2.2);hs=cv2.cvtColor(cl(sm).astype('uint8'),cv2.COLOR_RGB2HSV).astype(np.float32);ls=L(sm)/255;gr=sm[...,1]-np.maximum(sm[...,0],sm[...,2])
    k=np.clip((ls-.2)/.1,0,1)*np.clip((7-gr)/6,0,1)*np.clip((120-hs[...,1])/40,0,1);reg=np.zeros((h,w),'uint8');cv2.fillPoly(reg,[(np.array([(0,.0),(1,0),(1,.62),(.86,.62),(.82,.83),(.7,.83),(.58,.70),(.5,.6),(.36,.54),(.27,.6),(.25,.68),(0,.68)])*np.array([w,h])).astype(np.int32)],255)
    b=((k*(reg>0))>.4).astype('uint8');b=cv2.morphologyEx(b,cv2.MORPH_OPEN,np.ones((9,9)));n,lb,st,_=cv2.connectedComponentsWithStats(b);b=np.isin(lb,[i for i in range(1,n) if st[i,4]>9000]).astype('uint8')
    inv=1-b;n,lb,st,_=cv2.connectedComponentsWithStats(inv);b=b|np.isin(lb,[i for i in range(1,n) if st[i,4]<6000]).astype('uint8');k=cv2.GaussianBlur(b.astype(np.float32)*255,(0,0),2.2);s=Image.fromarray(np.where(k[...,None]>127,np.array([255,0,255]),a).astype('uint8'));s.thumbnail((900,900));s.save('sh/flo.jpg')
    for n,K in(('blush',[(70,14,30),(206,96,120),(248,176,188),(255,236,236)]),('corail',[(70,10,6),(212,62,36),(250,128,92),(255,214,192)]),('bordeaux',[(18,2,8),(84,8,26),(150,24,48),(226,110,124)]),('soleil',[(96,46,4),(224,140,14),(252,198,54),(255,240,168)])): sv(ramp(np.clip((l-.16)/.8,0,1),K),k,'f-'+n)
def dog():
    a=F('7260936');m=M('7260936');h,w=m.shape;m[:,:int(.392*w)]=0;m[int(.40*h):int(.60*h),:int(.413*w)]=0;m=cv2.GaussianBlur(m,(0,0),1.2);tight(a,m,'k-husky',1500);
def lion():
    s=np.asarray(full('7479976').rotate(90,expand=True)).astype(np.float32);print('peau',s.shape);h,w=1333,2000;s=s[20:1120,1300:2950];s=cv2.resize(s,(w,h));s=cv2.GaussianBlur(s,(0,0),1)*.96
    a=cv2.resize(F('31574575'),(w,h));m=cv2.resize(M('31574575'),(w,h))/255
    x=np.arange(w)[None]/w;y=np.arange(h)[:,None]/h;m=m*np.clip((.97-x)/.16,0,1)*np.clip((1.0-y)/.2+ (noise(h,w,160)-.5)*1.2,0,1)
    l=L(a)/255;l=np.clip((l-.05)/.85,0,1);g1=cv2.GaussianBlur(l,(0,0),1.6);g2=cv2.GaussianBlur(l,(0,0),4.2);d=g1-g2*.985;ln=np.clip((-d-.012)*34,0,1);ln=cv2.GaussianBlur(ln,(0,0),.9)*m
    ed=cv2.GaussianBlur(cv2.Canny((m*255).astype('uint8'),60,160).astype(np.float32)/255,(0,0),1.6)*2.2;ln=np.clip(ln+ed*(m>.05)*.7,0,1)
    st=s*(1-ln[...,None]*.86)+np.array([70,44,140])*ln[...,None]*.86;gr=(noise(h,w,3,2)-.5)*.12
    def ink(v): return s*(1-(1-v)[...,None])+np.array([24,24,30])*(1-v)[...,None]
    blk=1-np.clip((.42-l+gr)/.2,0,1)*m*.93;blk=np.minimum(blk,1-ln*.35)
    fin=1-(1-np.clip(l*1.1+gr*.5,0,1)**.85)*m*.95
    f=ink(fin);hi=np.clip((l-.82)/.15,0,1)*m;f=f*(1-hi[...,None]*.35)+np.array([250,244,238])*hi[...,None]*.35
    for n,r in(('l-peau',s),('l-lignes',st),('l-noirs',ink(blk)),('l-fini',f)): save(r,n)
def flash():
    a=base('5327473');h,w=a.shape[:2];m=np.asarray(Image.open('raw/m-5327473.png').resize((w,h)));l=a*1.28;save(np.dstack([l]),'v-bras',82);Image.fromarray(np.dstack([np.zeros((h,w,3),'uint8'),m])).resize((w//2,h//2)).save(O+'v-bras-m.webp',quality=70)
    def kuw(p,r=5):
        p=p.astype(np.float32);k=2*r+1;out=None;bv=None;g=L(p)
        for ox,oy in((0,0),(r,0),(0,r),(r,r)):
            K=np.zeros((k,k),np.float32);K[oy:oy+r+1,ox:ox+r+1]=1/(r+1)**2;mu=cv2.filter2D(p,-1,K);v=cv2.filter2D(g*g,-1,K)-cv2.filter2D(g,-1,K)**2
            if out is None: out,bv=mu,v
            else: z=v<bv;out=np.where(z[...,None],mu,out);bv=np.where(z,v,bv)
        return out
    def fl(x,n,crop=None,box=None,size=900):
        im=full(x);a=np.asarray(im).astype(np.float32);m=M(x)
        if box: 
            b=np.zeros_like(m);b[box[1]:box[3],box[0]:box[2]]=1;m=m*b
        bi=(m>130).astype('uint8');k,lb,st,_=cv2.connectedComponentsWithStats(bi);c=1+st[1:,4].argmax();m=np.where(cv2.dilate((lb==c).astype('uint8'),np.ones((5,5)))>0,m,0)
        X,Y,W,H=st[c][:4];X=max(0,X-20);Y=max(0,Y-20);a=a[Y:Y+H+40,X:X+W+40];m=m[Y:Y+H+40,X:X+W+40];t=size/max(a.shape[:2]);a=cv2.resize(a,None,fx=t,fy=t,interpolation=cv2.INTER_AREA);m=cv2.resize(m,(a.shape[1],a.shape[0]))
        q=kuw(kuw(a,6),4);hsv=cv2.cvtColor(cl(q).astype('uint8'),cv2.COLOR_RGB2HSV).astype(np.float32);hsv[...,1]=np.clip(hsv[...,1]*1.25,0,255);V=hsv[...,2]/255;V=(np.floor(V*5)+.5+np.clip(((V*5)%1-.5)*4,-.5,.5))/5;hsv[...,2]=np.clip(V*1.25,0,1)*255;q=cv2.cvtColor(hsv.astype('uint8'),cv2.COLOR_HSV2RGB).astype(np.float32)
        g=cv2.GaussianBlur(L(q)/255,(0,0),1.2);d=g-cv2.GaussianBlur(g,(0,0),3.4);ln=np.clip((-d-.02)*22,0,1);mb=(m>120).astype('uint8');ou=cv2.dilate(mb,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(9,9)))-cv2.erode(mb,np.ones((3,3)));ln=np.maximum(cv2.GaussianBlur(ln,(0,0),.7),cv2.GaussianBlur(ou.astype(np.float32),(0,0),1))
        q=q*(1-ln[...,None])+np.array([18,14,20])*ln[...,None];al=np.maximum(m,cv2.GaussianBlur((ou*255).astype(np.float32),(0,0),1));sv(q,al,n,84)
    fl('10959293','t-papillon');fl('39428172','t-dahlia');fl('17877846','t-cobra',box=(500,800,1700,2230));fl('30174893','t-oiseau');fl('31574575','t-lion',box=(0,0,1900,1600))
def troy():
    for k,n in((0,1),(4,2),(10,3),(12,4)):
        im=Image.open(f'raw/tro{k}.png');a=np.asarray(im).copy()
        if k==0: H,W=a.shape[:2];a[int(.655*H):int(.83*H),int(.355*W):int(.47*W),3]=0
        im=Image.fromarray(a);t=1000/im.height;im=im.resize((int(im.width*t),1000),Image.LANCZOS);im.save(O+f'k-tro{n}.webp',quality=82,method=5);print(k,im.size)
def van():
    a=F('6718857');m=M('6718857');n,lb,st,ce=cv2.connectedComponentsWithStats((m>150).astype('uint8'));k=0
    for i in np.argsort(-st[1:,4])+1:
        if st[i,4]<20000 or k>5: continue
        k+=1;X,Y,W,H,_=st[i];print(k,W,H);mm=np.where(cv2.dilate((lb==i).astype('uint8'),np.ones((9,9)))>0,m,0);tight(a*1.04,mm,f'k-cup{k}',260)
    cutsq('34636798','k-cup7',(.55,.47),size=260)
def bakl():
    a=F('37315389');h,w=a.shape[:2];r=a[int(.55*h):int(.95*h),:int(.6*w)];hsv=cv2.cvtColor(cl(r).astype('uint8'),cv2.COLOR_RGB2HSV).astype(np.float32);al=np.clip((hsv[...,1]-95)*4,0,255);al=np.where((hsv[...,0]>22)&(hsv[...,0]<48),al,0).astype(np.float32)
    n,lb,st,_=cv2.connectedComponentsWithStats((al>120).astype('uint8'));I=[i for i in range(1,n) if 14<max(st[i,2:4])<46 and st[i,4]>90];print('miettes',len(I));I=[i for i in I if hsv[...,0][lb==i].mean()>29.5];print(len(I));rng.shuffle(I);A=Image.new('RGBA',(8*48,5*48))
    for k,i in enumerate(I[:40]):
        X,Y,W,H,_=st[i];X0=max(0,X-3);Y0=max(0,Y-3);s=(slice(Y0,Y+H+3),slice(X0,X+W+3));mm=np.where(cv2.dilate((lb==i).astype('uint8'),np.ones((3,3)))[s]>0,al[s],0);p=Image.fromarray(np.dstack([r[s],mm]).astype('uint8'));A.paste(p,(k%8*48+24-p.width//2,k//8*48+24-p.height//2))
    A.save(O+'m-miettes.webp',quality=90);A.resize((1152,720)).save('sh/mie.png')
def cand():
    a=F('2563040');h,w=a.shape[:2];r=a[:,int(.66*w):int(.92*w)];x=np.arange(r.shape[1])/r.shape[1];y=np.arange(h)/h;e=np.clip(np.minimum(x,1-x)/.12,0,1)[None,:,None]*np.clip(np.minimum(y/.04,(1-y)/.02),0,1)[:,None,None];r=np.clip(r-10,0,255)*1.04*e;p=Image.fromarray(cl(r).astype('uint8'));p=p.resize((int(p.width*1000/p.height),1000));p.save(O+'c-bougie.webp',quality=84);print(p.size)
def pan():
    a=base('30410456');h,w=a.shape[:2];H=full('30410456');m=mask(Image.fromarray(a.astype('uint8'))).astype(np.float32);hh=int(H.height*w/H.width);t=(hh-h)//2;print(h,w,hh)
    reg=np.zeros((h,w),'uint8')
    for cx,cy,rx,ry,an in((150,140,68,43,15),(76,192,62,50,0),(300,182,68,51,0),(232,253,74,55,15),(146,305,87,52,8),(338,392,76,72,0),(20,257,36,50,0),(382,285,34,42,0),(395,170,14,40,0)): cv2.ellipse(reg,(int(cx/392*w),int(cy/490*hh-t)),(int(rx*w/392),int(ry*w/392)),an,0,360,255,-1)
    hsv=cv2.cvtColor(a.astype('uint8'),cv2.COLOR_RGB2HSV).astype(np.float32);l=L(a)/255;br=cv2.GaussianBlur(l,(0,0),3);k=np.clip((br-.33)/.1,0,1)*(reg>0);k=cv2.morphologyEx((k*255).astype('uint8'),cv2.MORPH_CLOSE,np.ones((25,25)));k=cv2.GaussianBlur(k,(0,0),3);s=Image.fromarray(np.where(k[...,None]>120,np.array([255,0,255]),a).astype('uint8'));s.thumbnail((800,800));s.save('sh/pan.jpg')
    sm=cv2.bilateralFilter(a.astype('uint8'),15,60,15).astype(np.float32);l=L(sm)/255;g=cv2.GaussianBlur(l,(0,0),8)*.75+l*.25;sv(ramp(np.clip((g-.12)/.66,0,1),[(96,74,52),(182,154,118),(232,212,176),(252,242,220)]),k,'o-cru')
def bond():
    a=base('19288684');h,w=a.shape[:2];P=np.array([(118,246),(128,236),(146,216),(185,190),(224,165),(233,170)],float)/np.array([490,339])*np.array([w,h]);k=np.zeros((h,w),'uint8');cv2.polylines(k,[P.astype(np.int32)],False,255,int(.0085*w),cv2.LINE_AA)
    d=L(a)-cv2.GaussianBlur(L(a),(0,0),14);hsv=cv2.cvtColor(a.astype('uint8'),cv2.COLOR_RGB2HSV).astype(np.float32);k=cv2.GaussianBlur(k,(0,0),4).astype(np.float32);r=a*1.12+np.clip(d,0,80)[...,None]*np.array([2.4,2.0,1.1]);sv(r,k,'b-or',90)
def gem():
    im=full('8068653').rotate(90,expand=True);im=im.resize((2400,1600)) if im.width/im.height>1.4 else im;im.crop((0,0,im.width,min(im.height,int(im.width*.64)))).resize((2200,1408)).save(O+'g-geode.webp',quality=80);im.resize((900,576)).save(O+'g-geode-s.webp',quality=76)
def cups():
    cutsq('34041969','k-fe-cafe',circ=(1632,570,520),size=700);cutsq('34041969','k-fe-oeufs',circ=(1216,1942,922),size=900);cutsq('35395714','k-fe-the',circ=(945,780,540),size=700);cutsq('35395714','k-fe-conf',circ=(952,2064,706),size=900);cutsq('36340982','k-fe-tarte',size=900);cutsq('19917470','k-fe-croissant',circ=(1500,1925,890),size=900);cutsq('7655878','k-fe-bol',circ=(1192,826,452),size=700)
def pneu():
    a=base('22880409');h,w=a.shape[:2];S=w/490;cx,cy,R0,R=325*S,164.5*S,49*S,77.5*S;gy=225.5*S*1.0;d=(R-(gy-cy))+1;print(h,w,'lift',d/h,'g',1-gy/h,'cy',1-cy/h,'cx',cx/w)
    X,Y=np.meshgrid(np.arange(w,dtype=np.float32),np.arange(h,dtype=np.float32));u=X/w
    ss=lambda a0,b0,x:(lambda t:t*t*(3-2*t))(np.clip((x-a0)/(b0-a0),0,1))
    D=d*ss(.20,.40,u);sy=np.where(Y>gy,Y,np.where(Y>cy-D,gy-(gy-Y)*(gy-cy)/(gy-cy+D),Y+D)).astype(np.float32)
    b=cv2.remap(a,X,sy,cv2.INTER_LINEAR)
    ny=cy-d;r=np.hypot(X-cx,Y-ny);ph=np.degrees(np.arctan2(X-cx,Y-ny));ap=np.abs(ph)
    def samp(sg):
        q=np.where(ap<78,78+(78-ap)*.42,ap)*sg;q=np.radians(q);return cv2.remap(a,(cx+np.sin(q)*r).astype(np.float32),(cy+np.cos(q)*r).astype(np.float32),cv2.INTER_LINEAR)
    k=ss(-9,9,ph)[...,None];ring=samp(1)*k+samp(-1)*(1-k)
    sh=1-.34*ss(60,0,ap)*ss(R0,R,r);ring=ring*sh[...,None]
    mr=ss(R0-3*S,R0+1*S,r)*(1-ss(R-1.2*S,R+.6*S,r))*(1-ss(74,84,ap));rim=(1-ss(R0-3*S,R0+1*S,r));disc=cv2.remap(a,X,(Y+d).astype(np.float32),cv2.INTER_LINEAR)
    # fond sous l auto derriere le pneu : route sombre
    cl_=lambda x0,x1:cv2.GaussianBlur(b[:,int(x0):int(x1)].mean(1),(1,0),0) if 0 else b[:,int(x0):int(x1)].mean(1)
    cR=cl_(cx+92*S,cx+112*S);cL=cl_(cx-112*S,cx-92*S);yb=int(ny+44*S);cR[:yb]=cR[yb:yb+6].mean(0)*.6;cL[:yb]=cL[yb:yb+6].mean(0)*.6
    t=ss(-40*S,40*S,X-cx)[...,None];bg2=(cL[:,None]*(1-t)+cR[:,None]*t)*(.55+.12*noise(h,w,14,3)[...,None]*1.2)
    lk=ss(ny+2*S,ny+14*S,Y)*(1-ss(77*S,81*S,np.abs(X-cx)))*(r>R-1.5*S)*(Y<gy+1.5*S);lk=cv2.GaussianBlur(lk.astype(np.float32),(0,0),1.2)*(r>R-1.5*S)
    b=b*(1-lk[...,None])+bg2*lk[...,None];b=b*(1-rim[...,None])+disc*rim[...,None];b=b*(1-mr[...,None])+ring*mr[...,None]
    e=np.exp(-((X-cx)/(46*S))**2-((Y-gy-1.5*S)/(5*S))**2);b*=1-.72*e[...,None]
    save(b,'p-gonfle',80);im=Image.fromarray(cl(b).astype('uint8'));im.resize((900,900*h//w)).save(O+'p-gonfle-s.webp',quality=74);im.crop((int(.42*w),int(.1*h),w,int(.85*h))).resize((1100,1100*int(.75*h)//int(.58*w))).save('sh/pneu.jpg')
if __name__=='__main__':
    import traceback
    for f in (sys.argv[1:] or 'noren churros thai flor florea dog lion flash troy van bakl cand pan bond gem cups'.split()):
        try: globals()[f]()
        except Exception: traceback.print_exc();print('!!',f)
