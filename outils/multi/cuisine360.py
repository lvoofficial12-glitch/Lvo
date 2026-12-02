# LVO — cuisine blanche moderne pour le héros 360 (Multi Comptoirs)
# Construit la scène, déplie les UV (UV0 = mètres pour les textures, UV1 = carte de lumière),
# calcule l'éclairage (bake) et exporte cuisine.glb + les cartes de lumière.
# Usage : python cuisine360.py [preview|bake]
import bpy, bmesh, math, os, sys
from mathutils import Vector, Matrix
OUT = '/home/claude/k360'
os.makedirs(OUT, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene
PARTS = {}  # groupe -> liste d'objets

def mat(name, col, rough=0.5, metal=0.0, emit=None, es=0.0):
    m = bpy.data.materials.get(name)
    if m: return m
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    if emit:
        b.inputs['Emission Color'].default_value = (*emit, 1); b.inputs['Emission Strength'].default_value = es
    return m

def srgb(h):
    h = h.lstrip('#'); c = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]
    return tuple(((x + 0.055) / 1.055) ** 2.4 if x > 0.04045 else x / 12.92 for x in c)

M = {
  'sol': mat('sol', srgb('#b08a62'), 0.45),
  'murs': mat('murs', srgb('#efebe5'), 0.9),
  'plafond': mat('plafond', srgb('#f6f4f0'), 0.95),
  'armoires': mat('armoires', srgb('#f1efeb'), 0.35),
  'bois': mat('bois', srgb('#b38a5c'), 0.5),
  'noir': mat('noir', srgb('#1c1c1d'), 0.35, 0.6),
  'comptoir': mat('comptoir', srgb('#f2f0ed'), 0.15),
  'dosseret': mat('dosseret', srgb('#ecebe7'), 0.2),
  'electro': mat('electro', srgb('#111214'), 0.12, 0.2),
  'inox': mat('inox', srgb('#c9c9c7'), 0.25, 1.0),
  'tissu': mat('tissu', srgb('#c9b49a'), 0.8),
  'citron': mat('citron', srgb('#e8c536'), 0.4),
  'toile': mat('toile', srgb('#d8cdbd'), 0.9),
  'vitre': mat('vitre', (1, 1, 1), 1.0, 0, (0.9, 0.95, 1.0), 0.0),
  'lum': mat('lum', (1, 1, 1), 1.0, 0, (1.0, 0.86, 0.68), 25.0),
  'plante': mat('plante', srgb('#4a6b35'), 0.6),
  'pot': mat('pot', srgb('#d8d0c4'), 0.7),
  'vaisselle': mat('vaisselle', srgb('#f2efe9'), 0.15),
  'livre': mat('livre', srgb('#3c5563'), 0.7),
  'tapis': mat('tapis', srgb('#c9bba6'), 0.95),
  'led': mat('led', (1, 1, 1), 1.0, 0, (1.0, 0.85, 0.65), 12.0),
}

def add(obj, part):
    PARTS.setdefault(part, []).append(obj); obj.data.materials.append(M[part if part in M else 'murs'])
    return obj

def box(part, x0, x1, y0, y1, z0, z1, bev=0.004):
    me = bpy.data.meshes.new(part); bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    for v in bm.verts:
        v.co.x = x0 + (v.co.x + 0.5) * (x1 - x0); v.co.y = y0 + (v.co.y + 0.5) * (y1 - y0); v.co.z = z0 + (v.co.z + 0.5) * (z1 - z0)
    if bev > 0:
        bmesh.ops.bevel(bm, geom=list(bm.edges), offset=min(bev, (x1-x0)/3, (y1-y0)/3, (z1-z0)/3), segments=2, profile=0.5, affect='EDGES')
    bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new(part, me); S.collection.objects.link(o)
    return add(o, part)

def cyl(part, x, y, z0, z1, r, seg=32, axis='Z', smooth=True):
    me = bpy.data.meshes.new(part); bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r, radius2=r, depth=z1 - z0)
    for v in bm.verts: v.co.z += (z0 + z1) / 2
    if axis == 'X':
        bmesh.ops.rotate(bm, verts=bm.verts, cent=(0, 0, (z0+z1)/2), matrix=Matrix.Rotation(math.pi/2, 3, 'Y'))
    for v in bm.verts: v.co.x += x; v.co.y += y
    bm.to_mesh(me); bm.free()
    if smooth:
        for p in me.polygons: p.use_smooth = abs(p.normal.z) < 0.9
    o = bpy.data.objects.new(part, me); S.collection.objects.link(o)
    return add(o, part)

