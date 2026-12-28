from bake19 import *
import json
from cut import full
# pommes completes
a=np.asarray(fullb('28968704',4000)).astype(np.float32)[:,::-1].copy();h,w=a.shape[:2];lab=cv2.cvtColor(a.astype('uint8'),cv2.COLOR_RGB2LAB).astype(np.float32);print(a.shape)
AP=[(.352,.463,.047),(.632,.570,.038),(.692,.640,.042),(.124,.724,.048)];S=Image.new('RGB',(2000,1200),(40,90,50));xx=0
for n,(cx,cy,r) in enumerate(AP):
    cx=1-cx;X,Y,R=int(cx*w),int(cy*h),int(r*w*1.12);x0,x1,y0,y1=X-R-20,X+R+20,Y-R-20,Y+R+20
    sub=a[y0:y1,x0:x1].astype('uint8');gm=np.full(sub.shape[:2],cv2.GC_BGD,'uint8');cv2.circle(gm,(X-x0,Y-y0),R,cv2.GC_PR_BGD,-1)
    A_=lab[y0:y1,x0:x1,1]-128;Bb=lab[y0:y1,x0:x1,2]-128;red=(A_>14)&(A_>Bb*.42);c=np.zeros_like(gm);cv2.circle(c,(X-x0,Y-y0),R,1,-1);gm[red&(c>0)]=3
    c2=np.zeros_like(gm);cv2.circle(c2,(X-x0,Y-y0),int(R*.35),1,-1);gm[(c2>0)&red]=1
    cv2.grabCut(sub[...,::-1].copy(),gm,None,np.zeros((1,65)),np.zeros((1,65)),5,cv2.GC_INIT_WITH_MASK)
    m=((gm==1)|(gm==3)).astype('uint8');m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((21,21)));k,lb,st,ce=cv2.connectedComponentsWithStats(m);m=(lb==1+st[1:,4].argmax()).astype('uint8');m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,cv2.getStructuringElement(2,(25,25)))
    ct_,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);C=max(ct_,key=len);m=cv2.drawContours(np.zeros_like(m),[C],-1,1,-1)
    hu=cv2.convexHull(C);full_=cv2.drawContours(np.zeros_like(m),[hu],-1,1,-1);el=cv2.fitEllipse(hu.reshape(-1,1,2)) if len(hu)>5 else None
    E=np.zeros_like(m);cv2.ellipse(E,el,1,-1);full_=((full_+E)>0).astype('uint8');full_=(B(full_.astype(np.float32),14)>.5).astype('uint8')
    core=cv2.erode(m,np.ones((15,15)));s=sub.astype(np.float32)
    # extrapolation lisse des couleurs vers les manques
    num=s*core[...,None];den=core.astype(np.float32);f=s.copy();got=core.astype(np.float32);res=num.copy()
    for sg in(6,14,30,60):
        q=B(num,sg)/np.maximum(B(den,sg),1e-4)[...,None];ok=(B(den,sg)>.04)&(got<.5);res[ok]=q[ok];got[ok]=1
    miss=((full_>0)&(core==0)).astype(np.float32);mm=B(miss,5)[...,None];hf=s-B(s,3);dt=cv2.distanceTransform(full_,cv2.DIST_L2,5);sh=np.clip(dt/40,0,1)[...,None]*.35+.65
    o=s*(1-mm)+(res*sh+rng.normal(0,3,s.shape[:2])[...,None])*mm
    al=B(full_.astype(np.float32)*255,2);cutc(np.clip(o,0,255),al.astype('uint8'),f'i-p{n}',300,86)
    i=Image.open(O+f'i-p{n}.webp');S.paste(i,(xx,0),i);xx+=330
# atlas pieces
P={}
for n in 'q0 q1 q2 q3 q4 q5 q6 q7 q8 q9 q18 q20 q23 q25 q28 q35 w1 w2 w3 w5 w6 w10'.split(): P[n]=Image.open(f'sh/{n}.png')
for n in('w7','w8'):
    i=np.asarray(Image.open(f'sh/{n}.png')).copy();ct_,_=cv2.findContours((i[...,3]>120).astype('uint8'),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);C=max(ct_,key=len);al=cv2.drawContours(np.zeros(i.shape[:2],'uint8'),[C],-1,255,-1);al=cv2.morphologyEx(al,cv2.MORPH_CLOSE,np.ones((41,3)));i[...,3]=B(al.astype(np.float32),1);P[n]=Image.fromarray(i)
