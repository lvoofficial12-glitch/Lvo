import sys
from PIL import Image
o=sys.argv[1];S0=sys.argv[2:];S=Image.new('RGB',(2000,1400),'white');y=0
for k in 'abcg':
    h=0
    for c,s in enumerate(S0):
        i=Image.open(f'sh/{k}_{s}_0.jpg');i.thumbnail((196,400));S.paste(i,(c*200,y));h=max(h,i.height)
    y+=h+5
S.crop((0,0,2000,y)).save(o,quality=86)
