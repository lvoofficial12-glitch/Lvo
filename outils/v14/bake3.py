from bake import *
im=full('4392068');lay=Image.open(O+'l-matcha.webp');s=im.width/2000
b=im.copy();q=lay.resize((im.width,int(1400*s)),Image.LANCZOS);b.paste(q,(0,int(((im.height/s-1400)//2)*s)),q)
m=mask(im);bb=(m>110).astype('uint8');k,lb,st,_=cv2.connectedComponentsWithStats(bb);c=1+st[1:,4].argmax();m=np.where(cv2.dilate((lb==c).astype('uint8'),np.ones((7,7)))>0,m,0);m=np.clip((m.astype(np.float32)-60)*1.5,0,255).astype('uint8')
ys,xs=np.where(m>100);x0,x1,y0,y1=xs.min()-6,xs.max()+7,ys.min()-6,ys.max()+7
for n,i in(('k-latte',im),('k-lattev',b)):
    p=Image.fromarray(np.dstack([np.asarray(i),m])[y0:y1,x0:x1]);p=p.resize((1300,int(1300*p.height/p.width)),Image.LANCZOS);p.save(O+n+'.webp',quality=84);print(p.size)
for n in range(1,5):
    p=Image.open(O+f'k-maki{n}.webp');p=p.resize((int(p.width*.62),int(p.height*.62)),Image.LANCZOS);a=np.asarray(p).copy();a[...,:3]=cv2.bilateralFilter(a[...,:3].copy(),7,26,5);Image.fromarray(a).save(O+f'k-maki{n}.webp',quality=84);print(p.size)
h=full('6419384x'.replace('x',''),3600);h.save(O+'g-table.webp',quality=74,method=5);print(h.size)
