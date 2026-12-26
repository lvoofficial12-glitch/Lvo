cd /home/claude/r3d/auto
python3.13 passes2.py w=3840 h=2160 v=large o=out/id-l.png
python3.13 passes2.py w=1800 h=2240 v=face o=out/id-f.png
r(){ [ -f out/$1.png ] || python3.13 lisse.py w=$2 h=$3 s=22 x=.6 ciel=13 flanc=9 v=$4 f=$5 c=$6 o=/home/claude/r3d/auto/out/$1.png; }
L(){ r l-$1-$2 1920 1080 large $2 $1; }; F(){ r f-$1-$2 900 1120 face $2 $1; }
F rouge brillant; F noir satin; L rouge brillant; L noir satin; L noir brillant; L gris brillant; L gris satin; L rouge satin; F noir brillant; F gris brillant; F gris satin; F rouge satin; r arr-noir-satin 1600 900 arr satin noir
echo FINI
