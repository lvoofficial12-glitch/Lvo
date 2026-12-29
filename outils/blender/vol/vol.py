# Solitaire or et diamant, taille brillant exacte. 1 unité = 1 cm
import sys,os; from base3d import *
import bmesh
W,H,S,out=int(sys.argv[1]),int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
s=neuf(W,H,S,float(os.environ.get('EXPO','0')),'AgX - High Contrast'); monde('monochrome_studio_02_1k.hdr',float(os.environ.get('HDR','.60')))
wn=s.world.node_tree; lp=wn.nodes.new('ShaderNodeLightPath'); k0=wn.nodes.new('ShaderNodeMath'); k0.operation='MULTIPLY'; k0.inputs[1].default_value=float(os.environ.get('HDR','.60')); iv=wn.nodes.new('ShaderNodeMath'); iv.operation='SUBTRACT'; iv.inputs[0].default_value=1; wn.links.new(lp.outputs['Is Camera Ray'],iv.inputs[1]); dv=wn.nodes.new('ShaderNodeMath'); dv.operation='SUBTRACT'; wn.links.new(iv.outputs[0],dv.inputs[0]); wn.links.new(lp.outputs['Is Diffuse Ray'],dv.inputs[1]); wn.links.new(dv.outputs[0],k0.inputs[0]); tm=wn.nodes.new('ShaderNodeMath'); tm.operation='MULTIPLY_ADD'; wn.links.new(lp.outputs['Is Transmission Ray'],tm.inputs[0]); tm.inputs[1].default_value=float(os.environ.get('PIERRE','5.5')); wn.links.new(k0.outputs[0],tm.inputs[2]); wn.links.new(tm.outputs[0],wn.nodes['Background'].inputs[1])
tcw=wn.nodes.new('ShaderNodeTexCoord'); mpw=wn.nodes.new('ShaderNodeMapping'); mpw.inputs['Rotation'].default_value=(0,0,float(os.environ.get('ROT','1.5'))); wn.links.new(tcw.outputs['Generated'],mpw.inputs[0]); wn.links.new(mpw.outputs[0],[q for q in wn.nodes if q.type=='TEX_ENVIRONMENT'][0].inputs[0])
c_=s.cycles; c_.max_bounces=24; c_.transmission_bounces=24; c_.glossy_bounces=10; c_.blur_glossy=0; c_.sample_clamp_indirect=12; c_.caustics_reflective=True; c_.adaptive_threshold=float(os.environ.get('SEUIL','.03'))
def brillant():
    t,ca,pa,gh,val=.56,math.radians(34.5),math.radians(40.8),.034,.010; pi=math.pi; V=[];F=[]
    def P(r,a,z): V.append((r*math.cos(a),r*math.sin(a),z)); return len(V)-1
    zt=gh+(1-t)*math.tan(ca); st=pi/8; rs=t*math.cos(st)+.5*(1-t*math.cos(st)); zs=gh+(1-rs*math.cos(st))*math.tan(ca); rl=.23; zl=-gh-(1-rl*math.cos(st))*math.tan(pa)
    T=[P(t,k*pi/4,zt) for k in range(8)]; Sx=[P(rs,k*pi/4+st,zs) for k in range(8)]; L=[P(rl,k*pi/4+st,zl) for k in range(8)]; C=P(0,0,-gh-math.tan(pa)); n=10
    def plan(p,q,r):
        a,b,c=map(Vector,(p,q,r)); N=(b-a).cross(c-a); return lambda x,y:a.z-(N.x*(x-a.x)+N.y*(y-a.y))/N.z
    haut,bas={},{}
    for k in range(8):
        for sg in(1,-1):
            a0=k*pi/4; A=(math.cos(a0),math.sin(a0)); b0=a0+sg*st; B=(math.cos(b0),math.sin(b0)); i=k if sg==1 else (k-1)%8
            fu=plan((*A,gh),V[Sx[i]],(*B,val)); fd=plan((*A,-gh),V[L[i]],(*B,-val))
            for j in range(n+1):
                g=(k*2*n+sg*j)%(16*n); a=a0+sg*st*j/n; x,y=math.cos(a),math.sin(a)
                if g not in haut: haut[g]=P(1,a,fu(x,y)); bas[g]=P(1,a,fd(x,y))
    M=16*n; F.append(T)
    for k in range(8):
        F.append([T[k],Sx[(k-1)%8],haut[k*2*n],Sx[k]]); F.append([T[k],Sx[k],T[(k+1)%8]]); F.append([C,L[k],bas[k*2*n],L[(k-1)%8]])
        F.append([Sx[k]]+[haut[(k*2*n+j)%M] for j in range(n+1)]); F.append([Sx[k]]+[haut[(k*2*n+n+j)%M] for j in range(n+1)])
        F.append([L[k]]+[bas[(k*2*n+j)%M] for j in range(n+1)][::-1]); F.append([L[k]]+[bas[(k*2*n+n+j)%M] for j in range(n+1)][::-1])
    for g in range(M): F.append([haut[g],bas[g],bas[(g+1)%M],haut[(g+1)%M]])
    m=bpy.data.meshes.new('brillant'); m.from_pydata(V,[],F); b=bmesh.new(); b.from_mesh(m); bmesh.ops.recalc_face_normals(b,faces=b.faces); b.to_mesh(m); b.free(); return m
