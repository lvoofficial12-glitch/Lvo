import sys; sys.path[:0]=['/home/claude/r3d']
from base3d import *
A=dict(a.split('=') for a in sys.argv[1:]); W,H,S=int(A.get('w',640)),int(A.get('h',360)),int(A.get('s',32))
s=neuf(W,H,S,float(A.get('x',.25)),'AgX - Medium High Contrast'); s.cycles.use_adaptive_sampling=True
bpy.ops.import_scene.gltf(filepath='/home/claude/r3d/auto/car.glb')
monde(None,1.,(.004,.0045,.006))
COUL=dict(noir=(.006,.0065,.008),rouge=(.27,.004,.006),gris=(.20,.205,.21),blanc=(.62,.63,.64))
fini,coul=A.get('f','brillant'),COUL[A.get('c','noir')]
P=Mat('laque',Base_Color=(*coul,1),Metallic=.0 if A.get('c','noir')!='gris' else .75,Roughness=.42,Specular_IOR_Level=.12,Coat_Weight=1.,Coat_Roughness=.008,Coat_IOR=1.5)
if A.get('c')=='rouge': P.b.inputs['Metallic'].default_value=.35
if fini=='satin':
    P.b.inputs['Coat Weight'].default_value=1.; P.b.inputs['Coat Roughness'].default_value=.27; P.b.inputs['Roughness'].default_value=.55; P.b.inputs['Coat IOR'].default_value=1.42
for o in bpy.data.objects:
    if o.type!='MESH': continue
    if o.name=='License Plate': o.hide_render=True
    for i,m in enumerate(o.data.materials):
        if m.name.startswith('Paint'): o.data.materials[i]=P.m
bpy.context.view_layer.update()
br=float(A.get('roue',24))
for sx in (1,-1):
    C=Vector((sx*.985,-1.485,.385)); T=Matrix.Translation(C)@Matrix.Rotation(math.radians(br),4,'Z')@Matrix.Translation(-C)
    for o in [o for o in bpy.data.objects if o.type=='MESH' and (o.name in(('Mesh_89',) if sx>0 else ('Mesh_91',)) or o.name.startswith('WheelFront'+('L' if sx>0 else 'R')))]: o.matrix_world=T@o.matrix_world; 
def mat(n): return bpy.data.materials[n].node_tree.nodes
# phares allumes doucement, vitres fumees, jantes noires
for n in ('Glass',):
    for q in mat(n):
        if q.type=='BSDF_PRINCIPLED': q.inputs['Base Color'].default_value=(.03,.03,.035,1); q.inputs['Roughness'].default_value=.0
for n in ('Tireside','Tiretread'):
    M_=bpy.data.materials[n].node_tree; b=[q for q in M_.nodes if q.type=='BSDF_PRINCIPLED'][0]
    for e in (['Base Color','Emission Color','Metallic','Roughness'] if n=='Tireside' else []):
        for l in list(b.inputs[e].links): M_.links.remove(l)
    if n=='Tireside': b.inputs['Base Color'].default_value=(.014,.014,.015,1); b.inputs['Metallic'].default_value=0; b.inputs['Roughness'].default_value=.62
for n in ('Rim1','Rim2'):
    b=[q for q in mat(n) if q.type=='BSDF_PRINCIPLED'][0]
    for e in ('Base Color',):
        for l in list(b.inputs[e].links): bpy.data.materials[n].node_tree.links.remove(l)
    b.inputs['Base Color'].default_value=(.018,.018,.02,1); b.inputs['Metallic'].default_value=.6; b.inputs['Roughness'].default_value=.28
