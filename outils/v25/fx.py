import re
def blk(fn,ed):
    s=open(fn).read()
    for slug,L in ed.items():
        a=s.index(f"P=dict(slug='{slug}'");b=s.index("PG.append(P)",a);t=s[a:b];i=t.index("P['b']=");h,c=t[:i],t[i:]
        for o,n in L:
            if c.count(o)<1: print('??',slug,o[:50]);continue
            c=c.replace(o,n,1)
        s=s[:a]+h+c+s[b:]
    open(fn,'w').write(s)
# cap(titre,id): remplace la photo de la fiche
def ph(fn,slug,D):
    s=open(fn).read();a=s.index(f"P=dict(slug='{slug}'");b=s.index("PG.append(P)",a);t=s[a:b];i=t.index("P['b']=");h,c=t[:i],t[i:]
    for k,v in D.items():
        c,n=re.subn(r"(\('"+re.escape(k)+r"','[^']*',)\d+\)",lambda m:m[1]+str(v)+')',c,count=1)
        if not n: print('??',slug,k)
    open(fn,'w').write(s[:a]+h+c+s[b:])
def rg(fn,slug,P,R,n=1):
    s=open(fn).read();a=s.index(f"P=dict(slug='{slug}'");b=s.index("PG.append(P)",a);t,k=re.subn(P,R,s[a:b],count=n)
    if not k: print('??',slug,P)
    open(fn,'w').write(s[:a]+t+s[b:])
