# geometrie exacte des lunettes (champs de distance), en cm. X largeur, Y vers l'arriere, Z haut
import numpy as np
from scipy.spatial import cKDTree
from scipy.ndimage import map_coordinates
from skimage.measure import marching_cubes
CX=3.55; smin=lambda a,b,k:(lambda h:b+(a-b)*h-k*h*(1-h))(np.clip(.5+.5*(b-a)/k,0,1))
def forme(n=720):   # contour du verre droit, centre a 0
    t=np.linspace(0,2*np.pi,n,endpoint=False); c,s=np.cos(t),np.sin(t); p=2.32+.0*t
    x=2.44*np.sign(c)*np.abs(c)**(2/p); z=np.where(s>0,1.95,2.16)*np.sign(s)*np.abs(s)**(2/p)
    x=x*(1+.045*z/2)+.10*z/2; z=z+.10*x/2.4; return np.c_[x,z]   # panto : plus large en haut, pince vers le nez en bas
V=forme()
def sd2(P,poly):    # distance signee exacte a un polygone lisse
    T=cKDTree(poly); d,i=T.query(P); n=len(poly); best=np.full(len(P),1e9)
    for o in(-1,0):
        a=poly[(i+o)%n]; b=poly[(i+o+1)%n]; ab=b-a; h=np.clip(((P-a)*ab).sum(1)/(ab*ab).sum(1),0,1)[:,None]; best=np.minimum(best,np.linalg.norm(P-a-h*ab,axis=1))
    a=poly[i]; b=poly[(i+1)%n]; e=poly[(i-1)%n]; tg=b-e; r=P-a; return np.where(tg[:,0]*r[:,1]-tg[:,1]*r[:,0]>0,-best,best)
G=.02; gx=np.arange(-.6,8.2,G); gz=np.arange(-3.3,3.1,G); A=np.stack(np.meshgrid(gx,gz,indexing='ij'),-1).reshape(-1,2)
dl=sd2(A-[CX,0],V)
an=np.arctan2(A[:,1],A[:,0]-CX); larg=.36+.13*np.clip(np.sin(an),0,1)**1.5+.05*np.clip(np.cos(an),0,1)
ext=dl-larg
boite=lambda P,c,h,r:np.linalg.norm(np.maximum(np.abs(P-c)-np.array(h)+r,0),axis=1)+np.minimum(np.max(np.abs(P-c)-np.array(h)+r,axis=1),0)-r
pont=boite(A,[0,.92],[1.25,.36],.2); ext=smin(ext,pont+.02*0,.42)
ten=boite(A,[6.32,1.34],[.72,.47],.16); ext=smin(ext,ten,.35)
D2=np.maximum(ext,-(dl+.0)).reshape(len(gx),len(gz)).astype(np.float32); DL=dl.reshape(len(gx),len(gz)).astype(np.float32)
def lu(M,x,z): return map_coordinates(M,[(np.abs(x)-gx[0])/G,(z-gz[0])/G],order=3,mode='nearest')
courbe=lambda x:x*x/(2*22.)      # la face est legerement galbee
def face(P):
    x,y,z=P.T; y=y-courbe(x); d=lu(D2,x,z); h=.205; q0,q1=d+.085,np.abs(y)-h+.085; f=np.minimum(np.maximum(q0,q1),0)+np.hypot(np.maximum(q0,0),np.maximum(q1,0))-.085
    a=np.abs(x); px,pz=a-1.17,z+.42; c,s=np.cos(.32),np.sin(.32); u,w=px*c+pz*s,-px*s+pz*c; pl=(np.sqrt((u/.17)**2+(w/.62)**2+((y-.20)/.30)**2)-1)*.17; f=smin(f,np.maximum(pl,-(lu(DL,x,z)-.05)),.16); return f
# branche
S=np.linspace(0,1,1500); L1=9.4; L2=4.6
def chemin():
    ang=np.zeros(1500); s=S*(L1+L2); ang=np.where(s>L1-1.1,np.clip((s-L1+1.1)/2.4,0,1),0); ang=ang*ang*(3-2*ang)*.80+.025; ds=s[1]; y=np.cumsum(np.cos(ang))*ds; z=-np.cumsum(np.sin(ang))*ds; x=-.00*s-.0042*np.maximum(s-3,0)**2; return np.c_[x,y,z],s,ang
