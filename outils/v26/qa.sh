printf "%s\n" $@ | xargs -P4 -I{} node fixe.js {}
python3 - $@ <<'P'
import sys
from PIL import Image
for s in sys.argv[1:]:
    for a,b,w in(('','',1440),('-s','-s',624)):
        i=Image.open(f'fixe/{s}{a}.png').convert('RGB');i.save(f'/home/claude/lvo/m120/img/qf-{s}-fixe{b}.webp',quality=80,method=5)
P
printf "%s\n" $@ | xargs -P4 -I{} node inter.js {}
printf "%s\n" $@ | xargs -P4 -I{} node calme.js {}
printf "%s\n" $@ | xargs -P4 -I{} node part.js {}
