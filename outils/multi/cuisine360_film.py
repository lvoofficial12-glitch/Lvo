# LVO — rendu photo (Cycles) du héros : une image par pas de défilement, le long de la trajectoire de caméra.
# Usage : python cuisine360_film.py <début> <fin> <total> [largeur] [échantillons]
import bpy, math, sys, os
from mathutils import Vector
A = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else sys.argv[1:]
F0, F1, NT = int(A[0]), int(A[1]), int(A[2]); W = int(A[3]) if len(A) > 3 else 1440; SPP = int(A[4]) if len(A) > 4 else 32
OUT = '/home/claude/k360/film'; os.makedirs(OUT, exist_ok=True)
TEX = '/home/claude/lvo/multi/tex/'; K3 = '/home/claude/lvo/multi/k360/'
bpy.ops.wm.open_mainfile(filepath='/home/claude/k360/cuisine.blend')
S = bpy.context.scene
def img(p, data=False):
    im = bpy.data.images.load(p, check_existing=True)
    if data: im.colorspace_settings.name = 'Non-Color'
    return im
def textured(name, path, scale, tint=None, rough=None, npath=None, nstr=0.3):
    m = bpy.data.materials[name]; nt = m.node_tree; b = nt.nodes['Principled BSDF']
    uv = nt.nodes.new('ShaderNodeUVMap'); uv.uv_map = 'UVMap'
    mp = nt.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (scale, scale, scale); nt.links.new(uv.outputs[0], mp.inputs[0])
    t = nt.nodes.new('ShaderNodeTexImage'); t.image = img(path); t.interpolation = 'Cubic'; nt.links.new(mp.outputs[0], t.inputs[0])
    if tint:
        mx = nt.nodes.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.blend_type = 'MULTIPLY'; mx.inputs['Factor'].default_value = 1
        nt.links.new(t.outputs[0], mx.inputs[6]); mx.inputs[7].default_value = (*tint, 1); nt.links.new(mx.outputs[2], b.inputs['Base Color'])
    else: nt.links.new(t.outputs[0], b.inputs['Base Color'])
    if rough is not None: b.inputs['Roughness'].default_value = rough
    if npath:
        tn = nt.nodes.new('ShaderNodeTexImage'); tn.image = img(npath, True); nt.links.new(mp.outputs[0], tn.inputs[0])
        nm = nt.nodes.new('ShaderNodeNormalMap'); nm.uv_map = 'UVMap'; nm.inputs['Strength'].default_value = nstr
        nt.links.new(tn.outputs[0], nm.inputs['Color']); nt.links.new(nm.outputs[0], b.inputs['Normal'])
    return m
def srgb(h):
    h = h.lstrip('#'); c = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]
    return tuple(((x + 0.055) / 1.055) ** 2.4 if x > 0.04045 else x / 12.92 for x in c)
textured('sol', TEX + 'chene.jpg', 1 / 0.62, srgb('#d8c2a6'), 0.42, TEX + 'chene-n.jpg', 0.25)
textured('bois', TEX + 'chene.jpg', 1 / 1.2, None, 0.5, TEX + 'chene-n.jpg', 0.3)
textured('tapis', K3 + 'tapis.jpg', 1 / 1.1, None, 1.0)
textured('toile', TEX + 'granit-dore.jpg', 0.55, None, 0.9)
# ---------- comptoir : deux pierres + balayage lumineux ----------
STONES = {'calacatta': (1.5, 0.08, 0.25), 'granit-blanc': (0.55, 0.1, 0.35), 'dekton-noir': (1.4, 0.18, 0.3)}
m = bpy.data.materials['comptoir']; nt = m.node_tree; b = nt.nodes['Principled BSDF']
b.inputs['Coat Weight'].default_value = 1.0; b.inputs['Coat Roughness'].default_value = 0.04
uv = nt.nodes.new('ShaderNodeUVMap'); uv.uv_map = 'UVMap'
def stone_nodes():
    mp = nt.nodes.new('ShaderNodeMapping'); nt.links.new(uv.outputs[0], mp.inputs[0])
    t = nt.nodes.new('ShaderNodeTexImage'); t.interpolation = 'Cubic'; nt.links.new(mp.outputs[0], t.inputs[0])
    tn = nt.nodes.new('ShaderNodeTexImage'); nt.links.new(mp.outputs[0], tn.inputs[0])
    return mp, t, tn
