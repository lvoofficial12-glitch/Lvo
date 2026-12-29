# couche des verres = (avec - sans), rangee autour de 128, avec la profondeur des verres
import numpy as np,shutil,os
os.makedirs('pel',exist_ok=True); shutil.copy('pel_z/cams.txt','pel/cams.txt')
for k in range(16):
    a=np.fromfile(f'pfe/c{k:03d}.rgb',np.uint8).astype(np.int16); b=np.fromfile(f'pfe0/c{k:03d}.rgb',np.uint8).astype(np.int16); d=a-b; z=np.fromfile(f'pel_z/d{k:03d}.f32',np.float32).reshape(810,1440)
    import cv2; zz=np.fromfile(f'pfe0/d{k:03d}.f32',np.float32).reshape(810,1440); m=cv2.dilate((z<zz-.02).astype(np.uint8),np.ones((5,5))); m=cv2.GaussianBlur(m.astype(np.float32),(0,0),1.2)[...,None]; d=d.reshape(810,1440,3).astype(np.float32); bd=(z<zz-.02).astype(np.uint8); it=cv2.GaussianBlur(cv2.erode(bd,np.ones((13,13))).astype(np.float32),(0,0),2)[...,None]; K=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(17,17)); g=np.maximum(d,0); g=cv2.min(cv2.GaussianBlur(cv2.morphologyEx(g,cv2.MORPH_OPEN,K),(0,0),1.5),g+6); gris=g.mean(2,keepdims=True); g=gris*np.float32([.93,1.05,1.02]); d=(d*(1-it)+g*it)*m
    np.clip(128+d/2+.5,0,255).astype(np.uint8).tofile(f'pel/c{k:03d}.rgb'); shutil.copy(f'pel_z/d{k:03d}.f32',f'pel/d{k:03d}.f32')
print('verres ok')
