import bpy,math,random,os,sys,json,time,numpy as np
from mathutils import Vector,Matrix,Euler
from base3d import *
E=lambda k,d:type(d)(os.environ.get(k,d)); W,H,SPP,out=int(sys.argv[1]),int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
SC=E('SCENE','vol'); COUL=E('COUL','ecaille'); TEINTE=E('TEINTE',0.); PROF=E('PROF',0)
s=neuf(W,H,SPP); c_=s.cycles; c_.adaptive_threshold=E('SEUIL',.05); c_.sample_clamp_direct=30; c_.sample_clamp_indirect=6; c_.caustics_reflective=False; c_.caustics_refractive=False; c_.max_bounces=14; c_.transmission_bounces=14
s.view_settings.view_transform='Raw'
def objet(nom,v,f,n,mat,quad=False):
    p,q,w_=v[f[:,0]],v[f[:,1]],v[f[:,2]]; vol=(p*np.cross(q,w_)).sum()+((p*np.cross(w_,v[f[:,3]])).sum() if f.shape[1]==4 else 0); f=f[:,::-1] if vol<0 else f
    m=bpy.data.meshes.new(nom); m.from_pydata(v.tolist(),[],f.tolist()); m.polygons.foreach_set('use_smooth',[True]*len(m.polygons)); m.materials.append(mat); m.update()
    if n is not None: m.normals_split_custom_set_from_vertices(n.tolist())
    return pose(nom,m)
# ---- matieres
def ombre(M,col,force=.75):   # ombre teintee : la lumiere traverse l'acetate
    lp=M.N('LightPath'); tr=M.N('BsdfTransparent'); mx=M.N('MixShader'); out_=[x for x in M.n if x.type=='OUTPUT_MATERIAL'][0]; M.l.new(lp.outputs['Is Shadow Ray'],mx.inputs[0]); M.l.new(M.b.outputs[0],mx.inputs[1]); M.l.new(tr.outputs[0],mx.inputs[2]); M.l.new(mx.outputs[0],out_.inputs[0])
    if hasattr(col,'node'): M.l.new(col,tr.inputs[0])
    else: tr.inputs[0].default_value=(*col,1)
def acetate(c=COUL):
    M=Mat('acetate_'+c,Roughness=.055,IOR=1.49,Coat_Weight=.35,Coat_Roughness=.02)
    if c=='ecaille':
        a=M.bruit(.62,3,.55,(1,1.5,1.15),.9); b=M.bruit(2.1,2,.5,(1,1.3,1),.6); x=M.math('ADD',M.math('MULTIPLY',a,.78),M.math('MULTIPLY',b,.22)); t=M.teinte(x,(.41,(.022,.006,.002)),(.465,(.13,.033,.007)),(.50,(.70,.235,.035)),(.60,(.97,.50,.12))); M.met(t,'Base Color'); M.b.inputs['Transmission Weight'].default_value=.58; ombre(M,t)
    else:
        K=dict(noir=((.006,.006,.007),.0),miel=((.95,.55,.18),.72),vert=((.05,.27,.15),.74),cristal=((.93,.95,.97),.96))[c]; M.b.inputs['Base Color'].default_value=(*K[0],1); M.b.inputs['Transmission Weight'].default_value=K[1]; ombre(M,tuple(v*.8 for v in K[0]) if K[1] else (.0,.0,.0))
    return M.m
def metal(): M=Mat('metal',Base_Color=(.80,.72,.58,1),Metallic=1.,Roughness=.20); M.met(M.plage(M.bruit(30,3),.3,.7,.15,.27),'Roughness'); return M.m
def verre(t=TEINTE):
    m=bpy.data.materials.new('verre'); m.use_nodes=True; n,l=m.node_tree.nodes,m.node_tree.links; n.clear(); o=n.new('ShaderNodeOutputMaterial'); g=n.new('ShaderNodeBsdfRefraction'); g.inputs['IOR'].default_value=1.5; g.inputs['Roughness'].default_value=0; k=(1-t)+t*.36,(1-t)+t*.30,(1-t)+t*.22; g.inputs[0].default_value=(*k,1); r=n.new('ShaderNodeBsdfGlossy'); r.inputs['Roughness'].default_value=0; r.inputs[0].default_value=(.62,.95,.86,1); f=n.new('ShaderNodeFresnel'); f.inputs[0].default_value=1.46; mx=n.new('ShaderNodeMixShader'); l.new(f.outputs[0],mx.inputs[0]); l.new(g.outputs[0],mx.inputs[1]); l.new(r.outputs[0],mx.inputs[2])
    lp=n.new('ShaderNodeLightPath'); tr=n.new('ShaderNodeBsdfTransparent'); tr.inputs[0].default_value=(*(x*.96 for x in k),1); m2=n.new('ShaderNodeMixShader'); l.new(lp.outputs['Is Shadow Ray'],m2.inputs[0]); l.new(mx.outputs[0],m2.inputs[1]); l.new(tr.outputs[0],m2.inputs[2]); l.new(m2.outputs[0],o.inputs[0]); return m
