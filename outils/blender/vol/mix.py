import numpy as np,cv2,sys,glob,os
from post import finir
d=sys.argv[1]; Ls=sorted(glob.glob(d+'/L*.npy')); K={os.path.basename(f)[:-4]:np.load(f).astype(np.float32) for f in glob.glob(d+'/*.npy')}
def ton(x,ex=1.): 
    x=x*ex; x=x@np.float32([[.90,.03,.02],[.07,.93,.08],[.03,.04,.90]]); return np.clip((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0,1)**(1/2.2)
def image(p,larg=.95,ph=1.,contre=1.,fond=.3,ex=1.):
    r=K['PHARE']*ph+K['ECLAT']*.6+K['CONTRE']*contre+K['FOND']*fond
    for i in range(len(Ls)): r=r+K[f'L{i:02d}']*np.exp(-((i-p)/larg)**2)
    return (ton(r,ex)[:,:,::-1]*255).astype(np.uint8)
if __name__=='__main__':
    P=float(sys.argv[4]) if len(sys.argv)>4 else 900; T=[image(*a,ex=float(sys.argv[3])) for a in((-5,1,0),(2,1.3,.2),(5,1.3,1),(8,1.3,1),(11,1.3,1),(5,4,1))]; T=[cv2.resize(t,(int(P),int(P*t.shape[0]/t.shape[1])),interpolation=cv2.INTER_AREA) for t in T]
    cv2.imwrite(sys.argv[2],np.vstack([np.hstack(T[i:i+2]) for i in(0,2,4)]))