z0=-.0
import numpy as np
zmin=min((o.matrix_world@v.co).z for o in bpy.data.objects if o.name.startswith('Mesh_') for v in o.data.vertices)
# sol: beton poli fonce
f=Mat('sol',Specular_IOR_Level=.5); n=f.bruit(1.3,8,.62); n2=f.bruit(7,6,.7)
f.met(f.teinte(n,(.3,(.012,.0125,.014)),(.72,(.034,.035,.038))),'Base Color'); f.met(f.plage(f.math('ADD',n,f.math('MULTIPLY',n2,.45)),.45,.95,.13,.42),'Roughness'); f.bosse(n2,.03,.01)
bpy.ops.mesh.primitive_plane_add(size=60,location=(0,0,zmin)); bpy.context.object.data.materials.append(f.m)
# mur du fond
w=Mat('mur',Base_Color=(.012,.013,.016,1),Roughness=.7)
bpy.ops.mesh.primitive_plane_add(size=60,location=(0,9,10),rotation=(math.pi/2,0,0)); bpy.context.object.data.materials.append(w.m)
# plafond: grille hexagonale de tubes
em=bpy.data.materials.new('tube'); em.use_nodes=True; nt=em.node_tree; nt.nodes.clear(); e=nt.nodes.new('ShaderNodeEmission'); e.inputs[0].default_value=(1,.985,.96,1); e.inputs[1].default_value=float(A.get('e',26)); ou=nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(e.outputs[0],ou.inputs[0])
if A.get('lum','bandes')=='hex':
    R=float(A.get('R',1.05)); Hh=3.2; seg=set(); vs=[];fs=[]
    for q in range(-5,6):
        for r in range(-7,8):
            cx=R*1.5*q; cy=R*math.sqrt(3)*(r+(q%2)/2)
            if abs(cx)>4.2 or cy<-6.2 or cy>4.6: continue
            p=[(round(cx+R*math.cos(math.pi/3*k),3),round(cy+R*math.sin(math.pi/3*k),3)) for k in range(6)]
            for k in range(6): seg.add(tuple(sorted((p[k],p[(k+1)%6]))))
    sg=[]
    for a,b in seg:
        if any(abs(a[0]-c[0])<.02 and abs(a[1]-c[1])<.02 and abs(b[0]-d[0])<.02 and abs(b[1]-d[1])<.02 for c,d in sg): continue
        sg.append((a,b))
    for a,b in sg:
        a,b=Vector((*a,Hh)),Vector((*b,Hh)); d=(b-a).normalized(); a+=d*.045; b-=d*.045; t=Vector((-d.y,d.x,0))*.026; u=Vector((0,0,.02)); i=len(vs)
        for p in(a,b): vs+= [tuple(p-t-u),tuple(p+t-u),tuple(p+t+u),tuple(p-t+u)]
        fs+=[(i,i+1,i+5,i+4),(i+1,i+2,i+6,i+5),(i+2,i+3,i+7,i+6),(i+3,i,i+4,i+7),(i,i+3,i+2,i+1),(i+4,i+5,i+6,i+7)]


else:
    vs=[];fs=[]
    for x in (-3.0,-1.5,0,1.5,3.0):
        for k in range(3):
            y0=-6.2+k*3.7; i=len(vs); w_=.075; vs+=[(x-w_,y0,3.3),(x+w_,y0,3.3),(x+w_,y0+3.45,3.3),(x-w_,y0+3.45,3.3),(x-w_,y0,3.36),(x+w_,y0,3.36),(x+w_,y0+3.45,3.36),(x-w_,y0+3.45,3.36)]
            fs+=[(i,i+1,i+2,i+3),(i+4,i+7,i+6,i+5),(i,i+4,i+5,i+1),(i+1,i+5,i+6,i+2),(i+2,i+6,i+7,i+3),(i+3,i+7,i+4,i)]
m=bpy.data.meshes.new('hex'); m.from_pydata(vs,[],fs); m.materials.append(em); pose('hex',m)
# grandes boites a lumiere laterales
lampe((-5.2,-1.6,1.35),(0,-.6,.7),.5,5.5,float(A.get('l1',150)),(1,.98,.95))
lampe((5.6,1.0,1.7),(0,0,.6),.35,5,float(A.get('l2',90)),(.78,.87,1))
lampe((-3.2,-10.5,2.6),(0,-2,.35),6.5,1.5,float(A.get('l3',170)),(1,.97,.93))
lampe((0,6.5,2.6),(0,1,.8),6,.5,120,(.85,.92,1))
CAM=dict(trois=((-4.9,-6.6,1.18),(.02,-.35,.47),58),large=((-6.0,-7.6,1.35),(.02,-.2,.56),59),face=((-2.75,-8.6,1.45),(.0,-.75,.52),66),arr=((-4.6,6.9,1.5),(.05,.2,.5),58),haut=((-2.6,-7.6,4.2),(0,-.35,.3),62))
c=CAM[A.get('v','trois')]; photo(c[0],c[1],c[2],5.6,(-.6,-1.9,.6))
if A.get('g')=='1':
    pass
if __name__=='__main__' and 'o' in A: rendre(A['o'])