# diamant : trois indices réels (rouge, vert, bleu), dispersion modérée
d=bpy.data.materials.new('diamant'); d.use_nodes=True; n,l=d.node_tree.nodes,d.node_tree.links; n.clear(); o0=n.new('ShaderNodeOutputMaterial'); pr=None
for col,ior in((((1,0,0,1),2.408),((0,1,0,1),2.418),((0,0,1,1),2.432)) if os.environ.get('DISP') else (((1,1,1,1),2.417),)):
    g=n.new('ShaderNodeBsdfGlass'); g.inputs['Color'].default_value=col; g.inputs['Roughness'].default_value=0; g.inputs['IOR'].default_value=ior
    if pr: a=n.new('ShaderNodeAddShader'); l.new(pr.outputs[0],a.inputs[0]); l.new(g.outputs[0],a.inputs[1]); pr=a
    else: pr=g
l.new(pr.outputs[0],o0.inputs[0])
OR=Mat('or',Metallic=1.,Base_Color=(.93,.62,.27,1)); OR.met(OR.plage(OR.bruit(9,8,.7),.3,.7,.045,.13),'Roughness'); OR.bosse(OR.bruit(120,4,.6),.03,.0006)
racine=pose('racine',None)
def fils(o): o.parent=racine; return o
BR=brillant(); BR.materials.append(d); TINY=BR.copy()
# anneau : profil bombé, plus fin vers le haut
Ri=.86; N=360; K=40; vs=[]; fs=[]
def prof(th):
    h=max(0,math.sin(th)); w=.115-.030*h**3; t=.088+.004*h; return w,t
for i in range(N):
    th=2*math.pi*i/N; w,t=prof(th)
    for k in range(K):
        a=2*math.pi*k/K; cx,sx=math.cos(a),math.sin(a); e=.72; u=math.copysign(abs(cx)**e,cx)*w; v=math.copysign(abs(sx)**(.9 if sx>0 else .55),sx)*t; r=Ri+t+v; vs.append((r*math.cos(th),u,r*math.sin(th)))
for i in range(N):
    for k in range(K): fs.append((i*K+k,i*K+(k+1)%K,((i+1)%N)*K+(k+1)%K,((i+1)%N)*K+k))
def maille(nom,vs,fs,mat):
    m=bpy.data.meshes.new(nom); m.from_pydata(vs,[],fs); m.polygons.foreach_set('use_smooth',[True]*len(fs)); m.materials.append(mat); b=bmesh.new(); b.from_mesh(m); bmesh.ops.recalc_face_normals(b,faces=b.faces); b.to_mesh(m); b.free(); return fils(pose(nom,m))
