exec(open('bk_a.py').read().split('# 1 fer')[0])
f=full(6830990,5000);k=f.width/2400;u=A(f).copy();H,W=u.shape[:2]
x0,y0,x1,y1=[int(v*k) for v in(1030,350,1720,560)];dx=int(-560*k);dy=int(-190*k)
m=np.zeros((H,W),np.float32);m[y0+40:y1-40,x0+60:x1-60]=1;m=bl(m,34)
# ne pas mordre sur le bourrelet de glace sous le poisson
yy=np.arange(H)[:,None]/k;xx=np.arange(W)[None]/k;m*=1/(1+np.exp((yy-(512-.10*abs(xx-1410)*0))/7))
sh=np.roll(np.roll(u,-dx,1),-dy,0);a=u[y0:y1,x0:x1].mean((0,1));sh=sh*(bl(u,120)/np.maximum(bl(sh,120),.05)*.5+.5)
m=m[...,None];o=u*(1-m)+sh*m;f=I(o);S(f,'gl-h',2200,76);S(f.crop(tuple(int(v*k) for v in(723,480,1823,1213))),'gl-t',2200,80);f.resize((1200,800)).save('t1.jpg')
