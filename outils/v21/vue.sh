A="$@"; node one.js 1440 900 d 3000,9500 $A; node one.js 390 844 e 3000,9500 $A
F=""; for a in $A; do F="$F sh/d_${a}_0.jpg sh/d_${a}_1.jpg"; done; python3 mos.py v1.jpg 2 960 $F
F=""; for a in $A; do F="$F sh/e_${a}_0.jpg sh/e_${a}_1.jpg"; done; python3 mos.py v2.jpg 10 200 $F
