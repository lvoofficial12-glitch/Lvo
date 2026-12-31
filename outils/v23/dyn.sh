O=$1;W=$2;H=$3;T=$4;shift 4;F=""
for a in $@;do node one.js $W $H g $T $a|grep -v fixe & done;wait
n=$(echo $T|tr ',' ' '|wc -w);for a in $@;do for i in $(seq 0 $((n-1)));do F="$F sh/g_${a}_$i.jpg";done;done;python3 mos.py $O $n 460 $F
