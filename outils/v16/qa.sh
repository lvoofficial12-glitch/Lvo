A=$(cat all.txt)
N=7 node shot.js 1440 900 q $A > sh/q1.txt 2>&1 &
N=7 node shot.js 390 844 p $A > sh/q2.txt 2>&1 &
wait; echo FINI > sh/q3.txt
