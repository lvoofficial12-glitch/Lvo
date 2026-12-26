# métiers.txt -> sites/x/metiers.js + photos. Usage : python3 outils/lvo-site/metiers.py [photos]
import os, sys, json, shutil
from PIL import Image
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..')) + '/'; X = R + 'lvo-site/sites/x/'
PRE = {'a': 'm40/img/', 'b': 'm30/img/', 'c': 'm90/img/', 's': 'lvo-site/sites/img/', 'b5': 'm50/img/'}
FT = {'Alfa': 'alfa', 'Gloock': 'gloock-latin-400-normal', 'Bodo': 'bodoni', 'Marc': 'marcellus-latin-400-normal', 'Syne': 'syne-latin-wght-normal', 'Unb': 'unbounded-latin-wght-normal'}
def src(p):
    a, _, b = p.rpartition(':'); d = R + (PRE[a] if a else 'm100/img/') + b
    for e in ('.webp', '.jpg'):
        if os.path.exists(d + e): return d + e
    raise SystemExit('photo manquante : ' + p)
EN = ['Restaurant', 'Pizzeria', 'Café', 'Bakery', 'Pastry shop', 'Caterer', 'Bar', 'Burger joint', 'Ice cream shop', 'Butcher', 'Hair salon', 'Braids and afro hair', 'Barber', 'Nail salon', 'Beauty salon', 'Massage therapy', 'Spa', 'Yoga studio', 'Gym', 'Landscaper', 'Tree care', 'Snow removal', 'Pools', 'Construction', 'Renovation', 'Kitchens', 'Bathrooms and tile', 'Plumber', 'Electrician', 'Roofer', 'Painter', 'Flooring', 'Cabinetmaker', 'Masonry', 'Welding', 'Excavation', 'Auto repair', 'Car detailing', 'Trucking and towing', 'Movers', 'Cleaning', 'Photographer', 'Videographer', 'Events', 'Florist', 'Tailor', 'Pet grooming', 'Farm', 'Stables', 'Cabins and camping', 'Real estate', 'Interior design', 'Professional services', 'Clinic', 'IT services', 'Machining', 'Artisan', 'Your trade']
O = []; V = {}
for l in open(os.path.dirname(os.path.abspath(__file__)) + '/metiers.txt', encoding='utf8'):
    if l[0] == '#' or not l.strip(): continue
    k, n, d, f, c, e, mot, ph, h, su, phr, sv, ct, kw = [x.strip() for x in l.split('|')]
    P = ph.split(); assert len(P) == 6, k; S = [[y.strip() for y in x.split('=')] for x in sv.split(' ; ')]; assert len(S) == 4, (k, S); I = []
    for j, p in enumerate(P):
        s = src(p); i = p.replace(':', '-'); z = Image.open(s).size; I.append([i, round(z[0] / z[1], 3)]); V[i] = (s, max(V.get(i, ('', 0))[1], 1500 if j < 2 else 1000))
    O.append(dict(k=k, n=n, en=EN[len(O)], d=d, f=f, c=c.split(), e=e, m=mot, i=I, h=[x.strip() for x in h.split(' / ')], s=su, p=phr, v=S, b=ct, q=kw.split()))
open(X + 'metiers.js', 'w', encoding='utf8').write('// généré par metiers.py\nself.METIERS=' + json.dumps(O, ensure_ascii=False, separators=(',', ':')) + ';\n')
for k, f in FT.items(): shutil.copy(R + f'm100/fonts/{f}.woff2', R + f'lvo-site/sites/fonts/{f}.woff2')
if 'photos' in sys.argv:
    for i, (s, m) in V.items():
        o = f'{X}img/{i}.webp'
        im = Image.open(s).convert('RGB'); a = im.copy(); a.thumbnail((m, m), Image.LANCZOS); a.save(o, quality=76, method=5); im.thumbnail((620, 760), Image.LANCZOS); im.save(o[:-5] + '-s.webp', quality=74, method=5)
print(len(O), 'métiers', len(V), 'photos')
