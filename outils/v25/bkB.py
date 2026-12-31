from bk import *
K=np.ones
# 10 dos
f=full(1084718);h=hsv(f);m=((h[...,0]<30)&(h[...,1]>14)&(h[...,1]<150)&(h[...,2]>95)).astype('uint8');m=cv2.morphologyEx(big(cv2.morphologyEx(m,3,K((25,25)))),2,K((25,25)));mm=mask(f)>100;m=m|0;m=(m&mm.astype('uint8'));m=cv2.morphologyEx(big(m),3,K((61,61)));duo('qa-dos',f,(.55,.55,1.18,.60,.54),(.55,.55,1.9,.52,.5),[cv2.GaussianBlur(mask(f),(0,0),4)])
# 11 tasses
f=full(6312177);m=(mask(f)>128).astype('uint8');m=cv2.morphologyEx(m,2,K((5,5)));duo('qa-tasse',f,(.43,.58,1.16,.665,.54),(.43,.58,1.55,.5,.44),[soft(m,2)])
# 12 peche
f=full(11063842);a=np.asarray(f);b=a
for _ in range(3): b=cv2.bilateralFilter(b,15,34,15)
b=cv2.GaussianBlur(b,(0,0),2.2).astype('float32');L=cv2.GaussianBlur(cv2.cvtColor(a,cv2.COLOR_RGB2GRAY),(0,0),26).astype('float32');hi=np.clip((L-150)/70,0,1)**2.2;b=(b-128)*1.16+134;b=b+hi[...,None]*np.array([64,62,54]);ls=np.clip(b,0,255).astype('uint8')
duo('qa-peche',f,(.54,.665,1.22,.68,.52),(.54,.665,1.75,.5,.45),extra={'qa-peche1':Image.fromarray(ls)})
# 13 sax
f=full(28653607);duo('qa-sax',f,(.62,.55,1.10,.68,.52),(.60,.60,2.5,.5,.45))
# 14 bols
f=full(6252088);b1=poly((1600,2400),[(.055,.50),(.09,.455),(.16,.43),(.27,.42),(.36,.425),(.44,.45),(.50,.485),(.515,.51),(.505,.72),(.49,.80),(.45,.93),(.40,1),(.12,1),(.085,.88),(.07,.72)]);b2=poly((1600,2400),[(.53,.70),(.55,.65),(.62,.61),(.74,.595),(.87,.61),(.96,.65),(.995,.70),(.985,1),(.53,1)])
duo('qa-bols',f,(.5,.62,1.02,.56,.60),(.30,.62,1.75,.5,.52),[soft(b1,4),soft(b2,4)])
# 16 spa
f=full(23349910);duo('qa-spa',f,(.55,.36,.72,.68,.44),(.55,.36,1.12,.5,.40))
# 17 brownie
f=full(31780664);P=[(.54,.20),(.63,.25),(.74,.34),(.85,.44),(.90,.50),(.86,.55),(.74,.60),(.65,.66),(.55,.72),(.44,.75),(.39,.72),(.33,.65),(.21,.57),(.14,.50),(.06,.44),(.15,.39),(.30,.31),(.46,.22)]
m=poly((3600,2400),P);a=np.asarray(f);g=np.full(m.shape,2,'uint8');g[cv2.dilate(m,K((61,61)))>0]=3;g[cv2.erode(m,K((91,91)))>0]=1;s4=lambda z:cv2.resize(z,(600,900),interpolation=0);gs=s4(g);cv2.grabCut(cv2.resize(a,(600,900)),gs,None,np.zeros((1,65)),np.zeros((1,65)),5,cv2.GC_INIT_WITH_MASK);m2=cv2.resize(((gs==1)|(gs==3)).astype('uint8'),(2400,3600));m2=big(cv2.morphologyEx(cv2.morphologyEx(m2,3,K((41,41))),2,K((41,41))));al=soft(m2,3)
y,x=np.where(al>40);cx,cy=(x.min()+x.max())//2,(y.min()+y.max())//2;r=max(x.max()-x.min(),y.max()-y.min())//2+20;rg=np.dstack([a,al]);rg=cv2.copyMakeBorder(rg,300,300,300,300,cv2.BORDER_CONSTANT,value=0)[cy-r+300:cy+r+300,cx-r+300:cx+r+300];sv(cv2.resize(rg,(1200,1200),interpolation=cv2.INTER_AREA),'qa-brpiece',84);print('piece',cx/2400,cy/3600,r)
fo=cv2.GaussianBlur(a,(0,0),26).astype('float32')*.46;duo('qa-brfond',Image.fromarray(np.clip(fo,0,255).astype('uint8')),(cx/2400,cy/3600,1.0,.68,.52),(cx/2400,cy/3600,1.35,.5,.45),q=74)
# 18 sous-sol
f=full(40440114);m=poly((1600,2400),[(0,.735),(.08,.70),(.30,.665),(.40,.645),(.50,.665),(.515,.69),(.60,.70),(.62,.665),(.80,.655),(.93,.675),(1,.755),(1,1),(0,1)]);n=poly((1600,2400),[(0,.60),(.09,.60),(.09,.715),(.0,.80)])|poly((1600,2400),[(.566,.6),(.574,.6),(.574,.725),(.566,.725)]);m=m&(1-n);duo('qa-sol',f,(.5,.62,1.08,.5,.62),(.55,.62,2.0,.5,.52),[soft(m,2)])
# 19 verre
f=full(12973203);b=poly((3600,2400),[(.432,.355),(.52,.337),(.66,.334),(.76,.342),(.799,.357),(.802,.42),(.804,.50),(.795,.535),(.765,.56),(.72,.58),(.68,.592),(.56,.592),(.51,.58),(.455,.555),(.432,.52),(.43,.44)]);duo('qa-verre',f,(.617,.50,.80,.70,.52),(.617,.50,1.30,.5,.47),[soft(b,4)])
# 20 levres
f=full(7290083);h=hsv(f);p=poly(h.shape,[(.272,.60),(.31,.555),(.36,.50),(.41,.45),(.45,.44),(.485,.452),(.52,.44),(.56,.45),(.61,.50),(.66,.555),(.70,.60),(.665,.63),(.62,.685),(.55,.708),(.48,.712),(.41,.70),(.35,.675),(.31,.635)]);d=poly(h.shape,[(.29,.592),(.36,.568),(.47,.562),(.56,.565),(.64,.575),(.69,.597),(.60,.575),(.48,.571),(.36,.578)]);m=cv2.GaussianBlur((p&(1-d)).astype('float32')*255,(0,0),16).astype('uint8');duo('qa-levres',f,(.485,.58,1.5,.665,.52),(.485,.58,2.1,.5,.45),[m])
# 15 mariachi, 3 rideau, 7 escalier
f=full(18047525);duo('qa-maria',f,(.52,.52,1.10,.66,.60),(.52,.52,2.0,.5,.52),q=74)
f=full(35962860);duo('qa-rideau',f,(.5,.45,1.05,.5,.5),(.5,.45,2.2,.5,.5),q=74)
f=full(36623904);print(f.size);i=ImageOps.fit(f,(1100,1500),Image.LANCZOS);i.save(O+'qa-escalier.webp',quality=82)
wall('qa-dos qa-dos-m qa-tasse qa-tasse-m qa-peche qa-peche1 qa-sax qa-bols qa-bols-m qa-spa qa-brfond qa-brpiece qa-sol qa-sol-m qa-verre qa-verre-m qa-levres qa-levres-m qa-maria qa-escalier'.split(),'B.jpg')
wall('qa-dos-s qa-tasse-s qa-peche1-s qa-sax-s qa-bols-s qa-spa-s qa-brfond-s qa-sol-s qa-verre-s qa-levres-s qa-maria-s qa-rideau-s'.split(),'Bs.jpg',300)
