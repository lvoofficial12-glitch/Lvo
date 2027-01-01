exec(open('bk_a.py').read().split('# 1 fer')[0])
# fourmi : corps d'origine, pattes de droite en miroir, 6 temps de marche
f=full(1086872);u=A(f);H,W=u.shape[:2];ss=W/382.
tete=np.array([213,120])*ss;abd=np.array([137,212])*ss;c=(tete+abd)/2;an=np.degrees(np.arctan2(tete[0]-abd[0],-(tete[1]-abd[1])))
M=cv2.getRotationMatrix2D((float(c[0]),float(c[1])),float(an),1.);n=1500;M[:,2]+=n/2-c;q=n/900
r=np.clip(cv2.warpAffine(u,M,(n,n),flags=cv2.INTER_CUBIC,borderValue=(1,1,1)),0,1);m=cv2.warpAffine(np.asarray(mask(f)),M,(n,n)).astype(np.float32)/255
lu=bl(r.mean(2),2);po=np.zeros((n,n),np.uint8);cv2.fillPoly(po,[(np.array([(515,560),(560,560),(640,665),(712,812),(690,820),(600,690),(520,600)])*q).astype(np.int32)],1);m=np.maximum(m,po*np.clip((.52-lu)/.16,0,1))
b=np.zeros((n,n),np.uint8);cv2.ellipse(b,(int(470*q),int(246*q)),(int(100*q),int(82*q)),0,0,360,1,-1);cv2.ellipse(b,(int(452*q),int(415*q)),(int(62*q),int(125*q)),0,0,360,1,-1);cv2.ellipse(b,(int(433*q),int(665*q)),(int(98*q),int(130*q)),0,0,360,1,-1);b=bl(b.astype(np.float32),3)
yy,xx=np.mgrid[0:n,0:n];dr=(xx>450*q).astype(np.float32);leg=m*dr*(1-b*.999);leg[(yy>178*q)&(yy<222*q)&(xx>545*q)&(xx<640*q)]=0;pr=r*leg[...,None];body=m*b;ax=450*q
def patte(k,ph):
    d=np.clip((xx-ax-50*q)/(260*q),0,1.2);z=(yy/q);an_=(z<200)|((z<215)&(xx>520*q));g=np.where(z<430,0,np.where((z-430)>(xx/q-500)*.55+75,2,1));p=ph+(g==1)*np.pi+k*np.pi;dy=np.where(an_,np.sin(ph)*.25,np.sin(p))*26*q*d;dx=np.where(an_,0,np.cos(p))*9*q*d
    mp=lambda a:cv2.remap(a.astype(np.float32),(xx-dx).astype(np.float32),(yy-dy).astype(np.float32),cv2.INTER_LINEAR)
    return mp(pr),mp(leg)
o=np.zeros((256,256*6,4),np.uint8)
for i in range(6):
    ph=i/6*2*np.pi;R1,L1=patte(0,ph);R2,L2=patte(1,ph);sh=int(round(2*ax-n+1))
    R2=np.roll(R2[:,::-1],sh,1);L2=np.roll(L2[:,::-1],sh,1);al=np.maximum(np.maximum(L1,L2)*(1-body)+body,0);co=(R1+R2*(1-L1[...,None]))*(1-body[...,None])+r*body[...,None];co=co/np.maximum(al[...,None],.02)
    z=np.dstack([np.clip(co*.8,0,1),np.clip(al,0,1)]);pm=z.copy();pm[...,:3]*=z[...,3:];pm=cv2.resize(pm,(256,256),interpolation=cv2.INTER_AREA);pm[...,:3]/=np.maximum(pm[...,3:],.02);o[:,256*i:256*i+256]=(np.clip(pm,0,1)*255).astype('uint8')
Image.fromarray(o).save(O+'an-f.webp',quality=90);Image.fromarray(o).resize((960,160),Image.LANCZOS).save(O+'an-f-s.webp',quality=90)
bg=Image.new('RGB',o.shape[1::-1],(200,180,150));bg.paste(Image.fromarray(o),(0,0),Image.fromarray(o));bg.save('t1.jpg')
# plancher
S(full(326311),'de-h',2200,80)
# chat
f=full(39354385);S(f,'ca-h',2200,82);k=920/900;mm=[]
for P in([(95,285),(110,255),(150,235),(200,231),(250,240),(300,265),(335,310),(345,340),(330,375),(290,395),(220,399),(160,385),(120,355),(98,315)],[(683,215),(700,155),(740,115),(790,100),(835,103),(860,135),(862,175),(840,225),(800,260),(750,278),(700,280),(684,255)]):
    z=np.zeros((f.height,f.width),np.uint8);cv2.fillPoly(z,[(np.array(P)*k+[380,600]).astype(np.int32)],1);mm.append(bl(z.astype(np.float32),4))
S(I(np.dstack([mm[0],mm[1],mm[0]*0])),'ca-m',1400,90,0)
# chien
f=full(29330194);u=A(f);m=np.asarray(mask(f)).astype(np.float32)/255;md=cv2.dilate(m,np.ones((41,41)));s=1/8;us=cv2.resize(u*(1-md[...,None]),None,fx=s,fy=s,interpolation=cv2.INTER_AREA);ws=cv2.resize(1-md,None,fx=s,fy=s,interpolation=cv2.INTER_AREA);ac=np.zeros_like(us);wc=np.zeros_like(ws)
for g in(6,18,50,110): ww=bl(ws,g)*(1e-3**(g/50));ac+=bl(us,g)*(1e-3**(g/50));wc+=ww
S(I(np.clip(ac/np.maximum(wc,1e-9)[...,None],0,1)),'do-b',300,80,0)
S(Image.fromarray(np.dstack([np.asarray(f),(m*255).astype('uint8')])),'do-c',2000,84,900)
# planche a pagaie, doudou, sloche, paves, fond, lac
cut(full(7426234),'su-c',1100);cut(full(38724016),'ti-c',1300)
S(full(30648998).crop((0,560,2400,3100)),'sl-h',1600,82);S(full(17078843),'su-f',1500,76);S(full(11127173),'vi-h',2200,80)
f=full(17366769);u=A(f);S(f,'pa-h',2400,80);l=bl(u.mean(2),2.2);lo=bl(u.mean(2),40);j=np.clip((lo-l-.10)/.16,0,1);j=cv2.morphologyEx(j,cv2.MORPH_CLOSE,np.ones((9,9)));j=j*(bl(j,16)>.10);S(I(np.dstack([bl(j,1.5)]*3)),'pa-m',1600,80,0);I(j).save('t2.jpg')
# retouches : marque de la planche effacee, grain de sloche, mandibule
i=Image.open(O+'su-c.webp').convert('RGBA');a=np.asarray(i).copy();z=np.zeros(a.shape[:2],np.uint8)
for x,y,rx,ry in[(812,177,34,24),(883,175,22,20),(237,196,20,26),(357,271,30,14),(42,199,2,2)]: cv2.ellipse(z,(x,y),(rx,ry),0,0,360,255,-1)
a[...,:3]=cv2.inpaint(a[...,:3],z,5,cv2.INPAINT_TELEA);Image.fromarray(a).save(O+'su-c.webp',quality=88);Image.fromarray(a).resize((700,363),Image.LANCZOS).save(O+'su-c-s.webp',quality=86)
g=A(full(30648998).crop((0,560,2400,3100))).mean(2);d=np.clip((g-bl(g,26))*1.9+.5,0,1);S(I(np.dstack([d]*3)),'sl-g',1500,80)
