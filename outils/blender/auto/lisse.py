# Studio v2 : carrosserie lissee, pneus refaits, grande boite a lumiere douce
import sys
exec(open('studio.py').read().split("if __name__=='__main__'")[0])
import bmesh
def lisser(o,it=14,ang=28):
    me=o.data
    b=bmesh.new(); b.from_mesh(me); bmesh.ops.remove_doubles(b,verts=b.verts,dist=2e-4)
    fixe=set()
    for e in b.edges:
        if len(e.link_faces)!=2 or e.calc_face_angle(3)>math.radians(ang): fixe.update(v.index for v in e.verts)
    b.verts.index_update(); vs=[v for v in b.verts if v.index not in fixe]
    vz={v:[e.other_vert(v) for e in v.link_edges] for v in vs}
    for k in range(it):
        for f in(.55,-.57): # Taubin : lisse sans retrecir
            n={v:v.co+f*(sum((w.co for w in vz[v]),Vector())/len(vz[v])-v.co) for v in vs}
            for v,c in n.items(): v.co=c
    for e in b.edges: e.smooth=not(len(e.link_faces)==2 and e.calc_face_angle(3)>math.radians(ang))
    for f in b.faces: f.smooth=True
    b.to_mesh(me); b.free()
    if me.has_custom_normals:
        bpy.context.view_layer.objects.active=o
        with bpy.context.temp_override(object=o,active_object=o,selected_objects=[o]): bpy.ops.mesh.customdata_custom_splitnormals_clear()
for o in bpy.data.objects:
    if o.type=='MESH' and any(m is P.m for m in o.data.materials): lisser(o)
# pneus : tour complet, epaulement et rainures
JT=[o for o in bpy.data.objects if o.type=='MESH' and o.name.startswith('Wheel') and 'Rim' in o.name]
bpy.context.view_layer.update()
for o in JT:
    c=[o.matrix_world@v.co for v in o.data.vertices]; C=Vector([(min(p[i] for p in c)+max(p[i] for p in c))/2 for i in range(3)])
    o.matrix_world=Matrix.Translation(C)@Matrix.Diagonal((1.0,1.155,1.155,1))@Matrix.Translation(-C)@o.matrix_world
g=Mat('gomme',Base_Color=(.013,.013,.014,1),Roughness=.58); g.bosse(g.bruit(140,3),.10,.002)
bpy.context.view_layer.update()
for n in('Mesh_89','Mesh_91','Mesh_93','Mesh_95'):
    o=bpy.data.objects[n]; c=[o.matrix_world@v.co for v in o.data.vertices]; mn=[min(p[i] for p in c) for i in range(3)]; mx=[max(p[i] for p in c) for i in range(3)]
    cy,cz=(mn[1]+mx[1])/2,(mn[2]+mx[2])/2; Rr=max(((p.y-cy)**2+(p.z-cz)**2)**.5 for p in c); jt=[q for q in bpy.data.objects if q.type=='MESH' and q.name.startswith('Wheel') and 'Rim' in q.name]; jt=min(jt,key=lambda q:((q.matrix_world@(sum((v.co for v in q.data.vertices),Vector())/len(q.data.vertices)))-Vector(((mn[0]+mx[0])/2,cy,cz))).length); rc=[jt.matrix_world@v.co for v in jt.data.vertices]; ri=max(((p.y-cy)**2+(p.z-cz)**2)**.5 for p in rc)-.012; print('PNEU',n,round(Rr,3),round(ri,3),[round(mx[i]-mn[i],3) for i in range(3)],round(max(p.x for p in rc)-min(p.x for p in rc),3)); cx=(mn[0]+mx[0])/2; L=(mx[0]-mn[0])/2
    pf=[(ri-.03,-L*.80),(ri,-L*.90),(ri+.01,-L*.965)]+[(ri+(Rr-ri)*t,-L*(.965+.035*math.sin(t*3.1416))) for t in(.2,.4,.6,.75)]+[(Rr*.972,-L*.93),(Rr*.992,-L*.85)]
    for k in(-.52,-.18,.18,.52): pf+=[(Rr,(k-.045)*L),(Rr-.012,(k-.036)*L),(Rr-.012,(k+.036)*L),(Rr,(k+.045)*L)]
    pf+=[(a,-b) for a,b in pf[:9][::-1]]
    t=tour('pneu',pf,g.m,192); t.matrix_world=Matrix.Translation((cx,cy,cz))@Matrix.Rotation(math.pi/2,4,'Y'); o.hide_render=True