CH,CS,CA=chemin(); XB,YB,ZB=6.55,courbe(6.55)+.28,1.34
TB=cKDTree(CH[:,1:])
def branche(P):      # repere : charniere droite a l'origine
    d,i=TB.query(P[:,1:]); s=CS[i]; r=P[:,1:]-CH[i,1:]; a=CA[i]; n=r[:,0]*np.sin(a)+r[:,1]*np.cos(a); tt=r[:,0]*np.cos(a)-r[:,1]*np.sin(a); b=P[:,0]-CH[i,0]
    e=lambda u,v,w:np.clip((w-u)/(v-u),0,1)**2*(3-2*np.clip((w-u)/(v-u),0,1)); hz=.46-.20*e(0,6,s)+.12*e(9,12.6,s); hx=.185-.03*e(0,7,s); bout=CS[-1]
    q0=np.abs(n)-hz+.09; q1=np.abs(b)-hx+.09; q2=np.where(s>bout-1e-6,tt,np.where(s<1e-6,-tt,-1.))
    fin=np.maximum(s-(bout-.36),0); hz2=np.sqrt(np.maximum(1-(fin/.36)**2,0)); q0=np.abs(n)-(hz*(.35+.65*hz2) if True else hz)+.09
    f=np.minimum(np.maximum(q0,q1),0)+np.hypot(np.maximum(q0,0),np.maximum(q1,0))-.09; return np.maximum(f,q2)
def maille(fn,lo,hi,h):
    ax=[np.arange(a,b+h,h) for a,b in zip(lo,hi)]; P=np.stack(np.meshgrid(*ax,indexing='ij'),-1); sh=P.shape[:3]; P=P.reshape(-1,3); f=np.concatenate([fn(P[i:i+400000]) for i in range(0,len(P),400000)]).reshape(sh)
    v,t,_,_=marching_cubes(f,0); v=v*h+np.array(lo)
    def gr(v,e=.004): g=np.stack([fn(v+np.eye(3)[k]*e)-fn(v-np.eye(3)[k]*e) for k in range(3)],1); return g/np.maximum(np.linalg.norm(g,axis=1,keepdims=True),1e-9)
    for _ in range(3): v=v-gr(v)*np.clip(fn(v),-h,h)[:,None]*.9
    return v,t[:,::-1],gr(v,.010)
def verre(N=40):     # lentille menisque : deux calottes
    c=np.array([V[:,0].mean(),V[:,1].mean()]); R=[c+(V-c)*(1.012*k/N) for k in range(N+1)]; n=len(V); vs=[];
    for e in(-.075,.075):
        for r in R: x=r[:,0]+CX; d=(r**2).sum(1); y=courbe(CX)+(x-CX)*CX/22.+d/(2*15.)-.17+e; vs.append(np.c_[x,y,r[:,1]])
    vs=np.concatenate(vs); fs=[]
    for f0,inv in((0,0),((N+1)*n,1)):
        for k in range(N):
            for i in range(n): q=[f0+k*n+i,f0+k*n+(i+1)%n,f0+(k+1)*n+(i+1)%n,f0+(k+1)*n+i]; fs.append(q[::-1] if inv else q)
    for i in range(n): a=N*n+i; b=N*n+(i+1)%n; m=(N+1)*n; fs.append([a,b,b+m,a+m])
    return vs,fs
if __name__=='__main__':
    import time; t=time.time(); v,f,n=maille(face,(-7.5,-.45,-2.85),(7.5,1.9,2.6),.022); print('face',len(v),round(time.time()-t)); np.savez('lun_face.npz',v=v,f=f,n=n)
    v,f,n=maille(branche,(-.95,-.1,-3.6),(.35,14.2,.75),.022); print('branche',len(v),round(time.time()-t),v.min(0),v.max(0)); np.savez('lun_branche.npz',v=v,f=f,n=n)
    v,q=verre(); np.savez('lun_verre.npz',v=v,f=np.array(q)); print('verre',len(v),round(time.time()-t))
