from bake20 import *
from scipy.linalg import logm,expm
im=full('40392167',3000).crop((0,1000,3000,4000)).resize((2000,2000),Image.LANCZOS);a=np.asarray(im).astype(np.float32);N=2000;k=N/1500
P=lambda L:np.int32([(x*k,y*k) for x,y in L])
def pol(L,s=1.2,d=0):
    m=np.zeros((N,N),np.uint8);cv2.fillPoly(m,[P(L)],255,cv2.LINE_AA)
    if d>0:m=cv2.dilate(m,np.ones((d,d)))
    return B(m.astype(np.float32),s)
foot=[(545,200),(678,200),(680,690),(691,700),(691,815),(699,818),(713,960),(746,1040),(800,1078),(870,1094),(930,1088),(936,1102),(906,1122),(972,1126),(975,1146),(916,1187),(820,1193),(720,1179),(650,1152),(617,1122),(617,1100),(630,1075),(628,1045),(612,1012),(585,992)]+[(510+104*np.cos(t),900+115*np.sin(t)) for t in np.linspace(.95,4.2,22)]+[(470,780),(468,662),(480,650),(555,690)]
need=[(752,262),(884,262),(884,342),(905,342),(918,361),(945,361),(1032,440),(1041,498),(990,541),(930,506),(902,560),(880,586),(820,599),(817,640),(813,860),(812,985),(802,1053),(794,985),(795,860),(787,640),(787,599),(750,581),(727,540),(729,480),(711,440),(713,400),(735,376),(752,380)]
tis=[(-5,622),(150,633),(300,665),(470,712),(700,764),(850,828),(1000,879),(1090,888),(1155,908),(1505,1040),(1505,1505),(690,1505),(400,1398),(300,1364),(-5,1268)]
F_=pol(foot);Nn=pol(need,1.0);T_=pol(tis,2.0)
# fil a retirer
th=np.zeros((N,N),np.uint8)
for L in ([(1392,-5),(1385,60),(1362,130),(1310,190),(1240,240),(1170,285),(1100,303),(1000,313),(930,330),(870,358),(850,392),(850,450)],[(862,480),(885,555),(905,625),(925,715),(943,810),(942,860),(925,895),(880,935),(830,965),(780,1000),(752,1030),(765,1050),(805,1070),(825,1095),(815,1125),(795,1130)]): cv2.polylines(th,[P(L)],False,255,17,cv2.LINE_AA)
occ=np.maximum(np.maximum(F_,cv2.dilate(Nn,np.ones((15,15)))),th.astype(np.float32))>20
occ=cv2.dilate(occ.astype('uint8'),np.ones((13,13)))>0
# homographie d'une periode
g=B(cv2.cvtColor(a.astype('uint8'),cv2.COLOR_RGB2GRAY).astype(np.float32),2)
c=[((103,1052),(452,1187)),((452,1187),(850,1305)),((850,1305),(1269,1477)),((183,1172),(557,1297)),((557,1297),(990,1487)),((37,940),(358,1070)),((37,1105),(393,1254))]
s=np.float32([x[0] for x in c])*k;d=np.float32([x[1] for x in c])*k;H,_=cv2.findHomography(s,d,0);H/=H[2,2]
# affinage : H envoie u (gauche) vers la meme maille une periode plus loin
mk=((T_>200)&~occ).astype('uint8')*255
yy=np.zeros((N,N),np.uint8);yy[int(900*k):]=1;mk1=mk*yy
def warp(H_,i=None,f=cv2.INTER_CUBIC):return cv2.warpPerspective(a if i is None else i,H_,(N,N),flags=f|cv2.WARP_INVERSE_MAP,borderValue=0)
v0=warp(H,mk,cv2.INTER_NEAREST);comb=((mk1>0)&(v0>200)).astype('uint8')
sc=.5;S=np.diag([sc,sc,1.]);gs=cv2.resize(g,None,fx=sc,fy=sc,interpolation=cv2.INTER_AREA);W=(S@H@np.linalg.inv(S)).astype(np.float32);W/=W[2,2]
A_=[];B_=[]
for py in range(int(870*k),int(1480*k),34):
    for px in range(50,int(1150*k),34):
        if comb[py-26:py+27,px-26:px+27].mean()<.99: continue
        q=H@np.array([px,py,1.]);qx,qy=q[:2]/q[2];w1=warp(H,g[...,None]) if 'W1' not in globals() else W1;W1=w1
        t=w1[py-30:py+31,px-30:px+31]; big=g[py-55:py+56,px-55:px+56]
        if t.shape!=(61,61) or big.shape!=(111,111) or t.std()<9: continue
        r=cv2.matchTemplate(big.astype(np.float32),t.astype(np.float32),cv2.TM_CCOEFF_NORMED);_,mx,_,loc=cv2.minMaxLoc(r)
        if mx>.72: A_.append((px+loc[0]-25,py+loc[1]-25));B_.append((qx,qy))
