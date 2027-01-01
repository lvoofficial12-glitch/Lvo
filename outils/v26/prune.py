import subprocess,re,glob,os
L=[l[3:] for l in subprocess.run(['git','status','--porcelain','-uall','m120/img'],capture_output=True,text=True).stdout.splitlines() if l.startswith('??')]
T=''.join(open(f).read() for f in glob.glob('*/index.html') if os.path.getmtime(f)>os.path.getmtime('/home/claude/w25/b24.py'))
n=0
for f in L:
    b=os.path.basename(f).replace('.webp','');k=re.sub(r'-s$','',b)
    if re.fullmatch(r'\d+',k) and k not in T: os.remove(f);n+=1
print('retires',n,'restent',len(L)-n)
