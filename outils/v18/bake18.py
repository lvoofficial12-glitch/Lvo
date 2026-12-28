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
def gareau():
    a=F('15226296');h,w=a.shape[:2];c=a[int(.34*h):int(.76*h)];save(cv2.resize(c,(1900,round(c.shape[0]*1900/w)),interpolation=cv2.INTER_AREA),'g-piece')
    for x,n in(('3757055','g-divan'),('14110168','g-fauteuil'),('27301775','g-frigo'),('4554249','g-boites'),): iso(x,n)
def net():
    for n,box in(('g-frigo',(.15,.05,.85,.14)),('g-boites',(0,0,1,1))):
        i=Image.open(O+n+'.webp');a=np.asarray(i).copy();h,w=a.shape[:2];rgb=a[...,:3].copy();g=cv2.cvtColor(rgb,cv2.COLOR_RGB2GRAY);k=np.ones((21,21));bh=cv2.morphologyEx(g,cv2.MORPH_BLACKHAT,k)
        m=(bh>(14 if n=='g-frigo' else 20)).astype('uint8');z=np.zeros_like(m);x0,y0,x1,y1=box;z[int(y0*h):int(y1*h),int(x0*w):int(x1*w)]=1;m*=z
        if n=='g-boites':
            z=np.zeros_like(m)
            for x0,y0,x1,y1 in((.11,.10,.46,.38),(.02,.52,.34,.70),(.5,.62,.84,.84)): z[int(y0*h):int(y1*h),int(x0*w):int(x1*w)]=1
            m*=z
        m=cv2.dilate(m,np.ones((7,7)));rgb=cv2.inpaint(rgb,m*255,7,cv2.INPAINT_TELEA);Image.fromarray(np.dstack([rgb,a[...,3]])).save(O+n+'.webp',quality=82,method=5)
def mbt():
    im=full('3757055');a=F('3757055',2000);m=np.asarray(Image.fromarray(mask(im)).resize((a.shape[1],a.shape[0])));save(a,'m-divan',80);Image.fromarray(np.dstack([m]*3)).resize((1000,round(1000*a.shape[0]/a.shape[1]))).save(O+'m-masque.webp',quality=70)
    Image.fromarray(np.dstack([m]*3)).save('/tmp/mm.jpg')

def poly(h,w,P,ref,sm=1.2):
    m=Image.new('L',(w*2,h*2),0);ImageDraw.Draw(m).polygon([(x/ref[0]*w*2,y/ref[1]*h*2) for x,y in P],fill=255);return B(np.asarray(m.resize((w,h),Image.LANCZOS)).astype(np.float32),sm)
def vil():
    a=F('33043875',2200);h,w=a.shape[:2];k=w/1100;R=(1100,h/k)
    def clone(a,x0,y0,x1,y1,dx,dy):
        x0,y0,x1,y1,dx,dy=[int(v*k) for v in (x0,y0,x1,y1,dx,dy)];m=np.zeros((h,w),np.float32);m[y0:y1,x0:x1]=1;m=B(m,3)[...,None];s=np.roll(a,(-dy,-dx),(0,1));return a*(1-m)+s*m
    a=clone(a,372,652,476,842,206,-38);a=clone(a,300,664,368,756,-62,-6);a=clone(a,360,304,472,498,212,-26);a=clone(a,306,304,362,398,-60,0)
    m=poly(h,w,[(34,164),(300,161),(480,166),(960,169),(1038,171),(1045,300),(1043,745),(800,836),(550,917),(378,976),(330,955),(265,922),(150,872),(44,816),(36,560)],R)
    cutc(np.clip(a*1.05,0,255),m.astype('uint8'),'v-charge',1300,82)
    f=F('29384429',1300);save(f[int(.0*f.shape[0]):],'v-facade',70,0)
def bel():
    a=F('41165120',2000);save(a,'t-base',76);h,w=a.shape[:2]
    m=poly(h,w,[(594,684),(640,662),(760,612),(905,554),(1010,512),(1165,449),(1290,470),(1373,491),(1366,545),(1230,620),(1000,742),(935,775),(852,811),(800,811),(700,782),(592,742)],(1400,933),1.4)
    m=m*np.clip((B(L(a),2)-78)/26,0,1)
    cutc(a,m.astype('uint8'),'t-tranche',1150,84)