AP=Mat('or perce',Metallic=1.,Base_Color=(.93,.62,.27,1)); AP.met(AP.plage(AP.bruit(9,8,.7),.3,.7,.045,.13),'Roughness'); AP.bosse(AP.bruit(120,4,.6),.03,.0006)
def perce(M):   # trous du pavage : transparence là où une pierre est sertie
    pas=.1335/(Ri+.18); m=M.math; x=M.N('SeparateXYZ'); M.l.new(M.tc.outputs['Object'],x.inputs[0]); X,Y,Z=x.outputs; r=m('SQRT',m('ADD',m('MULTIPLY',X,X),m('MULTIPLY',Z,Z)),0); a=m('ABSOLUTE',m('SUBTRACT',m('ARCTAN2',Z,X),math.pi/2),0); u=m('DIVIDE',m('SUBTRACT',a,.335),pas); i=m('MINIMUM',m('MAXIMUM',m('ROUND',u,0),0),8); d=m('MULTIPLY',m('SUBTRACT',u,i),pas*(Ri+.19)); q=m('SQRT',m('ADD',m('MULTIPLY',d,d),m('MULTIPLY',Y,Y)),0); t=m('MULTIPLY',m('LESS_THAN',q,.0635),m('GREATER_THAN',r,Ri+.10))
    tr=M.N('BsdfTransparent'); mx=M.N('MixShader'); M.l.new(t,mx.inputs[0]); M.l.new(M.b.outputs[0],mx.inputs[1]); M.l.new(tr.outputs[0],mx.inputs[2]); M.l.new(mx.outputs[0],[k for k in M.n if k.type=='OUTPUT_MATERIAL'][0].inputs[0])
perce(AP); maille('anneau',vs,fs,AP.m)
def tube(P,R,mat,k=20,ferme=False):   # tube à rayon variable, bouts arrondis
    P=[Vector(p) for p in P]; n0=len(P); T=[((P[(i+1)%n0] if ferme else P[min(i+1,n0-1)])-(P[i-1] if ferme or i else P[0])).normalized() for i in range(n0)]; up=Vector((0,0,1)) if abs(T[0].z)<.9 else Vector((1,0,0)); X=(up-T[0]*up.dot(T[0])).normalized(); vs=[];fs=[]
    for i in range(n0):
        X=(X-T[i]*X.dot(T[i])).normalized(); Y=T[i].cross(X)
        for j in range(k): a=2*math.pi*j/k; vs.append(tuple(P[i]+(X*math.cos(a)+Y*math.sin(a))*R[i]))
    for i in range(n0 if ferme else n0-1):
        for j in range(k): q=((i+1)%n0)*k; fs.append((i*k+j,i*k+(j+1)%k,q+(j+1)%k,q+j))
    if not ferme: fs+= [tuple(range(k)),tuple(range((n0-1)*k,n0*k))]
    return maille('tube',vs,fs,mat)
# chaton à six griffes et galerie
RS=.375; zg=Ri+2*.092+.315; z0=Ri+.13
pc=fils(pose('pierre',BR,(0,0,zg),(0,0,.2))); pc.scale=(RS,)*3
def bez(P,n):
    o=[]
    for i in range(n+1):
        t=i/n; Q=[Vector(p) for p in P]
        while len(Q)>1: Q=[a.lerp(b,t) for a,b in zip(Q,Q[1:])]
        o.append(Q[0])
    return o
for q in range(6):
    a=math.pi/6+q*math.pi/3; f=lambda r,z:(r*math.cos(a),r*math.sin(a),z)
    P=bez([f(.10,z0),f(.24,z0+.12),f(.36,zg-.12),f(RS+.026,zg-.03)],22)+bez([f(RS+.026,zg-.03),f(RS+.036,zg+.040),f(RS+.012,zg+.078),f(RS-.062,zg+.100)],16)[1:]
    m0=len(P); R=[.040-.006*i/m0 for i in range(m0)]
    for i in range(6): x=(i+1)/6; R[m0-6+i]*=math.sqrt(max(.02,1-x*x))
    tube(P,R,OR.m)
def cercle(r,z,e,k=96): return tube([(r*math.cos(2*math.pi*i/k),r*math.sin(2*math.pi*i/k),z) for i in range(k)],[e]*k,OR.m,18,True)
cercle(.262,zg-.165,.021); cercle(.130,z0+.045,.030)
# pavage : petites pierres serties, billes entre chaque
OB=Mat('or blanc',Metallic=1.,Base_Color=(.90,.905,.92,1),Roughness=.16)
CUV=bpy.data.meshes.new('cuv'); _v=[];_f=[]
for _r,_z in((1.055,.03),(1.02,.0),(1.015,-.12),(.62,-.55),(.10,-1.0)):
    for _j in range(40): _a=2*math.pi*_j/40; _v.append((_r*math.cos(_a),_r*math.sin(_a),_z))
for _i in range(4):
    for _j in range(40): _f.append((_i*40+_j,_i*40+(_j+1)%40,_i*40+40+(_j+1)%40,_i*40+40+_j))
