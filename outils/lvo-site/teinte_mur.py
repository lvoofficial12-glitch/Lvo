# peint les dégradés du hero dans la vidéo du mur (appareils sans carte graphique) : murt-d / murt-m
from playwright.sync_api import sync_playwright as P
import os,subprocess
R=os.path.abspath(os.path.dirname(__file__)+'/../../lvo-site')
D='radial-gradient(60% 72% at 104% -6%,#17C3DCb8,#17C3DC52 44%,#17C3DC00 78%),radial-gradient(46% 50% at 62% 104%,#17C3DC73,#17C3DC00 74%),radial-gradient(86% 104% at 0% 100%,#040A2A 8%,#040A2A00 76%),linear-gradient(112deg,#070E40d9,#0B1690a6 34%,#0B169000 66%)'
M='radial-gradient(90% 44% at 100% 0%,#17C3DCb3,#17C3DC00 74%),linear-gradient(0deg,#040A2A 6%,#0B1690b3 44%,#0B169000 74%)'
for t,w,h,G,pos in(('d',1600,900,D,'-22vw 80%/66vw'),('m',430,860,M,'-60vw 90%/150vw')):
    open(R+'/_o.html','w').write(f'<style>body{{margin:0}}div,i{{position:absolute;inset:0;background:{G}}}i{{background:url(img/m/l.svg) {pos} auto no-repeat;opacity:.34}}</style><div><i></i></div>')
    with P() as p:
        g=p.chromium.launch().new_page(viewport=dict(width=w,height=h));g.goto('file://'+R+'/_o.html');g.wait_for_timeout(500);g.screenshot(path='/tmp/o.png',omit_background=True)
    os.remove(R+'/_o.html');V=R+'/vid/'
    subprocess.run(['ffmpeg','-y','-v','error','-i',V+f'mur-{t}.mp4','-i','/tmp/o.png','-filter_complex','[1]format=gbrap[o];[0]format=gbrp[a];[a][o]overlay=format=gbrp,format=yuv420p','-c:v','libx264','-preset','medium','-crf','21','-g','120','-movflags','+faststart',V+f'murt-{t}.mp4'],check=True)
    subprocess.run(['ffmpeg','-y','-v','error','-i',V+f'murt-{t}.mp4','-frames:v','1','-q:v','3',V+f'murt-{t}.jpg'],check=True)
