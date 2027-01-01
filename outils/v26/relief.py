# rosace de platre : hauteur, normales et creux (numpy)
import numpy as np
from scipy.ndimage import gaussian_filter as gf
from PIL import Image
N=2400;y,x=np.mgrid[0:N,0:N]/(N/2)-1;y=-y;r=np.hypot(x,y)*1.06;a=np.arctan2(y,x)
S=lambda e0,e1,v:(lambda t:t*t*(3-2*t))(np.clip((v-e0)/(e1-e0),0,1))
h=np.zeros((N,N))
tore=lambda c,w,k:np.sqrt(np.clip(1-((r-c)/w)**2,0,1))*k
def feuilles(n,r0,r1,larg,ht,ph=0,lob=5,nerv=1.,recourbe=.5):
    s=2*np.pi/n;u=(a+ph+s/2)%s-s/2;t=(r-r0)/(r1-r0);tt=np.clip(t,0,1);w=larg*(np.sin(np.pi*np.clip(tt*.86+.10,0,1))**.75)*(1-.55*tt**6)
    de=.20*np.abs(np.sin(tt*np.pi*lob))**.6;d=np.abs(u*(r+1e-6))/(w*(1-de)+1e-6)/( .5*(r0+r1)) *(.5*(r0+r1))
    m=(t>0)&(t<1)&(d<1);c=np.sqrt(np.clip(1-d**2,0,1))
    o=c*.72*ht*(.55+.45*np.sin(np.pi*tt)**.5)+ht*recourbe*np.exp(-((t-.86)/.13)**2)*c
    o-=ht*.20*nerv*np.exp(-(d/.10)**2)*(1-tt);ve=np.abs(((d*.9+tt*lob*.9)%1)-.5);o-=ht*.10*nerv*np.exp(-(ve/.10)**2)*(d>.14)
    return np.where(m,o,0)
M=lambda A,B:np.maximum(A,B)
h=M(h,S(1.0,.985,r)*.030);h=M(h,(r<.955)*.030+tore(.945,.030,.045));h+=(r<.905)*(-.018)
# rang d'oves
n=48;s=2*np.pi/n;u=((a+s/2)%s-s/2)*.855;e=((u/.040)**2+((r-.853)/.050)**2);ov=np.sqrt(np.clip(1-e,0,1))*.052;co=(e>1.0)&(e<1.75);h=M(h,np.where(r<.91,ov,0));h=M(h,np.where(co&(r<.905)&(r>.80),.030,0))
u2=((a)%s-s/2)*.855;da=np.clip(1-(np.abs(u2)/(.006+.006*(r-.80)/.1))**2,0,1)**.5*.034*((r>.805)&(r<.90));h=M(h,da)
h=M(h,tore(.785,.016,.050));h=np.where(r<.772,np.maximum(h*(r>.768),.006),h)
# couronne de feuilles d'acanthe
h=M(h,feuilles(16,.45,.770,.066,.070,np.pi/16,5,1.));h=M(h,feuilles(16,.40,.755,.078,.100,0,6,1.1))
# perles
n=40;s=2*np.pi/n;u=((a+s/2)%s-s/2)*.415;pe=np.sqrt(np.clip(1-(u**2+(r-.415)**2)/.0255**2,0,1))*.040;h=np.where(r<.447,np.maximum(.050*((r<.447)&(r>.385)),0)*.55+pe,h);h=M(h,tore(.452,.012,.062));h=M(h,tore(.378,.012,.062))
h=np.where(r<.366,.022,h);h=M(h,(r<.366)*(.022+feuilles(8,.07,.360,.072,.085,np.pi/8,4,.9)));h=M(h,(r<.34)*(.030+feuilles(8,.05,.315,.064,.120,0,4,1.)))
n=8;h=M(h,(r<.19)*(.060+feuilles(8,.03,.185,.040,.095,np.pi/8,3,.8)));h=M(h,np.sqrt(np.clip(1-(r/.062)**2,0,1))*.085+.10*(r<.062))
bt=((a*12/np.pi+r*60)%1);h+=(r<.055)*.006*np.sin(a*9+r*260)
rng=np.random.default_rng(3);gr=gf(rng.normal(size=(N,N)),2.2);gr/=gr.std();gr2=gf(rng.normal(size=(N,N)),26);gr2/=gr2.std()
pro=gf(h,1.6)+gr*.00022+gr2*.0006
# dix couches de peinture : creux combles
b=gf(h,13);emp=np.maximum(b,gf(np.maximum(h,b),9))*.90+.012;dr=gf(rng.normal(size=(N,N)),(26,5));dr/=dr.std();co=gf(rng.normal(size=(N,N)),(2.4,5));co/=co.std();emp=gf(emp,5)+dr*.0003+co*.00035
def sortie(h,f):
    gx=np.gradient(h,axis=1)*N/2;gy=-np.gradient(h,axis=0)*N/2;l=np.sqrt(1+gx**2+gy**2);ao=np.clip(1-sum(np.clip(gf(h,q)-h,0,1)*k for q,k in((6,16),(18,13),(50,8))),.18,1)
    I=np.stack([(-gx/l*.5+.5),(-gy/l*.5+.5),ao],-1);I=Image.fromarray((np.clip(I,0,1)*255+.5).astype('uint8')).resize((1300,1300),Image.LANCZOS);I.save(f,quality=93,method=5)
D='/home/claude/lvo/primeau-platre/';sortie(pro,D+'net.webp');sortie(emp,D+'plein.webp')
H=np.stack([pro,emp,pro*0],-1)/.24;Image.fromarray((np.clip(H,0,1)*255).astype('uint8')).resize((650,650),Image.LANCZOS).save(D+'h.webp',quality=92)
