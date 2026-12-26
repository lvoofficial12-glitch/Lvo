from base3d import *
import bmesh
s=neuf(480,360,64,.1); monde('venice_sunset_1k.hdr',.30)
p=Mat('peinture',Metallic=.75,Roughness=.34,Coat_Weight=1.,Coat_Roughness=.015); p.b.inputs['Coat IOR'].default_value=1.55
v=p.N('TexVoronoi',feature='F1'); v.inputs['Scale'].default_value=95.; p.l.new(p.tc.outputs['Object'],v.inputs['Vector']); p.met(p.teinte(p.bruit(.5,2),(.3,(.006,.022,.075)),(.7,(.012,.045,.15))),'Base Color')
g=p.N('Bump'); g.inputs['Strength'].default_value=.22; g.inputs['Distance'].default_value=.004; sep=p.N('SeparateXYZ'); p.l.new(v.outputs['Color'],sep.inputs[0]); p.l.new(sep.outputs[0],g.inputs['Height']); p.l.new(g.outputs[0],p.b.inputs['Normal'])
f=lambda x,y:-.028*x*x-.012*y*y+.34*math.exp(-((x+1.9+.12*y)/.28)**2)*1.0
n=150; vs=[(-6+12*i/n,-5+14*j/n,f(-6+12*i/n,-5+14*j/n)) for j in range(n+1) for i in range(n+1)]; m=bpy.data.meshes.new('t'); m.from_pydata(vs,[],[(j*(n+1)+i,j*(n+1)+i+1,(j+1)*(n+1)+i+1,(j+1)*(n+1)+i) for j in range(n) for i in range(n)]); m.polygons.foreach_set('use_smooth',[True]*len(m.polygons)); m.materials.append(p.m); pose('t',m)
e=Mat('eau',Transmission_Weight=1.,Roughness=0.,IOR=1.333,Base_Color=(1,1,1,1)).m; R=random.Random(8); L=[]
for k in range(5):
    pf=[(math.sin(a)*1.0*(1+.05*math.sin(a*2)),math.cos(a)*.62-.02 if a<1.75 else math.cos(1.75)*.62-.02) for a in [1.95*i/22 for i in range(23)]]; pf[0]=(.0005,pf[0][1]); o=tour(f'g{k}',pf+[(.0005,pf[-1][1])],e,40); o.hide_render=True
    for q in o.data.vertices: th=math.atan2(q.co.y,q.co.x); z=1+.07*math.sin(2*th+k)+.05*math.sin(3*th+k*2); q.co.x*=z; q.co.y*=z
    L.append(o.data)
P=[]
for t in range(9000):
    r=.028+.20*R.random()**5; x,y=R.uniform(-4,4),R.uniform(-3.2,5)
    if all((x-a)**2+(y-b)**2>(r+c)**2*1.12 for a,b,c in P): P.append((x,y,r))
    if len(P)>1500: break
for x,y,r in P:
    h=1e-2; nv=Vector((f(x-h,y)-f(x+h,y),f(x,y-h)-f(x,y+h),2*h)).normalized(); o=pose('g',R.choice(L)); o.matrix_world=Matrix.Translation((x,y,f(x,y)+r*.10))@nv.to_track_quat('Z','Y').to_matrix().to_4x4()@Matrix.Rotation(R.uniform(0,6.28),4,'Z')@Matrix.Diagonal((r,r,r*R.uniform(.75,1.),1))
for i in range(3): lampe((-5+i*3.4,6.5,3.6),(0,0,0),.35,5,210,(1,.97,.93))
lampe((-6,-1,3),(0,0,0),1,3,160,(1,.80,.62)); photo((1.2,-6.6,2.9),(.1,.1,.0),80,.32,(0,-.9,.05)); rendre('/tmp/e_auto.png')
