import sys
from PIL import Image
o=sys.argv[1];H=int(sys.argv[2]);I=[Image.open('/home/claude/qa/sh/'+f+'.jpg') for f in sys.argv[3:]];I=[i.resize((max(1,i.width*H//i.height),H)) for i in I];S=Image.new('RGB',(sum(i.width+8 for i in I),H),'#888');x=0
for i in I:S.paste(i,(x,0));x+=i.width+8
S.save('/home/claude/qa/'+o+'.jpg',quality=84)
