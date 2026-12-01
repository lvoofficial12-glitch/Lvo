# LVO — convertit les cartes de lumière (EXR) en JPG légers pour le site + lm.json (échelle)
import bpy, glob, json, os, numpy as np, pyoidn
from PIL import Image, ImageFilter
SRC = '/home/claude/k360'; DST = '/home/claude/lvo/multi/k360'
os.makedirs(DST, exist_ok=True)
out = json.load(open(f'{DST}/lm.json')) if os.path.exists(f'{DST}/lm.json') else {}
for f in sorted(glob.glob(f'{SRC}/lm_*.exr')):
    part = os.path.basename(f)[3:-4]
    im = bpy.data.images.load(f); w, h = im.size
    a = np.array(im.pixels[:], dtype=np.float32).reshape(h, w, 4)[::-1, :, :3]
    a = np.ascontiguousarray(a, dtype=np.float32)
    a = np.asarray(pyoidn.denoise(a, filter_type='RTLightmap', quality='high'), dtype=np.float32)
    L = a @ np.array([0.2126, 0.7152, 0.0722], np.float32)
    M = float(np.percentile(L[L > 1e-4], 99.6)) * 1.15 if (L > 1e-4).any() else 1.0
    v = np.clip(a / M, 0, 1) ** (1 / 2.2)
    img = Image.fromarray((v * 255 + 0.5).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.6))
    img.save(f'{DST}/lm_{part}.jpg', quality=88, optimize=True)
    out[part] = round(M, 4); print(part, w, M)
json.dump(out, open(f'{DST}/lm.json', 'w'))
