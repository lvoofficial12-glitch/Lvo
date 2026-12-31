# physique d'une goutte (cm, s) : goutte pendante (Young-Laplace), chute, cratere, jet et ondes capillaires-gravite. Tout est periodique (T=1 s reelle)
import numpy as np
from scipy.special import j0
G=981.; SG=73.; CAP=G/SG; T=1.; RB=.34; CH=8.6     # rayon mouille sous le bec, hauteur de chute
def laplace(b,n=2600,ds=.0011):       # apex en bas, z vers le haut
    x,z,p=1e-6,0.,0.; X=[x];Z=[z]
    for _ in range(n):
        k=1/b-CAP*z+(1/b if x<1e-4 else 0)-(np.sin(p)/x if x>=1e-4 else 0)+(1/b if x>=1e-4 else 0); 
        x+=np.cos(p)*ds; z+=np.sin(p)*ds; p+=k*ds; X.append(x);Z.append(z)
        if x<.02 and z>.05 or p>np.pi*1.05 or p<-.3: break
    return np.array(X),np.array(Z)
def famille():
    F=[]
    for b in np.linspace(.75,.150,90):
        X,Z=laplace(b); i=np.argmax(X[:900]) if 0 else None
        # jusqu'au point ou le rayon vaut RB, apres le ventre si possible
        c=np.where((X[:-1]-RB)*(X[1:]-RB)<=0)[0]
        for q in c[:2]:
            x,z=X[:q+1],Z[:q+1]; v=np.pi*np.trapezoid(x*x,z); F.append((v,z[-1],x,z))
    F.sort(key=lambda f:f[0]); return [f for f in F if f[0]>.002]
FA=famille(); VM=FA[-1][0]
def pendante(v,m=160):   # rayon en fonction de la distance sous le bec (0..L)
    i=np.searchsorted([f[0] for f in FA],v); f=FA[min(i,len(FA)-1)]; s=np.linspace(0,1,m)**.8; L=f[1]; d=L*(1-(1-s)**1.0); z=L-d; o=np.argsort(f[3]); return d,np.interp(z,f[3][o],f[2][o]),L
VR=.10*VM; TC=.060; RG=(3*(VM-VR)/(4*np.pi))**(1/3)   # goutte liberee
def bec(t):      # profil sous le bec a l'instant t dans [0,T)
    if t<T-TC:
        v=VR+(VM-VR)*(t/(T-TC))**.85; d,r,L=pendante(v); osc=1+.35*np.exp(-t/.022)*np.cos(t*2*np.pi*38)*(t<.2); return d*max(.55,osc),r/np.sqrt(max(.55,osc)),None
    p=(t-(T-TC))/TC; d,r,L=pendante(VM); ch=.5*G*(p*TC)**2*.55; col=.30*L; w=1/(1+np.exp(-(d-col)/(.045*L))); d2=d+ch*w; pin=1-(.985*p**1.6)*np.exp(-((d-col)/(.16*L*(1+p)))**2); rr=r*pin; bas=d>col; rs=np.sqrt(np.maximum(0,RG**2-(d2-(d2[-1]-RG))**2)); m=p**2; rr=np.where(bas,rr*(1-m)+np.maximum(rs,rr*.25*(1-m))*m,rr); return d2,rr,None
Dd=bec(T-1e-6)[0][-1]-RG; V0=G*TC*.55   # centre et vitesse au detachement
HC=CH-Dd-RG*.4; TI=(-V0+np.sqrt(V0*V0+2*G*HC))/G
def goutte(t):   # centre (distance sous le bec) et aplatissement, sinon None
    if t>TI+.003: return None
    a=.16*np.exp(-t/.09)*np.cos(2*np.pi*31*t); return Dd+V0*t+.5*G*t*t,1+a
K=np.linspace(.02,14,1500); W=np.sqrt(G*K+SG*K**3); A=.62
H0=-(K*A)**2*np.exp(-(K*A)**2/4)*A*A/4     # impulsion de volume nul
def onde(r,t):
    h=np.zeros_like(r)
    for n in range(3):
        u=t-TI+n*T
        if u<=0: continue
        am=np.exp(-(.028*K*K+1.25)*u)*np.sin(W*u)*H0*K*(1-np.exp(-(u/.006)**2)); h+=(j0(np.outer(r,K))*am).sum(1)*(K[1]-K[0])
    return h
_r=np.linspace(0,3,120); AMP=.95/abs(min(onde(np.array([0.]),TI+u)[0] for u in np.linspace(.003,.05,40)))
def surface(r,t):
    h=onde(r,t)*AMP; j=np.clip(h,0,None)*np.exp(-(r/.55)**2); return h+j*j*1.1
if __name__=='__main__':
    import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as pl
    print('volume max',round(VM,4),'rayon goutte',round(RG,3),'impact',round(TI,3),'familles',len(FA)); r=np.linspace(0,8,700); f,a=pl.subplots(4,5,figsize=(20,13))
    for ax,t in zip(a.flat,[.0,.3,.7,.93,.955,.97,.985,.995,.05,.12,TI+.004,TI+.012,TI+.025,TI+.045,TI+.065,TI+.09,TI+.12,TI+.2,TI+.4,TI+.7]):
        h=surface(r,t); ax.plot(np.r_[-r[::-1],r],np.r_[h[::-1],h],'b'); d,x,_=bec(t); ax.plot(x,CH-d,'r');ax.plot(-x,CH-d,'r'); g=goutte(t)
        if g: th=np.linspace(0,6.3,60); ax.plot(RG*np.cos(th)/g[1]**.5,CH-g[0]+RG*g[1]*np.sin(th),'g')
        ax.set_title(f't={t:.3f} max={h.max():.2f} min={h.min():.2f}'); ax.set_aspect('equal'); ax.set_xlim(-4,4); ax.set_ylim(*((6.6,9) if t>.2 and t>TI+.5 or t<.01 or .25<t<.31 else (-1.5,9)))
    pl.tight_layout(); pl.savefig('out/phys.png',dpi=55)
