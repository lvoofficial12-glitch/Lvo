from bake19 import *
# pieces : fond blanc
import json
R=[]
def parts(x,pre,w,mn,bgk,thr):
    a=F(x,None,w) if w!=2400 else F(x)
    bg=cv2.resize(cv2.GaussianBlur(cv2.dilate(cv2.resize(a,None,fx=.125,fy=.125,interpolation=cv2.INTER_AREA),np.ones((bgk//8|1,)*2)),(0,0),bgk/16),(a.shape[1],a.shape[0]))
    n=np.clip(a/np.maximum(bg,1)*255,0,255);d=255-n.min(2);c=(n.max(2)-n.min(2))
    s=np.clip((B(np.maximum(d,c*1.6),1.0)-thr)*4,0,255);b=(s>120).astype('uint8');b2=cv2.morphologyEx(b,cv2.MORPH_CLOSE,np.ones((9,9)))
    k,lb,st,ce=cv2.connectedComponentsWithStats(b2);i=0
    for j in np.argsort(-st[1:,4])+1:
        X,Y,W_,H_,A_=st[j]
        if A_<mn or X<3 or Y<3: continue
        p=6;y0,y1,x0,x1=max(Y-p,0),Y+H_+p,max(X-p,0),X+W_+p
        al=np.where(cv2.dilate((lb[y0:y1,x0:x1]==j).astype('uint8'),np.ones((5,5)))>0,s[y0:y1,x0:x1],0)
        # interieur clair des pieces metalliques : remplir les petits trous
        rgb=a[y0:y1,x0:x1].copy();R.append((pre+str(i),rgb,al,W_,H_));i+=1
    print(pre,i)
parts('1476318','q',4000,2600,400,70);parts('4049356','w',2400,2500,300,40)
S=Image.new('RGB',(2000,1500),(150,190,170));x=y=0;mh=0;d=ImageDraw.Draw(S)
for n,rgb,al,W_,H_ in R[:70]:
    i=Image.fromarray(np.dstack([np.clip(rgb,0,255),al]).astype('uint8'));i.save(f'sh/{n}.png');i.thumbnail((190,190))
    if x+i.width>1990: x=0;y+=mh+6;mh=0
    S.paste(i,(x,y),i);d.text((x,y),n,fill='red',font_size=16);x+=i.width+10;mh=max(mh,i.height)
S.save('h1.jpg')
