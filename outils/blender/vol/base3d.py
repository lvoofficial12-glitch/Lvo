# LVO · studio Blender réutilisable (matières, lumière, appareil photo)
import bpy,math,random
from mathutils import Vector,Matrix
HD='/home/claude/r3d/hdri/'
def neuf(W=480,H=360,spp=48,expo=0,look='AgX - Medium High Contrast'):
    bpy.ops.wm.read_factory_settings(use_empty=True); s=bpy.context.scene; r=s.render; r.engine='CYCLES'; c=s.cycles; c.device='CPU'; c.samples=spp; c.use_adaptive_sampling=True; c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'; c.max_bounces=12; c.transmission_bounces=12; c.transparent_max_bounces=12; c.sample_clamp_indirect=20; c.denoising_prefilter='ACCURATE'; c.adaptive_threshold=.006; c.blur_glossy=.5
    r.resolution_x=W; r.resolution_y=H; r.use_persistent_data=True; s.view_settings.view_transform='AgX'; s.view_settings.look=look; s.view_settings.exposure=expo; return s
def pose(n,d,loc=(0,0,0),rot=(0,0,0)):
    o=bpy.data.objects.new(n,d); bpy.context.scene.collection.objects.link(o); o.location=loc; o.rotation_euler=rot; return o
def vise(o,t): o.rotation_euler=(Vector(t)-o.location).to_track_quat('-Z','Y').to_euler()
def lampe(loc,t,sx,sy,e,col=(1,1,1),cam=False):
    d=bpy.data.lights.new('a','AREA'); d.shape='RECTANGLE'; d.size=sx; d.size_y=sy; d.energy=e; d.color=col; o=pose('a',d,loc); vise(o,t); o.visible_camera=cam; return o
def monde(f,k,col=None):
    w=bpy.data.worlds.new('w'); bpy.context.scene.world=w; w.use_nodes=True; n,l=w.node_tree.nodes,w.node_tree.links; b=n['Background']
    if f: e=n.new('ShaderNodeTexEnvironment'); e.image=bpy.data.images.load(HD+f); l.new(e.outputs[0],b.inputs[0])
    else: b.inputs[0].default_value=(*col,1)
    b.inputs[1].default_value=k
def photo(loc,t,mm=85,f=None,net=None):
    d=bpy.data.cameras.new('c'); o=pose('c',d,loc); vise(o,t); d.lens=mm; bpy.context.scene.camera=o
    if f: d.dof.use_dof=True; d.dof.aperture_fstop=f; d.dof.focus_distance=(Vector(net or t)-o.location).length; d.dof.aperture_blades=9
    return o
class Mat:
    def __init__(s,nom,**k):
        s.m=bpy.data.materials.new(nom); s.m.use_nodes=True; s.n,s.l=s.m.node_tree.nodes,s.m.node_tree.links; s.b=s.n['Principled BSDF']; s.tc=s.n.new('ShaderNodeTexCoord')
        for a,v in k.items(): s.b.inputs[a.replace('_',' ')].default_value=v
    def N(s,t,**k):
        q=s.n.new('ShaderNode'+t)
        for a,v in k.items():
            if a.startswith('i_'): q.inputs[a[2:].replace('_',' ')].default_value=v
            else: setattr(q,a,v)
        return q
    def ech(s,v=(1,1,1)):
        q=s.N('Mapping'); q.inputs['Scale'].default_value=v; s.l.new(s.tc.outputs['Object'],q.inputs[0]); return q.outputs[0]
    def bruit(s,k,d=4,r=.55,v=(1,1,1),dist=0): q=s.N('TexNoise',i_Scale=k,i_Detail=d,i_Roughness=r,i_Distortion=dist); s.l.new(s.ech(v),q.inputs['Vector']); return q.outputs[0]
    def plage(s,x,a,b,c,d):
        q=s.N('MapRange'); [setattr(q.inputs[i],'default_value',v) for i,v in((1,a),(2,b),(3,c),(4,d))]; s.l.new(x,q.inputs[0]); return q.outputs[0]
    def teinte(s,x,*c):
        q=s.N('ValToRGB'); e=q.color_ramp.elements; e[0].position,e[1].position=c[0][0],c[-1][0]; e[0].color=(*c[0][1],1); e[1].color=(*c[-1][1],1)
        for p,k in c[1:-1]: y=e.new(p); y.color=(*k,1)
        s.l.new(x,q.inputs[0]); return q.outputs[0]
    def math(s,op,a,b):
        q=s.N('Math',operation=op); [s.l.new(v,q.inputs[i]) if hasattr(v,'node') else setattr(q.inputs[i],'default_value',v) for i,v in enumerate((a,b))]; return q.outputs[0]
    def met(s,x,e): s.l.new(x,s.b.inputs[e])
    def bosse(s,x,f,d,avant=None):
        q=s.N('Bump'); q.inputs['Strength'].default_value=f; q.inputs['Distance'].default_value=d; s.l.new(x,q.inputs['Height'])
        if avant: s.l.new(avant,q.inputs['Normal'])
        s.l.new(q.outputs[0],s.b.inputs['Normal']); return q.outputs[0]
def tour(nom,pf,mat,n=128,lisse=3):
    vs=[(r*math.cos(2*math.pi*j/n),r*math.sin(2*math.pi*j/n),z) for r,z in pf for j in range(n)]; fs=[(i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j) for i in range(len(pf)-1) for j in range(n)]
    m=bpy.data.meshes.new(nom); m.from_pydata(vs,[],fs); m.polygons.foreach_set('use_smooth',[True]*len(fs)); m.materials.append(mat); m.update(); import bmesh; b=bmesh.new(); b.from_mesh(m); bmesh.ops.remove_doubles(b,verts=b.verts,dist=1e-5); bmesh.ops.recalc_face_normals(b,faces=b.faces); b.to_mesh(m); b.free(); return pose(nom,m)
def spl(P,k=10):
    o=[]; 
    for i in range(len(P)-1):
        a,b,c,d=P[max(0,i-1)],P[i],P[i+1],P[min(len(P)-1,i+2)]
        for j in range(k): t=j/k; o.append(tuple(.5*((2*b[q])+(-a[q]+c[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t*t+(-a[q]+3*b[q]-3*c[q]+d[q])*t**3) for q in(0,1)))
    return o+[P[-1]]
def rendre(f): s=bpy.context.scene; s.render.filepath=f; s.render.threads_mode='AUTO'; bpy.ops.render.render(write_still=True)
