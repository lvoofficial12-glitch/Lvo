import cv2,numpy as np,os,glob,subprocess
from masques import *
D='/home/claude/lvo/spec-mtl/'; os.makedirs(D+'auto',exist_ok=True)
from PIL import Image
for f in glob.glob('out/[lf]-*.png')+glob.glob('out/arr*.png'):
    n=os.path.basename(f)[:-4]; im=Image.open(f).convert('RGB')
    if n[2:]=='noir-satin':
        M,_,_=panneaux(n[0]); q=cv2.resize(np.any(list(M.values()),0).astype(np.float32),im.size,interpolation=cv2.INTER_AREA)[...,None]; a=np.asarray(im).astype(np.float32)/255; im=Image.fromarray(((a*(1-q)+q*a**1.22*.80)*255).astype(np.uint8))
    if n.startswith('arr'): a=np.asarray(im).astype(np.float32)/255; im=Image.fromarray(((a**1.2*.84)*255).astype(np.uint8))
    im.save(D+f'auto/{n}.webp',quality=88,method=6)
for k,(W,H) in dict(l=(1600,900),f=(900,1120)).items():
    M,x,y=panneaux(k); h,w=x.shape; lab=np.zeros((h,w),np.uint8)
    for i,n in enumerate(N): lab[M[n]]=i+1
    # etendre les etiquettes de quelques pixels pour les bords
    X,Y=np.meshgrid(np.arange(w,dtype=np.float32)/w,np.arange(h,dtype=np.float32)/h)
    _,near=cv2.distanceTransformWithLabels((lab==0).astype(np.uint8),cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL)
    zl=np.zeros(near.max()+1,np.uint8); zl[near[lab>0]]=lab[lab>0]; plein=zl[near]
    s=np.zeros((h,w),np.float32)
    for i,n in enumerate(N):
        q=lab==i+1; u=-(X*w/h)-.42*Y if k=='l' else -(X*w/h)*.35-Y*.9*(1 if n!='toit' else 1)
        if q.any(): a,b=np.percentile(u[q],[.05,99.95]); v=np.clip((u-a)/(b-a),0,1); s[plein==i+1]=v[plein==i+1]
    m=[cv2.resize((lab==i+1).astype(np.float32),(W,H),interpolation=cv2.INTER_AREA) for i in range(8)]; s=cv2.resize(s,(W,H),interpolation=cv2.INTER_AREA)
    c=[m[0],m[1],m[2]],[m[3],m[4],m[5]],[m[6],m[7],s]
    for j,q in enumerate(c): Image.fromarray((np.dstack(q)*255+.5).astype(np.uint8)).save(D+f'auto/m{j+1}-{k}.webp',lossless=True,method=6)
