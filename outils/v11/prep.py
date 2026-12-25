import subprocess,io,concurrent.futures as cf
from PIL import Image
OUT='/home/claude/lvo/m100/img/'
J={'v-bqt':36171894,'v-mariee':10838755,'v-blanches':14898893,'v-marche':31497181,'v-burger':40690540,'v-frites':15754939,'v-hotdog':29476591,'v-naissance':1682462,'v-bebe':3976431,'v-matcha':38737533,'v-v60':8987828,'v-filtre':10226668,'v-piece':3284980,'v-salon':30386991,'v-cuisine':19836790,'v-plancher':9462142,'v-banquette':31389821,'v-habitacle':29566891,'v-roue':17623850,'v-polir':37809565,'v-club':11256670,'v-cobra':6246682,'v-ronde':20770621,'v-charrue':3822534,'v-classe':8436610,'v-dos':6628701,'v-mains':19641818,'v-nuque':14187889,'v-braise':9877234,'v-charbon':40456496,'v-poisson':8352777,'v-marmite':36707708,'v-ragout':37648018,'v-poulet':10917524,'v-mezze':29253325,'v-salade':27950111,'v-fruits':18613262,'v-brunch':38081718,'v-viennois':2337843,'v-feuille':7679149,'v-soupe':10172749,'v-empanada':36905236,'v-pains':37778433,'v-chocolat':11043663,'v-raclette':31435403,'v-hiver':12936874,'v-villa':8082328,'v-facade':19219055,'v-camion':20706506,'v-cartons':4554242,'v-emballe':7203883,'v-valse':38551352,'v-foule':5152595,'v-bureau':6405805,'v-duo':35239227}
def g(a):
  n,x=a
  for e in('jpeg','jpg','png'):
    r=subprocess.run(['curl','-s','-m','90',f'https://images.pexels.com/photos/{x}/pexels-photo-{x}.{e}?auto=compress&cs=tinysrgb&w=1800'],capture_output=True).stdout
    try: im=Image.open(io.BytesIO(r)).convert('RGB')
    except Exception: continue
    W,H=im.size
    if H>W: im=im.resize((1300,1300*H//W),Image.LANCZOS)
    im.save(OUT+n+'.webp',quality=74,method=5);return n,im.size
  return n,'ECHEC'
with cf.ThreadPoolExecutor(12) as p: print([r for r in p.map(g,J.items()) if r[1]=='ECHEC'] or 'ok',len(J))
