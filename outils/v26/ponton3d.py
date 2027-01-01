import sys;sys.path.insert(0,'/home/claude/lvo/outils/blender')
from base3d import *
import bmesh
s=neuf(520,1040,110,.1);s.render.film_transparent=True;monde('venice_sunset_1k.hdr',.55)
def boite(n,sz,loc,m,b=.03,rot=(0,0,0),seg=4):
    me=bpy.data.meshes.new(n);bm=bmesh.new();bmesh.ops.create_cube(bm,size=1);bmesh.ops.scale(bm,vec=sz,verts=bm.verts);bmesh.ops.bevel(bm,geom=bm.edges[:],offset=b,segments=seg,profile=.6,affect='EDGES');bm.to_mesh(me);bm.free();me.polygons.foreach_set('use_smooth',[True]*len(me.polygons));me.materials.append(m);o=pose(n,me,loc,rot);o.modifiers.new('n','WEIGHTED_NORMAL');return o
al=Mat('alu',Metallic=1.,Roughness=.34);al.b.inputs['Base Color'].default_value=(.62,.64,.66,1);al.bosse(al.bruit(40,4),.06,.004)
ta=Mat('tapis',Roughness=.95);n=ta.bruit(60,4,.7);ta.met(ta.teinte(n,(.35,(.20,.17,.14)),(.65,(.33,.28,.23))),'Base Color');ta.bosse(ta.bruit(300,2),.3,.006)
vi=Mat('vinyle',Roughness=.42);n=vi.bruit(5,4);vi.met(vi.teinte(n,(.35,(.80,.765,.69)),(.65,(.70,.655,.57))),'Base Color');vi.b.inputs['Coat Weight'].default_value=.2
v2=Mat('accent',Roughness=.4);v2.b.inputs['Base Color'].default_value=(.045,.09,.17,1)
to=Mat('toile',Roughness=.8);n=to.bruit(3,5);to.met(to.teinte(n,(.3,(.030,.060,.12)),(.7,(.055,.10,.18))),'Base Color');to.bosse(to.bruit(14,5,.6,(1,5,1)),.5,.05)
no=Mat('noir',Roughness=.3);no.b.inputs['Base Color'].default_value=(.02,.02,.022,1)
L=7.0;W=2.55
for x in(-.95,.95):
    o=tour('p',[(0,-L/2-.25),(.10,-L/2-.22),(.30,-L/2+.1),(.32,-L/2+.3),(.32,L/2-.5),(.27,L/2-.1),(.13,L/2+.35),(0,L/2+.5)],al.m,48);o=o if hasattr(o,'location') else pose('p',o);o.rotation_euler=(-math.pi/2,0,0);o.location=(x,0,.05)
boite('pont',(W,L,.12),(0,0,.45),ta.m,.05)
for x in(-W/2+.03,W/2-.03): boite('g',(.05,L-.5,.55),(x,-.1,.78),al.m,.015)
boite('g2',(W,.05,.55),(0,L/2-.3,.78),al.m,.015);boite('g3',(W*.62,.05,.55),(-W*.19,-L/2+.25,.78),al.m,.015)
def banc(cx,cy,w,l,dos):
    boite('as',(w,l,.34),(cx,cy,.72),vi.m,.09);k=max(1,round((l if l>w else w)/.62))
    for i in range(k):
        t=(i+.5)/k-.5;boite('co',((w*.80,l/k*.95,.14) if l>w else (w/k*.95,l*.80,.14)),(cx,cy+t*l,.92) if l>w else (cx+t*w,cy,.92),vi.m,.055)
    dx,dy=dos;boite('do',(.15 if dx else w,.15 if dy else l,.50),(cx+dx*(w/2-.06),cy+dy*(l/2-.06),1.02),vi.m,.06);boite('li',(.05 if dx else w*.96,.05 if dy else l*.96,.06),(cx+dx*(w/2-.06),cy+dy*(l/2-.06),1.28),v2.m,.02)
banc(-.92,1.75,.60,2.3,(-1,0));banc(.92,1.95,.60,1.9,(1,0));banc(-.92,-2.1,.60,1.9,(-1,0));banc(.05,-2.85,1.3,.60,(0,-1))
boite('cons',(.62,.55,.75),(.86,-.25,.88),v2.m,.08);boite('tb',(.5,.28,.04),(.86,-.16,1.28),no.m,.02)
bpy.ops.mesh.primitive_torus_add(major_radius=.17,minor_radius=.022,location=(.86,-.52,1.22),rotation=(1.0,0,0));bpy.context.object.data.materials.append(no.m)
boite('sg',(.5,.5,.3),(.86,-1.0,.78),vi.m,.1);boite('sd',(.5,.13,.5),(.86,-1.25,1.08),vi.m,.06)
boite('tbl',(.52,.72,.05),(-.05,1.7,.98),no.m,.02)
# toile : legerement bombee
me=bpy.data.meshes.new('t');N=28;vs=[];fs=[]
for i in range(N+1):
    for j in range(N+1):
        u=i/N-.5;v=j/N-.5;vs.append((u*2.45,-1.35+v*2.5,2.25+.22*math.cos(u*3.0)+.05*abs(math.cos(v*9.4))-.06))
for i in range(N):
    for j in range(N): a=i*(N+1)+j;fs.append((a,a+N+1,a+N+2,a+1))
me.from_pydata(vs,[],fs);me.polygons.foreach_set('use_smooth',[True]*len(fs));me.materials.append(to.m);o=pose('t',me);o.modifiers.new('s','SOLIDIFY').thickness=.03
boite('mo',(.38,.62,.5),(0,-L/2-.25,.75),no.m,.12)
d=bpy.data.lights.new('sol','SUN');d.energy=4.6;d.color=(1,.88,.70);d.angle=.02;o=pose('sol',d,(0,0,9));o.rotation_euler=(.75,-.55,0)
c=bpy.data.cameras.new('c');c.type='ORTHO';c.ortho_scale=8.9;o=pose('c',c,(0,-.05,20));s.camera=o
s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGBA';rendre('/home/claude/w25/bo/ponton.png')
