cd /home/claude/r3d/auto
r(){ [ -f out/$1.png ] || python3.13 studio.py w=$2 h=$3 s=28 v=$4 f=$5 c=$6 o=/home/claude/r3d/auto/out/$1.png; }
L(){ r l-$1-$2 1600 900 large $2 $1; }; F(){ r f-$1-$2 900 1120 face $2 $1; }
L rouge brillant; L noir satin; F rouge brillant; F noir satin; r arr-noir-satin 1600 900 arr satin noir; L noir brillant; L gris brillant; L gris satin; L rouge satin; F noir brillant; F gris brillant; F gris satin; F rouge satin
echo FINI
