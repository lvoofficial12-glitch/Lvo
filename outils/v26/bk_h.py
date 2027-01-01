exec(open('/home/claude/w24/bk1.py').read().split('# 1 tresse')[0])
for n in('corps','lang'):
    i=Image.open(f'bo/{n}.png');i.save(O+f'bo-{n}.webp',quality=88);i.resize((900,675),Image.LANCZOS).save(O+f'bo-{n}-s.webp',quality=84)