def sphere(part, x, y, z, r, half=False, sx=1, sy=1, sz=1, seg=32):
    me = bpy.data.meshes.new(part); bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=seg // 2, radius=r)
    if half == 'bas':
        bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.z > 1e-4], context='VERTS')
    elif half:
        bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.z < -1e-4], context='VERTS')
    for v in bm.verts: v.co.x = x + v.co.x * sx; v.co.y = y + v.co.y * sy; v.co.z = z + v.co.z * sz
    bm.to_mesh(me); bm.free()
    for p in me.polygons: p.use_smooth = True
    o = bpy.data.objects.new(part, me); S.collection.objects.link(o)
    return add(o, part)

# ---------- pièce : x [-4,4], y [-3.5,3.5], h 2.75 ----------
XW, YW, HH, T = 4.0, 3.5, 2.75, 0.15
box('sol', -XW, XW, -YW, YW, -0.05, 0.0, 0)
box('plafond', -XW, XW, -YW, YW, HH, HH + 0.05, 0)
def wall_x(x, sgn, holes):  # mur perpendiculaire à x, trous [(y0,y1,z0,z1)]
    xs = (x, x + sgn * T) if sgn > 0 else (x + sgn * T, x)
    ys = sorted({-YW, YW} | {h[0] for h in holes} | {h[1] for h in holes})
    for a, b in zip(ys, ys[1:]):
        hs = [h for h in holes if h[0] <= a and h[1] >= b]
        if not hs: box('murs', *xs, a, b, 0, HH, 0)
        else:
            h = hs[0]
            if h[2] > 0: box('murs', *xs, a, b, 0, h[2], 0)
            if h[3] < HH: box('murs', *xs, a, b, h[3], HH, 0)
def wall_y(y, sgn, holes):
    ys_ = (y, y + sgn * T) if sgn > 0 else (y + sgn * T, y)
    xs = sorted({-XW, XW} | {h[0] for h in holes} | {h[1] for h in holes})
    for a, b in zip(xs, xs[1:]):
        hs = [h for h in holes if h[0] <= a and h[1] >= b]
        if not hs: box('murs', a, b, *ys_, 0, HH, 0)
        else:
            h = hs[0]
            if h[2] > 0: box('murs', a, b, *ys_, 0, h[2], 0)
            if h[3] < HH: box('murs', a, b, *ys_, h[3], HH, 0)
WIN_L = (-1.6, 1.4, 0.95, 2.35)      # fenêtre mur gauche
DOOR_F = (-1.7, 1.5, 0.0, 2.35)      # porte-patio mur avant
wall_x(-XW, -1, [WIN_L]); wall_x(XW, 1, []); wall_y(YW, 1, []); wall_y(-YW, -1, [DOOR_F])
# cadres noirs + vitres (vitres : remplacées dans le site par un ciel lumineux)
def frame_x(x, y0, y1, z0, z1, n=3):
    w = 0.05
    box('noir', x - 0.02, x + 0.03, y0, y1, z0, z0 + w); box('noir', x - 0.02, x + 0.03, y0, y1, z1 - w, z1)
    for k in range(n + 1):
        yy = y0 + (y1 - y0) * k / n; box('noir', x - 0.02, x + 0.03, yy - w/2, yy + w/2, z0, z1)
def frame_y(y, x0, x1, z0, z1, n=3):
    w = 0.05
    box('noir', x0, x1, y - 0.03, y + 0.02, z1 - w, z1)
    if z0 > 0: box('noir', x0, x1, y - 0.03, y + 0.02, z0, z0 + w)
    for k in range(n + 1):
        xx = x0 + (x1 - x0) * k / n; box('noir', xx - w/2, xx + w/2, y - 0.03, y + 0.02, z0, z1)
frame_x(-XW - 0.07, WIN_L[0], WIN_L[1], WIN_L[2], WIN_L[3], 3)
frame_y(-YW - 0.07, DOOR_F[0], DOOR_F[1], 0.0, DOOR_F[3], 2)
# rebord de fenêtre
box('armoires', -XW, -XW + 0.18, WIN_L[0] - 0.05, WIN_L[1] + 0.05, WIN_L[2] - 0.03, WIN_L[2], 0.003)