ph('y1.py','moon-gems',{'Cristaux ronds':3762441,'Étoiles, lunes et cœurs':7295005})
rg('y1.py','moon-gems',r"'Un endroit à choisir ensemble',7295005","'Un endroit à choisir ensemble',3762408");rg('y1.py','moon-gems',r"\[28263352,3762441,7295005\]","[28263352,3762441,3762408]");rg('y1.py','moon-gems',r"M3\(7295005","M3(19879509")
ph('y1.py','wow-mochi',{'Pistache-framboise':33493386,'Mojito aux fraises':10676685});rg('y1.py','wow-mochi',r"F2\(P,\d+","F2(P,35517025")
ph('y2.py','arepa-holistica',{'Tarot thérapeutique':6014339,'Respiration et pleine conscience':4790579,'Rituels et sels de bain':14635489})
ph('y2.py','ev-coutelier',{'Couteaux de cuisine':16457297,'Couteaux de chasse':16603817,'Formations':15684891})
rg('y2.py','ev-coutelier',r"P2\('Du feu au fil','[^']*',\[(.*?)\],'acc'\),\nG3\(\d+,\d+\)",lambda m:"P1('Du feu au fil','Quatre gestes, dans cet ordre.',["+re.sub(r",\d+\)",")",m[1])+"],'acc'),\nG3(5973835,34222658)") if 0 else None
s=open('y2.py').read();m=re.search(r"P2\('Du feu au fil','[^']*',\[(.*?)\],'acc'\),\nG3\(\d+,\d+\)",s,re.S);s=s[:m.start()]+"P1('Du feu au fil','Quatre gestes, dans cet ordre.',["+re.sub(r",\d{6,}\)",")",m[1])+"],'acc'),\nG3(5973835,34222658)"+s[m.end():]
m=re.search(r"P4\('Du fichier au papier','[^']*',\[(.*?)\],'acc'\)",s,re.S)
s=s[:m.start()]+"P4('Du fichier au papier','Touchez une étape.',[('Insoler','La lumière durcit l’émulsion et dessine l’écran.',34117503),('Mélanger','L’encre est préparée à la bonne teinte.',6620992),('Tirer','La raclette pousse l’encre à travers les mailles.',27893067),('Sécher','On laisse les feuilles respirer avant la couche suivante.',32641559)],'acc')"+s[m.end():]
open('y2.py','w').write(s)
ph('y2.py','atelier-le-temple',{'Textile':9314012});rg('y2.py','atelier-le-temple',r"G4\('Dans le studio',\[[\d,]+\]","G4('Dans le studio',[3966277,1509308,27893069,33650433]")
ph('y2.py','roots-dreadlocks',{'Entretien':36808842,'Extensions de laine':5332870,'Détox':8874594,'Billes et bijoux':34317068});rg('y2.py','roots-dreadlocks',r"des racines',\[[\d,]+\]","des racines',[33551725,12530524,36486700,15787297]")
ph('y3.py','mobile-glow',{'Mariages':6625989,'Un vendredi comme ça':9774624});rg('y3.py','mobile-glow',r"G2p\('',\[[\d,]+\]","G2p('',[9048470,7479702,9486816,9155588]")
ph('y3.py','ceramide-studio',{'Assiettes et bols':7674572,'Pour les restaurants':3847482,'Commandes personnalisées':28509629,'Tourner':9736571,'Sécher':6611494,'Émailler':9736908});rg('y3.py','ceramide-studio',r"\('Cuire','Le four","('Cuire, puis servir','Le four");rg('y3.py','ceramide-studio',r"G3\(\d+,\d+\)","G3(8903358,6023611)")
ph('y3.py','velvet-skin',{'Épilation à la cire':6763618,'Soins de la peau':10600175,'Le jour même':35103884,'Après':26850851});rg('y3.py','velvet-skin',r"G1\('',\[[\d,]+\]","G1('',[7234489,9486702,7446659,8062972]");rg('y3.py','velvet-skin',r"F2\(P,\d+","F2(P,26850851")
ph('y3.py','saxman-kay',{'Mariages':28123410,'Soirées et clubs':9005510,'Événements et scènes':9002848});rg('y3.py','saxman-kay',r"M2\(\d+","M2(18322552");rg('y3.py','saxman-kay',r"En lumière',\[[\d,]+\]","En lumière',[5610120,9001956,28653604,36789746]")
ph('y3.py','soundbaths-wellness',{'Groupes privés':6252170,'Entreprises':8436558,'Événements':41119915,'Arriver':8436500,'Écouter':6252098,'Revenir':6914822});rg('y3.py','soundbaths-wellness',r"M3\(\d+","M3(10211657");rg('y3.py','soundbaths-wellness',r"G2p\('',\[[\d,]+\]","G2p('',[6252163,6252102,6252173,9999]".replace(',9999',''))
ph('y4.py','mariachi-mexico',{'Sérénades':8638005,'Anniversaires':8158883});rg('y4.py','mariachi-mexico',r"M2\(\d+","M2(7772387");rg('y4.py','mariachi-mexico',r"33908726,7772387","33908726,40442164")
ph('y4.py','aura-head-spa',{'La chaleur':8834064,'Les mains':35176569,'Le silence':33380403});rg('y4.py','aura-head-spa',r"\('La légèreté','[^']*',\d+\)","('L’eau','Un filet qui ne s’arrête pas, et le bruit qui va avec.',38868171)");rg('y4.py','aura-head-spa',r"G3\(\d+,\d+\)","G3(7526801,17553840)".replace('17553840','20092123'))
ph('y4.py','cheat-day',{'Brownies':14770591,'Blondies':31899750,'Boîtes mélangées':29207376});rg('y4.py','cheat-day',r"la bouche',\[[\d,]+\]","la bouche',[17488699,30353750,6036020,23826283]");rg('y4.py','cheat-day',r"F2\(P,\d+","F2(P,37726972");rg('y4.py','cheat-day',r"16057715\.webp|14770591\.webp","8329234.webp")
ph('y4.py','skylab-epoxy',{'Garages':17181949,'Sous-sols':7031616,'Commerces':10988763,'Comptoirs':3952982,'Meuler le béton':8961732,'Réparer':15209792,'Couler':3953119,'Sceller':36230779});rg('y4.py','skylab-epoxy',r"G3\(\d+,\d+\)","G3(3952705,12253481)")
ph('y4.py','roman-bartender',{'Soirées de danse':270789,'Fêtes privées':8084641,'Événements':29093620,'Le Sober Dive Menu':27530806});rg('y4.py','roman-bartender',r"M2\(\d+","M2(8281148");rg('y4.py','roman-bartender',r"G1\('',\[[\d,]+\]","G1('',[12365245,9119755,33283858,14699922]")
ph('y4.py','masha-saenko',{'Lèvres':8183931,'Sourcils poudrés':3373735,'Ligne de cils':5997827});rg('y4.py','masha-saenko',r"M3\(\d+","M3(5128259");rg('y4.py','masha-saenko',r"G1\('',\[[\d,]+\]","G1('',[16057715,7290642,34446908,7298660]");rg('y4.py','masha-saenko',r"M2\(\d+","M2(5177994");rg('y4.py','masha-saenko',r"F2\(P,\d+","F2(P,7298660")
