exec(open('bk_a.py').read().split('# 1 fer')[0])
import os
if Image.open('full/8412431.jpg').width<3000: os.remove('full/8412431.jpg')
f=full(8412431,3600);k=f.width/2400;u=A(f).copy();H,W=u.shape[:2];x0,y0,x1,y1=[int(v*k) for v in(980,880,1215,1040)];dx=int(330*k);m=np.zeros((H,W),np.float32);m[y0+20:y1-20,x0+20:x1-20]=1;m=bl(m,16);sh=np.roll(u,-dx,1);sh=sh*(u[y0-30:y0,x0:x1].mean((0,1))/np.maximum(sh[y0-30:y0,x0:x1].mean((0,1)),.01));m=m[...,None];S(I(u*(1-m)+sh*m),'lj-h',2200,78)
