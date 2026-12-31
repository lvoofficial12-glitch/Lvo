# Robinet qui goutte dans une eau noire. usage: [T=.10] [LISTE=0,5] [NF=180] [SEUIL] [PORTRAIT=1] python eau.py W H SPP dossier      (1 unite = 1 dm)
import sys,os; from base3d import *
import bmesh, numpy as np, eau_phys as E
W,H,S,out=int(sys.argv[1]),int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]; POR=bool(os.environ.get('PORTRAIT'))
s=neuf(W,H,S,float(os.environ.get('EXPO','.22'))); monde(None,0,(0,0,0)); u=.1     # cm -> dm
def maille(nom,V,F,mat,lisse=True):
    me=bpy.data.meshes.new(nom); me.from_pydata([tuple(v) for v in V],[],F); me.materials.append(mat)
    if lisse: me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    return pose(nom,me)
def revol(nom,pf,mat,n=128):           # profil [(r,z)] ferme aux poles
    V=[(r*math.cos(2*math.pi*k/n),r*math.sin(2*math.pi*k/n),z) for r,z in pf for k in range(n)]
    F=[(i*n+k,i*n+(k+1)%n,(i+1)*n+(k+1)%n,(i+1)*n+k) for i in range(len(pf)-1) for k in range(n)]; return maille(nom,V,F,mat)
# --- matieres
la=Mat('laiton',Metallic=1.,Base_Color=(.83,.56,.26,1)); la.met(la.plage(la.bruit(22,9,.72),.3,.7,.10,.19),'Roughness'); la.bosse(la.bruit(6,2,.5,(1,1,40)),.04,.0005)
eau=Mat('eau',Transmission_Weight=1.,Roughness=0.,IOR=1.333,Base_Color=(1,1,1,1)).m
nap=Mat('nappe',Base_Color=(.004,.010,.010,1),Roughness=.0,IOR=1.36).m      # eau profonde : miroir de Fresnel sur fond noir
# --- bec verseur : tuyau qui descend, bague, aerateur (axe z, bout a z=CH)
CH=E.CH*u
def tr(pf,z,bis=.0025):
    o=tour('p',pf,la.m,160); o.location=(0,0,z); k=o.modifiers.new('b','BEVEL'); k.width=bis; k.segments=4; k.limit_method='ANGLE'; k.angle_limit=.5
    bpy.context.view_layer.objects.active=o; o.select_set(True); bpy.ops.object.shade_auto_smooth(angle=.6); o.select_set(False); return o
tr([(.0001,.012),(.072,.012),(.076,0),(.112,0),(.118,.006),(.118,.155),(.112,.162),(.0001,.162)],CH)
tr([(.0001,0),(.128,0),(.134,.007),(.134,.030),(.128,.037),(.0001,.037)],CH+.172)
def tube(P,r):
    c=bpy.data.curves.new('t','CURVE'); c.dimensions='3D'; c.bevel_depth=r; c.bevel_resolution=24; c.use_fill_caps=True; sp=c.splines.new('POLY'); sp.points.add(len(P)-1)
    for q,p in zip(sp.points,P): q.co=(*p,1)
    sp.use_smooth=True; c.materials.append(la.m); return pose('t',c)
MUR=2.05; R0=.40; Z1=CH+.24
tube([(0,0,CH+.20),(0,0,Z1)]+[(0,R0*(1-math.cos(a)),Z1+R0*math.sin(a)) for a in [math.pi/2*i/40 for i in range(1,41)]]+[(0,.8,Z1+R0),(0,1.4,Z1+R0),(0,MUR+.1,Z1+R0)],.100)
o=tr([(.0001,-.06),(.27,-.06),(.27,.02),(.255,.045),(.15,.055),(.125,.075),(.125,.12),(.10,.125)],0); o.location=(0,MUR,Z1+R0); o.rotation_euler=(math.pi/2,0,0)
# poignee a gauche : rosace, tige, levier
for dx in (-.78,.78):
    o=tr([(.0001,-.06),(.21,-.06),(.21,.02),(.197,.042),(.12,.05),(.10,.07),(.10,.30),(.092,.315),(.0001,.315)],0); o.location=(dx,MUR,Z1+R0); o.rotation_euler=(math.pi/2,0,0)
    sg=-1 if dx<0 else 1; tube([(dx,MUR-.24,Z1+R0),(dx+sg*.2,MUR-.25,Z1+R0+.05),(dx+sg*.42,MUR-.27,Z1+R0+.10)],.034)
