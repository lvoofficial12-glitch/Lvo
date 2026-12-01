# LVO — masques des comptoirs dans les photos du héros (pour changer le matériau sur une vraie photo)
# Pour chaque photo : polygone du comptoir (coordonnées sur 1200 x 800) ∩ pixels blancs du comptoir,
# + homographie image → plan du comptoir (en mètres) pour poser la texture en perspective.
import json, os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'multi')
CFG = {
  'h-quartz': {
    'polys': [[(195, 451), (332, 430), (1150, 400), (1151, 424), (612, 551), (600, 552), (196, 466)]],
    'quad': {'img': [(608, 537), (197, 455), (1146, 399), (1149, 412)], 'plane': [(0, 0), (0, 1.0), (2.8, 1.0), (2.8, 0)]},
    'lum': (0.62, 0.16), 'white': 0.93,
  },
  'h-marbre': {
    'polys': [[(217, 484), (966, 482), (967, 527), (967, 800), (930, 800), (930, 527), (217, 527)]],
    'quad': {'img': [(217, 484), (966, 482), (966, 800), (217, 800)], 'plane': [(0, 0), (3.0, 0), (3.0, 1.27), (0, 1.27)]},
    'lum': (0.70, 0.14), 'white': 0.96,
  },
}
def homography(src, dst):
    A = []
    for (x, y), (u, v) in zip(src, dst):
        A.append([x, y, 1, 0, 0, 0, -u * x, -u * y, -u]); A.append([0, 0, 0, x, y, 1, -v * x, -v * y, -v])
    _, _, Vt = np.linalg.svd(np.array(A, float)); H = Vt[-1].reshape(3, 3); return H / H[2, 2]
out = {}
for name, c in CFG.items():
    im = Image.open(os.path.join(D, 'img', name + '.jpg')).convert('RGB').resize((1200, 800), Image.LANCZOS)
    a = np.asarray(im, np.float32) / 255
    poly = Image.new('L', (1200, 800), 0); dr = ImageDraw.Draw(poly)
    for pg in c['polys']: dr.polygon(pg, fill=255)
    lum = a @ np.array([0.299, 0.587, 0.114]); sat = a.max(2) - a.min(2)
    lmin, smax = c['lum']
    white = np.clip((lum - lmin) / 0.08, 0, 1) * np.clip((smax - sat) / 0.06, 0, 1)
    m = (np.asarray(poly, np.float32) / 255) * white
    mi = Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.8))
    mi.save(os.path.join(D, 'img', name + '-m.png'), optimize=True)
    # homographie en coordonnées normalisées (0..1, y vers le bas)
    src = [(x / 1200, y / 800) for x, y in c['quad']['img']]
    H = homography(src, c['quad']['plane'])
    out[name] = {'H': [float(v) for v in H.T.flatten()], 'white': c['white']}  # colonne-majeure pour WebGL
    prev = im.copy(); ov = Image.new('RGBA', im.size, (255, 0, 0, 0)); ov.putalpha(mi.point(lambda v: v * 0.6))
    prev.paste(Image.new('RGB', im.size, (255, 0, 0)), (0, 0), ov); prev.save(f'/tmp/mask_{name}.jpg', quality=85)
print(json.dumps(out))
json.dump(out, open(os.path.join(D, 'img', 'masques.json'), 'w'))
