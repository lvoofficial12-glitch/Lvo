exec(open('bk_a.py').read().split('# 1 fer')[0])
import os
if os.path.exists('full/6830990.jpg') and Image.open('full/6830990.jpg').width<3000: os.remove('full/6830990.jpg')
f=full(6830990,5000);k=f.width/2400;S(f.crop(tuple(int(v*k) for v in(723,480,1823,1213))),'gl-t',2200,80);print(f.size)
f=full(3099227,3600);k=f.width/2400;c=f.crop(tuple(int(v*k) for v in(880,1350,1500,2800)));cut(c,'gl-cu',260,q=86);
im=Image.open(O+'le-2.webp');im.transpose(Image.FLIP_LEFT_RIGHT).save(O+'le-2.webp',quality=86)
im=Image.open(O+'le-1.webp');w,h=im.size;P=np.array([(96,128),(140,98),(180,70),(260,27),(340,6),(420,1),(500,5),(492,50),(470,90),(440,112),(380,121),(250,121),(150,134),(110,136)]);m=np.zeros((h,w),np.uint8);cv2.fillPoly(m,[P.astype(np.int32)],1);a=np.asarray(im)[...,3]>120;m=m*a
t=np.zeros((h,w),np.float32)
for x in range(w):
    y=np.where(m[:,x])[0]
    if len(y)>3: t[y,x]=(y-y[0])/(y[-1]-y[0])
yy,xx=np.mgrid[0:h,0:w];ey=((xx-455)**2+(yy-25)**2)<21**2;mm=bl(m*(1-ey).astype(np.float32),1.2);S(I(np.dstack([mm,t,mm*0])),'le-m',w,92,0);im.convert('RGB').resize((w*2,h*2)).save('t1.jpg')
