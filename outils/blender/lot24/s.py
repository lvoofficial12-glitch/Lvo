# LVO lot 24 : python3 s.py scene largeur spp [variante]
import sys,os,random,math,json
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))+'/..')
from base3d import *
import base3d,bmesh
from bpy_extras.object_utils import world_to_camera_view as w2c
A=sys.argv;SC=A[1];W=int(A[2]);SP=int(A[3]);V=A[4] if len(A)>4 else '';H=round(W*.625);O='/home/claude/r3d/o/'
random.seed(4)
def boite(n,s,loc,m,b=.004,rot=(0,0,0),seg=3):
    me=bpy.data.meshes.new(n);bm=bmesh.new();bmesh.ops.create_cube(bm,size=1);bmesh.ops.scale(bm,vec=s,verts=bm.verts)
    if b:bmesh.ops.bevel(bm,geom=bm.edges[:],offset=b,segments=seg,profile=.6,affect='EDGES')
    bm.to_mesh(me);bm.free();me.polygons.foreach_set('use_smooth',[True]*len(me.polygons));me.materials.append(m);o=pose(n,me,loc,rot);md=o.modifiers.new('n','WEIGHTED_NORMAL');return o
def emi(c,k=1):
    m=bpy.data.materials.new('e');m.use_nodes=True;n=m.node_tree.nodes;l=m.node_tree.links;n.clear();e=n.new('ShaderNodeEmission');e.inputs[0].default_value=(*c,1);e.inputs[1].default_value=k;o=n.new('ShaderNodeOutputMaterial');l.new(e.outputs[0],o.inputs[0]);return m
def bois(a,b,c,r=(.32,.5),sc=1.,v=(9,1,9)):
    m=Mat('bois');x=m.bruit(3*sc,8,.62,v,1.2);y=m.bruit(26*sc,6,.7,(v[0]*2.2,v[1]*.6,v[2]*2.2));k=m.math('ADD',m.math('MULTIPLY',x,.72),m.math('MULTIPLY',y,.28));m.met(m.teinte(k,(.34,a),(.5,b),(.66,c)),'Base Color');m.met(m.plage(y,.3,.7,*r),'Roughness');m.bosse(y,.10,.0012);m.b.inputs['Coat Weight'].default_value=.35;m.b.inputs['Coat Roughness'].default_value=.18;return m.m
def pts(cam,L):
    s=bpy.context.scene;bpy.context.view_layer.update();return [[round(q,5) for q in w2c(s,cam,Vector(p))[:2]] for p in L]
def masque(vis,f):
    s=bpy.context.scene;s.view_settings.view_transform='Standard';s.view_settings.look='None';s.view_settings.exposure=0;s.cycles.samples=24;s.cycles.use_denoising=False;s.cycles.max_bounces=0
    n=emi((0,0,0));w=emi((1,1,1))
    for o in s.collection.objects:
        if o.type=='MESH':
            o.data.materials.clear();o.data.materials.append(w if o in vis else n)
            for p in o.data.polygons:p.material_index=0
        if o.type=='LIGHT':o.hide_render=True
    bpy.context.scene.world.node_tree.nodes['Background'].inputs[1].default_value=0;rendre(f)