CUV.from_pydata(_v,[],_f); CUV.polygons.foreach_set('use_smooth',[True]*len(_f)); CUV.materials.append(OB.m); CUV.update()
TINY.materials.clear(); TINY.materials.append(d); rp=.062; pas=.1335/(Ri+.18)
for sg in(1,-1):
    for i in range(9):
        th=math.pi/2+sg*(.335+pas*i); w,t=prof(th); R0=Ri+2*t; nrm=Vector((math.cos(th),0,math.sin(th))); M=nrm.to_track_quat('Z','Y').to_matrix().to_4x4()
        g=fils(pose('p',TINY)); g.matrix_basis=Matrix.Translation(nrm*(R0+.008))@M@Matrix.Rotation(i*.7,4,'Z')@Matrix.Diagonal((rp,rp,rp,1))
        cv=pose('cuvette',CUV); fils(cv); cv.matrix_basis=Matrix.Translation(nrm*(R0+.008))@M@Matrix.Diagonal((rp,rp,rp,1))
        for e in(-.5,.5) if i==0 else (.5,):
            t2=th+sg*e*pas; n2=Vector((math.cos(t2),0,math.sin(t2)))
            for y in(-1,1):
                bpy.ops.mesh.primitive_uv_sphere_add(segments=20,ring_count=12,radius=.0165,location=n2*(R0+.010)+Vector((0,y*.044,0))); b=bpy.context.object; b.data.polygons.foreach_set('use_smooth',[True]*len(b.data.polygons)); b.data.materials.append(OR.m); fils(b)
PORT=os.environ.get('PORTRAIT'); import numpy as np
AZ=math.radians(float(os.environ.get('AZ','-24'))); TI=math.radians(float(os.environ.get('TILT','30')))
racine.matrix_world=Matrix.Translation((0,.30,.36))@Matrix.Rotation(TI,4,'X')@Matrix.Rotation(AZ,4,'Z'); bpy.context.view_layer.update()
PI=racine.matrix_world@Vector((0,0,zg)); print('pierre',PI)
C0=Vector((.0,-9.2,6.6)) if not PORT else Vector((.0,-9.6,7.2)); CB=PI+Vector((-.62,.10,-.42)) if not PORT else PI+Vector((.05,.10,-.36))
# sable volcanique : dunes douces, grains anguleux de trois tailles, bourrelet autour de l'anneau
rg=np.random.default_rng(3); hb=lambda x,y:.055*np.sin(1.1*x+.6*y+.4)+.04*np.sin(2.3*y-.9*x+1.)+.020*np.sin(5.1*x+2.*y)
AN=np.array([tuple(racine.matrix_world@Vector(((Ri+.09)*math.cos(t),0,(Ri+.09)*math.sin(t)))) for t in np.linspace(0,2*math.pi,220)]); PC=AN[np.abs(AN[:,2])<.10]
def haut(x,y):
    dd=np.min(np.hypot(x[:,None]-PC[None,:,0],y[:,None]-PC[None,:,1]),1); return hb(x,y)+.075*np.exp(-((dd-.16)/.13)**2)-.03*np.exp(-(dd/.07)**2)
sm=[]
for q in range(4):
    m=Mat(f'grain{q}',Base_Color=(*[(.0022,.0022,.0025),(.0046,.0044,.0045),(.0020,.0020,.0023),(.024,.0215,.019)][q],1),Roughness=[.42,.55,.25,.5][q]); sm.append(m.m)
fm=Mat('fond',Base_Color=(.0028,.0028,.0031,1),Roughness=.9).m
nx=160; g=np.linspace(-14,14,nx); X,Yy=np.meshgrid(g,g); Zz=haut(X.ravel(),Yy.ravel())-.035; m=bpy.data.meshes.new('sol'); m.from_pydata(list(zip(X.ravel(),Yy.ravel(),Zz)),[],[(b*nx+a,b*nx+a+1,(b+1)*nx+a+1,(b+1)*nx+a) for b in range(nx-1) for a in range(nx-1)]); m.materials.append(fm); pose('sol',m)
GR=[]
for q in range(14):
    b=bmesh.new(); bmesh.ops.create_icosphere(b,subdivisions=2,radius=1); rr=random.Random(q)
    pl=[(Vector((rr.gauss(0,1),rr.gauss(0,1),rr.gauss(0,1))).normalized(),rr.uniform(.55,.85)) for _ in range(9)]
    for v in b.verts:
        for nn,dd in pl:
            e=v.co.dot(nn)
            if e>dd: v.co-=nn*(e-dd)
        v.co=Vector((v.co.x*1.,v.co.y*.8,v.co.z*.7))
    me=bpy.data.meshes.new('gr'); b.to_mesh(me); b.free(); me.materials.append(sm[[0,0,1,2,0,1,2,0,0,2,1,0,0,3][q]]); GR.append(me)
