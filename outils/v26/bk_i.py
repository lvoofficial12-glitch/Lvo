exec(open('bk_a.py').read().split('# 1 fer')[0])
# aile blanche : arche de roue
S(full(10976037),'es-h',2200,80)
f=full(8532616,3600);S(f,'vi-h',2200,80);mm=mask(f.resize((2400,1600)));S(Image.fromarray(np.dstack([mm]*3)),'vi-m',1100,82,0)
# ponton : photo et decoupe du ciel / eau
f=full(8412431,3600);u=A(f);S(f,'lj-h0',2200,78,0)
f=full(38980359,4200);mm=mask(f.resize((2400,1350)));mm=cv2.resize(mm,f.size,interpolation=cv2.INTER_CUBIC);k=f.width/2400
yy=np.arange(f.height)[:,None]/k;mm=(mm*np.clip((790-yy)/25,0,1)).astype('uint8');cut(f,'lj-b',260,alpha=mm,thr=70,q=88)
S(full(15138925),'ph-h',2200,78)
f=full(12914427);S(f,'lj-c',2200,80)
for a in['es-h']:Image.open(O+a+'.webp').resize((1100,682)).save('t1.jpg')