# ---------- mur du fond : armoires basses, comptoir, dosseret, hautes ----------
BY0, BY1 = YW - 0.62, YW
GAP = 0.004
def doors(x0, x1, z0, z1, y, n, part='armoires', horiz=False, handle=True):
    for k in range(n):
        if horiz:
            a = z0 + (z1 - z0) * k / n; b = z0 + (z1 - z0) * (k + 1) / n
            box(part, x0 + GAP, x1 - GAP, y - 0.02, y, a + GAP, b - GAP, 0.003)
            if handle: box('noir', (x0+x1)/2 - 0.22, (x0+x1)/2 + 0.22, y - 0.035, y - 0.02, b - 0.06, b - 0.045, 0.002)
        else:
            a = x0 + (x1 - x0) * k / n; b = x0 + (x1 - x0) * (k + 1) / n
            box(part, a + GAP, b - GAP, y - 0.02, y, z0 + GAP, z1 - GAP, 0.003)
            if handle:
                hx = b - 0.06 if k % 2 == 0 else a + 0.06
                box('noir', hx - 0.008, hx + 0.008, y - 0.035, y - 0.02, z1 - 0.32 if z0 < 1 else z0 + 0.06, z1 - 0.06 if z0 < 1 else z0 + 0.32, 0.002)
X0, X1 = -3.2, 1.7
box('armoires', X0, X1, BY0 + 0.02, BY1, 0.10, 0.88, 0)          # caissons
box('noir', X0, X1, BY0 + 0.07, BY1, 0.0, 0.10, 0)                # plinthe en retrait
for (a, b, n) in [(-3.2, -2.0, 2), (-2.0, -0.2, 2), (-0.2, 0.6, 1), (0.6, 1.7, 2)]:
    if (a, b) == (-0.2, 0.6) or (a, b) == (0.6, 1.7): doors(a, b, 0.10, 0.88, BY0 + 0.02, 3, horiz=True)
    else: doors(a, b, 0.10, 0.88, BY0 + 0.02, n)
box('comptoir', X0, X1, BY0 - 0.03, BY1, 0.88, 0.92, 0.003)
box('dosseret', X0, X1, BY1 - 0.012, BY1, 0.92, 1.48, 0)
# évier + robinet noir
box('inox', -1.45, -0.75, BY0 + 0.12, BY0 + 0.52, 0.915, 0.921, 0.002)
box('noir', -1.42, -0.78, BY0 + 0.15, BY0 + 0.49, 0.916, 0.922, 0.0)
cyl('noir', -1.1, BY0 + 0.58, 0.92, 1.25, 0.016)
box('noir', -1.116, -1.084, BY0 + 0.38, BY0 + 0.6, 1.23, 1.26, 0.006)
cyl('noir', -1.1, BY0 + 0.38, 1.13, 1.25, 0.014)
# plaque de cuisson
box('electro', 0.62, 1.38, BY0 + 0.08, BY0 + 0.58, 0.92, 0.926, 0.003)
# hautes armoires (laisse une tablette ouverte en bois au-dessus de l'évier)
UZ0, UZ1, UY0 = 1.48, 2.42, YW - 0.36
for (a, b) in [(-3.2, -1.9), (-0.65, 1.7)]:
    box('armoires', a, b, UY0 + 0.02, YW, UZ0, UZ1, 0)
    n = max(1, round((b - a) / 0.55)); doors(a, b, UZ0, UZ1, UY0 + 0.02, n, handle=False)
for z in (1.68, 2.05):
    box('bois', -1.9, -0.65, YW - 0.26, YW, z, z + 0.035, 0.004)
box('armoires', -3.2, 1.7, UY0, YW, UZ1, HH, 0)                   # bandeau jusqu'au plafond
# déco : vase, planche, bouteilles sur la tablette
cyl('noir', -2.6, BY0 + 0.32, 0.92, 1.2, 0.07)
for k, x in enumerate([-1.7, -1.55, -1.42]):
    cyl('dosseret', x, YW - 0.13, 1.715, 1.715 + 0.12 + 0.03 * k, 0.045)
box('bois', 0.0, 0.42, YW - 0.06, YW - 0.03, 0.92, 1.38, 0.008)

