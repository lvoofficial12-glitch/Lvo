import sys,json
from bake import *
from PIL import ImageFilter,ImageDraw
from scipy import ndimage as nd
def save(a,n,q=78): Image.fromarray(np.clip(a,0,255).astype('uint8')).save(O+n+'.webp',quality=q,method=5);print(n,a.shape)
def F(x,w=None,h=None):
    i=full(x)
    if w: i=i.resize((w,h or round(i.height*w/i.width)),Image.LANCZOS)
    return np.asarray(i).astype(np.float32)
def small(n,w=900):
    i=Image.open(O+n+'.webp');i.resize((w,round(i.height*w/i.width)),Image.LANCZOS).save(O+n+'-s.webp',quality=74,method=5)
B=lambda m,s:cv2.GaussianBlur(m,(0,0),s)
def nord():
    a=np.rot90(F('30037103')).copy();a=cv2.resize(a,(2000,1333),interpolation=cv2.INTER_AREA);l=L(a);a=a*(.82+.36*noise(1333,2000,500,3)[...,None]);g=noise(1333,2000,8,3);a*=(.93+.14*g[...,None]);save(a,'n-cuir',80);small('n-cuir')
    def sh(k):
        m=Image.new('L',(4000,2666),0);d=ImageDraw.Draw(m);X,Y=2*1000,2*560
        if k=='portefeuille': d.rounded_rectangle((X-760,Y-440,X+760,Y+440),70,fill=255);d.pieslice((X-90,Y+350,X+90,Y+530),180,360,fill=0)
        if k=='ceinture': d.rounded_rectangle((420,Y-120,3300,Y+120),20,fill=255);d.polygon([(3280,Y-120),(3440,Y-90),(3560,Y),(3440,Y+90),(3280,Y+120)],fill=255)
        if k=='portecartes': d.rounded_rectangle((X-520,Y-400,X+520,Y+400),60,fill=255);d.ellipse((X-170,Y-560,X+170,Y-240),fill=0)
        if k=='ceinture':
            for q in range(5): d.ellipse((2560+q*150-19,Y-19,2560+q*150+19,Y+19),fill=0)
        return np.asarray(m.resize((2000,1333),Image.LANCZOS)).astype(np.float32)
    for k in('portefeuille','ceinture','portecartes'):
        m=sh(k);d=cv2.distanceTransform((m>127).astype('uint8'),cv2.DIST_L2,5)
        gy,gx=np.gradient(B(m,2.2));ed=np.clip(-(gx+gy)*.9,-60,60)*(d<9);bur=np.clip(1-d/5,0,1)[...,None]
        p=a*(1.04)+ed[...,None]*.8;p=p*(1-bur*.45)
        # couture sellier
        cs,_=cv2.findContours(((d>17)).astype('uint8'),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);c=max(cs,key=cv2.contourArea)[:,0,:].astype(np.float32);s=np.cumsum(np.r_[0,np.hypot(*np.diff(c,axis=0).T)]);f=np.zeros((1333,2000),'uint8');fh=f.copy();st=13;N=int(s[-1]//st);P=[(np.interp(i*st,s,c[:,0]),np.interp(i*st,s,c[:,1])) for i in range(N)]
        for i in range(N-1):
            (x0,y0),(x1,y1)=P[i],P[i+1];ax,ay=x0+(x1-x0)*.16,y0+(y1-y0)*.16;bx,by=x0+(x1-x0)*.84,y0+(y1-y0)*.84;cv2.line(f,(int(ax*16),int(ay*16)),(int(bx*16),int(by*16)),255,4,cv2.LINE_AA,4);cv2.circle(fh,(int(x0*16),int(y0*16)),int(1.6*16),255,-1,cv2.LINE_AA,4)
        p=p*(1-B(np.roll(f,2,0).astype(np.float32),1.6)[...,None]/255*.6);p=p*(1-fh[...,None]/255*.75)
        t=f[...,None]/255.;hi=np.clip(B(np.roll(f,-1,0).astype(np.float32),.8)-B(np.roll(f,1,0).astype(np.float32),.8),0,255)[...,None]/255
        p=p*(1-t)+(np.array([232,214,182])*(.86+.3*hi))*t
        ys,xs=np.where(m>20);x0,x1,y0,y1=xs.min()-4,xs.max()+5,ys.min()-4,ys.max()+5;sv(p[y0:y1,x0:x1],m[y0:y1,x0:x1],'n-p-'+k,86);print(k,x0/2000,y0/1333,(x1-x0)/2000,(y1-y0)/1333)
        w=F('6239865',2000)[:1333]*.42;sd=np.zeros_like(m);mm=m/255
        for o in range(1,30): sd+=np.roll(np.roll(1-mm,o,0),o//2,1)*(1-o/30)
        w=w*(1-np.clip(sd/9,0,1)[...,None]*.85);sv(w[y0:y1,x0:x1],m[y0:y1,x0:x1],'n-t-'+k,80)
def yaad():
    a=F('35003787',1500);save(a[:2090],'y-robe',80);small('y-robe')
def holy():
    a=F('32525093',1500);h,w=a.shape[:2];hsv=cv2.cvtColor(a.astype('uint8'),cv2.COLOR_RGB2HSV);H,S,V=[hsv[...,i].astype(np.float32) for i in range(3)]
    m=((H<16)&(S>75)&(S<175)&(V>62)&(V<235)).astype('uint8');r=np.zeros((h,w),'uint8')
    for cx,cy,rx,ry in((.235,.53,.095,.085),(.39,.60,.10,.085),(.59,.61,.11,.10),(.775,.52,.095,.085),(.52,.33,.09,.055),(.36,.385,.08,.05),(.69,.42,.07,.07)): cv2.ellipse(r,(int(cx*w),int(cy*h)),(int(rx*w),int(ry*h)),0,0,360,255,-1)
    b=np.zeros((h,w),'uint8');cv2.ellipse(b,(int(.475*w),int(.42*h)),(int(.175*w),int(.075*h)),-8,0,360,255,-1);m=m*(r>0)*(b==0)
    m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((5,5)));m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((23,23)));k,lb,st,_=cv2.connectedComponentsWithStats(m)
    for i in range(1,k):
        if st[i,4]<4000: m[lb==i]=0
    k,lb,st,_=cv2.connectedComponentsWithStats(m);z=np.zeros_like(m)
    for i in range(1,k):
        if st[i,4]<3000: continue
        cs,_=cv2.findContours((lb==i).astype('uint8'),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_SIMPLE);cv2.fillPoly(z,[cv2.convexHull(cs[0])],1)
    m=z*(b==0)*(~((H>30)&(H<90)&(S>60))).astype('uint8')*(~(((H<8)|(H>172))&(S>175))).astype('uint8')
    m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((9,9)))
    m=B(m.astype(np.float32)*255,2.5);save(a,'h-base',80);small('h-base');sv(np.zeros_like(a),m,'h-masque',60);save(a*(.35+.65*(m/255)[...,None]),'zz-h')