# plaques de grains fusionnés, réutilisées en instances : 5 Go -> presque rien
from mathutils import Quaternion
bases=[]
for me in GR: v=np.empty(len(me.vertices)*3); me.vertices.foreach_get('co',v); t=np.array([p.vertices[:] for p in me.polygons]); bases.append((v.reshape(-1,3),t,sm.index(me.materials[0])))
def plaque(n,rad,t0,t1,seed):
    rg=np.random.default_rng(seed); VV,FF,MM=[],[],[]; o=0
    for k in range(n):
        v,t,mi=bases[rg.integers(14)]; q=Quaternion(rg.normal(size=4)).normalized().to_matrix(); a=rg.uniform(0,2*np.pi); r=rad*np.sqrt(rg.random())*(1+.12*rg.normal()); sc=rg.uniform(t0,t1)*(1+rg.random()**12*1.6)
        VV.append(v@np.array(q).T*sc+[r*np.cos(a),r*np.sin(a),rg.uniform(-.02,.004)]); FF.append(t+o); MM.append(np.full(len(t),mi)); o+=len(v)
    m=bpy.data.meshes.new('plaque'); m.from_pydata(np.concatenate(VV).tolist(),[],np.concatenate(FF).tolist()); [m.materials.append(x) for x in sm]; m.polygons.foreach_set('material_index',np.concatenate(MM).astype(np.int32)); m.update(); return m
gf=float(os.environ.get('GR','90000'))/90000; ng=0; rg=np.random.default_rng(9)
for dens,rad,Rz,t0,t1 in((3400*gf,.20,3.1,.0085,.0165),(300*gf,.60,10.5,.018,.032)):
    n=int(dens*math.pi*rad**2); PL=[plaque(n,rad,t0,t1,int(rad*1000)+q) for q in range(9)]; pas=rad*1.42; m=int(Rz/pas)+1
    for a in range(-m,m+1):
        for b in range(-int(m*1.25),int(m*1.25)+1):
            x=a*pas+(b%2)*pas/2+rg.uniform(-.3,.3)*pas-.3; y=b*pas*.87+rg.uniform(-.3,.3)*pas+.4
            if math.hypot(x+.3,(y-.4)/1.25)>Rz: continue
            e=.05; h=haut(np.array([x,x+e,x]),np.array([y,y,y+e])); nn=Vector((-(h[1]-h[0])/e,-(h[2]-h[0])/e,1)).normalized()
            o=pose('g',PL[rg.integers(9)]); o.matrix_world=Matrix.Translation((x,y,float(h[0])))@nn.to_track_quat('Z','Y').to_matrix().to_4x4()@Matrix.Rotation(rg.uniform(0,6.28),4,'Z'); ng+=n
print('grains',ng,flush=True)

# ---------- vol de drone : une seule prise, 360 degres, en boucle ----------
import json,time
s.render.use_persistent_data=True; c_.sample_clamp_direct=40; c_.sample_clamp_indirect=8
def doux(l,t,a,b,e,col=(1,1,1)):   # boite a lumiere a bords fondus
    o=lampe(l,t,a,b,e*2.25,col); d=o.data; d.use_nodes=True; nt=d.node_tree; em=[x for x in nt.nodes if x.type=='EMISSION'][0]; ge=nt.nodes.new('ShaderNodeNewGeometry'); sx=nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(ge.outputs['Parametric'],sx.inputs[0]); v=[]
    def ma(x,y,op='MULTIPLY'):
        k=nt.nodes.new('ShaderNodeMath'); k.operation=op
        for i,w in enumerate((x,y)):
            if isinstance(w,(int,float)): k.inputs[i].default_value=w
            else: nt.links.new(w,k.inputs[i])
        return k.outputs[0]
    for i in(0,1): v.append(ma(ma(sx.outputs[i],ma(1.,sx.outputs[i],'SUBTRACT')),4.))
    nt.links.new(ma(v[0],v[1]),em.inputs['Strength']); return o