AC,ME,VE=acetate(),metal(),verre()
# ---- pieces : chaque groupe a un parent, pour la vue eclatee
rac=pose('racine',None); G={k:pose(k,None) for k in('face','vg','vd','bg','bd','cg','cd')}
for g in G.values(): g.parent=rac
def dans(o,g,loc=(0,0,0),mir=False): o.parent=G[g]; o.location=loc; o.scale=(-1 if mir else 1,1,1); return o
z=np.load('lun_face.npz'); dans(objet('face',z['v'],z['f'],z['n'],AC),'face')
z=np.load('lun_branche.npz'); from lun_geo import XB,YB,ZB,CX,CH
vb,fb,nb=z['v'],z['f'],z['n']; mi=np.array([-1,1,1])
dans(objet('bd',vb,fb,nb,AC),'bd',(XB,YB,ZB)); dans(objet('bg',vb*mi,fb[:,::-1],nb*mi,AC),'bg',(-XB,YB,ZB))
z=np.load('lun_verre.npz'); dans(objet('vd',z['v'],z['f'],None,VE),'vd'); dans(objet('vg',z['v']*mi,z['f'][:,::-1],None,VE),'vg')
def cyl(r,h,loc,rot,g,mat=ME,n=48,b=.012):
    bpy.ops.mesh.primitive_cylinder_add(vertices=n,radius=r,depth=h); o=bpy.context.object; o.data.materials.clear(); o.data.materials.append(mat); o.rotation_euler=rot; w=o.modifiers.new('b','BEVEL'); w.width=b; w.segments=3; w.limit_method='ANGLE'; bpy.ops.object.shade_smooth_by_angle(angle=.6); o.parent=G[g]; o.location=loc; return o
def bte(dx,dy,dz,loc,g,b=.02,mat=ME):
    bpy.ops.mesh.primitive_cube_add(size=1); o=bpy.context.object; o.scale=(dx,dy,dz); bpy.ops.object.transform_apply(location=False,rotation=False,scale=True); o.data.materials.append(mat); w=o.modifiers.new('b','BEVEL'); w.width=b; w.segments=3; bpy.ops.object.shade_smooth_by_angle(angle=.6); o.parent=G[g]; o.location=loc; return o
for sg,g in((1,'cd'),(-1,'cg')):   # charniere a trois charnons, plaquettes, vis, rivets
    x=sg*(XB-.27); y=YB-.02
    for k,dz in enumerate((-.21,0,.21)): cyl(.105,.195,(x,y+.05,ZB+dz),(0,0,0),g)
    cyl(.052,.70,(x,y+.05,ZB+.01),(0,0,0),g); cyl(.085,.05,(x,y+.05,ZB+.345),(0,0,0),g); bte(.11,.022,.05,(x,y+.05,ZB+.372),g,.004,Mat('fente',Base_Color=(.03,.03,.03,1),Roughness=.6).m)
    bte(.36,.05,.46,(x-sg*.18,courbe_:=float((abs(x)-.18)**2/44)+.222,ZB),g); bte(.05,.62,.34,(x+sg*.075,y+.44,ZB),g)
    for dz in(-.13,.13): cyl(.062,.05,(sg*6.42,6.42**2/44-.212,ZB+dz),(math.pi/2,0,0),'face',b=.018)
    for q in range(3): cyl(.045,.03,(x+sg*.045,y+.30+q*.17,ZB),(0,math.pi/2,0),g,b=.008)