def oven():
    a=F('15357883',2400);R,G,Bb=a[...,0],a[...,1],a[...,2];mn=np.minimum(G,Bb);al=np.clip((mn-62)*3.2,0,255);b=(al>140).astype('uint8');b=cv2.morphologyEx(b,cv2.MORPH_CLOSE,cv2.getStructuringElement(2,(41,41)));b=nd.binary_fill_holes(b).astype('uint8');k,lb,st,_=cv2.connectedComponentsWithStats(b);n=0
    I=sorted([i for i in range(1,k) if st[i,4]>6000],key=lambda i:-st[i,4])
    for i in I:
        x,y,w,h,A=st[i]
        if x<4 or y<4 or x+w>2396 or y+h>a.shape[0]-4 or A>60000: continue
        x-=6;y-=6;w+=12;h+=12;p=a[y:y+h,x:x+w].copy();m=(lb[y:y+h,x:x+w]==i).astype(np.float32);m=np.clip(B(cv2.erode(m,np.ones((5,5))),1.3)*255,0,255)
        l=L(p);ex=np.clip(p[...,0]-np.maximum(p[...,1],p[...,2])-28,0,255);p[...,0]-=ex*.9;p[...,0]=np.clip(p[...,0],0,255)
        n+=1
        if n>9: break
        s=230/max(w,h);z=(int(w*s),int(h*s));sv(p,m,f'o-m{n}',82,z)
        t=np.clip(l/255*1.05,0,1);bl=B(t,9);K=np.array([[34,12,3],[122,52,10],[206,112,26],[246,176,70],[255,232,176]],np.float32);cv=noise(h,w,60,3);u=np.clip((bl*.55+t*.35+(t-bl)*1.6)-.12*cv+.02,0,.999)*4;j=u.astype(int);f=(u-j)[...,None];c=K[j]*(1-f)+K[np.minimum(j+1,4)]*f;sp=np.clip((t-bl)*6-.35,0,1)[...,None];c=c+sp*90;sv(c,m,f'o-c{n}',84,z)
    print('pop',n)
