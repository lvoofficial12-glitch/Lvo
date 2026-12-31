import sys
from PIL import Image
h=int(sys.argv[2]);I=[Image.open(x).convert('RGBA') for x in sys.argv[3:]];I=[i.resize((round(i.width*h/i.height),h)) for i in I];w=min(4,len(I));rows=[I[k:k+w] for k in range(0,len(I),w)];W=max(sum(i.width for i in r) for r in rows);o=Image.new('RGB',(W,h*len(rows)),'#777')
for j,r in enumerate(rows):
    x=0
    for i in r:o.paste(i,(x,j*h),i);x+=i.width
o.save(sys.argv[1],quality=88)
