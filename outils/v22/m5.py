from bake20 import *
from PIL import ImageFont
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
def police(n,ax=None):
    f=TTFont('/home/claude/lvo/m100/fonts/'+n+'.woff2');f.flavor=None
    if ax: f=instancer.instantiateVariableFont(f,ax)
    f.save('/tmp/'+n+'.ttf');return '/tmp/'+n+'.ttf'
im=Image.open('full/4397052b.jpg').convert('RGB');a=np.asarray(im).astype(np.float32);g=B(a,3);d=g[...,0]-g[...,2];b=((d<4)&(g.mean(2)<200)).astype('uint8');b=cv2.morphologyEx(b,cv2.MORPH_CLOSE,np.ones((21,21)));b=cv2.morphologyEx(b,cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(71,71)));n,lb,st,ce=cv2.connectedComponentsWithStats(b)
L=[i for i in range(1,n) if 150<st[i,2]<340 and .9<st[i,2]/st[i,3]<1.11 and st[i,0]>8 and st[i,1]>8 and st[i,0]+st[i,2]<a.shape[1]-8 and st[i,1]+st[i,3]<a.shape[0]-8 and st[i,4]/(st[i,2]*st[i,3])>.72];print('bleuets',len(L))
S=Image.new('RGBA',(4*240,3*240),(0,0,0,0))
for k,i in enumerate(sorted(L,key=lambda i:-st[i,4])[:12]):
    x,y,w_,h_=st[i,:4];q=(lb==i).astype('uint8')*255;q=q[y-6:y+h_+6,x-6:x+w_+6];c=max(cv2.findContours(q,0,2)[0],key=cv2.contourArea);hu=np.zeros_like(q);cv2.drawContours(hu,[cv2.convexHull(c)],-1,255,-1);hu=B(cv2.erode(hu,np.ones((9,9))).astype(np.float32),2)
    p=a[y-6:y+h_+6,x-6:x+w_+6];p=np.clip((p/255)**.80*255*np.float32([.98,1.05,1.2]),0,255);p=Image.fromarray(np.dstack([p,hu]).astype('uint8')).resize((236,236),Image.LANCZOS);S.paste(p,(k%4*240+2,k//4*240+2))
S.save(O+'ba-bleuets.webp',quality=84,method=5)
# navette : marques de fils
p=np.asarray(Image.open(O+'tc-navette.webp').convert('RGBA')).astype(np.float32);
for x in (79,121,172,258,340,426,512,603):
    s=p[:,x+18:x+46].copy() if x>200 else p[:,x+14:x+28].copy();w=s.shape[1];t=slice(x-w//2,x-w//2+w);f=np.clip(1-np.abs(np.linspace(-1,1,w))**4,0,1)[None,:,None];p[:,t,:3]=p[:,t,:3]*(1-f)+s[...,:3]*f
Image.fromarray(np.clip(p,0,255).astype('uint8')).save(O+'tc-navette.webp',quality=84,method=5)
# cartes
W,H=880,1232;fT=police('big-shoulders-display-latin-wght-normal',{'wght':800});fS=police('familjen-grotesk-latin-wght-normal',{'wght':600})
C=[('28646306','Harfang des neiges','Toundra','01',(.30,.52),1.0,(196,214,232)),('35986458','Renard roux','Forêt boréale','02',(.43,.42),1.0,(236,128,60)),('30004291','Loup gris','Forêt boréale','03',(.5,.46),1.0,(160,170,184)),('4781925','Baleine à bosse','Fleuve','04',(.52,.45),1.0,(56,160,220))]
T=Image.new('RGB',(4*460,650))
for k,(x,nom,lieu,no,fo,z,co) in enumerate(C):
    im=full(x,3000);m=Image.fromarray(mask(im));ar=W/H;w,h=im.size;cw=min(w,h*ar)/z;ch=cw/ar;x0=min(max(0,fo[0]*w-cw/2),w-cw);y0=min(max(0,fo[1]*h-ch/2),h-ch);bx=tuple(int(v) for v in(x0,y0,x0+cw,y0+ch))
    a=np.asarray(im.crop(bx).resize((W,H),Image.LANCZOS)).astype(np.float32);ma=np.asarray(m.crop(bx).resize((W,H),Image.LANCZOS)).astype(np.float32)/255
    yy,xx=np.mgrid[0:H,0:W];c=np.float32(co)
    # fond regraduee, sujet net
    bg=B(a,16);bg=bg*.45+c*.42*(1.15-yy/H)[...,None];a=np.where(1,a*ma[...,None]+bg*(1-ma[...,None]),0);a=a*(1-.72*np.clip((yy-H*.70)/(H*.26),0,1)**1.3)[...,None]*(1-.35*np.clip((H*.16-yy)/(H*.16),0,1))[...,None]
    i=Image.fromarray(np.clip(a,0,255).astype('uint8'));d=ImageDraw.Draw(i);d.rounded_rectangle((26,26,W-27,H-27),34,outline=(244,240,228),width=5)
    s=118
    while ImageFont.truetype(fT,s).getlength(nom.upper())>W-150: s-=4
    F_=ImageFont.truetype(fT,s);d.text((74,H-88),nom.upper(),font=F_,fill=(250,247,238),anchor='ls');d.text((76,H-222 if s>96 else H-205),lieu,font=ImageFont.truetype(fS,38),fill=(250,247,238),anchor='ls');d.text((W-74,96),no+' / 04',font=ImageFont.truetype(fS,40),fill=(250,247,238),anchor='rs');d.text((74,96),'Série Côte-Nord',font=ImageFont.truetype(fS,40),fill=(250,247,238),anchor='ls')
    i.save(O+f'lc-{k+1}.webp',quality=82,method=5);tx=np.asarray(i).astype(np.float32);txm=((tx.min(2)>225)&(np.abs(tx-np.asarray(Image.fromarray(np.clip(a,0,255).astype("uint8"))).astype(np.float32)).max(2)>8)).astype(np.float32)
    Image.fromarray((np.dstack([ma,B(txm,1),ma*0])*255).clip(0,255).astype('uint8')).resize((W//2,H//2),Image.LANCZOS).save(O+f'lc-m{k+1}.webp',quality=88);i.thumbnail((450,640));T.paste(i,(k*460,0))
T.save('x1.jpg',quality=90)
i=Image.open(O+'ba-bleuets.webp');print(i.size)
