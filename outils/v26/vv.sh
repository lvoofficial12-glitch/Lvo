O=$1;shift;T1=${T1:-3500,9500}
for a in $@;do (node one.js 1440 900 d $T1 $a; node one.js 390 844 e $T1 $a)& done;wait
F="";for a in $@;do F="$F sh/d_${a}_0.jpg sh/d_${a}_1.jpg";done;python3 mos.py ${O}1.jpg 2 700 $F;F="";for a in $@;do F="$F sh/e_${a}_0.jpg sh/e_${a}_1.jpg";done;python3 mos.py ${O}2.jpg 8 190 $F
