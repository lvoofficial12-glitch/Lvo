import cv2,numpy as np
from PIL import Image
from cut import full,mask
O='/home/claude/lvo/m120/img/'
rng=np.random.default_rng(4)
def noise(h,w,sc,oc=5):
    a=np.zeros((h,w),np.float32);amp=1;t=0
    for o in range(oc):
        s=max(2,int(sc/2**o));n=rng.random((h//s+3,w//s+3)).astype(np.float32);a+=amp*cv2.resize(n,(w,h),interpolation=cv2.INTER_CUBIC);t+=amp;amp*=.55
    a/=t;return (a-a.min())/(a.max()-a.min())
def sv(rgb,al,n,q=80,s=None):
    im=Image.fromarray(np.dstack([np.clip(rgb,0,255).astype('uint8'),np.clip(al,0,255).astype('uint8')]))
    if s: im=im.resize(s,Image.LANCZOS)
    im.save(O+n+'.webp',quality=q,method=5);print(n,im.size)
def cutsq(x,n,seed=None,circ=None,size=1000):
    im=full(x);a=np.asarray(im)
    if circ:
        m=np.zeros(a.shape[:2],'uint8');cv2.circle(m,circ[:2],circ[2],255,-1,cv2.LINE_AA)
    else:
        m=mask(im);b=(m>110).astype('uint8');k,lb,st,ce=cv2.connectedComponentsWithStats(b)
        c=lb[int(seed[1]*a.shape[0]),int(seed[0]*a.shape[1])] if seed else 1+st[1:,4].argmax()
        assert c>0,n
        m=np.where(cv2.dilate((lb==c).astype('uint8'),np.ones((7,7)))>0,m,0).astype('uint8')
        m=np.clip((m.astype(np.float32)-60)*1.5,0,255).astype('uint8')
    ys,xs=np.where(m>100);x0,x1,y0,y1=xs.min()-6,xs.max()+7,ys.min()-6,ys.max()+7
    x0=max(x0,0);y0=max(y0,0);r=np.dstack([a,m])[y0:y1,x0:x1];p=Image.fromarray(r);t=size/max(p.size);p=p.resize((int(p.width*t),int(p.height*t)),Image.LANCZOS)
    p.save(O+n+'.webp',quality=82,method=5);print(n,p.size)
base=lambda x:np.asarray(Image.open(O+f'{x}.webp').convert('RGB')).astype(np.float32)
L=lambda a:a@np.array([.3,.59,.11],np.float32)
if __name__=='__main__':
    cutsq('40864545','k-riviera');cutsq('31116124','k-classique');cutsq('32421566','k-jade',(.56,.75))
    cutsq('36238391','k-bagel',size=1300);cutsq('4392068','k-latte');cutsq('8634756','k-matcha');cutsq('27860686','k-soucoupe',circ=(1221,1605,846),size=1100)
    for x,n in(('17249099','printemps'),('6111931','ete'),('14537677','automne'),('24289213','hiver')): cutsq(x,'k-'+n,size=1200)
    # matcha dans la tasse
    a=base(4392068);h,w=a.shape[:2];hsv=cv2.cvtColor(a.astype('uint8'),cv2.COLOR_RGB2HSV);d=cv2.GaussianBlur((hsv[...,1]>70).astype('uint8')*255,(0,0),4)
    cs,_=cv2.findContours((d>127).astype('uint8'),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);c=max(cs,key=cv2.contourArea);(cx,cy),r=cv2.minEnclosingCircle(c);print('tasse',cx/w,cy/h,r/w)
    m=np.zeros((h,w),'uint8');el=cv2.fitEllipse(cv2.convexHull(c));cv2.ellipse(m,el,255,-1);m=cv2.GaussianBlur(m,(0,0),3);l=L(a)/255
    lo=np.array([62,92,22.]);hi=np.array([196,212,118.]);wh=np.array([248,250,226.]);t=np.clip((l-.25)/.5,0,1)[...,None];g=lo+(hi-lo)*t**1.1;t2=np.clip((l-.74)/.14,0,1)[...,None];g=g*(1-t2)+wh*t2;sv(g,m,'l-matcha')
    # table : essences
    a=base(7180275);h,w=a.shape[:2];hsv=cv2.cvtColor(a.astype('uint8'),cv2.COLOR_RGB2HSV);S=hsv[...,1].astype(np.float32);H=hsv[...,0]
    m=np.clip((S-52)*7,0,255)*((H<24)|(H>172));reg=np.zeros((h,w),'uint8');cv2.ellipse(reg,(int(.49*w),int(.60*h)),(int(.375*w),int(.20*h)),0,0,360,255,-1);m=m*(reg>0);m=cv2.GaussianBlur(cv2.morphologyEx(m.astype('uint8'),cv2.MORPH_CLOSE,np.ones((5,5))),(0,0),1.2);l=L(a);ref=np.median(l[m>200]);k=l/ref;print('bois',ref,(m>200).mean())
    for n,c,g in(('erable',(224,190,146),.75),('merisier',(158,84,48),1.05),('noyer',(98,62,42),1.15),('torrefie',(62,40,30),1.2)): sv(np.array(c)*(k[...,None]**g),m,'b-'+n)
    # vases : paysages
    vb=base(7119222);h,w=vb.shape[:2];m=np.asarray(Image.open('mask-7119222.png'));l=L(vb);blk=cv2.connectedComponentsWithStats((m>120).astype('uint8'))
    for x,n in(('14845820','brume'),('14449925','lac'),('15222306','automne'),('29654269','sousbois')):
        P=np.asarray(full(x)).astype(np.float32);out=np.zeros_like(vb)
        for i in range(1,blk[0]):
            X,Y,W,H_,A=blk[2][i]
            if A<9000: continue
            s=max(W/P.shape[1],H_/P.shape[0]);q=cv2.resize(P,(int(P.shape[1]*s)+2,int(P.shape[0]*s)+2),interpolation=cv2.INTER_AREA);ox=(q.shape[1]-W)//2;oy=(q.shape[0]-H_)//2 if P.shape[0]>P.shape[1]*1.2 else 0
            u=(np.arange(W)/W*2-1)*.985;th=np.arcsin(u)/(np.pi/2);mx=((th+1)/2*(W-1)).astype(np.float32);q=q[oy:oy+H_,ox:ox+W];q=cv2.remap(q,np.tile(mx,(H_,1)),np.tile(np.arange(H_,dtype=np.float32)[:,None],(1,W)),cv2.INTER_LINEAR)
            lv=l[Y:Y+H_,X:X+W];mv=m[Y:Y+H_,X:X+W]>150;sh=lv/np.percentile(lv[mv],70);q=q/ max(60,np.percentile(L(q),80))*175
            z=q*np.clip(sh,0,1.6)[...,None]**1.05;z+=np.clip(sh-1.12,0,1)[...,None]*120;b=(blk[1][Y:Y+H_,X:X+W]==i)[...,None];out[Y:Y+H_,X:X+W]=np.where(cv2.dilate(b.astype('uint8'),np.ones((9,9)))[...,None]>0,z,out[Y:Y+H_,X:X+W])
        sv(out,m,'v-'+n)
    # ailes : sauce
    a=base(9872916);h,w=a.shape[:2];m=np.asarray(Image.open('mask-9872916.png'));l=L(a)/255;l=np.clip(l*1.25,0,1);bl=cv2.GaussianBlur(l,(0,0),7);det=l-bl
    K=np.array([[30,4,2],[120,16,4],[204,48,8],[246,110,30],[255,214,150]],np.float32);t=np.clip(bl*.95+det*1.5,0,1)*4;i=np.clip(t.astype(int),0,3);f=(t-i)[...,None];g=K[i]*(1-f)+K[i+1]*f
    sp=np.clip(cv2.GaussianBlur(det,(0,0),1.6)-.045,0,1)*9*np.clip(bl*1.6,0,1);g+=np.clip(sp,0,1)[...,None]*np.array([190,170,140]);sv(g,m,'s-sauce',84)
    # souliers : boue
    a=base(11324518);h,w=a.shape[:2];m=np.asarray(Image.open('mask-11324518.png')).astype(np.float32);l=L(a)/255;n1=noise(h,w,240);n2=noise(h,w,34,4);n3=noise(h,w,7,2);yy=np.linspace(0,1,h)[:,None]
    den=np.clip((n1*.75+n2*.5+yy*.35-.62)*3.4,0,1);den=np.maximum(den,.34+.3*n2);col=np.array([92,66,42])*(.55+.75*n2[...,None])*(.75+.5*n3[...,None])*(.35+.85*l[...,None]);sv(col,m*den*.97,'d-boue',74)
    # henne fonce
    a=base(17301140);h,w=a.shape[:2];hsv=cv2.cvtColor(a.astype('uint8'),cv2.COLOR_RGB2HSV);H,S,V=[hsv[...,i].astype(np.float32) for i in range(3)];m=np.clip((S-95)*5,0,255)*((H<17)|(H>174));reg=np.zeros((h,w),'uint8');cv2.rectangle(reg,(int(.16*w),int(.36*h)),(int(.84*w),int(.93*h)),255,-1);m=m*(reg>0);m=cv2.GaussianBlur(m,(0,0),1.3)
    l=L(a)/255;t=np.clip((l-.18)/.5,0,1)[...,None];g=np.array([44,8,8])*(1-t)+np.array([196,104,72])*t;sv(g,m,'h-fonce')
    # meduse bleue
    a=base(36106639);t=(L(a)/255)[...,None];K=np.array([[4,14,38],[8,52,150],[24,120,214],[250,246,232]],np.float32);u=np.clip(t[...,0]*3,0,2.999);i=u.astype(int);f=(u-i)[...,None];g=K[i]*(1-f)+K[i+1]*f;Image.fromarray(g.astype('uint8')).save(O+'t-bleu.webp',quality=80,method=5)
    # rouleau couche
    im=full('11067263');r=im.rotate(-52,expand=True,resample=Image.BICUBIC);r.thumbnail((1600,1600));r.save('/tmp/roll.jpg');print('roll',r.size)