def livre():
    s=neuf(W,H,SP,.1);monde('venice_sunset_1k.hdr',.10)
    pose('t',bpy.data.meshes.new('v'))
    tb=boite('table',(1.6,1.1,.04),(0,0,-.02),bois((.020,.010,.006),(.060,.028,.014),(.115,.055,.026),v=(1,9,9)),.002)
    L=(.165,.235,.034)
    c=Mat('cuir',Roughness=.5);v1=c.N('TexVoronoi',feature='SMOOTH_F1',i_Scale=620);v1.inputs['Smoothness'].default_value=.55;d=c.bruit(60,4);q=c.N('MixRGB');q.inputs[0].default_value=.05
    c.l.new(c.ech(),q.inputs[1]);qn=c.N('TexNoise',i_Scale=90);c.l.new(c.ech(),qn.inputs['Vector']);c.l.new(qn.outputs['Color'],q.inputs[2]);c.l.new(q.outputs[0],v1.inputs['Vector'])
    pore=c.bruit(1500,2);h=c.math('ADD',c.math('MULTIPLY',v1.outputs['Distance'],.8),c.math('MULTIPLY',pore,.2))
    ton=c.bruit(9,5,.6);c.met(c.teinte(c.math('ADD',c.math('MULTIPLY',ton,.75),c.math('MULTIPLY',v1.outputs['Distance'],.45)),(.36,(.30,.30,.30)),(.66,(.46,.46,.46))),'Base Color');c.met(c.plage(ton,.3,.7,.36,.52),'Roughness');c.bosse(h,.42,.0011)
    X,Y,Z=L;cu=[]
    dess=boite('dessus',(X,Y,.0034),(0,0,Z),c.m,.0014,seg=4);cu.append(dess);cu.append(boite('dessous',(X,Y,.0034),(0,0,.002),c.m,.0014,seg=4))
    # dos arrondi et nerfs
    def dos(y0,y1,e):
        n=26;vs=[];
        for y in(y0,y1):
            for i in range(n+1):
                a=-math.pi/2+math.pi*i/n;vs.append((-X/2-(.0085+e)*math.cos(a)+.001,y,Z/2+(Z/2+.0017+e*.6)*math.sin(a)))
        fs=[(i,i+1,n+2+i,n+1+i) for i in range(n)];m=bpy.data.meshes.new('d');m.from_pydata(vs,[],fs);m.polygons.foreach_set('use_smooth',[True]*n);m.materials.append(c.m);o=pose('d',m);return o
    cu.append(dos(-Y/2,Y/2,0))
    for k in range(5):
        y=-Y/2+Y*(k+1)/6;w=.0045
        prev=None
        for j in range(8):
            f0,f1=j/8,(j+1)/8;e0,e1=[.0034*math.sin(math.pi*f)**.6 for f in(f0,f1)]
            n=26;vs=[]
            for yy,e in((y-w+2*w*f0,e0),(y-w+2*w*f1,e1)):
                for i in range(n+1):
                    a=-math.pi/2+math.pi*i/n;vs.append((-X/2-(.0085+e)*math.cos(a)+.001,yy,Z/2+(Z/2+.0017+e*.5)*math.sin(a)))
            m=bpy.data.meshes.new('n');m.from_pydata(vs,[],[(i,i+1,n+2+i,n+1+i) for i in range(n)]);m.materials.append(c.m);cu.append(pose('n',m))
    pg=Mat('pages',Roughness=.8);pz=pg.bruit(1,2,.5,(4,4,1500));pg.met(pg.teinte(pz,(.35,(.42,.33,.20)),(.65,(.78,.68,.48))),'Base Color');pg.bosse(pz,.5,.0006);boite('pg',(X-.007,Y-.008,Z-.004),(-.001,0,Z/2+.001),pg.m,.0006)
    # tranchefile et filets d'or
    ob=[o for o in bpy.context.scene.collection.objects if o.name not in('table','t')]
    R=Matrix.Rotation(math.radians(-17),4,'Z')
    bpy.context.view_layer.update()
    for o in ob:o.matrix_world=R@o.matrix_world
    lampe((-.62,.55,.42),(0,0,0),.30,.55,13,(1,.86,.70));lampe((.7,.5,.55),(0,0,.02),.5,.7,4,(.65,.78,1));lampe((.1,1.0,.35),(0,.05,0),.9,.16,5,(1,.93,.85))
    cam=photo((-.10,-.36,.50),(-.075,-.010,.0),50,5.6,(-.02,-.03,.035))
    z=Z+.00175;m=.010;cn=[R@Vector(p) for p in((-X/2+m,-Y/2+m,z),(X/2-m,-Y/2+m,z),(X/2-m,Y/2-m,z),(-X/2+m,Y/2-m,z))];json.dump(pts(cam,cn),open(O+'livre.json','w'))
    rendre(O+f'livre{V}.png');masque(cu,O+f'livre{V}_m.png')