# ---------- colonne de droite : frigo intégré + 2 fours ----------
CX0 = X1
box('armoires', CX0, XW, BY0 + 0.02, YW, 0.0, HH, 0)
doors(CX0, CX0 + 0.95, 0.10, 2.42, BY0 + 0.02, 2)                       # frigo panneauté
box('armoires', CX0 + 0.95 + GAP, CX0 + 1.65 - GAP, BY0, BY0 + 0.02, 0.10, 0.62, 0.003)
box('electro', CX0 + 0.98, CX0 + 1.62, BY0 - 0.02, BY0 + 0.02, 0.66, 1.24, 0.006)   # four 1
box('electro', CX0 + 0.98, CX0 + 1.62, BY0 - 0.02, BY0 + 0.02, 1.28, 1.86, 0.006)   # four 2
for z in (1.19, 1.81): box('inox', CX0 + 1.04, CX0 + 1.56, BY0 - 0.045, BY0 - 0.025, z, z + 0.015, 0.003)
box('armoires', CX0 + 0.95 + GAP, CX0 + 1.65 - GAP, BY0, BY0 + 0.02, 1.9, 2.42, 0.003)
doors(CX0 + 1.65, XW, 0.10, 2.42, BY0 + 0.02, 2)
box('armoires', CX0, XW, BY0, BY0 + 0.02, 2.42 + GAP, HH - GAP, 0.003)
box('noir', CX0, XW, BY0 + 0.05, BY0 + 0.07, 0.0, 0.10, 0)

# ---------- îlot ----------
IX, IY0, IY1, IH = 1.45, -0.42, 0.5, 0.88
box('armoires', -IX, IX, IY0 + 0.04, IY1, 0.10, IH, 0)
box('noir', -IX + 0.06, IX - 0.06, IY0 + 0.1, IY1 - 0.06, 0.0, 0.10, 0)
# côté tabourets : lattes de chêne verticales
n = 46
for k in range(n):
    a = -IX + 2 * IX * k / n; b = a + 2 * IX / n - 0.012
    box('bois', a, b, IY0, IY0 + 0.04, 0.10, IH, 0.003)
# côté cuisine : tiroirs
for (a, b) in [(-IX, -0.5), (-0.5, 0.5), (0.5, IX)]:
    for k in range(3):
        z0 = 0.10 + (IH - 0.10) * k / 3; z1 = 0.10 + (IH - 0.10) * (k + 1) / 3
        box('armoires', a + GAP, b - GAP, IY1, IY1 + 0.02, z0 + GAP, z1 - GAP, 0.003)
        box('noir', (a+b)/2 - 0.18, (a+b)/2 + 0.18, IY1 + 0.02, IY1 + 0.035, z1 - 0.06, z1 - 0.045, 0.002)
# bouts : panneaux blancs
box('armoires', -IX - 0.02, -IX, IY0, IY1 + 0.02, 0.0, IH, 0.003)
box('armoires', IX, IX + 0.02, IY0, IY1 + 0.02, 0.0, IH, 0.003)
# comptoir de l'îlot (celui qui change de matériau)
CTOP = IH + 0.04
box('comptoir', -IX - 0.06, IX + 0.06, IY0 - 0.28, IY1 + 0.06, IH, CTOP, 0.004)
# déco : planche + citrons + bol
box('bois', -0.95, -0.45, -0.25, 0.05, CTOP, CTOP + 0.025, 0.008)
sphere('vaisselle', 0.55, 0.15, CTOP + 0.075, 0.15, half='bas', sz=0.5)
for (dx, dy) in [(0, 0), (0.07, 0.05), (-0.06, 0.06), (0.03, -0.07), (-0.05, -0.04)]:
    sphere('citron', 0.55 + dx, 0.15 + dy, CTOP + 0.05, 0.038, sx=1.25, sz=0.95, seg=20)