mA, tA, nA = stone_nodes(); mB, tB, nB = stone_nodes()
geo = nt.nodes.new('ShaderNodeNewGeometry'); sep = nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(geo.outputs['Position'], sep.inputs[0])
# sx = (x*dir + y*0.35 + 2.3) / 4.6
ma = nt.nodes.new('ShaderNodeMath'); ma.operation = 'MULTIPLY_ADD'; nt.links.new(sep.outputs[0], ma.inputs[0]); ma.inputs[1].default_value = 1; ma.inputs[2].default_value = 2.3
mb = nt.nodes.new('ShaderNodeMath'); mb.operation = 'MULTIPLY_ADD'; nt.links.new(sep.outputs[1], mb.inputs[0]); mb.inputs[1].default_value = 0.35; nt.links.new(ma.outputs[0], mb.inputs[2])
sx = nt.nodes.new('ShaderNodeMath'); sx.operation = 'DIVIDE'; nt.links.new(mb.outputs[0], sx.inputs[0]); sx.inputs[1].default_value = 4.6
SW = nt.nodes.new('ShaderNodeValue'); SW.name = 'SWEEP'
d = nt.nodes.new('ShaderNodeMath'); d.operation = 'SUBTRACT'; nt.links.new(SW.outputs[0], d.inputs[0]); nt.links.new(sx.outputs[0], d.inputs[1])
mask = nt.nodes.new('ShaderNodeMapRange'); mask.inputs[1].default_value = -0.004; mask.inputs[2].default_value = 0.004; nt.links.new(d.outputs[0], mask.inputs[0])
ab = nt.nodes.new('ShaderNodeMath'); ab.operation = 'ABSOLUTE'; nt.links.new(d.outputs[0], ab.inputs[0])
gl = nt.nodes.new('ShaderNodeMath'); gl.operation = 'MULTIPLY'; nt.links.new(ab.outputs[0], gl.inputs[0]); gl.inputs[1].default_value = -55
ex = nt.nodes.new('ShaderNodeMath'); ex.operation = 'EXPONENT'; nt.links.new(gl.outputs[0], ex.inputs[0])
GA = nt.nodes.new('ShaderNodeValue'); GA.name = 'GLOW'
ge = nt.nodes.new('ShaderNodeMath'); ge.operation = 'MULTIPLY'; nt.links.new(ex.outputs[0], ge.inputs[0]); nt.links.new(GA.outputs[0], ge.inputs[1])
mixc = nt.nodes.new('ShaderNodeMix'); mixc.data_type = 'RGBA'; nt.links.new(mask.outputs[0], mixc.inputs['Factor']); nt.links.new(tA.outputs[0], mixc.inputs[6]); nt.links.new(tB.outputs[0], mixc.inputs[7])
nt.links.new(mixc.outputs[2], b.inputs['Base Color'])
mixn = nt.nodes.new('ShaderNodeMix'); mixn.data_type = 'RGBA'; nt.links.new(mask.outputs[0], mixn.inputs['Factor']); nt.links.new(nA.outputs[0], mixn.inputs[6]); nt.links.new(nB.outputs[0], mixn.inputs[7])
nm = nt.nodes.new('ShaderNodeNormalMap'); nm.uv_map = 'UVMap'; nm.inputs['Strength'].default_value = 0.3; nt.links.new(mixn.outputs[2], nm.inputs['Color']); nt.links.new(nm.outputs[0], b.inputs['Normal'])
mixr = nt.nodes.new('ShaderNodeMix'); mixr.data_type = 'FLOAT'; nt.links.new(mask.outputs[0], mixr.inputs['Factor']); nt.links.new(mixr.outputs[0], b.inputs['Roughness'])
b.inputs['Emission Color'].default_value = (1.0, 0.95, 0.86, 1); nt.links.new(ge.outputs[0], b.inputs['Emission Strength'])
def set_stone(mp, t, tn, mr_in, k):
    sc, r, _ = STONES[k]; s = 1 / sc
    mp.inputs['Scale'].default_value = (s, s, s); t.image = img(TEX + k + '.jpg'); tn.image = img(TEX + k + '-n.jpg', True); mr_in.default_value = r