def horloge():
    s=neuf(W,H,SP,.15);monde('venice_sunset_1k.hdr',.12)
    b=bois((.030,.011,.005),(.095,.036,.014),(.19,.080,.032),v=(9,9,1));f=bois((.016,.006,.003),(.050,.019,.008),(.095,.038,.016),v=(9,9,1))
    boite('fond',(.9,.02,1.2),(0,.10,0),f)
    for x in(-.155,.155):boite('m',(.036,.13,.9),(x,.035,0),b,.005)
    for x in(-.44,.44):boite('mur',(.54,.02,1.4),(x,.045,0),b,.004)
    la=Mat('laiton',Metallic=1.,Roughness=.2);la.b.inputs['Base Color'].default_value=(.80,.53,.24,1);n=la.bruit(300,4,.6,(1,.05,1));la.met(la.plage(n,.3,.7,.13,.26),'Roughness');la.bosse(n,.04,.0004);la.b.inputs['Anisotropic'].default_value=.55
    em=Mat('email',Roughness=.16);k=em.bruit(3,4);em.met(em.teinte(k,(.3,(.70,.66,.56)),(.7,(.83,.80,.70))),'Base Color')
    en=Mat('encre',Roughness=.4);en.b.inputs['Base Color'].default_value=(.010,.010,.014,1)
    def tv(nom,pf,m,loc):o=tour(nom,pf,m,160);o.rotation_euler=(math.pi/2,0,0);o.location=loc;return o
    cz=.150;tv('lun',[(.112,.0),(.112,.010),(.118,.016),(.126,.017),(.132,.012),(.135,.0)],la.m,(0,.012,cz));tv('cad',[(0.0001,.004),(.06,.0038),(.112,.002)],em.m,(0,.012,cz))
    R=['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI']
    fo=bpy.data.fonts.load('/tmp/f.ttf') if os.path.exists('/tmp/f.ttf') else None
    for i,t in enumerate(R):
        a=math.pi/2-i*math.pi/6;cu=bpy.data.curves.new('t','FONT');cu.body=t;cu.size=.026;cu.align_x='CENTER';cu.align_y='CENTER';cu.extrude=.0001
        if fo:cu.font=fo
        cu.materials.append(en.m);o=pose('t',cu,(.086*math.cos(a),.0072,cz+.086*math.sin(a)));o.rotation_euler=Matrix.Rotation(math.pi/2,4,'X').to_euler();o.matrix_world=Matrix.Translation(o.location)@Matrix.Rotation(-(a-math.pi/2),4,'Y')@Matrix.Rotation(math.pi/2,4,'X')
    for i in range(60):
        a=i*math.pi/30;boite('g',(.0009 if i%5 else .0022,.0004,.004),(.105*math.sin(a),.0092,cz+.105*math.cos(a)),en.m,0,(0,a,0))
    pv=Vector((0,.052,.02));P=[]
    P.append(boite('tige',(.0075,.0035,.36),(0,.052,-.150),la.m,.0008))
    P.append(tv('lent',[(.0001,.0150),(.018,.0146),(.034,.0128),(.046,.0098),(.052,.0062),(.0545,.0020),(.0545,-.002),(.05,-.006),(.0001,-.010)],la.m,(0,.050,-.285)))
    P.append(tv('ec',[(.0001,.007),(.0085,.007),(.0092,.006),(.0092,-.006),(.0001,-.007)],la.m,(0,.052,-.350)));P[-1].rotation_euler=(0,0,0)
    lampe((-.7,-.8,.55),(0,0,-.05),.35,.9,20,(1,.86,.68));lampe((.75,-.7,.1),(0,0,-.1),.12,1.0,9,(.70,.82,1));lampe((0,-1.1,.9),(0,0,.1),1.0,.3,10)
    cam=photo((-.150,-1.25,-.115),(-.150,0,-.115),58)
    json.dump(dict(pv=pts(cam,[(0,.05,.09)])[0],ce=pts(cam,[(0,.006,cz)])[0],r=pts(cam,[(.112,.006,cz)])[0],le=pts(cam,[(0,.05,-.285)])[0]),open(O+'horloge.json','w'))
    if V=='b':
        for o in s.collection.objects:
            if o.type in('MESH','FONT') and o not in P:o.visible_camera=False
        s.render.film_transparent=True
    else:
        for o in P:o.hide_render=True
    rendre(O+f'horloge{V}.png')

