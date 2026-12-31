cd /home/claude/lvo/outils/blender/lot24
for a in "livre 480 24" "horloge 480 24" "horloge 480 24 b" "hp 480 24" "cuivre 480 20" "cuivre 480 20 v" "terrazzo 480 24" "terrazzo 480 24 u"; do timeout 280 python3 s.py $a 2>&1 | grep -E "Error|error|line" ; done
N=3 timeout 280 python3 s.py verre 300 32 2>&1 | grep -E "Error|line"
N=3 timeout 280 python3 s.py verre 300 32 g 2>&1 | grep -E "Error|line"
echo fini
