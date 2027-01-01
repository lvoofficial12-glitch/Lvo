exec(open('bk_a.py').read().split('# 1 fer')[0])
i=Image.open('bo/ponton.png');i.save(O+'lj-p.webp',quality=90);g=Image.new('RGB',i.size,(20,40,60));g.paste(i,(0,0),i);g.save('t1.jpg')
f=full(8412431,3600);u=A(f).copy();H,W=u.shape[:2];x0,y0,x1,y1=[int(v*1.5) for v in(970,870,1220,1060)];dx=int(330*1.5);m=np.zeros((H,W),np.float32);m[y0+20:y1-20,x0+20:x1-20]=1;m=bl(m,16);sh=np.roll(u,-dx,1);sh=sh*(u[y0-30:y0,x0:x1].mean((0,1))/np.maximum(np.roll(u,-dx,1)[y0-30:y0,x0:x1].mean((0,1)),.01));m=m[...,None];S(I(u*(1-m)+sh*m),'lj-h',2200,78)
# arche de roue
W0,H0=900,558
im=Image.open(O+'es-h.webp').resize((W0,H0));k=900/2200
P=np.array([(146,1084),(160,960),(190,880),(237,804),(290,725),(340,688),(385,690),(440,708),(499,743),(545,795),(584,853),(630,950),(668,1040),(699,1120),(712,1180),(730,1365),(160,1365),(150,1250)])*np.array([1,1]);P=P*900/2200
a=np.zeros((H0,W0),np.uint8);cv2.fillPoly(a,[P.astype(np.int32)],1);d=cv2.distanceTransform(1-a,cv2.DIST_L2,5)
b=np.ones((H0,W0),np.float32);b[a>0]=0
for Q in([(1185,300),(1775,350),(1775,1010),(1340,1005),(1330,560),(1190,400)],[(330,0),(1740,0),(1740,110),(1300,60),(600,30)],[(700,1235),(760,1235),(900,1365),(700,1365)],[(0,1180),(170,1230),(190,1365),(0,1365)]):
    q=np.zeros_like(a);cv2.fillPoly(q,[(np.array(Q)*900/2200).astype(np.int32)],1);b[q>0]=0
# joints de toles : porte, aile, bas
j=np.ones((H0,W0),np.uint8);cv2.polylines(j,[(np.array(Q)*900/2200).astype(np.int32) for Q in([(600,20),(520,190),(440,330),(380,500),(345,690)],[(700,1115),(1000,1100),(1340,1060)],[(0,1045),(146,1088)])],False,0,1);dj=cv2.distanceTransform(j,cv2.DIST_L2,5)
S(I(np.dstack([np.clip(d/220,0,1),bl(b,.8),np.clip(dj/90,0,1)])),'es-m',900,92,0)
v=A(im);v[...,0]=np.where(d<2,1,v[...,0]);v*=.5+.5*b[...,None];I(v).save('t2.jpg')