def hp():
    s=neuf(W,H,SP,.1);monde('venice_sunset_1k.hdr',.05)
    def tv(nom,pf,m,loc=(0,.04,0)):o=tour(nom,pf,m,220);o.rotation_euler=(math.pi/2,0,0);o.location=loc;return o
    tv('b',[(.197,.0),(2.4,0)],bois((.050,.020,.009),(.13,.055,.022),(.23,.105,.045),v=(1,9,9)));noi=Mat('noir',Roughness=.9);noi.b.inputs['Base Color'].default_value=(.004,.004,.004,1);boite('dos',(1,.01,1),(0,.2,0),noi.m,0)
    al=Mat('alu',Metallic=1.,Roughness=.35);al.b.inputs['Base Color'].default_value=(.10,.10,.105,1);n=al.bruit(700,3);al.met(al.plage(n,.3,.7,.30,.46),'Roughness');al.bosse(n,.12,.0004)
    ca=Mat('caout',Roughness=.42);ca.b.inputs['Base Color'].default_value=(.012,.012,.013,1);n=ca.bruit(500,3);ca.met(ca.plage(n,.3,.7,.34,.5),'Roughness')
    pa=Mat('papier',Roughness=.8);ge=pa.N('TexNoise',i_Scale=420,i_Detail=5);pa.l.new(pa.ech(),ge.inputs['Vector']);b2=pa.bruit(40,5);pa.met(pa.teinte(pa.math('ADD',pa.math('MULTIPLY',ge.outputs[0],.6),pa.math('MULTIPLY',b2,.4)),(.35,(.010,.010,.011)),(.65,(.040,.038,.036))),'Base Color');pa.bosse(ge.outputs[0],.55,.0012)
    tv('cadre',[(.196,.0),(.196,.012),(.200,.0155),(.222,.0155),(.2265,.012),(.2275,0)],al.m);tv('fond',[(.196,.012),(.194,.006)],al.m)
    tv('susp',[(.197,.0135)]+[(.1735+.022*math.cos(math.pi*i/20)+.0,.0125+.0175*math.sin(math.pi*i/20)) for i in range(21)]+[(.150,.010)],ca.m)
    tv('cone',spl([(.152,.0105),(.13,.0010),(.10,-.018),(.075,-.037),(.056,-.054)]),pa.m)
    tv('cap',[(.0001,-.020)]+[(.060*math.sin(i/16*1.25)/math.sin(1.25),-.054+.034*(math.cos(i/16*1.25)-math.cos(1.25))/(1-math.cos(1.25))) for i in range(1,17)],pa.m)
    for i in range(8):
        a=math.pi/8+i*math.pi/4;x,z=.2115*math.cos(a),.2115*math.sin(a);tv('vis',[(.0001,.0035),(.0022,.0035),(.0026,.0052),(.0052,.005),(.0062,.0035),(.0064,0)],al.m,(x,.0245,z))
    lampe((-.9,-.65,.75),(0,0,0),.5,.9,17,(1,.90,.78));lampe((.95,-.40,.35),(0,0,0),.10,1.1,9,(.65,.80,1));lampe((.1,-.5,-1.0),(0,0,0),1.2,.12,3.5,(1,.75,.5))
    cam=photo((-.118,-1.18,0),(-.118,0,0),58);json.dump(dict(c=pts(cam,[(0,.03,0)])[0],r=pts(cam,[(.152,.03,0)])[0]),open(O+'hp.json','w'));rendre(O+'hp.png')

