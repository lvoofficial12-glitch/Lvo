# LVO — calcule les cartes de lumière de la cuisine 360 et exporte cuisine.glb
import bpy, os, json, sys, time
OUT = '/home/claude/k360'
bpy.ops.wm.open_mainfile(filepath=f'{OUT}/cuisine.blend')
S = bpy.context.scene
S.render.engine = 'CYCLES'; S.cycles.device = 'CPU'
SAMPLES = int(sys.argv[-1]) if sys.argv[-1].isdigit() else 48
S.cycles.samples = SAMPLES; S.cycles.use_denoising = False
S.render.bake.margin = 8; S.render.bake.use_pass_direct = True; S.render.bake.use_pass_indirect = True; S.render.bake.use_pass_color = False
RES = {'sol': 3072, 'murs': 3072, 'plafond': 1024, 'armoires': 3072, 'comptoir': 3072, 'bois': 1024, 'noir': 1024, 'dosseret': 1024, 'plante': 1024, 'pot': 512, 'vaisselle': 1024, 'livre': 256, 'tapis': 1024,
       'electro': 512, 'inox': 512, 'tissu': 512, 'citron': 256, 'toile': 256}
meshes = [o for o in S.objects if o.type == 'MESH']
# retire les faces invisibles (côté mur, dessous) pour donner plus de pixels aux faces vues
import bmesh
from mathutils import Vector
def inside(c): return -4.0 + 1e-3 < c.x < 4.0 - 1e-3 and -3.5 + 1e-3 < c.y < 3.5 - 1e-3 and 1e-3 < c.z < 2.75 - 1e-3
for o in meshes:
    bm = bmesh.new(); bm.from_mesh(o.data)
    dead = [f for f in bm.faces if not inside(f.calc_center_median() + f.normal * 0.02)]
    bmesh.ops.delete(bm, geom=dead, context='FACES'); bm.to_mesh(o.data); bm.free()
# UV1 : carte de lumière
for o in meshes:
    if o.name in ('lum', 'led'): continue
    if 'Lightmap' not in o.data.uv_layers: o.data.uv_layers.new(name='Lightmap')
    o.data.uv_layers['Lightmap'].active = True
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=1.15, island_margin=0.006, area_weight=1.0, correct_aspect=True, scale_to_bounds=False)
    bpy.ops.uv.pack_islands(margin=0.004, rotate=True)
    bpy.ops.object.mode_set(mode='OBJECT')
    o.data.uv_layers['UVMap'].active_render = True
log = open(f'{OUT}/bake.log', 'a')
for o in meshes:
    if o.name not in RES: continue
    t0 = time.time(); r = RES[o.name]
    img = bpy.data.images.new(f'lm_{o.name}', r, r, float_buffer=True)
    for m in o.data.materials:
        nt = m.node_tree; n = nt.nodes.new('ShaderNodeTexImage'); n.image = img; n.name = 'BAKE'
        uvn = nt.nodes.new('ShaderNodeUVMap'); uvn.uv_map = 'Lightmap'; nt.links.new(uvn.outputs[0], n.inputs[0])
        nt.nodes.active = n
    o.data.uv_layers['Lightmap'].active = True
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
    bpy.ops.object.bake(type='DIFFUSE', pass_filter={'DIRECT', 'INDIRECT'}, margin=8, use_clear=True)
    img.filepath_raw = f'{OUT}/lm_{o.name}.exr'; img.file_format = 'OPEN_EXR'; img.save()
    for m in o.data.materials:
        nt = m.node_tree
        for n in [n for n in nt.nodes if n.name == 'BAKE' or n.type == 'UVMAP']: nt.nodes.remove(n)
    log.write(f'{o.name} {r} {time.time()-t0:.0f}s\n'); log.flush()
    o.data.uv_layers['UVMap'].active = True
bpy.ops.wm.save_as_mainfile(filepath=f'{OUT}/cuisine_baked.blend')
# export : géométrie + UV0 + UV1, sans lampes
bpy.ops.object.select_all(action='DESELECT')
for o in meshes: o.select_set(True)
bpy.ops.export_scene.gltf(filepath=f'{OUT}/cuisine.glb', export_format='GLB', use_selection=True, export_texcoords=True, export_normals=True,
                          export_materials='PLACEHOLDER', export_lights=False, export_cameras=False, export_apply=True)
log.write('DONE\n'); log.close()
