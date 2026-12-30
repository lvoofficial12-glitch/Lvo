from bake20 import *
from PIL import ImageFont
import os
# feuilles
im=full('7561398',2600);a=np.asarray(im).astype(np.float32);m=mask(im).astype(np.float32)
sat=a.max(2)-a.min(2);m=np.maximum(m,np.where((a.mean(2)<150)|(sat>70),255,0)*0+0)
b=cv2.erode((m>120).astype('uint8'),np.ones((9,9)));n,lb,st,_=cv2.connectedComponentsWithStats(b);hh,ww=b.shape
L=sorted([i for i in range(1,n) if st[i,4]>25000 and st[i,0]>12 and st[i,0]+st[i,2]<ww-12 and st[i,2]<900],key=lambda i:-st[i,4]);print('feuilles',len(L),[tuple(st[i,2:]) for i in L])
S=Image.new('RGBA',(4*380,2*380),(0,0,0,0))
for k,i in enumerate(L[:8]):
    q=np.where(cv2.dilate((lb==i).astype('uint8'),np.ones((13,13)))>0,m,0);q=np.clip((q-60)*1.5,0,255);x,y,w_,h_=st[i,:4];p=np.dstack([np.clip(a*1.12,0,255),q])[max(0,y-8):y+h_+8,max(0,x-8):x+w_+8];p=Image.fromarray(p.astype('uint8'));p.thumbnail((370,370),Image.LANCZOS);S.paste(p,(k%4*380+(380-p.width)//2,k//4*380+(380-p.height)//2))
S.save(O+'ch-feuilles.webp',quality=82,method=5)
# bleuets
im=Image.open('full/4397052b.jpg').convert('RGB');a=np.asarray(im).astype(np.float32);g=B(a.mean(2),3);b=(g<118).astype('uint8');b=cv2.morphologyEx(b,cv2.MORPH_CLOSE,np.ones((15,15)));b=cv2.morphologyEx(b,cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(61,61)));n,lb,st,ce=cv2.connectedComponentsWithStats(b)
print('comp',[tuple(int(v) for v in st[i,2:]) for i in range(1,n)][:30])
L=[i for i in range(1,n) if 100<st[i,2]<330 and .84<st[i,2]/st[i,3]<1.19 and st[i,0]>8 and st[i,1]>8 and st[i,0]+st[i,2]<a.shape[1]-8 and st[i,1]+st[i,3]<a.shape[0]-8];print('bleuets',len(L))
S=Image.new('RGBA',(4*240,3*240),(0,0,0,0))
for k,i in enumerate(sorted(L,key=lambda i:-st[i,4])[:12]):
    x,y,w_,h_=st[i,:4];q=(lb==i).astype('uint8')*255;q=q[y-6:y+h_+6,x-6:x+w_+6];c=max(cv2.findContours(q,0,2)[0],key=cv2.contourArea);hu=np.zeros_like(q);cv2.drawContours(hu,[cv2.convexHull(c)],-1,255,-1);hu=B(cv2.erode(hu,np.ones((7,7))).astype(np.float32),2)
    p=a[y-6:y+h_+6,x-6:x+w_+6];p=np.clip((p/255)**.84*255*np.float32([1.0,1.06,1.18]),0,255);p=Image.fromarray(np.dstack([p,hu]).astype('uint8')).resize((236,236),Image.LANCZOS);S.paste(p,(k%4*240+2,k//4*240+2))
S.save(O+'ba-bleuets.webp',quality=84,method=5)
# brins
S=Image.new('RGBA',(6*216,112),(0,0,0,0))
for k,i in enumerate((1,7,8,9,11,13)):
    p=np.asarray(Image.open(f'br{i}.png').resize((208,104),Image.LANCZOS)).astype(np.float32);al=p[...,3];yy,xx=np.mgrid[0:104,0:208];r=np.clip(1-((xx-104)/104)**2,0,1)**.5;e=np.abs(yy-52)/(52*np.maximum(r,.2));sh=1.08-.38*np.clip(e,0,1)**3-.22*np.clip(np.abs(xx-104)/104,0,1)**4
    p[...,:3]=np.clip(p[...,:3]/p[...,:3][al>200].mean()*222*sh[...,None],0,255);S.paste(Image.fromarray(p.astype('uint8')),(k*216+4,4))
S.save(O+'tc-brins.webp',quality=86,method=5)
# navette
im=full('35533116',3000);a=np.asarray(im).astype(np.float32);sc=2800/1500
Q=np.int32([(200+x*sc,1050+(y-690)*sc) for x,y in [(35,765),(60,761),(200,771),(320,789),(410,799),(560,835),(710,865),(860,896),(1000,929),(1150,959),(1300,982),(1262,1005),(1253,1038),(1262,1064),(1150,1047),(1000,1011),(870,977),(720,944),(600,917),(450,884),(330,861),(200,824),(100,789)]])
m=np.zeros(a.shape[:2],np.uint8);cv2.fillPoly(m,[Q],255,cv2.LINE_AA)
f=(a[...,2]>118)&(m>0);f=cv2.dilate(f.astype('uint8'),np.ones((13,13)));x0,x1,y0,y1=220,2650,1150,1800
q=cv2.inpaint(a[y0:y1,x0:x1].astype('uint8'),f[y0:y1,x0:x1],7,cv2.INPAINT_TELEA);p=np.dstack([q,m[y0:y1,x0:x1]]);p=Image.fromarray(p).rotate(13.4,expand=True,resample=Image.BICUBIC);p=p.crop(p.getchannel('A').point(lambda v:255*(v>40)).getbbox());p=p.resize((1100,round(p.height*1100/p.width)),Image.LANCZOS);p.save(O+'tc-navette.webp',quality=84,method=5);print('navette',p.size)
i=im.crop((0,60,3000,1000)).resize((1500,470),Image.LANCZOS);save(np.asarray(i).astype(np.float32),'tc-chaine',74,0)
# cadres : matieres
for x,n in (('8337527','dc-noyer'),('6757411','dc-chene'),('4880794','dc-or')):
    i=full(x,1400);s=min(i.size);i=i.crop((0,0,s,s)).resize((900,900),Image.LANCZOS);i=i.rotate(90) if n=='dc-chene' else i;save(np.asarray(i).astype(np.float32),n,72,0)
i=full('3873802',2200);save(np.asarray(i.resize((1600,round(i.height*1600/i.width)))).astype(np.float32),'dc-mur',66,0)
# denim
i=full('13368318',2200);save(np.asarray(i.resize((1500,round(i.height*1500/i.width)))).astype(np.float32),'sg-denim',72,0)