def cuivre():
    s=neuf(W,H,SP,.0,'AgX - Base Contrast');monde('venice_sunset_1k.hdr' if 0 else 'san_giuseppe_bridge_2k.hdr',.8)
    N={'':((.80,.27,.10),(.93,.42,.20),.30,.46),'b':((.060,.024,.014),(.155,.062,.034),.38,.6),'v':((.060,.185,.145),(.185,.36,.295),.6,.85)}
    c0,c1,r0,r1=N.get(V,N['']);m=Mat('cu',Metallic=0. if V=='v' else (.75 if V=='b' else 1.));g=m.bruit(5,7,.65,(3,1,1),.5);f=m.bruit(90,5,.6);k=m.math('ADD',m.math('MULTIPLY',g,.65),m.math('MULTIPLY',f,.35));m.met(m.teinte(k,(.36,c0),(.64,c1)),'Base Color');m.met(m.plage(k,.35,.65,r0,r1),'Roughness');big=m.bruit(7,2,.5,(1.6,1,1));m.bosse(f,.10,.0006,None);bp=m.bosse(big,.35,.006)
    pas=.42;D=5.2;piv=[]
    a=math.radians(38);R=Matrix.Rotation(a,4,'X')
    for i in range(-14,15):
        x=i*pas+random.uniform(-.004,.004);yy=0
        for j in range(5):
            l=1.25;o=boite('f',(pas-.004,l,.004),(x,yy+l/2-.6,random.uniform(0,.003)-j*.0),m.m,.0015,(random.uniform(-.002,.002),random.uniform(-.004,.004),0),2);piv.append(o);yy+=l-.02
        o=boite('j',(.016,5.6,.040),(x+pas/2,2.2,.020),m.m,.005,(0,random.uniform(-.05,.05),0));piv.append(o)
        for j in range(5):
            piv.append(boite('ag',(pas-.02,.030,.006),(x,.62+j*1.23,.004),m.m,.002))
    bpy.context.view_layer.update()
    for o in piv:o.matrix_world=R@o.matrix_world
    su=lampe((-3.5,-3,6),(0,1.6,1.4),.5,.5,0);sd=bpy.data.lights.new('so','SUN');sd.energy=3.1;sd.angle=.012;sd.color=(1,.90,.76);so=pose('so',sd,(-4,-2,3.2));vise(so,(0,1.5,1.2))
    cam=photo((-1.9,-1.55,1.35),(.55,1.75,1.55),34);s.render.film_transparent=True;rendre(O+f'cuivre{V}.png')
    if V=='':
        s.view_settings.view_transform='Standard';s.view_settings.look='None';s.cycles.samples=24;s.cycles.use_denoising=False;s.cycles.max_bounces=0;s.view_settings.exposure=0
        q=Mat('mq');q1=q.bruit(2.2,7,.62,(2.6,.55,1),.8);q2=q.bruit(14,6,.7,(3,.35,1));z=q.math('ADD',q.math('MULTIPLY',q1,.62),q.math('MULTIPLY',q2,.38));e=q.N('Emission');q.l.new(q.plage(z,.28,.72,.12,1.),e.inputs[0]);q.l.new(e.outputs[0],q.n['Material Output'].inputs[0])
        for o in piv:o.data.materials.clear();o.data.materials.append(q.m)
        s.world.node_tree.nodes['Background'].inputs[1].default_value=0;so.hide_render=True;rendre(O+'cuivre_m.png')

