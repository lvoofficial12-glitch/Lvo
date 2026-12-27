# remonte les films : départ sur l'image d'attente (2,2 s), fin fondue dans cette même image = boucle invisible. boucles.py [clés]
import sys,os,subprocess as S,glob
V='/home/claude/lvo/lvo-site/vid/';M='/home/claude/work/bc/';os.makedirs(M,exist_ok=True)
T=[l.split('|')[0] for l in open('/home/claude/lvo/outils/lvo-site/metiers.txt') if l[0]!='#' and l.strip()]
P='fleuriste resto design tresses neige glace paysagiste toilettage construction electricien'.split();K=sys.argv[1].split(',') if len(sys.argv)>1 else P+[k for k in T if k not in P]
for k in K:
    for t in 'dm':
        o=f'{V}{k}-{t}';ok=M+f'{k}-{t}'
        if os.path.exists(ok) or not os.path.exists(o+'.mp4'): continue
        w,h,n=S.check_output(['ffprobe','-v','error','-select_streams','v','-show_entries','stream=width,height,nb_frames','-of','csv=p=0',o+'.mp4'],text=True).strip().split(',')
        d=(int(n)-132)/60;f=f"[0:v]split=2[a][b];[a]trim=start_frame=132,setpts=PTS-STARTPTS,fps=60,format=yuv420p[x];[b]trim=start_frame=132:end_frame=133,setpts=PTS-STARTPTS,loop=loop=47:size=1:start=0,setpts=N/60/TB,fps=60,format=yuv420p[y];[x][y]xfade=transition=fade:duration=0.7:offset={d-.7:.4f}[v]"
        S.run(['ffmpeg','-y','-v','error','-i',o+'.mp4','-filter_complex',f,'-map','[v]','-an','-c:v','libx264','-preset','fast','-crf','23' if int(w) in(1600,702) else '26','-g','120','-movflags','+faststart',o+'.b.mp4'],check=True)
        S.run(['ffmpeg','-y','-v','error','-i',o+'.b.mp4','-frames:v','1','-q:v','3',o+'.jpg'],check=True);os.replace(o+'.b.mp4',o+'.mp4');open(ok,'w').close();print(k,t,round(d,1),os.path.getsize(o+'.mp4')//1000,'ko',flush=True)
