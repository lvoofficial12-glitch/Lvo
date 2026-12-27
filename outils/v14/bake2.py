from bake import *
from scipy.interpolate import CubicSpline
a=base(4392068);h,w=a.shape[:2];hsv=cv2.cvtColor(a.astype('uint8'),cv2.COLOR_RGB2HSV)
z=np.zeros((h,w),'uint8');cv2.circle(z,(1003,712),400,255,-1)
d=((hsv[...,1]>90)&(z>0)&(hsv[...,2]>95)).astype('uint8');d=cv2.morphologyEx(d,cv2.MORPH_OPEN,np.ones((9,9)));cs,_=cv2.findContours(d,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);c=max(cs,key=cv2.contourArea);el=cv2.fitEllipse(cv2.convexHull(c));print(el,[round(el[0][0]/w,4),round(el[0][1]/h,4)])
m=np.zeros((h,w),'uint8');cv2.ellipse(m,(el[0],(el[1][0]+6,el[1][1]+6),el[2]),255,-1);m=cv2.GaussianBlur(m,(0,0),3);l=L(a)/255
lo=np.array([40,62,14.]);hi=np.array([176,196,92.]);wh=np.array([244,248,222.]);t=np.clip((l-.2)/.52,0,1)[...,None];g=lo+(hi-lo)*t;t2=np.clip((l-.72)/.16,0,1)[...,None];g=g*(1-t2)+wh*t2;sv(g,m,'l-matcha')
r=full('11067263').rotate(-52,expand=True,resample=Image.BICUBIC);k=r.size[0]/1600;A=np.asarray(r)
C=[[(330,655),(385,700),(452,790),(493,890),(497,965),(486,1040),(462,1100)],[(550,640),(607,720),(643,820),(651,910),(638,985),(600,1080)],[(738,640),(797,730),(835,820),(840,900),(812,985),(757,1070)],[(872,630),(950,705),(990,800),(994,890),(962,985),(893,1066)],[(1052,640),(1105,730),(1136,835),(1132,910),(1095,985),(1036,1030)]]
def cv(p):
    p=np.array(p,float)*k;y=np.linspace(p[0,1],p[-1,1],160);return np.c_[CubicSpline(p[:,1],p[:,0])(y),y]
top=lambda x:np.interp(x,[330,360,560,740,830,900,990,1060,1100],[652,648,642,644,634,630,642,664,690]);bot=lambda x:np.interp(x,[440,600,760,900,1000,1090],[1098,1078,1066,1058,1040,1005])
for n in range(4):
    a_,b_=cv(C[n]),cv(C[n+1]);xs=np.linspace(a_[0,0],b_[0,0],40)/k;tp=np.c_[xs,top(xs)]*k;xb=np.linspace(b_[-1,0],a_[-1,0],40)/k;bt=np.c_[xb,bot(xb)]*k
    P=np.vstack([tp,b_,bt,a_[::-1]]);m=np.zeros(A.shape[:2],'uint8');cv2.fillPoly(m,[np.round(P*16).astype(np.int32)],255,cv2.LINE_AA,4);m=cv2.erode(m,np.ones((5,5)));m=cv2.GaussianBlur(m,(0,0),1.3)
    ys,xs=np.where(m>10);q=np.dstack([A,m])[ys.min():ys.max()+1,xs.min():xs.max()+1];Image.fromarray(q).save(O+f'k-maki{n+1}.webp',quality=84);print(q.shape)
S=Image.new('RGB',(1900,760),(190,60,40));x=10
for n in range(4): q=Image.open(O+f'k-maki{n+1}.webp');S.paste(q,(x,10),q);x+=q.width+20
b=Image.open(O+'4392068.webp').convert('RGB');q=Image.open(O+'l-matcha.webp');b.paste(q,(0,0),q);b.thumbnail((700,700));S.paste(b,(1250,10));S.save('/tmp/q.jpg')