# ---------- tabourets ----------
for x in (-0.85, 0.0, 0.85):
    y = IY0 - 0.5
    cyl('tissu', x, y, 0.62, 0.67, 0.19)
    for (dx, dy) in [(-0.13, -0.13), (0.13, -0.13), (-0.13, 0.13), (0.13, 0.13)]:
        cyl('noir', x + dx, y + dy, 0.0, 0.62, 0.012, seg=12)
    me = bpy.data.meshes.new('noir'); bm = bmesh.new()
    bmesh.ops.create_circle(bm, cap_ends=False, segments=32, radius=0.15)
    for v in bm.verts: v.co.x += x; v.co.y += y; v.co.z = 0.25
    bmesh.ops.extrude_edge_only(bm, edges=bm.edges)
    bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new('ring', me); S.collection.objects.link(o)
    bpy.context.view_layer.objects.active = o
    o.modifiers.new('sk', 'SKIN')

# ---------- luminaires ----------
for x in (-0.95, 0.0, 0.95):
    sphere('noir', x, 0.04, 1.72, 0.19, half=True, sz=0.85, seg=40)           # abat-jour
    sphere('lum', x, 0.04, 1.721, 0.175, half=True, sz=0.8, seg=40)          # intérieur lumineux
    cyl('noir', x, 0.04, 1.88, HH, 0.004, seg=8)
    cyl('noir', x, 0.04, HH - 0.02, HH, 0.05, seg=24)
for x in (-2.4, 0.0, 2.4):
    for y in (-2.0, 2.1):
        cyl('lum', x, y, HH - 0.004, HH, 0.05, seg=24, smooth=False)

# ---------- mur de droite : grande toile ----------
box('noir', XW - 0.04, XW, -2.2, -0.3, 0.95, 2.15, 0.004)
box('toile', XW - 0.05, XW - 0.035, -2.15, -0.35, 1.0, 2.1, 0.002)


# ---------- vie : plantes, vaisselle, livres, tapis, éclairage sous les armoires ----------
import random
random.seed(7)
def leaf(x, y, z, L, W, yaw, pitch, part='plante'):
    me = bpy.data.meshes.new(part); bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=10, v_segments=6, radius=1.0)
    for v in bm.verts:
        v.co.x *= L / 2; v.co.y *= W / 2; v.co.z *= 0.012 + 0.04 * (v.co.x / 1.0) ** 2 * 0
        v.co.z += 0.18 * L * (v.co.x * L / 2 / L) ** 2  # légère courbure
        v.co.x += L / 2
    R = Matrix.Rotation(yaw, 3, 'Z') @ Matrix.Rotation(-pitch, 3, 'Y')
    for v in bm.verts: v.co = R @ v.co; v.co.x += x; v.co.y += y; v.co.z += z
    bm.to_mesh(me); bm.free()
    for f in me.polygons: f.use_smooth = True
    o = bpy.data.objects.new(part, me); S.collection.objects.link(o); return add(o, part)
def figuier(px, py, h=1.75):
    cyl('pot', px, py, 0.0, 0.46, 0.24, seg=40)
    cyl('noir', px, py, 0.40, 0.44, 0.215, seg=40)
    cyl('bois', px, py, 0.44, h - 0.2, 0.02, seg=10)
    for k in range(46):
        z = 0.85 + (h - 0.85) * (k / 46) ** 0.8 + random.uniform(-0.03, 0.03)
        a = k * 2.39996 + random.uniform(-0.3, 0.3)
        leaf(px, py, z, random.uniform(0.24, 0.34), random.uniform(0.16, 0.22), a, random.uniform(-0.35, 0.25))
def olivier(px, py):
    cyl('pot', px, py, 0.0, 0.5, 0.26, seg=40)
    cyl('noir', px, py, 0.44, 0.48, 0.235, seg=40)
    cyl('bois', px, py, 0.48, 1.35, 0.03, seg=10)
    for c in range(9):
        cx = px + random.uniform(-0.38, 0.38); cy = py + random.uniform(-0.38, 0.38); cz = random.uniform(1.25, 2.0)
        for k in range(22):
            leaf(cx + random.uniform(-0.18, 0.18), cy + random.uniform(-0.18, 0.18), cz + random.uniform(-0.15, 0.15), random.uniform(0.07, 0.1), 0.022, random.uniform(0, 6.28), random.uniform(-0.6, 0.6))
figuier(-3.55, 2.25)
olivier(3.45, -2.95)
# fines herbes sur le comptoir du fond
for hx in (-2.75, -2.45):
    cyl('pot', hx, BY0 + 0.28, 0.92, 1.05, 0.065, seg=24)
    for k in range(26):
        leaf(hx + random.uniform(-0.04, 0.04), BY0 + 0.28 + random.uniform(-0.04, 0.04), 1.05 + random.uniform(0, 0.12), 0.05, 0.03, random.uniform(0, 6.28), random.uniform(-0.9, 0.2))
