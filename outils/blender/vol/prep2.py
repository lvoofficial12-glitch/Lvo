import sys,json,os;d,o,HM,EX=sys.argv[1],sys.argv[2],float(sys.argv[3]),float(sys.argv[4]);sys.argv=['x','vide']
import numpy as np,cv2
from calques import lire
from mix import ton
C=json.load(open(d+'/cams.json'));N=C['n'];os.makedirs(o,exist_ok=True);F=C['foc']/36;L=[f"{F} {C['shift']} {HM}"]
for k in range(N):
    h=os.path.exists(f'{d}/{k:03d}.ok') and os.path.exists(f'{d}/{k:03d}.zok');c=C['cams'][k];L.append(' '.join(map(str,[int(h),*c['c'],*c['m'][0],*c['m'][1],*c['m'][2]])))
    if not h or os.path.exists(f'{o}/d{k:03d}.f32'):continue
    ch=lire(f'{d}/{k:03d}.exr');q=[x for x in ch if 'Combined' in x];x=np.dstack([ch[[y for y in q if y.endswith('.'+e)][0]] for e in 'RGB']).astype(np.float32);(ton(x,EX)*255+.5).astype(np.uint8).tofile(f'{o}/c{k:03d}.rgb')
    ch=lire(f'{d}/z{k:03d}.exr');z=np.asarray(ch[[y for y in ch if y.split('.')[-2]=='Depth'][0]],np.float32);H,W=z.shape;m=np.array(c['m'],np.float32);U,V=np.meshgrid((np.arange(W)+.5)/W,1-(np.arange(H)+.5)/H);den=m[2,0]*(U-.5+C['shift'])/F+m[2,1]*(V-.5)/(F*W/H)-m[2,2];pl=-c['c'][2]/np.minimum(den,-.004);sol=den*z+c['c'][2]<.09;i=np.where(sol,1/pl,1/z).astype(np.float32);i=cv2.dilate(i,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(5,5)));(1/np.maximum(i,1e-4)).astype(np.float32).tofile(f'{o}/d{k:03d}.f32')
open(o+'/cams.txt','w').write('\n'.join(L)); print(o,sum(l[0]=='1' for l in L[1:]))