# ---------- vue sur le jardin derrière la fenêtre et la porte-patio ----------
def view(name, path, loc, rot, w, h, st):
    bpy.ops.mesh.primitive_plane_add(size=1, location=loc, rotation=rot); o = bpy.context.active_object; o.scale = (w, h, 1)
    mm = bpy.data.materials.new(name); mm.use_nodes = True; nt2 = mm.node_tree; nt2.nodes.clear()
    t = nt2.nodes.new('ShaderNodeTexImage'); t.image = img(path); e = nt2.nodes.new('ShaderNodeEmission'); e.inputs['Strength'].default_value = st
    out = nt2.nodes.new('ShaderNodeOutputMaterial'); nt2.links.new(t.outputs[0], e.inputs[0]); nt2.links.new(e.outputs[0], out.inputs[0])
    o.data.materials.append(mm); o.visible_shadow = False; o.visible_diffuse = False; o.visible_glossy = True
view('vue1', K3 + 'jardin.jpg', (-4.45, -0.1, 1.62), (math.radians(90), 0, math.radians(-90)), 3.6, 1.72, 1.6)
view('vue2', K3 + 'jardin-p.jpg', (-0.1, -3.95, 1.25), (math.radians(90), 0, 0), 3.9, 2.85, 1.6)
# ---------- trajectoire (mêmes points que le site, convertis three → Blender) ----------
KP = [[(3.3, 2.15, 2.7), (0, 0.8, 0)], [(2.45, 1.38, 1.7), (0.2, 0.9, 0.1)], [(2.2, 1.2, 0.8), (-0.5, 0.88, 0.05)], [(2.05, 1.14, 0.4), (-0.8, 0.88, 0.0)],
      [(2.35, 1.45, -1.25), (-0.3, 0.86, 0.1)], [(0.6, 1.6, -2.2), (0, 0.88, 0.25)], [(-1.75, 1.22, -1.25), (-0.1, 0.88, 0.15)], [(-2.1, 1.16, -0.75), (0.2, 0.88, 0.15)],
      [(-2.7, 1.1, 0.4), (0.1, 0.92, 0.1)], [(-2.3, 1.35, 2.0), (0, 0.88, 0)], [(-0.4, 1.6, 2.9), (0, 0.85, 0)], [(1.7, 1.95, 3.05), (0, 0.8, 0)]]
FOVK = [2, 0, -8, -10, -2, 1, -8, -10, -3, -1, 0, 2]
bl = lambda p: Vector((p[0], -p[2], p[1]))
P = [bl(k[0]) for k in KP]; T = [bl(k[1]) for k in KP]
def crc(pts, u):  # Catmull-Rom centripète, paramètre par segment (comme getPoint de three)
    n = len(pts) - 1; f = min(n - 1e-6, max(0, u * n)); i = int(f); t = f - i
    p0 = pts[max(0, i - 1)] if i > 0 else pts[0] + (pts[0] - pts[1]); p1 = pts[i]; p2 = pts[i + 1]; p3 = pts[i + 2] if i + 2 <= n else pts[n] + (pts[n] - pts[n - 1])
    def tj(ti, a, b): return ti + max(1e-4, (b - a).length) ** 0.5
    t0 = 0; t1 = tj(t0, p0, p1); t2 = tj(t1, p1, p2); t3 = tj(t2, p2, p3); tt = t1 + (t2 - t1) * t
    A1 = (t1 - tt) / (t1 - t0) * p0 + (tt - t0) / (t1 - t0) * p1
    A2 = (t2 - tt) / (t2 - t1) * p1 + (tt - t1) / (t2 - t1) * p2
    A3 = (t3 - tt) / (t3 - t2) * p2 + (tt - t2) / (t3 - t2) * p3
    B1 = (t2 - tt) / (t2 - t0) * A1 + (tt - t0) / (t2 - t0) * A2
    B2 = (t3 - tt) / (t3 - t1) * A2 + (tt - t1) / (t3 - t1) * A3
    return (t2 - tt) / (t2 - t1) * B1 + (tt - t1) / (t2 - t1) * B2
