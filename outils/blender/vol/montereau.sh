cd /home/claude/r3d; I=plomb/img
enc(){ ../ve/bin/python colle_eau.py $1 $2 $3 | ffmpeg -y -loglevel error -f rawvideo -pix_fmt rgb24 -s 1440x810 -r 60 -i - -filter_complex "[0]split[a][b];[a]scale=1600:900:flags=lanczos,noise=alls=2:allf=t[A];[b]crop=720:810:660:0[t]" -map "[A]" -c:v libx264 -preset slow -crf 21 -pix_fmt yuv420p -g 60 -movflags +faststart -an $I/$4.mp4 -map "[t]" -c:v libx264 -preset slow -crf 21 -pix_fmt yuv420p -g 60 -movflags +faststart -an $I/$4-tel.mp4; }
enc eB 120 1 fin
../ve/bin/python - <<'P'
from PIL import Image
j=lambda f,o,w:(lambda i:i.resize((w,round(i.height*w/i.width)),3).save(o,quality=88,optimize=True,progressive=True))(Image.open(f).convert('RGB'))
import glob
j('ec/0000.png','plomb/img/calme.jpg',1440)
for d,n in zip('ABCD',('macro','poignee','pied','large')): j(glob.glob(f'ph/{d}/*.png')[0],f'plomb/img/{n}.jpg',1000 if d!='D' else 1200)
P
ls -la $I
