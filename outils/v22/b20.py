_s=open('/home/claude/lvo/outils/v17/b17.py').read().replace('/home/claude/w17','/home/claude/w22').split("for f in sorted(glob.glob('y*.py'))")[0];exec(_s)
_n=open('/home/claude/w19/b19.py').read();exec(_n[_n.index("G2='''"):_n.index("for f in sorted(glob.glob('y*.py'))")])
SG=lambda ar,x='50%',y='50%':f'position:absolute;left:{x};top:{y};translate:-{x} -{y};width:max(100cqw,{ar*100:.2f}cqh);aspect-ratio:{ar}'
CT='container-type:size;position:absolute;overflow:hidden'
FULL='.h>img,.h>canvas,.pn>img,.pn>canvas{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}'
_pg=page
def page(P):
    _pg(P);f=R+P['slug']+'/index.html';h=open(f).read();u=P['fb'];h=h.replace(f'https://www.instagram.com/{P["ig"]}/',u.replace('&','&amp;')).replace('@'+P['ig'],'Facebook').replace('>Instagram<','>Facebook<');assert 'instagram' not in h.lower(),(P['slug'],h.lower().index('instagram'));open(f,'w').write(h)
HP='.h>canvas,.h .fx{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.h{user-select:none;-webkit-user-select:none;touch-action:pan-y}.h .c{position:absolute;inset:0;margin-inline:auto;z-index:5;padding:124px 0 44px;display:flex;flex-direction:column;justify-content:space-between;pointer-events:none;width:min(100% - 2*var(--g),1600px)}.h .c button,.h .c input,.h .c a{pointer-events:auto}.h .en{display:grid;gap:18px;max-width:27em}.h .en p{font-size:19px;line-height:1.45}@media(max-width:860px){.h .c{padding:82px 0 84px}.h .en{gap:12px}.h .en p{font-size:16.5px}}@media(max-width:860px) and (max-height:700px){.h .en p{display:none}}@media(min-width:861px) and (max-height:760px){.h .c{padding:92px 0 24px}}'
FX=lambda n,alt:f'<picture style="display:contents"><source media="(max-width:860px)" srcset="../m120/img/{n}-fixe-s.webp"><img class="fx" src="../m120/img/{n}-fixe.webp" alt="{alt}" fetchpriority="high"></picture>'
FF.update(Saira=('saira-stencil-one-latin-400-normal','400'),BigS=('big-shoulders-display-latin-wght-normal','100 900'))
for f in sorted(glob.glob('y*.py')): exec(open(f).read())
NBC=lambda t:re.sub(r'>[^<]+<',lambda m:re.sub(r'(?<=\d) (?=\d{3}\b)','\u00a0',m[0]),t)
for P in PG:
    P['hero']=NBC(P['hero']);P['b']=[NBC(x) for x in P['b']]
    if len(sys.argv)<2 or P['slug'] in sys.argv[1:]: page(P)
VIE={}
for P in PG:
    f=R+P['slug']+'/index.html';k=P.get('vie') or VIE.get(P['slug']);h=open(f).read()
    if k and 'vie.js' not in h: open(f,'w').write(h.replace('<body id="haut"',f'<body id="haut" data-vie="{k}"'+(f' data-m="{P["pas"]}"' if P.get('pas') else '')).replace('<script src="../m120/a.js">','<script src="../m120/vie.js"></script>'+('<script src="../m120/passe.js"></script>' if P.get('pas') else '')+'<script src="../m120/a.js">'))
json.dump([{k:P.get(k,'') for k in('slug','nom','ig','msg')} for P in PG],open('pages.json','w'),ensure_ascii=False);print(len(PG))