def fov_at(u):
    f = u * (len(FOVK) - 1); i = int(min(f, len(FOVK) - 2)); t = f - i; t = t * t * (3 - 2 * t)
    return 48 + FOVK[i] + (FOVK[i + 1] - FOVK[i]) * t
cam = bpy.data.cameras.new('cam'); cam.sensor_fit = 'VERTICAL'; co = bpy.data.objects.new('cam', cam); S.collection.objects.link(co); S.camera = co
cam.dof.use_dof = True; cam.dof.aperture_fstop = 4.0
# ---------- matériaux le long du film ----------
SEQ = ['calacatta', 'granit-blanc', 'dekton-noir']
CH = [(0.19, 0.27), (0.56, 0.64)]  # changement : début et fin du balayage (en progression)
def mat_state(u):
    for k, (a, e) in enumerate(CH):
        if u < a: return SEQ[k], SEQ[k], 0.0, 0.0
        if u < e: s = (u - a) / (e - a); s = s * s * (3 - 2 * s); return SEQ[k], SEQ[k + 1], s * 1.1, 2.2 if 0.01 < s < 0.99 else 0
    return SEQ[-1], SEQ[-1], 0.0, 0.0
# ---------- rendu ----------
S.render.engine = 'CYCLES'; S.cycles.device = 'CPU'; S.cycles.samples = SPP; S.cycles.use_adaptive_sampling = True; S.cycles.adaptive_threshold = 0.02
S.cycles.use_denoising = True; S.cycles.denoiser = 'OPENIMAGEDENOISE'; S.cycles.denoising_input_passes = 'RGB_ALBEDO_NORMAL'
S.cycles.max_bounces = 6; S.cycles.diffuse_bounces = 3; S.cycles.glossy_bounces = 3; S.cycles.transparent_max_bounces = 4; S.cycles.caustics_reflective = False; S.cycles.caustics_refractive = False
S.render.use_persistent_data = True
S.render.resolution_x = W; S.render.resolution_y = W * 9 // 16; S.render.resolution_percentage = 100
S.view_settings.view_transform = 'AgX'; S.view_settings.look = 'AgX - Medium High Contrast'; S.view_settings.exposure = 0.35
S.render.image_settings.file_format = 'JPEG'; S.render.image_settings.quality = 88
import time
ORDER = [f for st in (8, 4, 2, 1) for f in range(F0, F1) if f % st == 0]
seen = set(); ORDER = [f for f in ORDER if not (f in seen or seen.add(f))]
for f in ORDER:
    if os.path.exists(f'{OUT}/f{f:03d}.jpg'): continue
    u = f / (NT - 1)
    pos = crc(P, u); tgt = crc(T, u)
    co.location = pos; co.rotation_euler = (tgt - pos).to_track_quat('-Z', 'Y').to_euler()
    cam.angle = math.radians(fov_at(u)); cam.dof.focus_distance = (tgt - pos).length
    a, bk, s, g = mat_state(u)
    set_stone(mA, tA, nA, mixr.inputs[2], a); set_stone(mB, tB, nB, mixr.inputs[3], bk)
    SW.outputs[0].default_value = s if a != bk else -1.0; GA.outputs[0].default_value = g
    S.render.filepath = f'{OUT}/f{f:03d}.jpg'
    t0 = time.time(); bpy.ops.render.render(write_still=True); print('FRAME', f, round(time.time() - t0, 1), flush=True)
