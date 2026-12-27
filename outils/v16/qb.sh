A=$(cat all.txt); set -- $A
node lar.js $1 $2 $3 $4 $5 $6 $7 $8 $9 ${10} > sh/r1.txt 2>&1 &
node lar.js ${11} ${12} ${13} ${14} ${15} ${16} ${17} ${18} ${19} ${20} > sh/r2.txt 2>&1 &
wait; echo FINI > sh/r3.txt
