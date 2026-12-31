# recolle l'eau et la colonne de la goutte sur le decor fixe -> rgb24 sur stdout. usage: colle_eau.py dossier N repete [saut]
import sys,numpy as np; from PIL import Image
d,N,R=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); L=lambda f:np.asarray(Image.open(f).convert('RGB'),np.float32)
fond=L('ec/0000.png'); e0=L(f'{d}/0000e.png'); c0=L(f'{d}/0000c.png'); ye=810-e0.shape[0]; h,w=c0.shape[:2]; xc,yc=930,160
me=np.clip(np.arange(e0.shape[0])/14,0,1)[:,None,None]; x=np.arange(w); y=np.arange(h); mc=(np.clip(np.minimum(x,w-1-x)/10,0,1)[None]*np.clip(y/10,0,1)[:,None])[:,:,None]; mc=mc*mc*(3-2*mc); print(e0.shape,c0.shape,ye,file=sys.stderr)
F=[]
for i in range(N):
    a=fond.copy(); q=a[yc:yc+h,xc:xc+w]; q[:]=q*(1-mc)+L(f'{d}/{i:04d}c.png')*mc; q=a[ye:]; q[:]=q*(1-me)+L(f'{d}/{i:04d}e.png')*me; F.append(np.clip(a+.5,0,255).astype(np.uint8))
if len(sys.argv)>4: Image.fromarray(F[int(sys.argv[4])]).save('out/colle.png'); sys.exit()
for _ in range(R):
    for f in F: sys.stdout.buffer.write(f.tobytes())
