exec(open('bk_a.py').read().split('# 1 fer')[0])
# moro : paramoteur
f=full(6478078,4200);mm=mask(f.resize((2400,1600)));mm=cv2.resize(mm,f.size,interpolation=cv2.INTER_CUBIC);u=np.asarray(f).astype(np.float32);k=f.width/2400
b=(u[...,2]-u[...,0]);sky=np.clip((b-70)/40,0,1)  # bleu du ciel entre les suspentes
m2=(mm/255.);yy=np.arange(f.height)[:,None]/k
zone=((yy>330)&(yy<1060)).astype(np.float32);m2=m2*(1-zone*sky*.85)
cut(f,'mo-para',1500,alpha=(np.clip(m2,0,1)*255).astype('uint8'),thr=40,q=86)
i=Image.open(O+'mo-para.webp');a=np.asarray(i).astype(np.float32);al=a[...,3:]/255;rgb=a[...,:3];e=(al>.02)&(al<.9);l=rgb.mean(2,keepdims=True);rgb=np.where(e,l*.9,rgb);r=Image.fromarray(np.dstack([rgb,a[...,3]]).astype('uint8'));r.save(O+'mo-para.webp',quality=86);r.resize((800,r.height*800//r.width),Image.LANCZOS).save(O+'mo-para-s.webp',quality=82)
g=Image.new('RGB',r.size,(150,160,170));g.paste(r,(0,0),r);g.resize((900,r.height*900//r.width)).save('t2.jpg')
