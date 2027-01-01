exec(open('bk_a.py').read().split('# 1 fer')[0])
from PIL import ImageDraw,ImageFilter
i=Image.open(O+'mo-para.webp').convert('RGBA');k=i.width/900;Z=3
ov=Image.new('RGBA',(i.width*Z,i.height*Z),(0,0,0,0));d=ImageDraw.Draw(ov)
L=(384,676);R=(465,660);E1=[(60,372),(96,352),(132,326),(176,300),(225,270),(300,232),(345,212),(395,200)];E2=[(474,186),(520,176),(600,163),(660,163),(735,168),(780,178),(836,192),(868,240)]
for P,E in((L,E1),(R,E2)):
    for q in E: d.line([(P[0]*k*Z,P[1]*k*Z),(q[0]*k*Z,q[1]*k*Z)],fill=(38,34,40,150),width=int(1.15*Z*k*.62))
ov=ov.resize(i.size,Image.LANCZOS);b=i.crop((int(20*k),int(360*k),int(64*k),int(420*k))).filter(ImageFilter.GaussianBlur(7));o=Image.new('RGBA',i.size);o.alpha_composite(ov);o.alpha_composite(i);m=i.crop((int(20*k),int(360*k),int(64*k),int(420*k))).split()[3];b.putalpha(m);o.paste(b,(int(20*k),int(360*k)),b)
o.save(O+'mo-para.webp',quality=86);o.resize((800,o.height*800//o.width),Image.LANCZOS).save(O+'mo-para-s.webp',quality=82)
