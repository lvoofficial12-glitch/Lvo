from bake19 import *
def tile(x,n,f,s=1024,crop=None):
    a=F(x); 
    if crop: a=a[crop[1]:crop[3],crop[0]:crop[2]]
    m=min(a.shape[:2]);a=a[:int(a.shape[1]*.62)];a=cv2.resize(a,(1700,round(1700*.62)),interpolation=cv2.INTER_AREA);lo=B(a,120);a=a-lo+lo.mean((0,1));a=f(a);save(a,n,46,0)
g=lambda a:a.mean(2,keepdims=True)
tile('11255408','g-noir',lambda a:np.clip((g(a)-60)/195,0,1)**2.1*np.array([92,96,104.])+np.array([17,18,21.]),crop=(0,300,2400,2100))
tile('12106844','g-gris',lambda a:a*.86,crop=(0,0,2400,1800))
tile('11273858','g-rose',lambda a:(a-128)*1.1+112)
tile('11255408','g-vert',lambda a:np.clip((g(a))/255,0,1)**1.35*np.array([120,150,132.])+np.array([14,30,24.]),crop=(0,700,2400,2400))