P0=Vector((PI.x,PI.y,0))
doux(P0+Vector((-3.2,4.2,8.6)),PI,4.6,4.,760,(1,.985,.96))
for i in range(9):      # colonnes de lumiere autour : les reflets courent sur l'or pendant le vol
    a=2*math.pi*(i+.35)/9; r_=9.2+.8*math.sin(i*2.3); doux(P0+Vector((r_*math.cos(a),r_*math.sin(a),3.4+.9*math.sin(i*1.7))),PI,[1.5,.7,2.4][i%3],4.6,[330,210,420][i%3],[(1,.95,.88),(.88,.94,1),(1,1,1)][i%3])
for i in range(14):     # petites lampes vives : la pierre scintille quand on tourne
    a=2*math.pi*i/14+.2; e_=math.radians(40+22*math.sin(i*2.6)); r_=9.; lampe(P0+Vector((r_*math.cos(e_)*math.cos(a),r_*math.cos(e_)*math.sin(a),r_*math.sin(e_)+.8)),PI,.75,.75,115,(1,.94,.86) if i%3 else (.88,.94,1))
FOC=float(os.environ.get('FOC','85'))
def chemin(t):          # t de 0 a 1, periodique, vitesse toujours douce
    q=2*math.pi*t; w=lambda c,l:sum(math.exp(-((t-c+k)/l)**2) for k in(-1,0,1)); b=w(.83,.125)
    az=-math.pi/2+q+.08*math.sin(q); el=math.radians(31-7.5*w(.36,.17)+5*w(.62,.12)+9*b); d=11.1-.2*w(.40,.12)+.9*w(.60,.10)-4.7*b
    v=Vector((PI.x*.55,PI.y*.55+.10,.80-.10*w(.58,.12))).lerp(PI+Vector((0,0,-.12)),.92*b)
    c=v+Vector((math.cos(az)*math.cos(el),math.sin(az)*math.cos(el),math.sin(el)))*d; return c,v,math.radians(2.4*math.sin(q+.6))
cam=photo(*chemin(0)[:2],FOC,None); cam.data.sensor_width=36; cam.data.shift_x=float(os.environ.get('SHIFT','-.13')); cam.data.dof.use_dof=True; cam.data.dof.aperture_blades=9
fr=[doux((0,0,0),(0,0,1),4.,3.,330,(1,.98,.95)),doux((0,0,0),(0,0,1),1.2,4.5,240,(.9,.95,1))]
def place(t):
    c,v,ro=chemin(t); cam.location=c; f=(v-c).normalized(); dr=f.cross(Vector((0,0,1))).normalized(); ha=dr.cross(f)
    M=Matrix((dr,ha,-f)).transposed()@Matrix.Rotation(ro,3,'Z'); cam.rotation_euler=M.to_euler(); D=(PI-c).length; cam.data.dof.focus_distance=(PI-c).dot(f)-.06; cam.data.dof.aperture_fstop=.34
    for o,(x,y,z) in zip(fr,((-5.5,5.5,1.),(6.5,1.5,.5))): o.location=c+dr*x+ha*y-f*z; vise(o,PI)
    bpy.context.view_layer.update(); return M,c
im=s.render.image_settings; im.media_type='MULTI_LAYER_IMAGE'; im.file_format='OPEN_EXR_MULTILAYER'; im.color_depth='16'; bpy.context.view_layer.use_pass_z=True
s.cycles.use_denoising=True; s.cycles.denoising_input_passes='RGB_ALBEDO_NORMAL'; s.cycles.denoising_prefilter='ACCURATE'
N=int(os.environ.get('N','96')); L=[int(x) for x in os.environ['LISTE'].split(',')] if os.environ.get('LISTE') else [k for p in(8,4,2,1) for k in range(0,N,p) if p==8 or k%(p*2)]
os.makedirs(out,exist_ok=True); cj={}
for k in range(N):
    M,c=place(k/N); cj[k]=dict(c=[round(v,5) for v in c],m=[[round(v,6) for v in r] for r in M])
json.dump(dict(n=N,foc=FOC,shift=cam.data.shift_x,cams=[cj[k] for k in range(N)]),open(f'{out}/cams.json','w'))
for k in L:
    if os.path.exists(f'{out}/{k:03d}.ok'): continue
    t0=time.time(); place(k/N); s.cycles.seed=k; rendre(f'/home/claude/r3d/{out}/{k:03d}.exr'); open(f'{out}/{k:03d}.ok','w').close(); print('IMAGE',k,round(time.time()-t0,1),flush=True)