# vaisselle sur les tablettes ouvertes
def plates(x, y, z, n, r=0.12):
    for i in range(n): cyl('vaisselle', x, y, z + i * 0.018, z + i * 0.018 + 0.014, r, seg=36)
plates(-1.78, YW - 0.14, 1.715, 6); plates(-1.5, YW - 0.14, 1.715, 4, 0.1)
for k, x in enumerate([-1.2, -1.02, -0.84]):
    cyl('vaisselle', x, YW - 0.14, 1.715, 1.815, 0.042, seg=24)
for x in (-1.8, -1.5):
    sphere('vaisselle', x, YW - 0.14, 2.155, 0.09, half='bas', sz=0.55, seg=24)
cyl('pot', -1.15, YW - 0.14, 2.085, 2.33, 0.06, seg=24)
for k in range(5):
    cyl('bois', -1.15 + random.uniform(-0.02, 0.02), YW - 0.14 + random.uniform(-0.02, 0.02), 2.3, 2.6, 0.004, seg=6)
    for j in range(6):
        leaf(-1.15 + random.uniform(-0.12, 0.12), YW - 0.14 + random.uniform(-0.06, 0.06), 2.38 + random.uniform(0, 0.25), 0.06, 0.035, random.uniform(0, 6.28), random.uniform(-0.4, 0.4))
# livres de recettes + huile + pot à ustensiles
box('livre', -2.2, -1.95, BY0 + 0.15, BY0 + 0.45, 0.92, 0.955, 0.004)
box('vaisselle', -2.18, -1.97, BY0 + 0.17, BY0 + 0.43, 0.955, 0.985, 0.004)
cyl('noir', 1.5, BY0 + 0.3, 0.92, 1.18, 0.03, seg=16)
cyl('pot', 0.25, BY0 + 0.45, 0.92, 1.08, 0.06, seg=24)
for k in range(4): cyl('bois', 0.25 + random.uniform(-0.025, 0.025), BY0 + 0.45 + random.uniform(-0.025, 0.025), 1.0, 1.32, 0.008, seg=6)
# sur l'îlot : pommes vertes, tasses, vase d'eucalyptus
for (dx, dy) in [(0.07, -0.05), (-0.07, 0.02)]:
    sphere('plante', 0.55 + dx, 0.15 + dy, CTOP + 0.1, 0.038, seg=16)
for x in (-0.15, -0.02):
    cyl('vaisselle', x, -0.35, CTOP, CTOP + 0.09, 0.04, seg=24)
cyl('pot', 1.05, 0.25, CTOP, CTOP + 0.24, 0.07, seg=28)
for k in range(7):
    a = random.uniform(0, 6.28)
    cyl('bois', 1.05, 0.25, CTOP + 0.2, CTOP + 0.55, 0.003, seg=5)
    for j in range(5):
        leaf(1.05 + 0.08 * math.cos(a) * j / 5, 0.25 + 0.08 * math.sin(a) * j / 5, CTOP + 0.3 + j * 0.05, 0.05, 0.04, a + j, random.uniform(-0.3, 0.3))
# tapis devant le comptoir du fond
box('tapis', -2.7, 0.6, 1.55, 2.4, 0.0, 0.012, 0.004)
# éclairage sous les armoires du haut (bande + lumière douce sur le dosseret)
for (a, b) in [(-3.15, -1.95), (-0.6, 1.65)]:
    box('led', a, b, UY0 + 0.05, UY0 + 0.07, UZ0 - 0.012, UZ0 - 0.004, 0)

# retire l'objet anneau sans matériau (tabourets : simplifié)
for o in list(S.objects):
    if o.name.startswith('ring'): bpy.data.objects.remove(o)

# ---------- fusion par groupe ----------
FINAL = {}
for part, objs in PARTS.items():
    objs = [o for o in objs if o.name in S.objects]
    if not objs: continue
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    if len(objs) > 1: bpy.ops.object.join()
    o = bpy.context.view_layer.objects.active; o.name = part; o.data.name = part
    FINAL[part] = o