# --- mur de tuiles emaillees faites main : chacune un peu de travers, un peu bombee, sa propre teinte
R=random.Random(7); TW,TH,J=.40,.40,.013; V=[];F=[];UV=[]; n=10
tu=Mat('tuile',Specular_IOR_Level=.6,Coat_Weight=.0); ob=tu.N('Attribute',attribute_name='t'); 
gr=tu.bruit(5,6,.6); mel=tu.math('ADD',tu.math('MULTIPLY',ob.outputs['Fac'],.75),tu.math('MULTIPLY',gr,.35))
tu.met(tu.teinte(mel,(.05,(.006,.040,.038)),(.45,(.012,.085,.078)),(.75,(.030,.145,.128)),(1,(.075,.235,.20))),'Base Color'); tu.met(tu.plage(tu.bruit(9,5,.6),.3,.7,.045,.13),'Roughness'); tu.bosse(tu.bruit(3.2,3,.5),.22,.05)
vt=[]
for j in range(0,13):
    for i in range(-20,21):
        cx,cz=(i+.5)*TW,.075+(j+.5)*TH; ax,az,dy,te=R.gauss(0,.0042),R.gauss(0,.0042),R.gauss(0,.002),R.random(); base=len(V); w,h=TW-J*R.uniform(.8,1.3),TH-J*R.uniform(.8,1.3)
        for q in range(n+1):
            for p in range(n+1):
                U,Q=2*p/n-1,2*q/n-1; U=math.copysign(1-(1-abs(U))**1.7,U); Q=math.copysign(1-(1-abs(Q))**1.7,Q); m=max(abs(U),abs(Q)); bord=.012*max(0,(m-.88)/.12)**2.2
                V.append((cx+U*w/2,MUR-.03+dy+ax*U+az*Q+bord,cz+Q*h/2)); vt.append(te)
        F+=[(base+q*(n+1)+p,base+q*(n+1)+p+1,base+(q+1)*(n+1)+p+1,base+(q+1)*(n+1)+p) for q in range(n) for p in range(n)]
o=maille('tuiles',V,F,tu.m); at=o.data.attributes.new('t','FLOAT','POINT'); at.data.foreach_set('value',vt)
jo=Mat('joint',Roughness=.9); jo.met(jo.teinte(jo.bruit(12,8,.7),(.3,(.10,.105,.10)),(.7,(.20,.20,.19))),'Base Color'); jo.bosse(jo.bruit(60,6,.7),.5,.01); maille('joint',[(-9,MUR-.016,-1),(9,MUR-.016,-1),(9,MUR-.016,7),(-9,MUR-.016,7)],[(0,1,2,3)],jo.m,False)
# rebord de pierre de la vasque
pi=Mat('pierre',Specular_IOR_Level=.5); pi.met(pi.teinte(pi.bruit(2.2,10,.66,(1,1.6,1),.8),(.30,(.16,.155,.145)),(.55,(.34,.33,.31)),(.75,(.50,.485,.455))),'Base Color'); pi.met(pi.plage(pi.bruit(14,7,.7),.3,.7,.22,.42),'Roughness'); pi.bosse(pi.bruit(26,8,.7),.18,.006)
b=bmesh.new(); bmesh.ops.create_cube(b,size=1)
for w in b.verts: w.co=Vector((w.co.x*18,w.co.y*.62,w.co.z*1.2))
me=bpy.data.meshes.new('r'); b.to_mesh(me); b.free(); me.materials.append(pi.m); o=pose('r',me,(0,MUR-.29,.07-.6)); k=o.modifiers.new('b','BEVEL'); k.width=.035; k.segments=6; me.polygons.foreach_set('use_smooth',[True]*6); o.modifiers.new('n','WEIGHTED_NORMAL')
# --- lumieres : fenetre haute a gauche, rappel a droite, reflets longs pour le laiton
def pan(p,v,sx,sy,w,col=(1,1,1)):
    o=lampe(p,v,1.,1.,w,col); o.data.size=sx; o.data.size_y=sy; return o
monde(None,float(os.environ.get('KW','.055')),(.86,.93,1.))
if os.environ.get('HDR'): monde(os.environ['HDR'],float(os.environ.get('HK','.25')))
KL=float(os.environ.get('KL','1'))
for q in range(2):
    for r_ in range(3): pan((-4.6,-1.3+q*1.75,1.5+r_*1.25),(.0,.9,.7),1.6,1.12,80*KL,(1,.97,.92))      # fenetre a carreaux