# lumiere : une grande boite douce au plafond, degradee sur les bords
for o in list(bpy.data.objects):
    if o.name.startswith('hex') or o.type=='LIGHT': bpy.data.objects.remove(o)
def boite(nom,x0,x1,y0,y1,z,f,flou=.22,col=(1,.985,.965)):
    m=bpy.data.materials.new(nom); m.use_nodes=True; nt=m.node_tree; nt.nodes.clear(); N_=nt.nodes.new; l=nt.links.new
    tc=N_('ShaderNodeTexCoord'); sp=N_('ShaderNodeSeparateXYZ'); l(tc.outputs['Generated'],sp.inputs[0]); q=[]
    for i,fl in((0,flou*2.2),(1,flou)):
        a=N_('ShaderNodeMath'); a.operation='SUBTRACT'; l(sp.outputs[i],a.inputs[0]); a.inputs[1].default_value=.5
        b=N_('ShaderNodeMath'); b.operation='ABSOLUTE'; l(a.outputs[0],b.inputs[0])
        r=N_('ShaderNodeMapRange'); r.interpolation_type='SMOOTHERSTEP'; l(b.outputs[0],r.inputs[0]); r.inputs[1].default_value=.5; r.inputs[2].default_value=.5-fl; q.append(r.outputs[0])
    k=N_('ShaderNodeMath'); k.operation='MULTIPLY'; l(q[0],k.inputs[0]); l(q[1],k.inputs[1]); k2=N_('ShaderNodeMath'); k2.operation='MULTIPLY'; l(k.outputs[0],k2.inputs[0]); k2.inputs[1].default_value=f
    e=N_('ShaderNodeEmission'); e.inputs[0].default_value=(*col,1); l(k2.outputs[0],e.inputs[1]); u=N_('ShaderNodeOutputMaterial'); l(e.outputs[0],u.inputs[0])
    me=bpy.data.meshes.new(nom); me.from_pydata([(x0,y0,0),(x1,y0,0),(x1,y1,0),(x0,y1,0)],[],[(0,1,2,3)]); me.materials.append(m); o=pose(nom,me,(0,0,z)); o.visible_camera=False; return o
boite('ciel',-1.5,1.5,-4.6,3.2,3.4,float(A.get('ciel',9)))
o=boite('flanc',-.55,.55,-3.6,3.4,0,float(A.get('flanc',5))); o.location=(-4.6,0,1.35); o.rotation_euler=(0,math.radians(78),0)
o=boite('avant',-3.4,3.4,-.75,.75,0,float(A.get('avant',4)),.3); o.location=(-2.6,-9.6,2.1); o.rotation_euler=(math.radians(82),0,math.radians(-14))
o=boite('fond',-3.2,3.2,-.35,.35,0,float(A.get('fond',16)),.35,(.85,.92,1)); o.location=(.6,6.6,2.7); o.rotation_euler=(math.radians(-68),0,0)
o=boite('droite',-.3,.3,-3.,3.,0,float(A.get('droite',22)),.4,(.80,.88,1)); o.location=(5.4,.6,1.7); o.rotation_euler=(0,math.radians(-78),0)
boite('ligne',-.16,.16,-5.2,3.6,3.3,float(A.get('ligne',30)),.4)
if __name__=='__main__' and 'o' in A:
    if 'b' in A:
        a,b,c,d=map(float,A['b'].split(',')); r=s.render; r.use_border=r.use_crop_to_border=True; r.border_min_x,r.border_min_y,r.border_max_x,r.border_max_y=a,b,c,d
    rendre(A['o'])
