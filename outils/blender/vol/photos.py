import sys,json,math;sys.argv=['x','vide']
import numpy as np,cv2
from calques import lire
from mix import ton
from lun_geo import XB,YB,ZB,CX
def im(d):
    ch=lire(f'{d}/000.exr');q=[x for x in ch if 'Combined' in x];return ton(np.dstack([ch[[y for y in q if y.endswith('.'+e)][0]] for e in 'RGB']).astype(np.float32),1.15)
A={c:im('fc_'+c) for c in('ecaille','noir','vert','miel','soleil')}
for c in('ecaille','noir','vert','miel'): cv2.imwrite(f'lunet/img/c-{c}.jpg',(A[c][:,:,::-1]*255+.5).astype(np.uint8),[1,88])
r=np.clip((A['soleil']+.004)/(A['ecaille']+.004),0,1); r=cv2.bilateralFilter(r.astype(np.float32),7,.12,4); cv2.imwrite('lunet/img/c-soleil.jpg',(r[:,:,::-1]*255+.5).astype(np.uint8),[1,90])
C=json.load(open('fe/cams.json')); a=-.10; loc=(0,-4.2,6.4); m=lambda p:[round(v,3) for v in(p[0]+loc[0],p[1]*math.cos(a)-p[2]*math.sin(a)+loc[1],p[1]*math.sin(a)+p[2]*math.cos(a)+loc[2])]
pts=[m((CX+.25+1.2,.1-2.9,-1.1)),m((0,-.2,.95)),m((-(XB-.27)-.42,YB+1.25,ZB)),m((XB+.75,YB+2.7+4.5,ZB))]
D=dict(F=round(C['foc']/36,5),pts=pts,cams=[[round(v,4) for v in[*c['c'],*c['m'][0],*c['m'][1],*c['m'][2]]] for c in C['cams']])
import re
h=open('lunet/index.html').read(); h=re.sub(r"D=(/\*DONNEES\*/null|\{\"F\".*?\]\]\}),PI=",lambda _:"D="+json.dumps(D,separators=(',',':'))+",PI=",h); open('lunet/index.html','w').write(h); print('donnees ok','"F"' in h)