def scob():
    a=F('19106394',2000);h,w=a.shape[:2];X=lambda v:int(v*w);Y=lambda v:int(v*h)
    e=a.copy();x0,x1=X(.352),X(.475)
    for y in range(h):
        l_=a[y,x0-26:x0-4].mean(0);r_=a[y,x1+4:x1+26].mean(0);t=np.linspace(0,1,x1-x0)[:,None];e[y,x0:x1]=l_*(1-t)+r_*t
    mi=a[:, [min(w-1,int(.985*w)-x) for x in range(x0-30,x1+30)]];al=np.zeros((h,x1-x0+60,1),np.float32);al[Y(.24):Y(.50)]=1;al=B(al[...,0],9);al[:,:30]*=np.linspace(0,1,30);al[:,-30:]*=np.linspace(1,0,30);al=al[...,None];e[:,x0-30:x1+30]=e[:,x0-30:x1+30]*(1-al)+mi*al
    0 and e[Y(.20):Y(.42),x0:x1].__iadd__( (a[Y(.20):Y(.42),X(.60):X(.60)+(x1-x0)]-B(a[Y(.20):Y(.42),X(.60):X(.60)+(x1-x0)],30))*1.0)
    src=e[Y(.44):Y(.62)];dst=cv2.resize(src,(w,h-Y(.44)),interpolation=cv2.INTER_CUBIC);e[Y(.44):]=dst;e+=rng.normal(0,1.6,e.shape[:2])[...,None]
    bl=B(e,2);sm=np.zeros((h,w),np.float32);sm[Y(.50):,X(.35):X(.48)]=1;sm=B(sm,14)[...,None];e=e*(1-sm)+bl*sm;save(e,'s-vide',82);small('s-vide')
    # filet verse
    d=np.abs(a-e).max(2);m=np.zeros((h,w),np.float32);m[:Y(.76),x0:x1]=1;m=B(m,6)*np.clip((B(a[...,0]-a[...,2],2)-4)*13,0,255);m[Y(.64):]*=np.clip(1-(np.arange(h-Y(.64))/ (h*.08)),0,1)[:,None];q=m[:, x0-20:x1+20];sv(a[:,x0-20:x1+20],q,'s-filet',84);print('filet',(x0-20)/w,(x1-x0+40)/w)
    # liquide : de la mousse au bas, prolonge
    y0=Y(.635);b=a[y0:].copy();fs=b[Y(.985)-y0:Y(.995)-y0].mean(0);ext=np.repeat(fs[None],Y(.62),0)*(1-np.linspace(0,.35,Y(.62))[:,None,None]);liq=np.vstack([b,ext]);H=liq.shape[0];nn=noise(H,w,18,2)
    m=np.full((H,w),255.,np.float32);yy=np.arange(H)[:,None];xx=np.arange(w)[None]/w
    top=(.655-.635)*h+ .055*h*(1-np.sqrt(np.clip(1-((xx-.49)/.27)**2,0,1)))*1.0;m*=np.clip((yy-top)/6,0,1)
    for _ in range(26):
        bx,by,r=rng.random()*w*.5+w*.24,rng.random()*(H-600)+500,rng.random()*3+1.5;cv2.circle(liq,(int(bx),int(by)),int(r),(250,206,140),1,cv2.LINE_AA)
    sv(liq,m,'s-liquide',82);print('liq h',H/h)
    # interieur du verre
    g=Image.new('L',(w,h),0);dr=ImageDraw.Draw(g);P=[(.226,.335),(.222,.45),(.222,.60),(.226,.75),(.236,.90),(.246,1.0),(.746,1.0),(.757,.90),(.765,.75),(.768,.60),(.767,.45),(.763,.335)];dr.polygon([(x*w,y*h) for x,y in P],fill=255);sv(np.zeros_like(a),B(np.asarray(g).astype(np.float32),2),'s-verre',60)
