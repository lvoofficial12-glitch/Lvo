import bpy,sys,math,random,numpy as np
from mathutils import Matrix,Vector
a=sys.argv; OUT=a[1]; FR=[int(x) for x in a[2].split(',')]; W,H,SPP=int(a[3]),int(a[4]),int(a[5])
NF=48
# --- 1. trajectoire : chaîne posée à plat, tirée par les deux bouts, frottement de la pierre
N=61; P=.262
def sim():
    # départ : arc ouvert irrégulier
    t=np.linspace(0,1,N); ang=np.cumsum(np.r_[0,np.diff(t)]*0+1)*0
    k=(4.95+.9*np.sin(t*9+.6)+1.3*np.sin(t*21+2)+.6*np.sin(t*37))/N
    th=np.cumsum(k); th-=th.mean(); X=np.c_[np.cumsum(np.cos(th)),np.cumsum(np.sin(th))]*P
    X-=X.mean(0); R=np.array([[math.cos(3.95),-math.sin(3.95)],[math.sin(3.95),math.cos(3.95)]]); X=X@R.T
    A0,B0=X[0].copy(),X[-1].copy(); M=(A0+B0)/2+np.array([.0,-.15]); out=[X.copy()]
    d=(B0-A0)/np.linalg.norm(B0-A0)
    for f in range(1,NF):
        e=min(1,f/33); e=e*e*(3-2*e); ta=A0*(1-e)+(M-d*P*.5)*e; tb=B0*(1-e)+(M+d*P*.5)*e
        for s in range(8):
            u=(s+1)/8; X[0]+=(ta-X[0])*u; X[-1]+=(tb-X[-1])*u
            for it in range(60):
                D=X[1:]-X[:-1]; L=np.linalg.norm(D,axis=1,keepdims=True); c=D*np.clip((L-P)/L,-.02,1)*.5
                X[:-1]+=c; X[1:]-=c; X[0]=out[-1][0]+(ta-out[-1][0])*u; X[-1]=out[-1][-1]+(tb-out[-1][-1])*u
                # rayon de courbure minimal d'un maillon
                D2=X[2:]-X[:-2]; L2=np.linalg.norm(D2,axis=1,keepdims=True); mn=P*1.72; q=D2*np.clip((mn-L2)/L2,0,1)*.25; X[2:]+=q; X[:-2]-=q
        out.append(X.copy())
    return out
T=sim()
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; C=bpy.data.collections.new('c'); sc.collection.children.link(C)
def add(n,d):
    o=bpy.data.objects.new(n,d); C.objects.link(o); return o
# --- 2. maillon : ovale en fil rond, légèrement aplati, jonction soudée
def maillon(name,L=.36,Wd=.255,r=.036,gap=0,n=96,m=28,seed=0):
    R=random.Random(seed); hw=(Wd-2*r)/2; hl=(L-2*r)/2; vs=[];fs=[]; n1=n if gap==0 else n+1
    for i in range(n1):
        u=i/n if gap==0 else gap/2+(1-gap)*i/n; th=2*math.pi*u+math.pi/2*0
        p=2.35; ct,st=math.cos(th),math.sin(th); q=(abs(ct)**p+abs(st)**p)**(-1/p); cx,cy=hl*ct*q,hw*st*q
        e=1e-3; ct2,st2=math.cos(th+e),math.sin(th+e); q2=(abs(ct2)**p+abs(st2)**p)**(-1/p); tx,ty=hl*ct2*q2-cx,hw*st2*q2-cy; l=math.hypot(tx,ty); nx,ny=ty/l,-tx/l
        w=1+.05*math.exp(-((u-.25)/.02)**2)+.012*math.sin(th*3+seed)
        for j in range(m):
            f=2*math.pi*j/m; cr=math.cos(f); sr=math.sin(f); sq=(abs(cr)**2.12+abs(sr)**2.12)**(-1/2.12); vs.append((cx+nx*r*w*cr*sq,cy+ny*r*w*cr*sq,r*w*sr*sq*1.0))
    k=n if gap==0 else n
    for i in range(k):
        for j in range(m):
            i2=(i+1)%n1; fs.append((i*m+j,i2*m+j,i2*m+(j+1)%m,i*m+(j+1)%m))
    if gap: fs+= [tuple(range(m)),tuple((n1-1)*m+j for j in reversed(range(m)))]
    me=bpy.data.meshes.new(name); me.from_pydata(vs,[],fs); me.polygons.foreach_set('use_smooth',[True]*len(fs)); me.update(); return me
def nodes(m): 
    m.use_nodes=True; return m.node_tree.nodes,m.node_tree.links