# ame de metal visible dans la branche
cu=bpy.data.curves.new('ame','CURVE'); cu.dimensions='3D'; sp=cu.splines.new('POLY'); P=CH[40:1330:12]; sp.points.add(len(P)-1); [setattr(sp.points[i],'co',(*map(float,p),1)) for i,p in enumerate(P)]; cu.extrude=.10; cu.bevel_depth=.012; cu.materials.append(ME)
if COUL!='noir':
    for sg,g in((1,'bd'),(-1,'bg')):
        o=pose('ame',cu); o.parent=G[g]; o.location=(sg*XB,YB,ZB); o.scale=(sg,1,1)
bpy.context.view_layer.update()
# ---- pose sur la table : les cercles et le bout des branches touchent
def points():
    A=np.load('lun_face.npz')['v'][::9]; B=vb[::5]+[XB,YB,ZB]; return A,np.concatenate([B,B*mi])
PA,PB=points(); a=0.
for _ in range(40):
    f=lambda P:(P[:,2]*math.cos(a)+P[:,1]*math.sin(a)).min(); a+=(f(PA)-f(PB))/13.*.9
a_=a; zmin=min((PA[:,2]*math.cos(a)+PA[:,1]*math.sin(a)).min(),(PB[:,2]*math.cos(a)+PB[:,1]*math.sin(a)).min())
if SC!='eclate': rac.rotation_euler=(a,0,0); rac.location=(0,-5.,-zmin+.004)
else:
    rac.location=(0,-4.2,6.4); rac.rotation_euler=(-.10,0,0); D=dict(vg=(-.25,-2.9,0),vd=(.25,-2.9,0),bg=(-.75,2.7,0),bd=(.75,2.7,0),cg=(-.42,1.25,0),cd=(.42,1.25,0))
    for k,v in D.items(): G[k].location=v
print('inclinaison',math.degrees(a),'zmin',zmin,flush=True)
# ---- decor
FOND=tuple(float(x) for x in E('FOND','.27,.41,.55').split(','))
M=Mat('sol',Roughness=.78,Specular_IOR_Level=.25); g=M.bruit(1.1,5,.6); g2=M.bruit(38,3,.6); x=M.math('ADD',M.math('MULTIPLY',g,.35),M.math('MULTIPLY',g2,.65)); M.met(M.teinte(x,(.34,tuple(v*.86 for v in FOND)),(.66,tuple(min(1,v*1.10) for v in FOND))),'Base Color'); M.bosse(M.bruit(26,6,.68),.16,.02)
bpy.ops.mesh.primitive_plane_add(size=400); bpy.context.object.data.materials.append(M.m)
monde('monochrome_studio_02_1k.hdr',.20)
L=[lampe((-13,9,14.5),(0,0,1),1.7,1.7,E('SOLEIL',4300.),(1,.90,.76)),lampe((12,-9,12),(0,0,1.5),7,5,300,(.80,.90,1)),lampe((-9,-14,9),(0,0,1.5),1.6,9,210,(1,1,1)),lampe((3,14,13),(0,0,1),10,3,300,(1,.97,.93))]
# ---- cameras
def base(c,v,ro=0):
    f=(v-c).normalized(); dr=f.cross(Vector((0,0,1))).normalized(); ha=dr.cross(f); return Matrix((dr,ha,-f)).transposed()@Matrix.Rotation(ro,3,'Z')
