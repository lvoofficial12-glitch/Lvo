# images calculees -> films 60 i/s + affiches + donnees des etiquettes
cd /home/claude/r3d; P=../ve/bin/python; I=lunet/img
enc(){ # nom src N NF mode crf crop
 ./volc80 $2 $3 1440 810 1600 900 $4 0 $4 $5 | ffmpeg -y -loglevel error -f rawvideo -pix_fmt rgb24 -s 1600x900 -r 60 -i - -filter_complex "[0]split[a][b];[b]crop=$7,scale=960:-2[t]" -map "[a]" -c:v libx264 -preset slow -crf $6 -pix_fmt yuv420p -g 120 -movflags +faststart -an $I/$1.mp4 -map "[t]" -c:v libx264 -preset slow -crf $6 -pix_fmt yuv420p -g 120 -movflags +faststart -an $I/$1-tel.mp4
 ffmpeg -y -loglevel error -i $I/$1.mp4 -frames:v 1 -q:v 4 $I/$1.jpg; }
$P prep2.py fv pfv 5.4 1.15; BB=-7.6,7.6,-5.6,9.2,-.1,5.5 enc vol pfv 48 780 1 21 1200:900:280:0
$P prep2.py fe pfe 11 1.15; BB=-9.5,9.5,-9,13,2.4,10.8 enc eclate pfe 16 720 1 21 1600:900:0:0
$P prep2.py fm pfm 5.4 1.15; BB=-7.6,7.6,-5.6,9.2,-.1,5.5 enc macro pfm 16 660 2 21 1200:900:200:0
$P photos.py; ls -la $I