# ---------- UV0 en mètres (projection boîte) ----------
for part, o in FINAL.items():
    me = o.data
    bm = bmesh.new(); bm.from_mesh(me)
    uv = bm.loops.layers.uv.new('UVMap')
    for f in bm.faces:
        nx, ny, nz = (abs(c) for c in f.normal)
        for l in f.loops:
            co = l.vert.co
            if nz >= nx and nz >= ny: l[uv].uv = (co.x, co.y)
            elif nx >= ny: l[uv].uv = (co.y, co.z)
            else: l[uv].uv = (co.x, co.z)
    bm.to_mesh(me); bm.free()

# ---------- éclairage ----------
w = bpy.data.worlds.new('ciel'); S.world = w; w.use_nodes = True
bg = w.node_tree.nodes['Background']; bg.inputs['Color'].default_value = (0.75, 0.85, 1.0, 1); bg.inputs['Strength'].default_value = 1.6
sun = bpy.data.lights.new('soleil', 'SUN'); sun.energy = 3.2; sun.angle = math.radians(1.2); sun.color = (1.0, 0.95, 0.86)
so = bpy.data.objects.new('soleil', sun); S.collection.objects.link(so)
so.rotation_euler = (math.radians(58), 0, math.radians(-62))   # entre par la fenêtre de gauche
# panneaux de ciel derrière les ouvertures (lumière douce)
def sky_panel(loc, rot, sx, sy, e):
    l = bpy.data.lights.new('ciel', 'AREA'); l.shape = 'RECTANGLE'; l.size = sx; l.size_y = sy; l.energy = e; l.color = (0.86, 0.92, 1.0)
    o = bpy.data.objects.new('ciel', l); S.collection.objects.link(o); o.location = loc; o.rotation_euler = rot
sky_panel((-XW - 0.3, -0.1, 1.65), (0, math.radians(90), 0), 3.0, 1.4, 650)
sky_panel((0, -YW - 0.3, 1.2), (math.radians(-90), 0, 0), 3.2, 2.35, 750)
for x in (-2.4, 0.0, 2.4):
    for y in (-2.0, 2.1):
        l = bpy.data.lights.new('spot', 'AREA'); l.shape = 'DISK'; l.size = 0.1; l.energy = 22; l.color = (1.0, 0.86, 0.7)
        o = bpy.data.objects.new('spot', l); S.collection.objects.link(o); o.location = (x, y, HH - 0.01)
for x in (-0.95, 0.0, 0.95):
    l = bpy.data.lights.new('susp', 'POINT'); l.energy = 18; l.shadow_soft_size = 0.08; l.color = (1.0, 0.83, 0.62)
    o = bpy.data.objects.new('susp', l); S.collection.objects.link(o); o.location = (x, 0.04, 1.69)

for (a, b) in [(-3.15, -1.95), (-0.6, 1.65)]:
    l = bpy.data.lights.new('led', 'AREA'); l.shape = 'RECTANGLE'; l.size = b - a; l.size_y = 0.03; l.energy = 30; l.color = (1.0, 0.85, 0.66)
    o = bpy.data.objects.new('led', l); S.collection.objects.link(o); o.location = ((a + b) / 2, UY0 + 0.1, UZ0 - 0.02)
S.render.engine = 'CYCLES'; S.cycles.device = 'CPU'
S.view_settings.view_transform = 'AgX'; S.view_settings.look = 'None'

mode = sys.argv[-1] if len(sys.argv) > 1 else 'preview'
if mode.startswith('preview'):
    cam = bpy.data.cameras.new('cam'); cam.lens = 24; co = bpy.data.objects.new('cam', cam); S.collection.objects.link(co); S.camera = co
    ang = float(mode.split(':')[1]) if ':' in mode else -60
    a = math.radians(ang); co.location = (3.0 * math.cos(a), 2.3 * math.sin(a), 1.55)
    d = Vector((0, 0.1, 0.85)) - co.location; co.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
    S.render.resolution_x, S.render.resolution_y = 960, 540
    S.cycles.samples = 48; S.cycles.use_denoising = True
    S.render.filepath = f'{OUT}/preview_{int(ang)}.png'
    bpy.ops.render.render(write_still=True)
bpy.ops.wm.save_as_mainfile(filepath=f'{OUT}/cuisine.blend')
print('PARTS', {k: len(v.data.polygons) for k, v in FINAL.items()})