pan((3.8,-2.6,2.6),(0,.3,.8),1.2,3.2,40*KL,(1,.88,.74)); pan((.4,-1.2,5.2),(0,.6,.6),3.2,1.6,70*KL,(.92,.96,1)); pan((-.2,1.95,float(os.environ.get('ZP','4.6'))),(-.2,-3.,.6),5.5,1.5,float(os.environ.get('KP','620')),(1,.96,.90))
# --- camera
if POR: cam,cib,foc=(-1.45,-4.6,.95),(.02,0,.60),66
else: cam,cib,foc=(-1.05,-4.95,1.36),(float(os.environ.get('CX','-.50')),0,.475),76
VUE={'macro':((-.55,-1.95,.86),(0,0,.745),100,4.,(0,-.03,.79)),'poignee':((-2.7,-1.9,1.95),(-.93,1.85,1.52),72,2.8,(-1.0,1.8,1.55)),'pied':((1.75,-1.1,1.02),(.06,1.95,1.42),66,2.8,(0,1.9,1.5)),'large':((-1.05,-4.95,1.36),(-.03,0,.52),58,2.8,(0,0,.45))}.get(os.environ.get('VUE'))
if VUE: photo(VUE[0],VUE[1],VUE[2],VUE[3],VUE[4])
else: photo(cam,cib,foc,float(os.environ.get('F','2.8')),(0,-.03,.45))
# --- ce qui bouge
NA=360; rr=np.r_[np.linspace(0,1.2,60)[1:],np.linspace(1.2,9,190)[1:],np.linspace(9,20,130)[1:],np.geomspace(20,140,30)[1:]]
CB=[(0,0,0,1.)]
def scene(t):
    for o in [o for o in bpy.data.objects if o.name.startswith('_')]: m=o.data; bpy.data.objects.remove(o); bpy.data.meshes.remove(m)
    h=E.surface(np.r_[0.,rr],t)*np.exp(-(np.r_[0.,rr]/26)**4)
    a=np.arange(NA)*2*np.pi/NA; V=[(0,0,h[0]*u)]+[(r*u*math.cos(x),r*u*math.sin(x),z*u) for r,z in zip(rr,h[1:]) for x in a]
    F=[(0,1+k,1+(k+1)%NA) for k in range(NA)]+[(1+i*NA+k,1+(i+1)*NA+k,1+(i+1)*NA+(k+1)%NA,1+i*NA+(k+1)%NA) for i in range(len(rr)-1) for k in range(NA)]
    maille('_n',V,F,nap)
    d,r,_=E.bec(t); pf=[(.0001,CH+.011),(E.RB*u*1.9,CH+.011),(E.RB*u*1.25,CH+.004)]+[(max(1e-4,x)*u,CH-y*u) for y,x in zip(d,r)]; revol('_b',pf,eau)
    g=E.goutte(t)
    if g:
        th=np.linspace(0,np.pi,60); revol('_g',[(max(1e-4,E.RG*math.sin(x)/g[1]**.5)*u,CH-g[0]*u+E.RG*g[1]*math.cos(x)*u) for x in th],eau,96)
# --- temps ralenti : la chute et l'impact durent, l'attente file
def temps(f,N):                       # f dans [0,N) -> t dans [0,1)
    k=np.linspace(0,1,4001); v=1/(1+7.5*np.exp(-((k-E.TI-.05)/.085)**2)+5*np.exp(-((k-1.0)/.05)**2)+5*np.exp(-((k-0.0)/.05)**2)+1.6*np.exp(-((k-.27)/.12)**2)); c=np.r_[0,np.cumsum(1/v[:-1])]; c/=c[-1]; return float(np.interp((f/N)%1,c,k))
s.cycles.max_bounces=12; s.cycles.transmission_bounces=10; s.cycles.adaptive_threshold=float(os.environ.get('SEUIL','.03')); s.cycles.blur_glossy=.1; s.render.use_persistent_data=True
def bfilm(N=120):      # film B : derniere goutte puis calme. part de t=TB au meme rythme que A
    d0=(temps(np.searchsorted([temps(i,180) for i in range(180)],TB)+1,180)-temps(np.searchsorted([temps(i,180) for i in range(180)],TB),180)); k=np.arange(N)/N; dt=d0*(1+k*3.2); return TB+np.r_[0,np.cumsum(dt[:-1])]
TB=.15
if __name__=='__main__':
    os.makedirs(out,exist_ok=True); FI=os.environ.get('FILM','A'); N=int(os.environ.get('NF','180')); l=os.environ.get('LISTE'); I=[int(x) for x in l.split(',')] if l else range(N)
    if FI=='B':
        TT=bfilm(N); _b,_s=E.bec,E.surface; v0=_b(TB)
        def bec(t): return v0
        def surface(r,t): f=min(1,max(0,(TT[-1]-t)/(.45*(TT[-1]-TB)))); return _s(r,t)*f*f*(3-2*f)
        E.bec=bec; E.surface=surface
    if FI=='C': E.surface=lambda r,t:r*0; v0=E.bec(TB); E.bec=lambda t:v0; E.goutte=lambda t:None; I=[0]
    if os.environ.get('CALME'): E.surface=lambda r,t:r*0
    im=s.render.image_settings; im.file_format='PNG'; RG=s.render; ZO={'e':(0,1,1-810/810,1-488/810),'c':(930/1440,1110/1440,1-500/810,1-160/810)}
    if os.environ.get('T'): L=[(f't{float(x):.3f}',float(x)) for x in os.environ['T'].split(',')]
    else: L=[(f'{i:04d}',(TT[i] if FI=='B' else temps(i,N) if FI=='A' else TB)) for i in I]
    for nom,t in L:
        z=ZO if os.environ.get('ZONES') else {'':None}
        if all(os.path.exists(f'{out}/{nom}{k}.png') for k in z): continue
        scene(t)
        for k,b in z.items():
            if b: RG.use_border=True; RG.use_crop_to_border=True; RG.border_min_x,RG.border_max_x,RG.border_min_y,RG.border_max_y=b
            RG.filepath=f'/home/claude/r3d/{out}/{nom}{k}.png'; bpy.ops.render.render(write_still=True)
        print(nom,round(t,4),flush=True)
