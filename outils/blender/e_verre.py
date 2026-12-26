from base3d import *
s=neuf(480,360,72,.2); monde(None,.25,(.05,.02,.035))
v=Mat('verre',Transmission_Weight=1.,Roughness=0.,IOR=1.47,Base_Color=(1,1,1,1)).m
ext=spl([(0.001,-2),(.95,-2),(1.02,-1.96),(.6,-1.88),(.18,-1.76),(.075,-1.5),(.062,-.9),(.075,-.35),(.25,-.10),(.95,.18),(1.38,.62),(1.50,1.12)],8); inn=spl([(1.465,1.12),(1.345,.64),(.92,.235),(.3,-.01),(0.001,-.04)],8)
tour('coupe',ext+[(1.49,1.14),(1.475,1.14)]+inn,v)
c=Mat('cire',Base_Color=(.80,.17,.26,1),Roughness=.42,Subsurface_Weight=.75,Subsurface_Scale=.35); c.b.inputs['Subsurface Radius'].default_value=(1,.32,.25); c.bosse(c.bruit(3,3),.12,.05)
P=[(r-.0035,z) for r,z in inn[::-1] if z<.78]; rr=P[-1][0]; tour('cire',P+[(rr*1.0,.80),(rr*.985,.775),(rr*.93,.765),(rr*.55,.76),(rr*.40,.74),(.001,.73)],c.m)
fo=Mat('fondue',Base_Color=(.85,.25,.30,1),Roughness=.02,Transmission_Weight=.6,IOR=1.44).m; tour('bain',[(.60,.7605),(.001,.7605)],fo)
b=Mat('bois'); b.met(b.teinte(b.plage(b.ech(),.95,1.12,0,1) if 0 else b.bruit(4,5,.6,(14,14,1)),(.3,(.20,.09,.035)),(.7,(.42,.22,.10))),'Base Color'); bpy.ops.mesh.primitive_cube_add(size=1,location=(0,0,.86)); q=bpy.context.object; q.scale=(.30,.035,.30); q.data.materials.append(b.m)
ch=Mat('char',Base_Color=(.008,.006,.005,1),Roughness=.95).m; bpy.ops.mesh.primitive_cube_add(size=1,location=(0,0,1.0)); q=bpy.context.object; q.scale=(.303,.038,.07); q.data.materials.append(ch)
# flamme : volume émissif, couleur selon la hauteur
f=Mat('flamme'); n,l=f.n,f.l; n.remove(f.b); ou=[x for x in n if x.type=='OUTPUT_MATERIAL'][0]; sx=f.N('SeparateXYZ'); l.new(f.tc.outputs['Generated'],sx.inputs[0]); em=f.N('Emission'); l.new(f.teinte(sx.outputs[2],(.0,(.04,.12,1)),(.12,(.45,.22,.20)),(.26,(1,.36,.07)),(.6,(1,.34,.05)),(1.,(1,.14,.01))),em.inputs[0]); cx=f.N('VectorMath',operation='MULTIPLY_ADD'); l.new(f.tc.outputs['Generated'],cx.inputs[0]); cx.inputs[1].default_value=(2,2,0); cx.inputs[2].default_value=(-1,-1,0); ln=f.N('VectorMath',operation='LENGTH'); l.new(cx.outputs[0],ln.inputs[0])
pr=f.teinte(sx.outputs[2],(.0,(.62,)*3),(.22,(1,)*3),(.5,(.76,)*3),(.8,(.36,)*3),(1.,(.05,)*3)); ra=f.math('DIVIDE',ln.outputs[1],pr); bo=f.math('POWER',f.plage(ra,0,1,1,0),1.15)
k=f.math('MULTIPLY',f.teinte(sx.outputs[2],(.0,(.03,)*3),(.18,(.14,)*3),(.42,(1,)*3),(1.,(.55,)*3)),bo); l.new(f.math('MULTIPLY',k,62.),em.inputs[1]); l.new(em.outputs[0],ou.inputs[1])
fl=tour('flamme',spl([(.001,0),(.17,.05),(.215,.22),(.175,.46),(.105,.70),(.04,.92),(.001,1.05)],8),f.m,48); fl.location=(0,0,.98); fl.scale=(1.1,.7,1.05); fl.visible_shadow=False
for q in fl.data.vertices: q.co.x+=.05*math.sin(q.co.z*5.)*q.co.z
p=bpy.data.lights.new('p','POINT'); p.energy=42; p.color=(1,.50,.20); p.shadow_soft_size=.12; pose('p',p,(0,0,1.45))
so=Mat('table',Base_Color=(.022,.006,.012,1),Roughness=.22); so.met(so.plage(so.bruit(5,6),.3,.7,.14,.34),'Roughness'); bpy.ops.mesh.primitive_plane_add(size=60,location=(0,0,-2.0)); bpy.context.object.data.materials.append(so.m)
fd=Mat('fond',Base_Color=(.055,.012,.026,1),Roughness=.9).m; bpy.ops.mesh.primitive_plane_add(size=60,location=(0,9,0),rotation=(math.pi/2,0,0)); bpy.context.object.data.materials.append(fd)
lampe((-4.2,1.6,1.4),(0,0,.2),.7,5,230,(1,.86,.90)); lampe((4.4,2.2,1.),(0,0,.2),.35,5,150,(1,.75,.62)); lampe((0,7,1),(0,9,.2),4,4,170,(.9,.30,.42))
photo((0,-13,1.9),(0,0,.12),85,1.2,(0,-1,.6)); rendre('/tmp/e_verre.png')
