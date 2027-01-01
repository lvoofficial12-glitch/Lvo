python3 - <<'P'
import re,glob
s=set(re.findall(r"(?<![\w.\-/#])(\d{6,8})(?=[,\])])",''.join(open(f).read() for f in glob.glob('y*.py'))))
open('pick.txt','w').write('x '+' '.join(sorted(s)))
P
python3 dl.py && python3 b24.py "$@" && bash v.sh "$@" 2>&1 | grep -v "fixe\|Failed to load"
