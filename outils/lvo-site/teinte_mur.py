# peint les dégradés du hero dans la vidéo du mur (appareils sans carte graphique) : murt-d / murt-m
from playwright.sync_api import sync_playwright as P
import os,subprocess
R=os.path.abspath(os.path.dirname(__file__)+'/../../lvo-site')
D='radial-gradient(34% 46% at 77% 50%,#17C3DC8c,#1F6BF066 46%,#1F35F000 78%),radial-gradient(40% 44% at 104% -4%,#17C3DC80,#17C3DC00 76%),radial-gradient(86% 104% at 0% 100%,#040A2A 8%,#040A2A00 76%),linear-gradient(100deg,#070E40e6,#0A1470c4 38%,#0719589e 62%,#040A2Ab8)'
M='radial-gradient(80% 34% at 50% 27%,#17C3DC73,#17C3DC00 76%),linear-gradient(0deg,#040A2A 6%,#0B1690d9 42%,#07195899 66%,#040A2A99)'
for t,w,h,G,pos in(('d',1600,900,D,'-22vw 80%/66vw'),('m',430,860,M,'-60vw 90%/150vw')):
    open(R+'/_o.html','w').write(f'<style>body{{margin:0}}div,i{{position:absolute;inset:0;background:{G}}}i{{background:url(img/m/l.svg) {pos} auto no-repeat;opacity:.34}}</style><div><i></i></div>')
    with P() as p:
        g=p.chromium.launch().new_page(viewport=dict(width=w,height=h));g.goto('file://'+R+'/_o.html');g.wait_for_timeout(500);g.screenshot(path='/tmp/o.png',omit_background=True)
    os.remove(R+'/_o.html');V=R+'/vid/'
    subprocess.run(['ffmpeg','-y','-v','error','-i',V+f'mur-{t}.mp4','-i','/tmp/o.png','-filter_complex','[1]format=gbrap[o];[0]format=gbrp[a];[a][o]overlay=format=gbrp,format=yuv420p','-c:v','libx264','-preset','medium','-crf','21','-g','120','-movflags','+faststart',V+f'murt-{t}.mp4'],check=True)
    subprocess.run(['ffmpeg','-y','-v','error','-i',V+f'murt-{t}.mp4','-frames:v','1','-q:v','3',V+f'murt-{t}.jpg'],check=True)
