from bk import *
W=[]
for su in('','-s'):
    a=np.asarray(Image.open(O+f'qa-candy{su}.webp').convert('RGB'));H,L=a.shape[:2]
    f0=cv2.GaussianBlur(a,(0,0),1.2).astype('float32');w0=(f0[...,0]-f0[...,2]);m=np.clip((w0-24)/14,0,1);m=cv2.morphologyEx((m>.3).astype('uint8'),3,np.ones((15,15)));m=cv2.erode(m,np.ones((3,3))).astype('float32')
    c=np.asarray(Image.open(O+f'qa-candy-m{su}.webp').convert('RGB').resize((L,H)))[...,0].astype('float32')/255
    i=a.astype('float32');bl=np.clip((i[...,2]-i[...,0]+4)/16,0,1);bl=cv2.dilate(bl,np.ones((9,9)))
    yy,xx=np.mgrid[0:H,0:L].astype('float32');yy/=H;xx/=L
    al=m*(1-(yy<(.556 if su=='' else 0)).astype('float32'))*(1-cv2.erode(bl,np.ones((5,5))))
    ys=.565 if su=='' else .455
    k,l,st,_=cv2.connectedComponentsWithStats((al>.4).astype('uint8'));big1=1+np.argmax(st[1:,4]);al=al*cv2.dilate((l==big1).astype('uint8'),np.ones((9,9)));al=cv2.GaussianBlur(al,(0,0),1.6)
    g=np.exp(-(((xx-.62)/.75)**2+((yy-.36)/.8)**2)*1.6)[...,None];w=np.array([196,186,184.])*(1-g)+np.array([246,241,238.])*g
    cx=.71 if su=='' else .5
    sh=cv2.GaussianBlur(cv2.warpAffine(al,np.float32([[1,0,.035*H],[0,1,.02*H]]),(L,H)),(0,0),.03*H)[...,None];w=w*(1-.32*sh)
    w+=np.random.default_rng(3).normal(0,1.2,(H,L,1))
    r=w*(1-al[...,None])+i*al[...,None];im=Image.fromarray(np.clip(r,0,255).astype('uint8'));im.save(O+f'qa-candy0{su}.webp',quality=84);W.append(im)
s=Image.new('RGB',(1200,625));s.paste(W[0].resize((800,500)),(0,0));s.paste(W[1].resize((360,625)),(810,0));s.save('E.jpg')