for n,g,cx,cy,r in(('z0','z0',97,203,98),('z1','z0',242,47.5,49.5),('z2','z1',75,67.5,69),('z3','z2',72,72,72.5),('z4','z2',122,213.5,87)):
    i=Image.open(f'sh/{g}.png');k=max(i.size)/300;a=np.asarray(i).copy();m=np.zeros(a.shape[:2],'uint8');cv2.circle(m,(int(cx*k),int(cy*k)),int(r*k),255,-1,cv2.LINE_AA);a[...,3]=np.minimum(a[...,3],m);R=int(r*k)+2;cX,cY=int(cx*k),int(cy*k);P[n]=Image.fromarray(a).crop((max(cX-R,0),max(cY-R,0),min(cX+R,i.width),min(cY+R,i.height)))
SZ=dict(q0=230,q1=200,q2=200,q3=190,q4=220,q5=170,q6=220,q7=190,q8=150,q9=170,q18=150,q20=130,q23=130,q25=130,q28=110,q35=95,w1=190,w2=190,w3=130,w5=130,w6=170,w10=120,w7=130,w8=130,z0=250,z1=140,z2=180,z3=170,z4=210)
A=Image.new('RGBA',(1500,1300),(0,0,0,0));x=y=0;mh=0;J=[]
for n in sorted(P,key=lambda n:-P[n].height/max(P[n].size)*SZ[n]):
    i=P[n];t=SZ[n]*1.35/max(i.size);i=i.resize((max(1,int(i.width*t)),max(1,int(i.height*t))),Image.LANCZOS)
    if x+i.width>1500: x=0;y+=mh+4;mh=0
    A.paste(i,(x,y));J.append([x,y,i.width,i.height,0 if n[0]=='z' or n=='w5' else 1]);x+=i.width+4;mh=max(mh,i.height)
A=A.crop((0,0,1500,y+mh));A.save(O+'q-pieces.webp',quality=84,method=5);print(A.size,json.dumps(J))
bg=Image.new('RGB',A.size,(226,226,222));bg.paste(A,(0,0),A);bg.thumbnail((1300,860));S.paste(bg,(0,340));S.save('h1.jpg')
# prises : par couleur
a=F('6677376',1800);h,w=a.shape[:2];hsv=cv2.cvtColor(np.clip(a,0,255).astype('uint8'),cv2.COLOR_RGB2HSV).astype(int);H_,S_,V_=[hsv[...,i] for i in range(3)]
C=dict(rose=((H_>165)&(H_<178)&(S_>140)&(V_>150)),rouge=(((H_>175)|(H_<4))&(S_>120)&(V_>90)&(a[...,2]<a[...,0]*.55)),jaune=((H_>18)&(H_<28)&(S_>110)&(V_>120)),bleu=((H_>98)&(H_<112)&(S_>110)),vert=((H_>45)&(H_<80)&(S_>70)&(V_>50)),orange=((H_>5)&(H_<14)&(S_>170)&(V_>170)))
D={}
for c,m in C.items():
    m=cv2.morphologyEx(m.astype('uint8'),cv2.MORPH_CLOSE,np.ones((13,13)));k,lb,st,ce=cv2.connectedComponentsWithStats(m);D[c]=[[round(ce[i][0]/w,3),round(ce[i][1]/h,3),round((max(st[i,2],st[i,3])/2)/w,3)] for i in range(1,k) if st[i,4]>260];print(c,len(D[c]))
json.dump(D,open('prises.json','w'))
im=Image.fromarray(a.astype('uint8'));d=ImageDraw.Draw(im)
for c,L in D.items():
    for n,(x,y,r) in enumerate(sorted(L,key=lambda q:-q[1])): d.ellipse(((x-r-.004)*w,y*h-(r+.004)*w,(x+r+.004)*w,y*h+(r+.004)*w),outline='black',width=4);d.text((x*w,y*h),c[:3]+str(n),fill='black',font_size=24)
im.thumbnail((1400,2100));im.save('h2.jpg')
