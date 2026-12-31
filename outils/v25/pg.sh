O=$1;W=$2;H=$3;C=$4;shift 4;export N=${N:-8}
printf "%s\n" $@ | xargs -P3 -I{} node shot.js $W $H p {} ;F="";for a in $@;do for i in $(seq 1 $N);do F="$F sh/p_${a}_$(printf %02d $i).jpg";done;done;python3 mos.py $O $N $C $F