def terrazzo():
    s=neuf(W,H,SP,.35,'AgX - Medium High Contrast');monde(None,.05,(.7,.8,1));p=V!='u'
    m=Mat('ter');co=m.ech();v=m.N('TexVoronoi',feature='F1',i_Scale=30);dn=m.N('TexNoise',i_Scale=70);m.l.new(co,dn.inputs['Vector']);mx=m.N('MixRGB');mx.inputs[0].default_value=.012;m.l.new(co,mx.inputs[1]);m.l.new(dn.outputs['Color'],mx.inputs[2]);m.l.new(mx.outputs[0],v.inputs['Vector'])
    v2=m.N('TexVoronoi',feature='F1',i_Scale=82);m.l.new(mx.outputs[0],v2.inputs['Vector'])
    def grains(vo,seuil,larg):
        sp=m.N('SeparateColor');m.l.new(vo.outputs['Color'],sp.inputs[0]);t=m.math('ADD',m.math('MULTIPLY',sp.outputs[1],larg),seuil-larg);k=m.math('LESS_THAN',vo.outputs['Distance'],t);cc=m.teinte(sp.outputs[0],(0,(.055,.045,.040)),(.24,(.30,.085,.055)),(.42,(.36,.27,.18)),(.62,(.60,.55,.46)),(.82,(.12,.17,.14)),(1,(.72,.69,.62)));m.n[-1].color_ramp.interpolation='CONSTANT';return k,cc
    k1,c1=grains(v,.52,.34);k2,c2=grains(v2,.44,.34);nb=m.bruit(6,5)
    base=m.teinte(nb,(.35,(.50,.45,.36)),(.65,(.60,.55,.45)));a=m.N('MixRGB');m.l.new(k2,a.inputs[0]);m.l.new(base,a.inputs[1]);m.l.new(c2,a.inputs[2]);b=m.N('MixRGB');m.l.new(k1,b.inputs[0]);m.l.new(a.outputs[0],b.inputs[1]);m.l.new(c1,b.inputs[2])
    gr=m.bruit(1.6,8,.68,(1,.55,1),.6)
    if p:m.met(b.outputs[0],'Base Color');m.met(m.plage(gr,.3,.7,.045,.10),'Roughness');bp=m.bruit(5,2);m.bosse(bp,.012,.002)
    else:
        d=m.N('MixRGB');m.l.new(m.plage(gr,.36,.66,.50,.86),d.inputs[0]);m.l.new(b.outputs[0],d.inputs[1]);d.inputs[2].default_value=(.155,.125,.090,1);m.met(d.outputs[0],'Base Color');m.met(m.plage(gr,.3,.7,.55,.8),'Roughness');fi=m.bruit(900,3);m.bosse(fi,.2,.0006)
    boite('sol',(3.4,14,.05),(0,5.6,-.025),m.m,0)
    lt=Mat('lt',Metallic=1.,Roughness=.25 if p else .6);lt.b.inputs['Base Color'].default_value=(.62,.42,.20,1) if p else (.16,.12,.08,1)
    for i in range(-1,2):boite('l',(.005,14,.002),(i*.95,5.6,.0003),lt.m,0)
    for j in range(13):boite('l',(3.4,.005,.002),(0,-1+j*.95,.0003),lt.m,0)
    mu=Mat('mur',Roughness=.6);mn=mu.bruit(3,5);mu.met(mu.teinte(mn,(.3,(.50,.53,.46)),(.7,(.58,.60,.53))),'Base Color');mb=Mat('bas',Roughness=.22);mb.met(mb.teinte(mb.bruit(4,4),(.3,(.055,.095,.080)),(.7,(.075,.120,.100))),'Base Color');bl=Mat('blanc',Roughness=.5);bl.b.inputs['Base Color'].default_value=(.68,.67,.62,1);po=bois((.05,.020,.009),(.13,.052,.022),(.22,.10,.042),v=(9,9,1))
    for c in(-1,1):
        boite('mb',(.1,14,1.15),(c*1.75,5.6,.575),mb.m,0);boite('mh',(.1,14,2.2),(c*1.75,5.6,2.25),mu.m,0);boite('mo',(.13,14,.05),(c*1.75,5.6,1.17),bl.m,.01);boite('pl',(.125,14,.16),(c*1.75,5.6,.08),mb.m,.01)
        for j in range(4):
            y=1.7+j*3+(1.3 if c>0 else 0)
            for e in(-.52,.52):boite('ca',(.15,.09,2.25),(c*1.74,y+e,1.125),bl.m,.008)
            boite('ca',(.15,1.13,.09),(c*1.74,y,2.28),bl.m,.008);boite('po',(.12,.95,2.2),(c*1.735,y,1.1),po,.006);boite('vi',(.13,.55,.75),(c*1.735,y,1.62),emi((1,.86,.66),2.2),.004);boite('pn',(.128,.55,.6),(c*1.735,y,.55),po,.03)
    boite('pf',(3.6,14,.05),(0,5.6,3.35),bl.m,0)
    # fenetre du fond
    for x in(-1.35,1.35):boite('ff',(.9,.1,3.4),(x,12.6,1.7),mu.m,0)
    boite('ff',(1.9,.1,.8),(0,12.6,.4),mb.m,0);boite('ff',(1.9,.1,.5),(0,12.6,3.2),mu.m,0);boite('ciel',(2.2,.02,2.4),(0,12.75,1.9),emi((.86,.94,1),7),0)
    for x in(-.9,-.3,.3,.9):boite('me',(.05,.08,2.2),(x,12.6,1.9),bl.m,.006)
    for z in(.82,1.5,2.2,2.94):boite('me',(1.9,.08,.05),(0,12.6,z),bl.m,.006)
    for j in range(4):
        y=1.0+j*3.2;boite('gl',(.36,.36,.10),(0,y,3.2),emi((1,.90,.74),5),.05);lampe((0,y,3.1),(0,y,0),.5,.5,30,(1,.90,.76))
    lampe((0,12.4,1.9),(0,4,0),1.7,2,150,(.86,.94,1))
    cam=photo((-.35,-1.15,1.18),(-.16,4.2,.38),30);rendre(O+f'terrazzo{V}.png')

