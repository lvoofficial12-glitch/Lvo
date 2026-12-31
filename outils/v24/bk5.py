exec(open('bk1.py').read().split('# 1 tresse')[0])
def gc(im,poly,n,W,gu=6,it=6):
    f=np.asarray(im);P=np.array(poly,np.float32);p=int((P.max(0)-P.min(0)).max()*.08);x0,y0=np.maximum(P.min(0)-p,0).astype(int);x1,y1=(P.max(0)+p).astype(int);c=f[y0:y1,x0:x1];m=np.zeros(c.shape[:2],np.float32);cv2.fillPoly(m,[(P-[x0,y0]).astype(np.int32)],1.);m=cv2.GaussianBlur(m,(0,0),gu);g=np.where(m>.95,3,np.where(m>.05,2,0)).astype(np.uint8);e=cv2.erode((m>.95).astype(np.uint8),np.ones((gu*4+1,)*2));g[e==1]=1
    cv2.grabCut(cv2.cvtColor(c,cv2.COLOR_RGB2BGR),g,None,np.zeros((1,65)),np.zeros((1,65)),it,cv2.GC_INIT_WITH_MASK);mm=((g==1)|(g==3)).astype(np.float32);mm=np.clip((cv2.GaussianBlur(mm,(0,0),1.5)-.35)*2,0,1);r=Image.fromarray(np.dstack([c,(mm*255).astype('uint8')]));r=r.crop(r.getbbox());r=r.resize((W,r.height*W//r.width),Image.LANCZOS);r.save(O+n+'.webp',quality=86);return r
f=full(10097289);k=912/900;ox,oy=.36*2400,.30*1600
a=[(527,385),(530,345),(560,315),(620,280),(680,260),(740,254),(778,260),(790,290),(782,330),(750,370),(700,400),(640,415),(580,424),(540,418)];r1=gc(f,[(x*k+ox,y*k+oy) for x,y in a],'ca-baie',420)
f=full(24427994);k=2400/639;a=[(299,1583),(312,1590),(316,1625),(335,1680),(352,1712),(358,1735),(352,1762),(332,1770),(312,1760),(305,1740),(299,1750),(292,1772),(268,1778),(246,1765),(241,1740),(248,1722),(268,1715),(290,1670),(303,1630)]
r2=gc(f,[(x*k,(y-730)*k) for x,y in a],'ca-cerise',420,4)
f=full(29449085);k=2400/1185;q=lambda L:[((x-790)*k,(y-730)*k) for x,y in L]
r3=gc(f,q([(1083,1050),(1105,1015),(1130,998),(1160,1003),(1185,1025),(1240,1035),(1300,1015),(1350,1000),(1380,1020),(1388,1070),(1375,1130),(1362,1180),(1345,1215),(1325,1212),(1335,1130),(1270,1130),(1262,1170),(1275,1228),(1255,1232),(1240,1160),(1232,1165),(1228,1222),(1210,1222),(1212,1140),(1165,1110),(1148,1070),(1120,1052),(1095,1068)]),'mo-a',520,4)
r4=gc(f,q([(1420,1060),(1440,1020),(1480,1000),(1520,1000),(1545,1030),(1552,1080),(1535,1130),(1530,1180),(1515,1200),(1520,1240),(1500,1246),(1465,1200),(1450,1190),(1430,1130)]),'mo-b',300,4)
Z=Image.new('RGB',(1700,500),'#a2c');x=0
for r in(r1,r2,r3,r4):Z.paste(r,(x,0),r);x+=r.width+10
Z.save('x1.jpg')
