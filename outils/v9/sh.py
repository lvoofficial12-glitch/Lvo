import json,sys
from PIL import Image,ImageDraw
s=json.load(open('slugs.json'));m,d,pts,tw,th,cols,out=sys.argv[1],sys.argv[2],sys.argv[3].split(','),int(sys.argv[4]),int(sys.argv[5]),int(sys.argv[6]),sys.argv[7]
sel=s if len(sys.argv)<9 else sys.argv[8].split(',')
per=int(sys.argv[9]) if len(sys.argv)>9 else 25
for k in range(0,len(sel),per):
    g=[(x,p)for x in sel[k:k+per]for p in pts];r=-(-len(g)//cols)
    S=Image.new('RGB',(cols*(tw+6),r*(th+18)),'white');D=ImageDraw.Draw(S)
    for i,(x,p)in enumerate(g):
        X,Y=i%cols*(tw+6),i//cols*(th+18);D.text((X+2,Y+2),x+' '+p,fill='black')
        try:S.paste(Image.open(f'{d}/{m}-{x}-{p}.jpg').resize((tw,th)),(X,Y+14))
        except Exception as e:print(x,p,'absent')
    S.save(f'{out}{k//per}.jpg',quality=80)
