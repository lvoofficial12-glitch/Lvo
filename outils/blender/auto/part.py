import cv2,numpy as np
from PIL import Image
D='/home/claude/lvo/spec-mtl/auto2/'; L=lambda n:np.asarray(Image.open(D+n+'.webp').convert('RGB')).astype(np.float32)
a,b=L('l-rouge-brillant'),L('l-noir-satin'); H,W=a.shape[:2]; X,Y=np.meshgrid(np.arange(W),np.arange(H)); d=(X+.42*Y)/1.2-930
M=(L('m1-l').sum(2)+L('m2-l').sum(2)+L('m3-l')[...,0]+L('m3-l')[...,1])/255; M=np.clip(M,0,1)
k=(np.clip(d/3+.5,0,1)*M+(1-M)*np.clip(d/900+.5,0,1))[...,None]; o=a*(1-k)+b*k; e=(np.exp(-(d/7)**2)+.35*np.exp(-(d/45)**2)*(d<0))*M; o+=e[...,None]*np.array([200,210,215])*.8
o=np.clip(o,0,255).astype(np.uint8)[72:1080]; Image.fromarray(o).save('/home/claude/lvo/_part.png')
