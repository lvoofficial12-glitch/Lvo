from bake19 import *
import json
from cut import full
# ---- pommes (photo retournee)
a=F('28968704',2000)[:,::-1].copy();h,w=a.shape[:2]
AP=[(.352,.463,.047),(.632,.570,.038),(.692,.640,.042),(.124,.724,.048),(.127,.562,.047),(.246,.900,.049),(.297,.245,.041),(.090,.330,.034),(.435,.735,.047)]
lab=cv2.cvtColor(a.astype('uint8'),cv2.COLOR_RGB2LAB).astype(np.float32);out=[];bg=a.copy();shots=[]
for n,(cx,cy,r) in enumerate(AP):
    cx=1-cx;X,Y,R=int(cx*w),int(cy*h),int(r*w*1.12);x0,x1,y0,y1=max(X-R-14,0),min(X+R+14,w),max(Y-R-14,0),min(Y+R+14,h)
    sub=a[y0:y1,x0:x1].astype('uint8');gm=np.full(sub.shape[:2],cv2.GC_BGD,'uint8');cv2.circle(gm,(X-x0,Y-y0),R,cv2.GC_PR_BGD,-1)
    A_=lab[y0:y1,x0:x1,1]-128;Bb=lab[y0:y1,x0:x1,2]-128;red=(A_>14)&(A_>Bb*.42);c=np.zeros_like(gm);cv2.circle(c,(X-x0,Y-y0),R,1,-1);gm[(red)&(c>0)]=cv2.GC_PR_FGD
    c2=np.zeros_like(gm);cv2.circle(c2,(X-x0,Y-y0),int(R*.35),1,-1);gm[(c2>0)&red]=cv2.GC_FGD
    cv2.grabCut(sub[...,::-1].copy(),gm,None,np.zeros((1,65)),np.zeros((1,65)),6,cv2.GC_INIT_WITH_MASK)
    m=((gm==1)|(gm==3)).astype('uint8');m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((7,7)));k,lb,st,ce=cv2.connectedComponentsWithStats(m);m=(lb==1+st[1:,4].argmax()).astype('uint8');m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,cv2.getStructuringElement(2,(25,25)))
    ct_,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);m=cv2.drawContours(np.zeros_like(m),ct_,-1,255,-1)
    al=B(m.astype(np.float32),1.3);out.append((n,x0,y0,a[y0:y1,x0:x1].copy(),al));
    M=np.zeros((h,w),np.float32);M[y0:y1,x0:x1]=cv2.dilate(m,np.ones((15,15)));shots.append(M)
# remplissage : feuillage ou ciel pris a cote
OFF={0:(-330,-150),1:(-330,-330),2:(-300,-420),3:(-260,-330),4:(-190,-420),5:(-330,40),6:(230,60),7:(150,-120),8:(-420,-430)}
allm=np.clip(sum(shots),0,255)
base=a.copy()
np.save('/tmp/pm.npy',allm)
g=cv2.inpaint(a.astype('uint8'),(allm>20).astype('uint8')*255,9,cv2.INPAINT_TELEA).astype(np.float32)
Image.fromarray(np.clip(g,0,255).astype('uint8')).save('/tmp/pg.jpg')
S=Image.new('RGB',(2000,1500),(200,60,200));x=0
for n,x0,y0,rgb,al in out:
    i=Image.fromarray(np.dstack([rgb,al]).astype('uint8'));S.paste(i,(x%1900,(x//1900)*260),i);x+=235
i=Image.fromarray(g.astype('uint8'));i.thumbnail((1470,980));S.paste(i,(0,520));S.save('h2.jpg')
import pickle;pickle.dump((a,out,shots),open('/tmp/ap.pkl','wb'))
# ---- roues dentees laiton
a=F('3785926');l=a.max(2);m=(B(l,1.5)>38).astype('uint8');m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((5,5)));k,lb,st,ce=cv2.connectedComponentsWithStats(m)
S=Image.new('RGB',(2000,700),(150,190,170));x=0;Z=[]
for j in (np.argsort(-st[1:,4])+1)[:10]:
    X,Y,W_,H_,A_=st[j];al=np.where(lb[Y:Y+H_,X:X+W_]==j,np.clip((B(l,1)[Y:Y+H_,X:X+W_]-30)*6,0,255),0);r=np.dstack([a[Y:Y+H_,X:X+W_],al]).astype('uint8');Z.append(r);i=Image.fromarray(r);i.save(f'sh/z{len(Z)-1}.png');i.thumbnail((300,300));S.paste(i,(x%1900,x//1900*310),i);x+=300
S.save('h1.jpg');print(len(Z))
