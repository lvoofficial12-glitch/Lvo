# LVO — prépare les textures 3D de Multi Comptoirs (couleur 2048 + 1024, relief et rugosité 1024)
# Sources : photos Pexels (licence Pexels) téléchargées dans un dossier de travail.
import sys, os
import numpy as np
from PIL import Image, ImageFilter

SRC = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/dl/hq'
OUT = os.path.join(os.path.dirname(__file__), '..', '..', 'multi', 'tex')
os.makedirs(OUT, exist_ok=True)

MATS = {  # clé: (id pexels, rugosité de base, contraste rugosité, force du relief, rotation)
    'calacatta': (3847496, 0.10, 0.10, 0.6, 0),
    'statuario': (3847501, 0.10, 0.10, 0.6, 0),
    'carrara': (6634141, 0.16, 0.12, 0.8, 0),
    'quartz-sable': (247719, 0.20, 0.10, 1.2, 0),
    'granit-blanc': (33962544, 0.14, 0.12, 1.4, 0),
    'granit-dore': (4705932, 0.14, 0.12, 1.2, 0),
    'granit-brun': (9990198, 0.16, 0.12, 1.4, 0),
    'dekton-noir': (36327398, 0.26, 0.10, 0.8, 0),
    'dekton-beton': (11236682, 0.58, 0.18, 2.2, 0),
    'chene': (6544938, 0.52, 0.22, 2.4, 0),
    'noyer': (7504595, 0.46, 0.22, 2.4, 90),
}

def flatten_light(rgb):
    """Retire les dégradés d'éclairage de la photo (vignettage) en gardant le motif."""
    a = rgb.astype(np.float32)
    lum = a.mean(axis=2)
    big = np.asarray(Image.fromarray(lum.astype(np.uint8)).filter(ImageFilter.GaussianBlur(radius=a.shape[0] / 6)), np.float32) + 1
    target = big.mean()
    gain = np.clip(target / big, 0.75, 1.3)[..., None]
    return np.clip(a * gain, 0, 255).astype(np.uint8)

def normal_from(lum, strength):
    l = lum.astype(np.float32) / 255
    gx = np.roll(l, -1, 1) - np.roll(l, 1, 1)
    gy = np.roll(l, -1, 0) - np.roll(l, 1, 0)
    nx, ny, nz = -gx * strength, gy * strength, np.ones_like(l) * 0.5
    n = np.sqrt(nx * nx + ny * ny + nz * nz)
    out = np.stack([nx / n, ny / n, nz / n], -1) * 0.5 + 0.5
    return (out * 255).astype(np.uint8)

for key, (pid, base, k, ns, rot) in MATS.items():
    im = Image.open(os.path.join(SRC, f'o_{pid}.jpg')).convert('RGB')
    if rot: im = im.rotate(rot, expand=True)
    w, h = im.size; s = min(w, h)
    im = im.crop(((w - s) // 2, (h - s) // 2, (w - s) // 2 + s, (h - s) // 2 + s)).resize((2048, 2048), Image.LANCZOS)
    rgb = flatten_light(np.asarray(im))
    if key == 'chene':  # ramène le bois vers un chêne blanc naturel (moins rosé)
        f = rgb.astype(np.float32); f[..., 0] *= 0.93; f[..., 1] *= 0.95; f[..., 2] *= 0.84
        g = f.mean(axis=2, keepdims=True); f = g + (f - g) * 1.15
        rgb = np.clip(f, 0, 255).astype(np.uint8)
    col = Image.fromarray(rgb)
    col.save(os.path.join(OUT, f'{key}.jpg'), quality=82, optimize=True, progressive=True)
    col.resize((1024, 1024), Image.LANCZOS).save(os.path.join(OUT, f'{key}-m.jpg'), quality=80, optimize=True, progressive=True)
    col.resize((240, 240), Image.LANCZOS).save(os.path.join(OUT, f'{key}-s.jpg'), quality=80)
    small = col.resize((1024, 1024), Image.LANCZOS)
    lum = np.asarray(small.convert('L').filter(ImageFilter.GaussianBlur(0.8)), np.float32)
    Image.fromarray(normal_from(lum, ns)).save(os.path.join(OUT, f'{key}-n.jpg'), quality=88)
    blur = np.asarray(Image.fromarray(lum.astype(np.uint8)).filter(ImageFilter.GaussianBlur(10)), np.float32)
    dev = np.abs(lum - blur) / 60
    r = np.clip(base + k * dev, 0.03, 1)
    Image.fromarray((r * 255).astype(np.uint8)).save(os.path.join(OUT, f'{key}-r.jpg'), quality=88)
    print(key, 'ok')

# Plancher en microciment (procédural, sans couture)
rng = np.random.default_rng(7)
N = 1024
def fbm(n, octaves=6):
    acc = np.zeros((n, n), np.float32); amp = 1.0; tot = 0
    for o in range(octaves):
        g = 4 * 2 ** o
        noise = rng.random((g, g)).astype(np.float32)
        layer = np.asarray(Image.fromarray((noise * 255).astype(np.uint8)).resize((n, n), Image.BICUBIC), np.float32) / 255
        acc += layer * amp; tot += amp; amp *= 0.55
    return acc / tot
f = fbm(N)
# tuilage : moyenne avec les versions décalées pour adoucir les bords
f = (f + np.roll(f, N // 2, 0) + np.roll(f, N // 2, 1) + np.roll(np.roll(f, N // 2, 0), N // 2, 1)) / 4
f = (f - f.min()) / (f.max() - f.min())
base = np.array([214, 208, 199], np.float32)
col = base[None, None, :] * (0.93 + 0.12 * f[..., None])
col += rng.normal(0, 2.2, (N, N, 1))
Image.fromarray(np.clip(col, 0, 255).astype(np.uint8)).save(os.path.join(OUT, 'plancher.jpg'), quality=84)
Image.fromarray((np.clip(0.42 + 0.25 * (f - 0.5), 0, 1) * 255).astype(np.uint8)).save(os.path.join(OUT, 'plancher-r.jpg'), quality=86)
Image.fromarray(normal_from(f * 255, 0.6)).save(os.path.join(OUT, 'plancher-n.jpg'), quality=88)
# Mur en plâtre
p = fbm(512, 7)
pc = np.array([238, 234, 227], np.float32)[None, None, :] * (0.965 + 0.05 * p[..., None])
Image.fromarray(np.clip(pc, 0, 255).astype(np.uint8)).save(os.path.join(OUT, 'mur.jpg'), quality=84)
Image.fromarray(normal_from(p * 255, 1.2)).save(os.path.join(OUT, 'mur-n.jpg'), quality=86)
print('sols et murs ok')
