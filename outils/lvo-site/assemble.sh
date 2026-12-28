#!/bin/sh
# réinjecte v12.css + v16.css dans site.css, puis rebâtit les pages
cd "$(dirname "$0")/../.." && python3 - <<'P'
d='lvo-site/css/site.css';t=open(d).read();s=''.join(open(f'outils/lvo-site/{f}').read().rstrip()+'\n' for f in('v12.css','v16.css','v17.css'))
open(d,'w').write(t[:t.index('/* ===== version 12')]+s+t[t.index('.calme *,'):])
P
python3 outils/lvo-site/build.py
python3 outils/lvo-site/adapte.py | grep -v "OK$" || true # en dernier : build réécrit d’anciens sites
python3 outils/lvo-site/plombier.py
python3 outils/lvo-site/neufs.py
