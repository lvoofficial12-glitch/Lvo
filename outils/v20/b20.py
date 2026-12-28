_s=open('/home/claude/lvo/outils/v17/b17.py').read().replace('/home/claude/w17','/home/claude/w20').split("for f in sorted(glob.glob('y*.py'))")[0];exec(_s)
_n=open('/home/claude/w19/b19.py').read();exec(_n[_n.index("G2='''"):_n.index("for f in sorted(glob.glob('y*.py'))")])
SG=lambda ar,x='50%',y='50%':f'position:absolute;left:{x};top:{y};translate:-{x} -{y};width:max(100cqw,{ar*100:.2f}cqh);aspect-ratio:{ar}'
CT='container-type:size;position:absolute;overflow:hidden'
FULL='.h>img,.h>canvas,.pn>img,.pn>canvas{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}'
for f in sorted(glob.glob('y*.py')): exec(open(f).read())
NBC=lambda t:re.sub(r'>[^<]+<',lambda m:re.sub(r'(?<=\d) (?=\d{3}\b)','\u00a0',m[0]),t)
for P in PG:
    P['hero']=NBC(P['hero']);P['b']=[NBC(x) for x in P['b']]
    if len(sys.argv)<2 or P['slug'] in sys.argv[1:]: page(P)
json.dump([{k:P.get(k,'') for k in('slug','nom','ig','msg')} for P in PG],open('pages.json','w'),ensure_ascii=False);print(len(PG))