def tru():
    im=full('18468424');a=np.asarray(im).copy();h,w=a.shape[:2];m=np.zeros((h,w),'uint8')
    for x0,y0,x1,y1 in((.415,.6,.525,.632),(.298,.638,.485,.678),(.8,.645,.885,.692)): m[int(y0*h):int(y1*h),int(x0*w):int(x1*w)]=255
    g=cv2.cvtColor(a,cv2.COLOR_RGB2GRAY);dk=(g<cv2.GaussianBlur(g,(0,0),25)-14).astype('uint8')*255;mm=cv2.dilate(cv2.bitwise_and(m,dk),np.ones((9,9)));a=cv2.inpaint(a,mm,9,cv2.INPAINT_TELEA);save(cv2.resize(a,(2000,round(h*2000/w)),interpolation=cv2.INTER_AREA),'b-camion',78)
def gle():
    a=F('38994998',2000);save(a,'n-allume',76);h,w=a.shape[:2];l=L(a);bl=(l>B(l,26)+26)&(l>150);bl=cv2.dilate(bl.astype('uint8'),np.ones((25,25)))
    n,lb,st,ce=cv2.connectedComponentsWithStats(bl);P=[(ce[i][0]/w,ce[i][1]/h,int(st[i,4])) for i in range(1,n) if st[i,4]>900];print(len(P),[(round(x,3),round(y,3),s) for x,y,s in sorted(P)])
    big=cv2.dilate(bl,np.ones((41,41)));f=cv2.inpaint(cv2.resize(a,(1000,h//2)).astype('uint8'),cv2.resize(big,(1000,h//2),interpolation=cv2.INTER_NEAREST),12,cv2.INPAINT_TELEA);f=cv2.resize(f,(w,h)).astype(np.float32);bm=np.clip(B(big.astype(np.float32),9)*1.2,0,1)[...,None];o=a*(1-bm)+f*bm;g=L(o)[...,None];o=(g*.35+o*.65)*np.array([.34,.36,.46]);save(o,'n-eteint',72)
def cin():
    a=F('8698342',2000);save(a,'c-champ',74)
    d=F('67088',1900);h,w=d.shape[:2];g=np.zeros((h,w,3),np.float32)+np.array([9,10,13]);t=np.clip(L(d)-20,0,40)[...,None];g=g+np.clip(d*.35,0,46)*np.clip(1-(d.max(2)-d.min(2))/60,0,1)[...,None]
    P=[(0,.565),(.07,.57),(.14,.60),(.2,.655),(.25,.725),(.285,.80),(.4,.765),(.55,.745),(.72,.75),(.86,.775),(1,.82),(1,1),(0,1)];m=poly(h,w,P,(1,1),2.2)
    M=[(.402,.03),(.43,-.02),(.8,-.02),(.835,.03),(.842,.12),(.825,.19),(.79,.215),(.6,.225),(.46,.205),(.41,.17),(.395,.1)];m2=poly(h,w,M,(1,1),2.2);st=poly(h,w,[(.6,-.05),(.64,-.05),(.63,.02),(.61,.02)],(1,1),2);m=np.maximum(np.maximum(m,m2),st)
    ed=np.clip(m-B(m,7),0,255)*.16;g=g+ed[...,None]*np.array([.7,.8,1.]);sv(g,m,'c-tableau',78)
def twi():
    i=full('34601467').rotate(-90,expand=True,resample=Image.BICUBIC);i=i.resize((2400,round(i.height*2400/i.width)),Image.LANCZOS);a=np.asarray(i).astype(np.float32);i.save('/tmp/tw.jpg');print(a.shape)
def aqu():
    for x,n,fl in(('17984109','bleu',0),('40647426','turquoise',0),('15431847','corail',0),('6384783','blanc',1)):
        a=np.asarray(full(x)).astype(np.float32);mx=a.max(2);m=np.clip((B(mx,1.2)-14)*5,0,255);b=(m>60).astype('uint8');b=cv2.morphologyEx(b,cv2.MORPH_CLOSE,np.ones((25,25)));k,lb,st,ce=cv2.connectedComponentsWithStats(b);c=1+st[1:,4].argmax();m=np.where(lb==c,m,0)
        if fl: a=a[:,::-1].copy();m=m[:,::-1].copy()
        a=a/np.clip(m[...,None]/255,.25,1);cutc(np.clip(a,0,255),m.astype('uint8'),'a-'+n,760,80)
    save(F('16060331',2000)[:1300],'a-bac',72)
def cam():
    a=F('33930723',2000);b=a[...,2]-a[...,0];r=np.median(b);m=np.clip((r*.80-b)/(r*.55),0,1)*255;h,w=a.shape[:2];g=L(a);g=np.clip(g*1.7,0,255);sv(np.dstack([g]*3),m,'k-maille',82);print(r)
    save(F('2803295',2000),'k-chiens',76)
def bij():
    i=fullb('2735981',4000);a=np.asarray(i).astype(np.float32);h,w=a.shape[:2];print(w,h);c=a[int(.36*h):int(.66*h),int(.16*w):int(.84*w)];save(cv2.resize(c,(1900,round(c.shape[0]*1900/c.shape[1])),interpolation=cv2.INTER_AREA),'j-bague',80)
def pon():
    T={'7000095':(.275,.50,.94,.52,.49),'6021578':(.31,.44,.94,.44,.50),'7814008':(.33,.47,.92,.56,.55),'39526260':(.20,.40,.98,.46,.46),'7988432':(.20,.385,.95,.53,.53),'5255029':(.34,.54,.94,.53,.53)}
    W,H=760,1140
    for n,(x,(nk,wa,ft,cn,cw)) in enumerate(T.items()):
        a=np.asarray(full(x)).astype(np.float32);h,w=a.shape[:2];s=(.66*H)/((ft-nk)*h)
        Y=np.arange(H)/H;X=np.arange(W);ny=np.where(Y<.27,nk+(Y-.27)*H/(s*h),np.where(Y<.48,nk+(Y-.27)/.21*(wa-nk),wa+(Y-.48)/.45*(ft-wa)))
        t=np.clip((Y-.27)/.21,0,1);cx=np.where(Y<.27,cn,cw);mx=((X[None]-W/2)/s+cx[:,None]*w).astype(np.float32);my=np.repeat((ny*h)[:,None],W,1).astype(np.float32);o=cv2.remap(cv2.GaussianBlur(a,(0,0),max(.1,.45/s)),mx,my,cv2.INTER_AREA if 0 else cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE);Image.fromarray(np.clip(o,0,255).astype('uint8')).save(O+f'p-{n}.webp',quality=74,method=5)
def flo():
    im=full('41694893');m=np.asarray(Image.fromarray(mask(im)).resize((1000,667)));Image.fromarray(np.dstack([m]*3)).save(O+'r-masque.webp',quality=60);save(F('41694893',2000),'r-riviere',74)
    im=full('28937190');m=np.asarray(Image.fromarray(mask(im)).resize((1000,667)));Image.fromarray(np.dstack([m]*3)).save(O+'w-masque.webp',quality=60);save(F('28937190',2000),'w-tente',74)
def twi2():
    a=np.asarray(Image.open('/tmp/tw.jpg')).astype(np.float32);a=np.clip((a-6)*1.04,0,255);C=[934,1104,1274];y0,y1=348,446
    for n,x in enumerate(C):
        c=a[y0-40:y1,x-68:x+68].copy();Image.fromarray(c.astype('uint8')).save(O+f'z-piston{n+1}.webp',quality=86,method=5);yb=y1+(1 if n<2 else 3);a[y0-14:yb-1,x-70:x+70]=255
    b=a[290:1490];save(cv2.resize(b,(2000,1000),interpolation=cv2.INTER_AREA),'z-trompette',80)
def mbt():
    im=full('3757055');a=np.asarray(im).astype(np.float32);m=mask(im).astype(np.float32);m=np.clip((m-60)*1.5,0,255);b=(m>110).astype('uint8');k,lb,st,ce=cv2.connectedComponentsWithStats(b);c=1+st[1:,4].argmax();m=np.where(cv2.dilate((lb==c).astype('uint8'),np.ones((7,7)))>0,m,0);h,w=m.shape;m[int(.94*h):]=0;m[:int(.6*h),:int(.0)]=0;cutc(a,m.astype('uint8'),'m-canape',1700,82)
def cam2():
    im=full('18468424');m=np.asarray(Image.fromarray(mask(im)).resize((1000,694))).copy();yy,xx=np.mgrid[:694,:1000];w=((xx-683)**2+(yy-598)**2)<118**2;m[w]=0;Image.fromarray(np.dstack([m]*3)).save(O+'b-masque.webp',quality=60)
def bij2():
    m=poly(1256,1900,[(.51,.215),(.55,.30),(.60,.42),(.635,.55),(.625,.66),(.58,.72),(.515,.735),(.45,.72),(.40,.66),(.385,.55),(.42,.42),(.47,.30)],(1,1),6);Image.fromarray(np.dstack([m]*3).astype('uint8')).resize((950,628)).save(O+'j-masque.webp',quality=60)
def rid():
    a=F('7118799',2400);h,w=a.shape[:2];c=a[int(.0*h):int(.70*h),int(.02*w):int(.172*w)];save(c,'i-rideau',76,0)
if __name__=='__main__':
    for f in sys.argv[1:]: globals()[f]()