print('points',len(A_));H,inl=cv2.findHomography(np.float32(A_),np.float32(B_),cv2.RANSAC,7);H/=H[2,2];print('inliers',int(inl.sum()))
e=np.abs(warp(H,g[...,None])-g)[comb>0];print('erreur moyenne',e.mean())
# remplit le tissu cache et prolonge hors cadre
fab=a.copy();ok=(mk>200)&~occ
lb=np.interp(np.arange(N),np.array([0,300,400,600,1000,1300,1500])*k,np.array([832,945,972,1052,1180,1292,1382])*k);LA=np.arange(N)[:,None]>lb[None]
Hi=np.linalg.inv(H)
for n in (1,-1,2,-2,3):
    M=np.linalg.matrix_power(H if n>0 else Hi,abs(n));w=warp(M,fab);v=warp(M,(ok*255).astype('uint8'),cv2.INTER_NEAREST)>200
    add=(~ok)&v&LA;fab[add]=w[add];ok|=add
rest=(T_>20)&~ok;print('reste',rest.mean());
q=cv2.resize(fab.astype('uint8'),None,fx=.5,fy=.5);fi=cv2.inpaint(q,cv2.resize(rest.astype('uint8'),None,fx=.5,fy=.5,interpolation=cv2.INTER_NEAREST),5,cv2.INPAINT_TELEA);fi=cv2.resize(fi,(N,N)).astype(np.float32);fab[rest]=fi[rest]+np.random.default_rng(1).normal(0,2.2,fi.shape)[rest]
# estompe les coutures de remplissage
sm=B(fab,2.2);ed=B((occ&(T_>100)).astype(np.float32),4);ed=np.clip(4*ed*(1-ed),0,1)[...,None];fab=fab*(1-ed)+sm*ed
# fond sans aiguille ni fil
ho=((cv2.dilate(Nn,np.ones((13,13)))>20)|(th>20))&~(F_>200)&(T_<200);q=cv2.resize(a.astype('uint8'),None,fx=.4,fy=.4,interpolation=cv2.INTER_AREA);fo=cv2.resize(cv2.inpaint(q,cv2.resize(ho.astype('uint8'),q.shape[1::-1],interpolation=cv2.INTER_NEAREST),7,cv2.INPAINT_TELEA),(N,N),interpolation=cv2.INTER_CUBIC).astype(np.float32);an=np.degrees(np.arctan2(-.47,1));R_=cv2.getRotationMatrix2D((N/2,N/2),an,1);big=cv2.warpAffine(a,R_,(N,N),borderMode=cv2.BORDER_REPLICATE);hr=cv2.warpAffine(cv2.dilate(((ho|(T_>30))).astype('uint8'),np.ones((9,9)))*255,R_,(N,N),flags=cv2.INTER_NEAREST)>0
for y in range(N):
    z=np.where(hr[y])[0];o=np.where(~hr[y])[0]
    if len(z) and len(o)>2:
        for ch in range(3): big[y,z,ch]=np.interp(z,o,B(big[y:y+1],3)[0,o,ch])
fo=cv2.warpAffine(big,cv2.invertAffineTransform(R_),(N,N),borderMode=cv2.BORDER_REPLICATE);fo=B(fo,2.5)
kk=B(ho.astype(np.float32),2)[...,None];base=a*(1-kk)+fo*kk
ca=a[:int(262*k)+0].copy();top=int(268*k);x0,x1=int(745*k),int(892*k);cas=(np.arange(N)[:,None]<np.interp(np.arange(N),np.array([500,600,700,800,900,1000,1200])*k,np.array([190,232,250,270,262,232,246])*k)[None]);base[cas]=np.where(((th>20)&cas)[...,None],fo,a)[cas]
fm=T_*(1-F_/255)
la=B(LA.astype(np.float32),5)*255;save(base,'sg-fond',76);save(fab,'sg-tissu',80)
Image.fromarray(np.dstack([fm,la,F_]).astype('uint8')).resize((1000,1000),Image.LANCZOS).save(O+'sg-m.webp',quality=90,method=5)
y0,y1,x0,x1=int(262*k),int(1060*k),int(700*k),int(1050*k);al=Nn.copy();al[cas]=0
Image.fromarray(np.dstack([a,Nn]).astype('uint8')[y0-int(120*k):y1,x0:x1]).save('nd.png')
nd=np.dstack([a,Nn])[y0:y1,x0:x1];up=np.repeat(nd[70:71],int(160*k),0);nd[:70]=nd[70:71];nd=np.vstack([up,nd]);Image.fromarray(np.clip(nd,0,255).astype('uint8')).save(O+'sg-aig.webp',quality=84,method=5);print('aig',nd.shape,'box',x0/N,(y0-int(160*k))/N,x1/N,y1/N)
Hn=np.diag([1/N,1/N,1.])@H@np.diag([N,N,1.]);Hn/=np.cbrt(np.linalg.det(Hn));L=logm(Hn).real;print('L',[round(float(x),5) for x in L.flatten()])
S_=Image.new('RGB',(3*640,640));
for i,t in enumerate((0,.33,.66)):
    M=np.diag([N,N,1.])@expm(L*t)@np.diag([1/N,1/N,1.]);w=warp(M,fab);o_=warp(M,np.full((N,N),255,np.uint8),cv2.INTER_NEAREST)<200;M2=np.diag([N,N,1.])@expm(L*(t-1))@np.diag([1/N,1/N,1.]);w[o_]=warp(M2,fab)[o_];l_=(la/255)[...,None];w=w*l_+fab*(1-l_);m=(fm/255)[...,None];S_.paste(Image.fromarray(np.clip(base*(1-m)+w*m,0,255).astype('uint8')).resize((636,636)),(i*640,0))
S_.save('x1.jpg',quality=90)
