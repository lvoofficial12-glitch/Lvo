exec(open('bk1.py').read().split('# 1 tresse')[0])
import sys
f=full(10097289,3000);w,h=f.size;print(w,h);c=crop(f,.36,.30,.74,.70);c.save('t_cam.jpg');print(c.size)
u=A(f);r,g,b=u[...,0],u[...,1],u[...,2];L=lum(u);yy,xx=np.mgrid[0:h,0:w];yy=yy/h;xx=xx/w
m=((L<.42)&(b>r*.90)&(xx>.38)&(xx<.70)&(yy>.34)&(yy<.66)).astype(np.uint8);m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((9,9)));m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((31,31)));m=bl=cv2.GaussianBlur(m.astype(np.float32),(0,0),3)
S(f,'ca-main',2000,78);S(I(np.dstack([m,m,m])),'ca-m',1000,80,0);I(u*(.3+.7*m[...,None])).resize((1000,668)).save('t_m.jpg')
f=full(24427994);f.resize((900,f.height*900//f.width)).save('t_ce.jpg');print(f.size)
f=full(29449085);f.resize((1200,f.height*1200//f.width)).save('t_mo.jpg');print(f.size)