def ball():
    im=full('4046701');m=mask(im);a=np.asarray(im).astype(np.float32);ys,xs=np.where(m>120);x0,x1,y0,y1=xs.min()-4,xs.max()+5,ys.min()-4,ys.max()+5;a=a[y0:y1,x0:x1][::-1];m=m[y0:y1,x0:x1][::-1].astype(np.float32);m=np.clip((B(cv2.erode((m>128).astype('uint8')*255,np.ones((15,15))).astype(np.float32),2.5)-60)*1.6,0,255)
    v=a.max(2)/255;s=1-a.min(2)/np.maximum(a.max(2),1);sp=np.clip((1-s)*1.5-.28,0,1);v=np.clip((v-.35)/.6,0,1);print('v',np.percentile(v[m>200],[5,50,95]),np.percentile(s[m>200],[5,50,95]))
    yy=np.linspace(0,1,a.shape[0])[:,None];xx=np.linspace(0,1,a.shape[1])[None];z=(420*a.shape[1]//a.shape[0],420)
    sd=np.clip(1.08-.55*((xx-.38)**2+(yy-.34)**2)*1.6,.45,1.08)
    for n,c,ch in(('rose',(238,158,170),0),('corail',(232,104,84),0),('creme',(246,234,214),0),('bordeaux',(112,18,38),0),('or',(206,160,84),1),('bleu',(150,188,214),0),('marine',(28,48,92),0),('argent',(196,200,208),1),('menthe',(166,212,190),0),('mauve',(186,162,214),0),('sauge',(140,156,124),0),('jaune',(250,206,92),0)):
        k=(.55+.5*v)*sd;p=np.array(c)*k[...,None]
        if ch: w_=.5+.5*np.sin((xx*3.1+yy*7+v*3.5));p=p*(.62+.62*w_[...,None])
        p=p+sp[...,None]*np.array([255,255,255])*(.85);sv(p,m,'b-'+n+'2',84,z)
def maca():
    a=F('30410961');h,w=a.shape[:2];x0,x1,y0,y1=int(.345*w),int(.62*w),int(.455*h),int(.578*h);a=a[y0:y1,x0:x1];d=255-a.min(2);b=((d>26)&((a[...,2]-a[...,0]>30)|(np.arange(a.shape[0])[:,None]<a.shape[0]*.70))).astype('uint8');b=cv2.morphologyEx(b,cv2.MORPH_CLOSE,np.ones((9,9)));k,lb,st,_=cv2.connectedComponentsWithStats(b);i=1+st[1:,4].argmax();m=nd.binary_fill_holes(lb==i).astype('uint8')
    print('mac',a.shape,st[i]);m=cv2.morphologyEx(m,cv2.MORPH_OPEN,cv2.getStructuringElement(2,(41,41)));m=B(cv2.erode(B(m*255.,5),np.ones((3,3))),0.1);m=np.clip((m-120)*3,0,255);hs=cv2.cvtColor(a.astype('uint8'),cv2.COLOR_RGB2HSV).astype(np.float32);yb=np.linspace(0,1,a.shape[0])[:,None]*a.shape[0]/(ys_:=np.where(m>100)[0]).max();bd=np.clip((.13-np.abs(yb-.555))*16,0,1);st_=1-bd[...,None]*(1-np.clip((hs[...,1]-70)/60,0,1)[...,None]);a=a*st_+(1-st_)*(L(a)[...,None]*np.array([1.06,1.0,.9]));l=L(a)/255;lm=np.percentile(l[m>200],60);ys,xs=np.where(m>100);R=np.s_[ys.min()-3:ys.max()+4,xs.min()-3:xs.max()+4]
    for n,c in (('rose',(240,150,172)),('pistache',(168,196,112)),('citron',(248,214,92)),('lavande',(182,156,214)),('framboise',(206,44,84)),('chocolat',(112,66,42)),('vanille',(246,228,190)),('ciel',(132,190,224))):
        k=(l/lm)[...,None];p=np.array(c)*np.clip(k,0,1.5)**1.15+np.clip(k-1.15,0,1)*120;sv((p*st_+a*(1-st_))[R],m[R],'m-'+n,84,(440,int(440*(ys.max()-ys.min()+7)/(xs.max()-xs.min()+7))))
def tart():
    a=F('38920688',2000);h,w=a.shape[:2];g=Image.new('L',(w,h),0);P=[(.318,.355),(.60,.125),(.70,.17),(.81,.32),(.825,.36),(.81,.56),(.77,.578),(.35,.565),(.328,.45)];ImageDraw.Draw(g).polygon([(x*w,y*h) for x,y in P],fill=255);m=np.asarray(g).astype(np.float32);mm=mask(Image.fromarray(a.astype('uint8')));save(a,'t-part',82);small('t-part')
    f=a[int(.44*h):int(.54*h),int(.36*w):int(.74*w)];t=cv2.resize(f,(900,520),interpolation=cv2.INTER_CUBIC);n=noise(520,900,26,4);n2=noise(520,900,120,3);gy,gx=np.gradient(B(n,1.2));c=np.array([244,222,176])*(.84+.22*n2[...,None])+ (gx+gy)[...,None]*190;save(np.vstack([c]),'t-creme',80)
    sv(np.zeros_like(a),B(m,1.5),'t-masque',60);save(a*(.4+.6*(m/255)[...,None]),'zz-t')
def para():
    im=full('955137');a=np.asarray(im).astype(np.float32);h,w=a.shape[:2];x0,x1,y0,y1=int(.70*w),int(.772*w),int(.06*h),int(.935*h);r=a[y0:y1,x0:x1];bg=np.median(np.concatenate([r[:,:18],r[:,-18:]],1),1)[:,None];d=np.abs(r-bg).max(2);m=np.clip((d-26)*7,0,255);b=cv2.morphologyEx((m>120).astype('uint8'),cv2.MORPH_CLOSE,np.ones((9,5)));k,lb,st,ce=cv2.connectedComponentsWithStats(b);print('bag',st[1:][st[1:,4]>2000],r.shape)
    sv(r,cv2.erode(B(b*255.,1.2),np.ones((2,2))),'zz-b')
    c=a.copy();q=int(.66*w);t=np.linspace(0,1,int(.80*w)-q)[None,:,None];lf=B(a[:,q-40:q-10].mean(1,keepdims=True),20);rt=B(a[:,int(.80*w)+10:int(.80*w)+40].mean(1,keepdims=True),20);fill=lf*(1-t)+rt*t+rng.normal(0,1.8,(h,t.shape[1],1));al=np.ones((h,t.shape[1],1));al[:,:30,0]=np.linspace(0,1,30);al[:,-30:,0]=np.linspace(1,0,30);c[:,q:int(.80*w)]=c[:,q:int(.80*w)]*(1-al)+fill*al;c=cv2.resize(c,(2000,round(h*2000/w)),interpolation=cv2.INTER_AREA);save(c,'p-table',82);small('p-table')
    im=full('33670191');a=np.asarray(im).astype(np.float32);h,w=a.shape[:2]
    for n,(cx,cy,rw,rh) in enumerate(((.395,.32,.09,.105),(.655,.325,.12,.105),(.775,.505,.13,.075),(.25,.47,.13,.075))):
        x0,x1,y0,y1=[int(v) for v in((cx-rw)*w,(cx+rw)*w,(cy-rh)*h,(cy+rh)*h)];r=a[y0:y1,x0:x1];hs=cv2.cvtColor(r.astype('uint8'),cv2.COLOR_RGB2HSV);gc=np.full(r.shape[:2],cv2.GC_PR_BGD,'uint8');lum=L(r);el=np.zeros(r.shape[:2],'uint8');cv2.ellipse(el,(r.shape[1]//2,r.shape[0]//2),(r.shape[1]//4,r.shape[0]//4),0,0,360,1,-1);gc[(lum>140)]=cv2.GC_PR_FGD;gc[el>0]=cv2.GC_FGD;gc[:4]=gc[-4:]=0;gc[:,:4]=0;gc[:,-4:]=0
        cv2.grabCut(r.astype('uint8'),gc,None,np.zeros((1,65)),np.zeros((1,65)),6,cv2.GC_INIT_WITH_MASK);m=((gc==1)|(gc==3)).astype('uint8');m=cv2.morphologyEx(m,cv2.MORPH_OPEN,cv2.getStructuringElement(2,(71,71)));k,lb,st,_=cv2.connectedComponentsWithStats(m);i=1+st[1:,4].argmax();m=B((lb==i)*255.,1.6);sv(r,m,f'p-rav{n}',84,(int(r.shape[1]*.62),int(r.shape[0]*.62)))
def roul():
    a=np.asarray(full('12386446')).astype(np.float32);h,w=a.shape[:2]
    for n,P in enumerate(([(.322,.735),(.34,.712),(.665,.703),(.692,.775),(.675,.86),(.36,.885),(.342,.86)],[(.289,.18),(.315,.125),(.60,.106),(.628,.118),(.653,.16),(.632,.232),(.36,.284),(.30,.282)])):
        g=Image.new('L',(w,h),0);ImageDraw.Draw(g).polygon([(x*w,y*h) for x,y in P],fill=255);m=np.clip((B(np.asarray(g).astype(np.float32),7)-110)*5,0,255);fg=cv2.morphologyEx((B(L(a),2)>62).astype('uint8'),cv2.MORPH_CLOSE,np.ones((15,15)));m=m*np.clip(B(fg.astype(np.float32),2)*1.4-.3,0,1);ys,xs=np.where(m>60);r=np.s_[ys.min()-3:ys.max()+4,xs.min()-3:xs.max()+4];q=a[r];sv(q,m[r],f'p-rou{n}',84,(460,int(460*q.shape[0]/q.shape[1])))
    a=np.asarray(full('5409010')).astype(np.float32);h,w=a.shape[:2]
    for n,(cx,cy) in enumerate(((.2585,.751),(.458,.583),(.538,.362))):
        x,y=int(cx*w),int(cy*h);r=a[y-165:y+165,x-165:x+165];b=((B(r[...,0]-r[...,2],2)>22)&(L(r)>95)).astype('uint8');b=cv2.morphologyEx(b,cv2.MORPH_OPEN,np.ones((9,9)));b=cv2.morphologyEx(b,cv2.MORPH_CLOSE,cv2.getStructuringElement(2,(41,41)));b=cv2.morphologyEx(b,cv2.MORPH_OPEN,cv2.getStructuringElement(2,(151,151)));sv(r,np.clip((B(b*255.,3)-90)*2.2,0,255),f'p-bou{n}',84,(300,300))
    im=Image.open(O+'zz-b.webp');z=np.asarray(im).astype(np.float32);m=z[...,3];A=np.zeros_like(m);C=A.copy();lt=[];rt=[]
    ys=[y for y in range(m.shape[0]) if (m[y]>120).sum()>6]
    for y in ys: q=np.where(m[y]>120)[0];lt.append(q[0]);rt.append(q[-1])
    pl=np.polyfit(ys,lt,2);pr=np.polyfit(ys,rt,2)
    for y in ys:
        c=(np.polyval(pl,y)+np.polyval(pr,y))/2;A[y,:int(c)]=m[y,:int(c)];C[y,int(c):]=m[y,int(c):]
    for n,q in(('p-bag1',A),('p-bag2',C)): xs=np.where(q.max(0)>90)[0];sv(z[:,xs[0]-2:xs[-1]+3,:3],q[:,xs[0]-2:xs[-1]+3],n,86)
def crep():
    im=full('13376623');a=np.asarray(im).astype(np.float32);cv=a[int(.24*1600):int(.79*1600),int(.52*2400):int(.90*2400)];hs=cv2.cvtColor(cv.astype('uint8'),cv2.COLOR_RGB2HSV);b=((hs[...,2]>120)&(hs[...,1]>30)&(hs[...,0]>12)&(hs[...,0]<36)).astype('uint8');b=cv2.morphologyEx(b,cv2.MORPH_OPEN,np.ones((9,9)));b=cv2.morphologyEx(b,cv2.MORPH_CLOSE,np.ones((31,31)));k,lb,st,_=cv2.connectedComponentsWithStats(b);i=1+st[1:,4].argmax();m=nd.binary_fill_holes(lb==i).astype(np.float32)*255;m=np.clip((B(m,16)-150)*5,0,255);ys,xs=np.where(m>90);r=np.s_[ys.min()-4:ys.max()+5,xs.min()-4:xs.max()+5];sv(cv[r],m[r],'c-crepe',86,(900,int(900*(ys.max()-ys.min())/(xs.max()-xs.min()))))
    a=F('5206569',2000);save(a,'c-ville',80);small('c-ville')
def hann():
    a=F('31707005',2000);h,w=a.shape[:2];c=a.copy();x1=int(.555*w);k=np.linspace(0,1,x1)[None,:,None];col=B(np.repeat(np.median(c[:,x1:x1+40],1)[:,None],40,1),30)[:,:1];g=np.ones((h,x1,3))*col*(1+.7*(1-k)*k*2);n=noise(h,x1,400,3)[...,None];g=g*(1+(n-.5)*.5*np.clip((1-k)*4,0,1))+rng.normal(0,1.6,(h,x1,1));al=np.ones((h,x1,1));al[:,-90:,0]=np.linspace(1,0,90);c[:,:x1]=c[:,:x1]*(1-al)+g*al;save(c,'a-main',82);small('a-main')
    d=np.clip(L(a)-26,0,255)*2.1;m=np.zeros((h,w),np.float32);cv2.ellipse(m,(int(.31*w),int(.30*h)),(int(.23*w),int(.22*h)),0,0,360,1,-1);m=B(m,50)*d;r=np.s_[int(.05*h):int(.60*h),int(.05*w):int(.56*w)];sv(np.full((h,w,3),225.)[r],np.clip(m,0,255)[r],'a-brume',72,(900,int(900*.55*h/(.51*w))))
def look():
    a=F('9411653',2000);h,w=a.shape[:2];save(a,'l-phare',82);small('l-phare');g=Image.new('L',(w,h),0)
    P=[(.262,.632),(.33,.600),(.45,.572),(.60,.545),(.74,.527),(.80,.525),(.845,.548),(.862,.585),(.84,.625),(.80,.665),(.75,.705),(.69,.742),(.60,.758),(.48,.766),(.37,.772),(.315,.745),(.28,.69)]
    ImageDraw.Draw(g).polygon([(x*w,y*h) for x,y in P],fill=255);m=B(np.asarray(g).astype(np.float32),4)/255;l=B(L(a),5);n=noise(h,w,150,4);n2=noise(h,w,14,3);sc=np.zeros((h,w),np.float32)
    for _ in range(900):
        x,y=rng.random()*w,h*(.5+rng.random()*.3);t=rng.normal(-.25,.5);q=rng.random()*46+8;cv2.line(sc,(int(x),int(y)),(int(x+np.cos(t)*q),int(y+np.sin(t)*q)),float(rng.random()),1,cv2.LINE_AA)
    c=np.array([196,176,112.])*(.42+.42*n[...,None])+l[...,None]*.42*np.array([1,.92,.66])+n2[...,None]*16+sc[...,None]*46;sv(c,m*(.80+.16*n)*255,'l-jaune',80)
    gl=np.clip((L(a)-150)/90,0,1)*m;b=B(gl,14)*2.2+B(gl,60)*3.2+gl;hz=B(gl,150)*5;al=np.clip(b+hz,0,1)*255;sv(np.stack([np.full((h,w),236.),np.full((h,w),244.),np.full((h,w),255.)],2),al,'l-lumiere',74,(1000,int(1000*h/w)))
def tail():
    a=F('12024976',2000);h,w=a.shape[:2];x0,x1,y0,y1=int(.20*w),int(.80*w),int(.20*h),int(.96*h);save(a,'g-sacs',84);small('g-sacs');R=[]
    for n,(p,q) in enumerate(((.243,.482),(.518,.762))):
        g=Image.new('L',(w,h),0);k=p-.243;P=[(.246+k,.268),(.4795+k,.268),(.476+k,.45),(.466+k,.70),(.4695+k,.845),(.45+k,.866),(.30+k,.868),(.262+k,.850),(.262+k,.70),(.250+k,.45)] if n==0 else [(.525,.268),(.757,.268),(.754,.45),(.744,.70),(.747,.845),(.73,.866),(.58,.868),(.541,.850),(.541,.70),(.529,.45)]
        gc=np.full((h,w),0,'uint8');z=Image.new('L',(w,h),0);ImageDraw.Draw(z).polygon([(x*w,y*h) for x,y in P],fill=255);z=np.asarray(z);gc[cv2.dilate(z,np.ones((25,25)))>0]=2;gc[z>0]=3;gc[cv2.erode(z,np.ones((41,41)))>0]=1
        cv2.grabCut(a.astype('uint8'),gc,None,np.zeros((1,65)),np.zeros((1,65)),4,cv2.GC_INIT_WITH_MASK);m=((gc==1)|(gc==3)).astype('uint8');m=cv2.morphologyEx(cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((15,15))),cv2.MORPH_OPEN,np.ones((25,25)));m=np.where((z>0)|(m>0),1,0)*(cv2.dilate(z,np.ones((15,15)))>0);R.append(m)
    m=np.clip(R[0]+R[1],0,1).astype(np.float32);sv(np.zeros_like(a),B(m*255,1.8),'g-masque',60);save(a*(.4+.6*m[...,None]),'zz-g')
def luck():
    a=F('7379596',1300);save(a,'f-vraies',80);small('f-vraies');m=mask(Image.fromarray(a.astype('uint8')));Image.fromarray(m).save('mask-tul.png')
    a=F('20269075',1300);save(a,'f-crochet',80);small('f-crochet')
def hass():
    a=np.rot90(F('19325616',1500),1).copy();h,w=a.shape[:2];print(a.shape);hs=cv2.cvtColor(a.astype('uint8'),cv2.COLOR_RGB2HSV);b=((B(a[...,0]-a[...,2],3)>40)&(hs[...,2]>110)).astype('uint8');b=cv2.morphologyEx(b,cv2.MORPH_OPEN,np.ones((9,9)));b=cv2.morphologyEx(b,cv2.MORPH_CLOSE,np.ones((31,31)));b=nd.binary_fill_holes(b).astype('uint8')
    dt=cv2.distanceTransform(b,cv2.DIST_L2,5);k,mk=cv2.connectedComponents((dt>.42*dt.max()).astype('uint8'));ix=nd.distance_transform_edt(mk==0,return_distances=False,return_indices=True);mk=np.where(b>0,mk[ix[0],ix[1]],0)+1;save(a,'x-plaque',80);small('x-plaque');J=[];G=np.zeros((h,w),np.float32);A=np.zeros((h,w),np.float32);ID=0
    for i in range(2,mk.max()+1):
        m=(mk==i).astype('uint8');ar=m.sum()
        if ar<9000: continue
        d=cv2.distanceTransform(cv2.copyMakeBorder(m,1,1,1,1,cv2.BORDER_REPLICATE),cv2.DIST_L2,5)[1:-1,1:-1];q=(B(np.clip((d-13)*1.0,0,1).astype(np.float32),5)>.5).astype(np.float32);s=B(q,1.2)
        hgt=np.sqrt(np.clip(1-np.clip(1-(cv2.distanceTransform((q>0).astype('uint8'),cv2.DIST_L2,5))/15,0,1)**2,0,1));hgt=B(hgt,2.4);gy,gx=np.gradient(hgt);sh=.93-(gx+gy)*3.2;sp=np.clip(-(gx*.7+gy)*9-.42,0,1);A=np.maximum(A,s);G=np.where(q>0,np.clip(sh+sp*.5,.45,1.2),np.where(G==0,.8,G))
        ys,xs=np.where(m>0);J.append([round(xs.mean()/w,4),round(ys.mean()/h,4),round((xs.max()-xs.min())/w,4),round((ys.max()-ys.min())/h,4)]);ID+=1
    g=np.clip(G*225,0,255);sv(np.stack([g]*3,2),A*255,'x-glace',86);json.dump(J,open('hass.json','w'));print(ID);z=a*(1-A[...,None])+np.stack([g]*3,2)*np.array([1,.75,.8])*A[...,None];save(z,'zz-x')
def coeur():
    a=np.rot90(F('19325616',2400),1).copy();h,w=a.shape[:2];hs=cv2.cvtColor(a.astype('uint8'),cv2.COLOR_RGB2HSV);b=((B(a[...,0]-a[...,2],3)>40)&(hs[...,2]>110)).astype('uint8');b=cv2.morphologyEx(b,cv2.MORPH_OPEN,np.ones((13,13)));b=cv2.morphologyEx(b,cv2.MORPH_CLOSE,np.ones((41,41)));b=nd.binary_fill_holes(b).astype('uint8');dt=cv2.distanceTransform(b,cv2.DIST_L2,5);k,mk=cv2.connectedComponents((dt>.42*dt.max()).astype('uint8'));ix=nd.distance_transform_edt(mk==0,return_distances=False,return_indices=True);mk=np.where(b>0,mk[ix[0],ix[1]],0);n=0
    for i in range(1,k):
        m=(mk==i).astype('uint8');ys,xs=np.where(m>0)
        if len(ys)<30000 or xs.min()<4 or ys.min()<4 or xs.max()>w-5 or ys.max()>h-5: continue
        cs,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);c=max(cs,key=cv2.contourArea)[:,0];cx,cy=xs.mean(),ys.mean();d=np.hypot(c[:,0]-cx,c[:,1]-cy);t=c[d.argmax()];an=np.degrees(np.arctan2(t[1]-cy,t[0]-cx));Z=830;m=cv2.morphologyEx(m,cv2.MORPH_OPEN,cv2.getStructuringElement(2,(61,61)));m=(B(cv2.morphologyEx(m,cv2.MORPH_CLOSE,cv2.getStructuringElement(2,(81,81))).astype(np.float32),11)>.56).astype('uint8');M_=cv2.getRotationMatrix2D((cx,cy),an-90,1.0);M_[0,2]+=Z/2-cx;M_[1,2]+=Z/2-cy
        q=cv2.warpAffine(a,M_,(Z,Z),flags=cv2.INTER_AREA,borderMode=cv2.BORDER_REPLICATE);mm=cv2.warpAffine(m*255.,M_,(Z,Z));mm=np.clip((B(mm,3)-110)*4,0,255);mb=(mm>127).astype('uint8')
        r=np.s_[40:Z-40,40:Z-40];sv(q[r],mm[r],f'x-c{n}',84,(420,420))
        e=cv2.distanceTransform(mb,cv2.DIST_L2,5);g=(B(np.clip(e-17,0,1).astype(np.float32),9)>.5).astype(np.float32);s=B(g,1.4);hg=np.sqrt(np.clip(1-np.clip(1-cv2.distanceTransform((g>0).astype('uint8'),cv2.DIST_L2,5)/20,0,1)**2,0,1));hg=B(hg.astype(np.float32),3);gy,gx=np.gradient(hg);sh=.95-(gx+gy)*4.2;sp=np.clip(-(gx*.7+gy)*13-.44,0,1);G=np.clip(sh+sp*.45,.45,1.13)*225;sv(np.stack([G]*3,2)[r],s[r]*255,f'x-g{n}',86,(420,420));n+=1
    print('coeurs',n)
    p=a[int(.30*h):int(.62*h),int(.885*w):int(.995*w)];H,W=1333,2000;mu=p.reshape(-1,3).mean(0);v=np.hanning(p.shape[0])[:,None]*np.hanning(p.shape[1])[None];S=np.zeros((H,W,3),np.float32);bl=np.dstack([B(p[...,j],60) for j in range(3)]);pp=(p-bl)*v[...,None];S[:p.shape[0],:p.shape[1]]=pp;ph=np.exp(1j*np.angle(np.fft.fft2(rng.normal(size=(H,W)))));o=np.dstack([np.real(np.fft.ifft2(np.fft.fft2(S[...,j])*ph)) for j in range(3)]);o*=(p-bl).std()/o.std();mu=mu*np.array([1.06,1.0,.92]);o=mu+o*.42+(noise(H,W,420,4)[...,None]-.5)*34;yy,xx=np.mgrid[0:H,0:W];o*=(1.08-.28*np.hypot(xx/W-.55,yy/H-.45))[...,None];save(o,'x-papier',72);small('x-papier')
for f in sys.argv[1:]: print('==',f);globals()[f]()
