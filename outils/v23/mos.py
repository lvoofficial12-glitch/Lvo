import sys
from PIL import Image
o,c,w,*F=sys.argv[1:];c=int(c);w=int(w);I=[]
for f in F:
    i=Image.open(f).convert('RGB');I.append(i.resize((w,i.height*w//i.width)))
h=max(i.height for i in I);S=Image.new('RGB',(c*(w+6),((len(I)+c-1)//c)*(h+6)),'white')
for k,i in enumerate(I): S.paste(i,(k%c*(w+6),k//c*(h+6)))
S.save(o)
