"""Génère data.js (liste des sites) et les miniatures pour la mosaïque."""
import json, os, re, sys
from PIL import Image
D = os.path.dirname(os.path.abspath(__file__))
meta_p = os.path.join(D, 'meta.json')
if os.path.exists(meta_p):
    meta = json.load(open(meta_p))
else:  # capture en cours : on reconstruit depuis le journal
    meta = []
    for line in open(os.path.join(D, 'capture.log')):
        m = re.match(r'\d+/\d+ (\S+) -> (.*)', line.strip())
        if m: meta.append({'slug': m.group(1), 'name': m.group(2), 'trade': ''})
# métier : on le relit dans le <title> du site
for s in meta:
    if not s.get('trade'):
        html = open(f'/home/user/Lvo/{s["slug"]}/index.html', encoding='utf-8', errors='ignore').read(4000)
        t = re.search(r'<title>([^<]*)', html)
        parts = t.group(1).split(' · ') if t else []
        s['trade'] = parts[1].split(' à ')[0].strip() if len(parts) > 1 else ''
meta = [s for s in meta if s['slug'] != 'expedia-croisieres' and os.path.exists(os.path.join(D, 'shots', s['slug'] + '.jpg'))]
os.makedirs(os.path.join(D, 'thumbs'), exist_ok=True)
for s in meta:
    out = os.path.join(D, 'thumbs', s['slug'] + '.jpg')
    if not os.path.exists(out) or '--force' in sys.argv:
        im = Image.open(os.path.join(D, 'shots', s['slug'] + '.jpg'))
        im.resize((180, int(180 * im.height / im.width)), Image.LANCZOS).save(out, quality=82)
open(os.path.join(D, 'data.js'), 'w').write('window.SITES=' + json.dumps([{'slug': s['slug'], 'trade': s.get('trade',''), 'name': s.get('newName') or s.get('name') or s.get('title','')} for s in meta], ensure_ascii=False) + ';')
print(len(meta), 'sites')