w=lambda t,c,l:sum(math.exp(-((t-c+k)/l)**2) for k in(-1,0,1)); FOC=85.; SX=E('SHIFT',0.); FST=1.1
def chemin(t):
    if SC=='vol':
        q=2*math.pi*t; az=-math.pi/2+.62+q+.10*math.sin(q); b=w(t,.86,.13); el=math.radians(27-9*w(t,.40,.16)+13*w(t,.66,.10)-6*b); d=66-6*w(t,.40,.15)-19*b; v=Vector((0,.6,1.5)).lerp(Vector((1.2,-4.6,2.0)),b); return v+Vector((math.cos(az)*math.cos(el),math.sin(az)*math.cos(el),math.sin(el)))*d,v,math.radians(2.2*math.sin(q+.5)),None
    if SC=='eclate':
        q=2*math.pi*t; az=-math.pi/2-.62+.30*math.sin(q); el=math.radians(17+5*math.cos(q)); v=Vector((0,-3.6,6.1)); return v+Vector((math.cos(az)*math.cos(el),math.sin(az)*math.cos(el),math.sin(el)))*52,v,math.radians(1.2*math.sin(q)),None
    if SC=='macro':
        A=[((9.5,-14.0,6.2),(5.9,-4.9,3.6)),((13.5,-9.0,6.0),(6.5,-4.1,3.9)),((15.5,-1.5,7.2),(6.6,-1.6,3.7)),((14.6,5.5,7.4),(6.4,2.6,2.6))]; u=t*2.05; i=min(len(A)-2,int(u)); f=u-i; g=lambda j:A[max(0,min(len(A)-1,j))]; cr=lambda k:Vector([.5*((2*g(i)[k][n])+(-g(i-1)[k][n]+g(i+1)[k][n])*f+(2*g(i-1)[k][n]-5*g(i)[k][n]+4*g(i+1)[k][n]-g(i+2)[k][n])*f*f+(-g(i-1)[k][n]+3*g(i)[k][n]-3*g(i+1)[k][n]+g(i+2)[k][n])*f**3) for n in range(3)]); return cr(0),cr(1),0,None
    if SC=='face': return Vector((0,-52,12)),Vector((0,-3,2.6)),0,None
cam=photo((0,-30,10),(0,0,0),FOC,None); cam.data.sensor_width=36; cam.data.shift_x=SX; cam.data.dof.use_dof=True; cam.data.dof.aperture_blades=9; cam.data.clip_end=2000
FST=dict(vol=.9,eclate=1.6,macro=.55,face=1.6)[SC]; cam.data.dof.aperture_fstop=FST*10 if False else FST
def place(t):
    c,v,ro,net=chemin(t); M=base(c,v,ro); cam.location=c; cam.rotation_euler=M.to_euler(); f=(v-c).normalized(); cible=net or (Vector((0,-4.6,2.4)) if SC=='vol' else v); cam.data.dof.focus_distance=(cible-c).dot(f); bpy.context.view_layer.update(); return M,c
im=s.render.image_settings; im.media_type='MULTI_LAYER_IMAGE'; im.file_format='OPEN_EXR_MULTILAYER'; im.color_depth='16'; bpy.context.view_layer.use_pass_z=True
c_.denoising_input_passes='RGB_ALBEDO_NORMAL'
N=E('N',48); BO=SC in('vol','eclate'); tt=lambda k:k/N if BO else k/max(1,N-1); L=[int(x) for x in os.environ['LISTE'].split(',')] if os.environ.get('LISTE') else [k for p in(8,4,2,1) for k in range(0,N,p) if p==8 or k%(p*2)]
os.makedirs(out,exist_ok=True); C=[]
for k in range(N): M,c=place(tt(k)); C.append(dict(c=[round(v,5) for v in c],m=[[round(v,6) for v in r] for r in M]))
json.dump(dict(n=N,foc=FOC,shift=SX,cams=C),open(f'{out}/cams.json','w'))
if E('SANSV',0):
    for o in bpy.data.objects:
        if o.name.startswith(('vg.','vd.')): o.hide_render=True
if PROF==2:   # profondeur des verres seulement
    for o in bpy.data.objects:
        if o.type in('MESH','CURVE') and not o.name.startswith(('vg.','vd.','Plane')): o.hide_render=True
if PROF:   # profondeur exacte : sans verres, sans flou, un rayon par pixel
    for o in bpy.data.objects:
        if PROF==1 and o.name.startswith(('vg.','vd.')): o.hide_render=True
    cam.data.dof.use_dof=False; c_.samples=1; c_.use_denoising=False; c_.max_bounces=0; c_.use_adaptive_sampling=False; c_.pixel_filter_type='BOX'
for k in L:
    m=f'{out}/{k:03d}.'+('zok' if PROF else 'ok')
    if os.path.exists(m): continue
    t0=time.time(); place(tt(k)); c_.seed=k; rendre(f'/home/claude/r3d/{out}/'+('z' if PROF else '')+f'{k:03d}.exr'); open(m,'w').close(); print('IMAGE',k,round(time.time()-t0,1),flush=True)
