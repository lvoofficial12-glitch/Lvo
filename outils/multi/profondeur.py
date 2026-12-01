# LVO — cartes de profondeur des photos du héros (MiDaS v2.1 small, ONNX), affinées par filtre guidé.
# La profondeur sert à l'effet « drone » : les objets proches bougent plus que le fond quand la caméra se déplace.
import os, sys
import numpy as np
from PIL import Image, ImageFilter
import onnxruntime as ort
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'multi', 'img')
MODEL = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/depth/midas.onnx'
sess = ort.InferenceSession(MODEL)
def box(a, r):
    k = 2 * r + 1
    c = np.cumsum(np.cumsum(np.pad(a, ((r + 1, r), (r + 1, r)), mode='edge'), 0), 1)
    return (c[k:, k:] - c[:-k, k:] - c[k:, :-k] + c[:-k, :-k]) / (k * k)
def guided(I, p, r=8, eps=1e-3):
    mI, mp = box(I, r), box(p, r); cov = box(I * p, r) - mI * mp; var = box(I * I, r) - mI * mI
    a = cov / (var + eps); b = mp - a * mI
    return box(a, r) * I + box(b, r)
for name in ['h-quartz', 'h-granit', 'h-dekton', 'h-marbre']:
    im = Image.open(os.path.join(D, name + '.jpg')).convert('RGB')
    W, H = 1200, 800
    small = np.asarray(im.resize((256, 256), Image.BICUBIC), np.float32) / 255
    x = (small - [0.485, 0.456, 0.406]) / [0.229, 0.224, 0.225]
    out = sess.run(None, {sess.get_inputs()[0].name: x.transpose(2, 0, 1)[None].astype(np.float32)})[0].squeeze()
    d = (out - out.min()) / (out.max() - out.min() + 1e-6)
    d = np.asarray(Image.fromarray((d * 255).astype(np.uint8)).resize((W, H), Image.BICUBIC), np.float32) / 255
    g = np.asarray(im.resize((W, H), Image.LANCZOS).convert('L'), np.float32) / 255
    d = np.clip(guided(g, d, 10, 4e-3), 0, 1)
    d = np.asarray(Image.fromarray((d * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.5)), np.uint8)
    Image.fromarray(d).save(os.path.join(D, name + '-d.png'), optimize=True)
    print(name, 'ok')
