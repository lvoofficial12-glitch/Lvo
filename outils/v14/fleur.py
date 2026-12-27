from bake import *
a=np.asarray(full('35155955',2000));s=2000/672;hsv=cv2.cvtColor(a,cv2.COLOR_RGB2HSV);g=cv2.cvtColor(a,cv2.COLOR_RGB2GRAY)
reg=np.zeros(g.shape,'uint8')
for q in([(140,410),(230,385),(440,385),(440,415),(400,560),(400,640),(270,690)],[(485,740),(520,740),(520,775),(485,775)]): cv2.fillPoly(reg,[(np.array(q)*s).astype(int)],1)
gr=cv2.dilate(cv2.morphologyEx(((hsv[...,0]>32)&(hsv[...,0]<92)&(hsv[...,1]>95)).astype('uint8'),cv2.MORPH_OPEN,np.ones((9,9))),np.ones((13,13)))
bg=cv2.GaussianBlur(cv2.morphologyEx(g,cv2.MORPH_CLOSE,np.ones((41,41))),(0,0),12)
m=((reg>0)&(gr==0)&(bg.astype(int)-g>9)).astype('uint8');m=cv2.dilate(m,np.ones((7,7)))*(gr==0)
ok=((m==0)&(cv2.dilate(gr,np.ones((9,9)))==0)).astype(np.float32)
B=lambda x:cv2.GaussianBlur(x,(0,0),34)
o=B(a.astype(np.float32)*ok[...,None])/(B(ok)[...,None]+1e-4);o=o+rng.normal(0,2.2,g.shape)[...,None]
mm=cv2.GaussianBlur(cv2.dilate(m,np.ones((3,3))).astype(np.float32),(0,0),1.5)[...,None];r=np.clip(a*(1-mm)+o*mm,0,255).astype('uint8');i=Image.fromarray(r)
i.save(O+'g-fleur.webp',quality=80);c=i.crop((0,150,2000,1550));c.save(O+'fleur1.webp',quality=78);c.resize((900,630)).save(O+'fleur1-s.webp',quality=76);i.thumbnail((500,700));i.save('/tmp/fs.jpg')
