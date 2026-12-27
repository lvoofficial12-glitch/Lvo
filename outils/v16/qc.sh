set -- $(cat all.txt)
(node inter.js $1 $2 $3 $4 $5 $6 $7 $8 $9 ${10}; node one.js 320 640 t 6000 $1 $2 $3 $4 $5 $6 $7 $8 $9 ${10}) > sh/s1.txt 2>&1 &
(node inter.js ${11} ${12} ${13} ${14} ${15} ${16} ${17} ${18} ${19} ${20}; node one.js 320 640 t 6000 ${11} ${12} ${13} ${14} ${15} ${16} ${17} ${18} ${19} ${20}) > sh/s2.txt 2>&1 &
wait; node one.js 1920 1080 v 3500 churros-montreal soulful-dog-care le-delice; node one.js 768 1024 v7 3500 churros-montreal; echo FINI > sh/s3.txt