or_=bpy.data.materials.new('or'); n,l=nodes(or_); b=n['Principled BSDF']; b.inputs['Metallic'].default_value=1; b.inputs['Base Color'].default_value=(1.0,.64,.235,1); b.inputs['Roughness'].default_value=.13
tc=n.new('ShaderNodeTexCoord'); oi=n.new('ShaderNodeObjectInfo'); ad=n.new('ShaderNodeVectorMath'); ad.operation='ADD'; l.new(tc.outputs['Object'],ad.inputs[0]); l.new(oi.outputs['Random'],ad.inputs[1])
no=n.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value=9; no.inputs['Detail'].default_value=6; l.new(ad.outputs[0],no.inputs['Vector']); mr=n.new('ShaderNodeMapRange'); mr.inputs[1].default_value=.35; mr.inputs[2].default_value=.75; mr.inputs[3].default_value=.09; mr.inputs[4].default_value=.24; l.new(no.outputs[0],mr.inputs[0]); l.new(mr.outputs[0],b.inputs['Roughness'])
# micro-rayures de polissage
mp=n.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(6,60,60); l.new(ad.outputs[0],mp.inputs[0]); n2=n.new('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value=5; n2.inputs['Detail'].default_value=4; l.new(mp.outputs[0],n2.inputs['Vector']); bu=n.new('ShaderNodeBump'); bu.inputs['Strength'].default_value=.10; bu.inputs['Distance'].default_value=.004; l.new(n2.outputs[0],bu.inputs['Height']); n3=n.new('ShaderNodeTexNoise'); n3.inputs['Scale'].default_value=7; n3.inputs['Detail'].default_value=1; l.new(ad.outputs[0],n3.inputs['Vector']); b2=n.new('ShaderNodeBump'); b2.inputs['Strength'].default_value=.22; b2.inputs['Distance'].default_value=.02; l.new(n3.outputs[0],b2.inputs['Height']); l.new(b2.outputs[0],bu.inputs['Normal']); l.new(bu.outputs[0],b.inputs['Normal'])
ms=[maillon(f'm{i}',seed=i) for i in range(5)]; [m.materials.append(or_) for m in ms]
rg=random.Random(4); LK=[]
for i in range(N-1):
    o=add(f'l{i}',ms[i%5]); LK.append((o,(1 if i%2 else -1)*math.radians(43+rg.uniform(-9,9)),rg.uniform(-.05,.05)))
jo=add('jonction',ms[0]); JM={}
def jm(g):
    k=round(g,3)
    if k not in JM: JM[k]=maillon(f'j{k}',gap=k,seed=2); JM[k].materials.append(or_)
    return JM[k]
em=bpy.data.materials.new('feu'); n,l=nodes(em); n.clear(); eo=n.new('ShaderNodeEmission'); mo=n.new('ShaderNodeOutputMaterial'); l.new(eo.outputs[0],mo.inputs[0]); eo.inputs[0].default_value=(1,.55,.20,1); eo.inputs[1].default_value=90
hm=em.copy(); hm.node_tree.nodes['Emission'].inputs[0].default_value=(.75,.88,1,1); hm.node_tree.nodes['Emission'].inputs[1].default_value=900
bpy.ops.mesh.primitive_uv_sphere_add(radius=.03); hot=bpy.context.object; hot.data.materials.append(hm)
pl=bpy.data.lights.new('p','POINT'); pl.color=(.80,.90,1); pl.shadow_soft_size=.03; plo=add('p',pl)
ce_=bpy.data.meshes.new('et'); ce_.from_pydata([(0,0,-.5),(.5,.0,0),(-.25,.43,0),(-.25,-.43,0),(0,0,.5)],[],[(0,1,2),(0,2,3),(0,3,1),(4,2,1),(4,3,2),(4,1,3)]); ce_.materials.append(em)
rs=random.Random(11); ET=[]
for i in range(46):
    a_=rs.uniform(0,6.28); v=rs.uniform(1.2,5.2); ET.append((add(f'e{i}',ce_),Vector((math.cos(a_)*v,math.sin(a_)*v,rs.uniform(1.0,5.5))),rs.uniform(-.02,.10),rs.uniform(.05,.16)))
# --- 3. marbre vert poli
ma=bpy.data.materials.new('marbre'); n,l=nodes(ma); b=n['Principled BSDF']; tc=n.new('ShaderNodeTexCoord')
def noise(sc_,de,ro=.55,di=0,v=None):
    q=n.new('ShaderNodeTexNoise'); q.inputs['Scale'].default_value=sc_; q.inputs['Detail'].default_value=de; q.inputs['Roughness'].default_value=ro; q.inputs['Distortion'].default_value=di; l.new(v or tc.outputs['Object'],q.inputs['Vector']); return q
w=noise(.55,5,.6); mx=n.new('ShaderNodeVectorMath'); mx.operation='MULTIPLY_ADD'; l.new(w.outputs[1],mx.inputs[0]); mx.inputs[1].default_value=(2.2,2.2,2.2); l.new(tc.outputs['Object'],mx.inputs[2])
def veine(s,wd,seed):
    o=n.new('ShaderNodeVectorMath'); o.operation='ADD'; l.new(mx.outputs[0],o.inputs[0]); o.inputs[1].default_value=(seed*7.3,seed*3.1,seed); q=noise(s,9,.62,.25,o.outputs[0]); m1=n.new('ShaderNodeMath'); m1.operation='SUBTRACT'; l.new(q.outputs[0],m1.inputs[0]); m1.inputs[1].default_value=.5; m2=n.new('ShaderNodeMath'); m2.operation='ABSOLUTE'; l.new(m1.outputs[0],m2.inputs[0]); r=n.new('ShaderNodeMapRange'); r.interpolation_type='SMOOTHERSTEP'; r.inputs[1].default_value=0; r.inputs[2].default_value=wd; r.inputs[3].default_value=1; r.inputs[4].default_value=0; l.new(m2.outputs[0],r.inputs[0]); return r.outputs[0]
ba=noise(1.1,8,.6,.6,mx.outputs[0]); rp=n.new('ShaderNodeValToRGB'); e=rp.color_ramp.elements; e[0].position=.30; e[0].color=(.0022,.0085,.0075,1); e[1].position=.74; e[1].color=(.010,.036,.029,1); x=e.new(.54); x.color=(.0045,.018,.015,1); l.new(ba.outputs[0],rp.inputs[0])
def mel(c,f,col,k):
    m=n.new('ShaderNodeMix'); m.data_type='RGBA'; u=n.new('ShaderNodeMath'); u.operation='MULTIPLY'; l.new(f,u.inputs[0]); mk=noise(.9,3); rr=n.new('ShaderNodeMapRange'); rr.inputs[1].default_value=.42; rr.inputs[2].default_value=.62; rr.inputs[4].default_value=k; l.new(mk.outputs[0],rr.inputs[0]); l.new(rr.outputs[0],u.inputs[1]); l.new(u.outputs[0],m.inputs[0]); l.new(c,m.inputs[6]); m.inputs[7].default_value=col; return m.outputs[2]
c=mel(rp.outputs[0],veine(.7,.016,1),(.24,.31,.27,1),.42); c=mel(c,veine(1.9,.010,2),(.10,.17,.14,1),.28); c=mel(c,veine(.45,.05,3),(.022,.062,.050,1),.6); l.new(c,b.inputs['Base Color'])
ro=noise(3,6); rr=n.new('ShaderNodeMapRange'); rr.inputs[1].default_value=.3; rr.inputs[2].default_value=.7; rr.inputs[3].default_value=.24; rr.inputs[4].default_value=.40; l.new(ro.outputs[0],rr.inputs[0]); l.new(rr.outputs[0],b.inputs['Roughness']); mb=noise(60,4); bp=n.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.05; bp.inputs['Distance'].default_value=.004; l.new(mb.outputs[0],bp.inputs['Height']); l.new(bp.outputs[0],b.inputs['Normal'])
me=bpy.data.meshes.new('sol'); me.from_pydata([(-60,-60,0),(60,-60,0),(60,60,0),(-60,60,0)],[],[(0,1,2,3)]); me.materials.append(ma); add('sol',me)
# --- 4. lumière : fenêtre rasante, réflecteur, ambiance HDRI
wo=bpy.data.worlds.new('w'); sc.world=wo; wo.use_nodes=True; n,l=wo.node_tree.nodes,wo.node_tree.links; bg=n['Background']; en=n.new('ShaderNodeTexEnvironment'); en.image=bpy.data.images.load('/home/claude/r3d/hdri/venice_sunset_1k.hdr'); l.new(en.outputs[0],bg.inputs[0]); bg.inputs[1].default_value=.35
def area(p,t,sx,sy,e,col):
    d=bpy.data.lights.new('a','AREA'); d.shape='RECTANGLE'; d.size=sx; d.size_y=sy; d.energy=e; d.color=col; o=add('a',d); o.location=p; o.rotation_euler=(Vector(t)-Vector(p)).to_track_quat('-Z','Y').to_euler(); return o
for i in range(2):
  for j in range(2): area((-8.5,-.6+i*1.9,6.0+j*2.1),(0,0,0),1.5,1.85,700,(1,.90,.76))
area((5.5,-3,4),(0,0,0),3,1.2,60,(.72,.86,1))
if H<=W: area((2,9,.9),(0,0,.2),7,.35,60,(1,.95,.88))
# --- 5. appareil photo macro
cd=bpy.data.cameras.new('c'); cam=add('c',cd); sc.camera=cam; cd.lens=85; cd.dof.use_dof=True; cd.dof.aperture_fstop=.42; cd.dof.aperture_blades=9
sc.render.engine='CYCLES'; cy=sc.cycles; cy.device='CPU'; cy.samples=SPP; cy.use_adaptive_sampling=True; cy.adaptive_threshold=.02; cy.use_denoising=True; cy.denoiser='OPENIMAGEDENOISE'; cy.max_bounces=7; cy.caustics_reflective=True; cy.blur_glossy=.6; cy.sample_clamp_indirect=6
r=sc.render; r.resolution_x=W; r.resolution_y=H; r.use_persistent_data=True; r.image_settings.file_format='PNG'; sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Medium High Contrast'; sc.view_settings.exposure=.45
cd.shift_x=0 if H>W else -.17
cd.shift_y=-.10 if H>W else 0
def mix(a,b,t): return a+(b-a)*t
def pose(f):
    X=T[f]
    for i,(o,rl,js) in enumerate(LK):
        p,q=X[i],X[i+1]; d=q-p; yw=math.atan2(d[1],d[0]); h=.1275*abs(math.sin(rl))+.036*abs(math.cos(rl))*.35+.006
        o.matrix_world=Matrix.Translation(((p[0]+q[0])/2,(p[1]+q[1])/2,h))@Matrix.Rotation(yw,4,'Z')@Matrix.Rotation(js,4,'Y')@Matrix.Rotation(rl,4,'X')
    u=min(1,f/33); u=u*u*(3-2*u); d0=X[-1]-X[-2]; d0/=np.linalg.norm(d0); d1=X[0]-X[-1]; d1/=np.linalg.norm(d1)+1e-9; w_=max(0,(u-.6)/.4); dd=d0*(1-w_)+d1*w_; dd/=np.linalg.norm(dd); c0=X[-1]+dd*P/2; g=.13*(1-min(1,max(0,(f-31)/5))); jo.data=jm(g); rl=math.radians(-40); h=.1275*abs(math.sin(rl))+.036*.35+.006
    jo.matrix_world=Matrix.Translation((c0[0],c0[1],h))@Matrix.Rotation(math.atan2(dd[1],dd[0]),4,'Z')@Matrix.Rotation(rl,4,'X')
    we=Vector((c0[0]+dd[0]*.15,c0[1]+dd[1]*.15,h+.035)); k=[0,.6,1,.8,1,.35,.10,0][min(7,max(0,f-36))] if f>=36 else 0
    hot.location=we; hot.scale=(k+.001,)*3; hot.hide_render=k<=0; plo.location=we+Vector((0,-.05,.10)); pl.energy=150*k
    for o,v,t0,li in ET:
        tt=(f-37)/24-t0; on=0<tt<li; o.hide_render=not on
        if on:
            ps=we+v*tt+Vector((0,0,-4.9*tt*tt)); ve=v+Vector((0,0,-9.8*tt)); o.hide_render=ps.z<.01; o.matrix_world=Matrix.Translation(ps)@ve.to_track_quat('Z','Y').to_matrix().to_4x4()@Matrix.Diagonal((.0045,.0045,ve.length*.030,1))
    t=f/(NF-1); t=t*t*(3-2*t); j=(X[0]+X[-1])/2; ce=X.mean(0); tg=Vector((mix(ce[0]+.9,j[0]*.30+ce[0]*.70+.2,t),mix(ce[1]-.55,mix(ce[1],j[1],.45),t),.05)); D=(23.5-9*t)*(1.62 if H>W else 1); az=math.radians(-84+8*t); el=math.radians(44-10*t); cam.location=tg+Vector((math.cos(az)*math.cos(el),math.sin(az)*math.cos(el),math.sin(el)))*D
    if H>W: tg=Vector((ce[0]+.35*(1-t),ce[1]-.2,.05)); D=34-7*t; cam.location=tg+Vector((math.cos(az)*math.cos(el),math.sin(az)*math.cos(el),math.sin(el)))*D
    cam.rotation_euler=(tg-cam.location).to_track_quat('-Z','Y').to_euler(); fw=cam.rotation_euler.to_matrix()@Vector((0,0,-1)); cd.dof.focus_distance=(Vector((j[0],j[1],.1))-cam.location).dot(fw)
for f in FR:
    if __import__('os').path.exists(f'{OUT}{f:03d}.png'): continue
    pose(f); r.filepath=f'{OUT}{f:03d}.png'; bpy.ops.render.render(write_still=True)
