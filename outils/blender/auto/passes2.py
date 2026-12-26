import sys
exec(open('lisse.py').read().split("\nif __name__=='__main__' and 'o' in A:\n    if 'b'")[0])
s.view_settings.view_transform='Raw'; s.view_settings.look='None'; s.view_settings.exposure=0; s.cycles.samples=1; s.cycles.use_denoising=False; s.cycles.use_adaptive_sampling=False; s.cycles.filter_width=.01; s.render.filter_size=.01; s.cycles.max_bounces=0; bpy.context.scene.camera.data.dof.use_dof=False; s.render.image_settings.color_depth='16'
for o in list(bpy.data.objects):
    if o.type=='LIGHT' or o.name.split('.')[0] in('ciel','flanc','avant','fond','droite','ligne'): bpy.data.objects.remove(o)
def em(idn,split=False):
    m=bpy.data.materials.new('e'); m.use_nodes=True; n,l=m.node_tree.nodes,m.node_tree.links; n.clear(); g=n.new('ShaderNodeNewGeometry'); x=n.new('ShaderNodeSeparateXYZ'); l.new(g.outputs['Position'],x.inputs[0])
    c=n.new('ShaderNodeCombineColor'); e=n.new('ShaderNodeEmission'); u=n.new('ShaderNodeOutputMaterial'); l.new(c.outputs[0],e.inputs[0]); l.new(e.outputs[0],u.inputs[0]); c.inputs[0].default_value=idn/10
    for i,k,a in((1,0,1.2),(2,1,2.6)):
        q=n.new('ShaderNodeMapRange'); q.inputs[1].default_value=-a; q.inputs[2].default_value=a; l.new(x.outputs[k],q.inputs[0]); l.new(q.outputs[0],c.inputs[i])
    if split: # z dans R pour le capot, id code apres
        z=n.new('ShaderNodeMapRange'); z.inputs[1].default_value=0; z.inputs[2].default_value=1.2; z.inputs[3].default_value=.75; z.inputs[4].default_value=1.; l.new(x.outputs[2],z.inputs[0]); l.new(z.outputs[0],c.inputs[0])
    return m
ID={'Mirror':3,'Door':4,'Roof':5,'Pillars':5,'RearPanels':6,'PanelsColor2':7}
noir=em(0); 
for o in bpy.data.objects:
    if o.type!='MESH': continue
    for i,m in enumerate(o.data.materials):
        if m is P.m:
            k=[v for a,v in ID.items() if a in o.name]
            o.data.materials[i]=em(1,True) if o.name in('BodyHood',) else em(2) if o.name=='BodyHoodTopgrill' else em(k[0] if k else 7)
        else: o.data.materials[i]=noir
bpy.data.worlds[0].node_tree.nodes['Background'].inputs[1].default_value=0
rendre(A['o'])
