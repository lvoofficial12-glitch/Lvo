import sys
from cut import full
from PIL import Image
im=[full(x) for x in sys.argv[2:]]
S=Image.new('RGB',(4*470,470*((len(im)+3)//4)))
for i,m in enumerate(im):
    print(sys.argv[2+i],m.size);m=m.copy();m.thumbnail((466,466));S.paste(m,(i%4*470,i//4*470))
S.save(sys.argv[1],quality=82)
