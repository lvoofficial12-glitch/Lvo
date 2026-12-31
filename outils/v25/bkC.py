from bk import *
K=np.ones
# fond sans dreads
f=full(4315845);a=np.asarray(f);m=((a.max(2)<92)).astype('uint8');m=big(cv2.morphologyEx(m,3,K((7,7))));md=cv2.dilate(m,K((25,25)));k=6;s=cv2.resize(a,None,fx=1/k,fy=1/k,interpolation=3);ms=cv2.resize(md,(s.shape[1],s.shape[0]),interpolation=0);b=cv2.inpaint(s,ms*255,6,cv2.INPAINT_TELEA);b=cv2.resize(b,(a.shape[1],a.shape[0]),interpolation=2);z=cv2.GaussianBlur(md.astype('float32'),(0,0),4)[...,None];b=(a*(1-z)+b*z).astype('uint8')
duo('qa-dread0',Image.fromarray(b),(.70,.55,1.12,.72,.55),(.70,.55,2.15,.52,.52),q=72)
# mochis de couleur
f=full(17942041);w,h=f.size;c=f.crop((int(.26*w),int(.29*h),int(.76*w),int(.60*h)));a=np.asarray(c);H,W=a.shape[:2];g=np.full((H,W),2,'uint8');cv2.ellipse(g,(int(.485*W),int(.44*H)),(int(.485*W),int(.44*H)),0,0,360,3,-1);cv2.ellipse(g,(int(.485*W),int(.42*H)),(int(.34*W),int(.27*H)),0,0,360,1,-1)
hs=cv2.cvtColor(a,cv2.COLOR_RGB2HSV);g[(hs[...,0]>38)&(hs[...,0]<100)&(hs[...,1]>60)]=0
cv2.grabCut(a,g,None,np.zeros((1,65)),np.zeros((1,65)),6,cv2.GC_INIT_WITH_MASK);m=big(cv2.morphologyEx(((g==1)|(g==3)).astype('uint8'),2,K((25,25))));m=cv2.morphologyEx(m,3,K((61,61)));al=soft(cv2.erode(m,K((7,7))),3);l=cv2.cvtColor(a,cv2.COLOR_RGB2GRAY).astype('float32')/255;S=hs[...,1].astype('float32')/255
y,x=np.where(al>30);bx=(x.min(),y.min(),x.max(),y.max());T=[]
for i,co in enumerate([(236,104,128),(150,190,92),(246,238,226),(255,206,84),(150,214,190),(255,176,190),(120,74,52),(206,160,116)]):
    co=np.array(co)/255;k=np.clip(S*1.25,0,1)[...,None];r=(l[...,None]**.85*1.45)*(co*k+(1-k)*np.array([.97,.95,.92]));o=np.dstack([np.clip(r*255,0,255).astype('uint8'),al])[bx[1]:bx[3],bx[0]:bx[2]];im=Image.fromarray(o);im.thumbnail((320,320),Image.LANCZOS);im.save(O+f'qa-mo{i}.webp',quality=84);T.append(im)
S2=Image.new('RGB',(8*330,330),(30,60,60));[S2.paste(t,(i*330,5),t) for i,t in enumerate(T)]
# tasse detouree
f=full(6312237);m=mask(f);bb=Image.fromarray(m).point(lambda v:255*(v>60)).getbbox();r=Image.fromarray(np.dstack([np.asarray(f),m])).crop(bb);r.thumbnail((620,620));r.save(O+'qa-mug.webp',quality=86)
S3=Image.new('RGB',(2640,1000),(60,40,80));S3.paste(S2,(0,0));S3.paste(r,(20,350),r);d=Image.open(O+'qa-dread0.webp').resize((900,562));S3.paste(d,(800,350));S3.save('C.jpg')
# axes des ongles
for su in('','-s'):
    a=np.asarray(Image.open(O+f'qa-ongles-m{su}.webp').convert('RGB'));k,l,st,ce=cv2.connectedComponentsWithStats((a[...,0]>128).astype('uint8'))
    for i in range(1,k):
        if st[i,4]<200: continue
        yy,xx=np.where(l==i);(cx,cy),(w1,h1),an=cv2.minAreaRect(np.stack([xx,yy],1).astype('float32'));print(su,'n',round(cx/a.shape[1],4),round(1-cy/a.shape[0],4),'dim/h',round(w1/a.shape[0],3),round(h1/a.shape[0],3),'ang',round(an,1),'id',a[int(cy),int(cx),1])