def verre():
    n=int(os.environ.get('N','14'));s=neuf(W,round(W*1.15),SP,.1);s.cycles.max_bounces=24;s.cycles.transmission_bounces=24
    def courbe(nk,R,h,zc,haut,n=90):
        P=[]
        for i in range(n+1):
            u=i/n;zb=zc-h
            z=haut-(haut-zc)*(u/.55) if u<.55 else zc-h*math.sin((u-.55)/.45*math.pi/2)
            q=1-((z-zc)/h)**2;e=R*math.sqrt(q) if q>0 else -.02
            if u<.55:k=.016;d=max(0,1-abs(e-nk)/k);r=max(e,nk)+d*d*k*.25
            else:r=max(.0001,e)
            P.append((r,z))
        return P
    def profil(t):
        R=.030+.056*t;h=.036+.066*t;ep=.0165*(1-t)**1.5+.0034;zc=-.030-h*.80
        return courbe(.0165-.003*t,R,h,zc,.056),courbe(.0085-.0012*(1-t),max(.005,R-ep),max(.006,h-ep*1.05),zc+ep*.12,.056)
    ver=bpy.data.materials.new('v');ver.use_nodes=True;nn,ll=ver.node_tree.nodes,ver.node_tree.links;b=nn['Principled BSDF'];b.inputs['Transmission Weight'].default_value=1;b.inputs['IOR'].default_value=1.5;b.inputs['Roughness'].default_value=0;b.inputs['Base Color'].default_value=(1,1,1,1)
    va=nn.new('ShaderNodeVolumeAbsorption');va.inputs[0].default_value=(.35,.35,.35,1);va.inputs[1].default_value=70.
    if V=='g':ll.new(va.outputs[0],nn['Material Output'].inputs['Volume'])
    ac=Mat('ac',Metallic=1.,Roughness=.3);ac.b.inputs['Base Color'].default_value=(.30,.28,.27,1);nz=ac.bruit(200,4,.6,(1,1,.1));ac.met(ac.plage(nz,.3,.7,.2,.42),'Roughness')
    monde(None,.018,(.8,.6,.5));boite('fd',(3,.02,3),(0,1.1,0),emi((.030,.016,.011)),0)
    lampe((-.42,.42,.02),(0,0,-.08),.10,.75,9,(1,1,1),True);lampe((.46,.36,.0),(0,0,-.08),.045,.8,8,(1,1,1),True);lampe((-.5,-.5,.35),(0,0,-.05),.16,.40,3,(1,1,1));lampe((0,.0,.8),(0,0,0),.5,.2,3)
    gl=bpy.data.materials.new('g');gl.use_nodes=True;gn,gk=gl.node_tree.nodes,gl.node_tree.links;gn.clear();tx=gn.new('ShaderNodeTexCoord');mp=gn.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(1.5,1,1.25);gd=gn.new('ShaderNodeTexGradient');gd.gradient_type='SPHERICAL';em=gn.new('ShaderNodeEmission');em.inputs[0].default_value=(1,.93,.88,1);mu=gn.new('ShaderNodeMath');mu.operation='MULTIPLY_ADD';mu.inputs[1].default_value=.42;mu.inputs[2].default_value=.016;gk.new(tx.outputs['Object'],mp.inputs[0]);gk.new(mp.outputs[0],gd.inputs[0]);gk.new(gd.outputs[1],mu.inputs[0]);gk.new(mu.outputs[0],em.inputs[1]);ou=gn.new('ShaderNodeOutputMaterial');gk.new(em.outputs[0],ou.inputs[0]);boite('lueur',(3,.01,3),(0,.9,-.10),gl,0)
    cam=photo((0,-.92,-.015),(0,0,-.086),78)
    can=tour('canne',[(.0055,.7),(.0095,.7),(.0095,.058),(.0112,.054),(.0112,.044),(.0055,.044)],ac.m,96)
    for i in range(n):
        f=O+f'verre{V}_{i:02d}.png'
        if os.path.exists(f):continue
        t=i/(n-1);ex,ii=profil(t);o=tour('v',ex+ii[::-1]+[ex[0]] if 0 else ii[::-1]+ex,ver,144);rendre(f);bpy.data.objects.remove(o)
globals()[SC]()
