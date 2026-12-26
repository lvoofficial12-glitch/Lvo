from base3d import *
s=neuf(480,360,48,.35); monde('venice_sunset_1k.hdr',.16)
def cuir(nom,A,B):
    m=Mat(nom,Roughness=.5,Coat_Weight=0.); m.b.inputs['Specular IOR Level'].default_value=.30
    w=m.N('Mix',data_type='VECTOR'); w.inputs[0].default_value=.06; nn=m.N('TexNoise',i_Scale=5.,i_Detail=3.); m.l.new(m.tc.outputs['Object'],nn.inputs['Vector']); m.l.new(m.tc.outputs['Object'],w.inputs[4]); m.l.new(nn.outputs[1],w.inputs[5])
    def vor(k): q=m.N('TexVoronoi',feature='DISTANCE_TO_EDGE'); q.inputs['Scale'].default_value=k; m.l.new(w.outputs[1],q.inputs['Vector']); return q.outputs[0]
    g=m.plage(vor(9),0,.16,0,1); g2=m.plage(vor(21),0,.2,0,1); h=m.math('ADD',m.math('MULTIPLY',g,.7),m.math('MULTIPLY',g2,.3)); no=m.bosse(m.bruit(1.4,4),.35,.12); no=m.bosse(h,.50,.045,no); m.bosse(m.bruit(130,2),.10,.004,no)
    x=m.N('Mix',data_type='RGBA',blend_type='MULTIPLY'); x.inputs[0].default_value=.75; m.l.new(m.teinte(m.bruit(1.3,6,.6),(.3,A),(.72,B)),x.inputs[6]); m.l.new(m.teinte(h,(.0,(.30,)*3),(.55,(1,)*3)),x.inputs[7]); m.met(x.outputs[2],'Base Color'); m.met(m.math('ADD',m.plage(m.bruit(2.2,5),.3,.7,.42,.60),m.math('MULTIPLY',h,-.05)),'Roughness'); return m.m
C=cuir('cuir',(.075,.008,.012),(.19,.022,.028))
def piece(sx,sy,ep,z,rot,mat):
    bpy.ops.mesh.primitive_cube_add(size=1,location=(0,0,z)); o=bpy.context.object; o.scale=(sx,sy,ep); bpy.ops.object.transform_apply(location=False,scale=True); o.rotation_euler=(0,0,rot); b=o.modifiers.new('b','BEVEL'); b.width=ep*.42; b.segments=6; b.limit_method='NONE'; bpy.ops.object.shade_smooth(); o.data.materials.append(mat); return o
piece(14,10,.22,0,0,C); r=.16
import bmesh
dessus=piece(8,14,.24,.21,r,C); dessus.location=(-3.1,1.0,.21)
# couture sellier : fil ciré torsadé, enfoncé dans une rainure
fil=Mat('fil',Base_Color=(.80,.52,.22,1),Roughness=.55,Sheen_Weight=.4); sp=fil.N('TexWave',wave_type='BANDS',bands_direction='DIAGONAL'); sp.inputs['Scale'].default_value=2.6; fil.l.new(fil.tc.outputs['Object'],sp.inputs['Vector']); fil.bosse(sp.outputs[1],.8,.03); fil.met(fil.teinte(sp.outputs[1],(.1,(.42,.22,.075)),(.7,(.88,.62,.30))),'Base Color')
bpy.ops.mesh.primitive_uv_sphere_add(segments=28,ring_count=16,radius=1); pt=bpy.context.object.data; pt.materials.append(fil.m); bpy.ops.object.shade_smooth(); bpy.context.object.hide_render=True
tr=Mat('trou',Base_Color=(.006,.001,.002,1),Roughness=.9).m; rg=random.Random(3); d=Vector((-math.sin(r),math.cos(r),0)); o0=Vector((-3.1,1.,0))+Vector((math.cos(r),math.sin(r),0))*3.62
for i in range(-22,22):
    p_=o0+d*(i*.36); o=pose('pt',pt,(p_.x,p_.y,.335),(rg.uniform(-.03,.03),rg.uniform(-.03,.03),r+math.pi/2+.09+rg.uniform(-.04,.04))); o.scale=(.196,.040,.040)
    bpy.ops.mesh.primitive_uv_sphere_add(segments=12,ring_count=8,radius=.045,location=(p_.x+d.x*.18,p_.y+d.y*.18,.325)); q=bpy.context.object; q.scale=(1,1,.35); q.data.materials.append(tr)
lampe((-7,2.5,3.2),(0,0,0),1.1,2.6,620,(1,.88,.74)); lampe((6,-2,4),(0,0,0),3,1.5,70,(.75,.86,1)); lampe((1,8,2.2),(0,0,0),5,.3,45)
photo((3.6,-6.4,4.2),(.45,.2,.2),70,.30,(.5,-.25,.33)); rendre('/tmp/e_cuir.png')
