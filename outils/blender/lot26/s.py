# LVO lot 26 : python3 s.py scene largeur spp [variante] (glace, coffre, etampe, orgue, theiere)
import sys,os,random,math,json
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))+'/..')
from base3d import *
import bmesh
from bpy_extras.object_utils import world_to_camera_view as w2c
A=sys.argv;SC=A[1];W=int(A[2]);SP=int(A[3]);V=A[4] if len(A)>4 else '';H=round(W*.625);O='/home/claude/r3d/o26/' if W>900 else '/home/claude/r3d/o26/p_'
random.seed(7)
def boite(n,s,loc,m,b=.004,rot=(0,0,0),seg=4):
    me=bpy.data.meshes.new(n);bm=bmesh.new();bmesh.ops.create_cube(bm,size=1);bmesh.ops.scale(bm,vec=s,verts=bm.verts)
    if b:bmesh.ops.bevel(bm,geom=bm.edges[:],offset=b,segments=seg,profile=.6,affect='EDGES')
    bm.to_mesh(me);bm.free();me.polygons.foreach_set('use_smooth',[True]*len(me.polygons));me.materials.append(m);o=pose(n,me,loc,rot);o.modifiers.new('n','WEIGHTED_NORMAL');return o
def pts(cam,L):
    bpy.context.view_layer.update();return [[round(q,5) for q in w2c(bpy.context.scene,cam,Vector(p))[:2]] for p in L]
def simple(n,c,**k):
    m=Mat(n,**k);m.b.inputs['Base Color'].default_value=(*c,1);return m
def bois(a,b,c,sc=1.,v=(9,1,9),r=(.3,.48)):
    m=Mat('bois');x=m.bruit(3*sc,8,.62,v,1.2);y=m.bruit(26*sc,6,.7,(v[0]*2.2,v[1]*.6,v[2]*2.2));k=m.math('ADD',m.math('MULTIPLY',x,.72),m.math('MULTIPLY',y,.28));m.met(m.teinte(k,(.34,a),(.5,b),(.66,c)),'Base Color');m.met(m.plage(y,.3,.7,*r),'Roughness');m.bosse(y,.10,.0012);m.b.inputs['Coat Weight'].default_value=.4;m.b.inputs['Coat Roughness'].default_value=.12;return m.m
def front(nom,pf,m,loc,n=200):o=tour(nom,pf,m,n);o.rotation_euler=(math.pi/2,0,0);o.location=loc;return o

def glace():
    s=neuf(W,H,SP,.25);s.cycles.max_bounces=18;s.cycles.transmission_bounces=18;monde('blouberg_sunrise_2_1k.hdr',.45)
    fond=V=='f'
    t=simple('sol',(.010,.022,.034),Roughness=.10);k=t.bruit(5,5);t.met(t.plage(k,.3,.7,.05,.22),'Roughness');boite('sol',(8,8,.02),(0,0,-.011),t.m,0)
    g=Mat('glace',Roughness=.03 if not fond else .0,IOR=1.31);g.b.inputs['Transmission Weight'].default_value=1;g.b.inputs['Base Color'].default_value=(.93,.975,1,1)
    n=g.bruit(38,4,.55);g.bosse(n,.10 if not fond else .05,.0012)
    bu=simple('bulle',(1,1,1),Roughness=0,IOR=.76);bu.b.inputs['Transmission Weight'].default_value=1
    bl=simple('coeur',(.9,.95,1),Roughness=.6);bl.b.inputs['Alpha'].default_value=.0
    P=[];c=.036
    random.seed(11)
    def cube(x,y,z,rot,sz):
        me=bpy.data.meshes.new('c');bm=bmesh.new();bmesh.ops.create_cube(bm,size=1);bmesh.ops.subdivide_edges(bm,edges=bm.edges[:],cuts=9,use_grid_fill=True)
        ro=.55 if fond else .16
        for v in bm.verts:
            p=v.co*2;q=p.normalized()*1.12;e=max(abs(p.x),abs(p.y),abs(p.z));
            pw=5.0 if not fond else 2.7;r=(abs(p.x)**pw+abs(p.y)**pw+abs(p.z)**pw)**(1/pw);v.co=p/r*.5*(1+.012*math.sin(p.x*7+x*90)+.012*math.sin(p.y*6+y*70+p.z*5))
        sc=sz*(.80 if fond else 1);bmesh.ops.scale(bm,vec=(sc,sc*random.uniform(.94,1),sc*random.uniform(.88,1)),verts=bm.verts);bm.to_mesh(me);bm.free();me.polygons.foreach_set('use_smooth',[True]*len(me.polygons));me.materials.append(g.m);o=pose('c',me,(x,y,z*(.80 if fond else 1)),rot);sb=o.modifiers.new('s','SUBSURF');sb.levels=sb.render_levels=1
        st=random.getstate()
        for i in range(0 if fond else 13):
            r=random.uniform(.0004,.0014);u=[random.gauss(0,.13)*sz for _ in range(3)];bpy.ops.mesh.primitive_uv_sphere_add(segments=12,ring_count=8,radius=r,location=(x+u[0],y+u[1],z+u[2]));b=bpy.context.object;b.scale=(1,1,random.uniform(1,3.2));b.data.materials.append(bu.m);b.data.polygons.foreach_set('use_smooth',[True]*len(b.data.polygons))
        random.setstate(st)
    L=[]
    for lay,(nx,ny) in enumerate(((7,4),(5,3),(3,2))):
        for i in range(nx):
            for j in range(ny):
                if random.random()<(.10 if lay==0 else .22):continue
                x=(i-(nx-1)/2)*.0405+random.uniform(-.005,.005)+.035;y=(j-(ny-1)/2)*.041+random.uniform(-.005,.005);z=.0175+lay*.0335;cube(x,y,z,(random.uniform(-.16,.16)*(lay>0),random.uniform(-.16,.16)*(lay>0),random.uniform(-.7,.7)),c)
    for x,y in((-.155,-.05),(-.115,-.105),(.19,-.095)):cube(x,y,.0175,(0,0,random.random()*2),c)
    if fond:
        ea=simple('eau',(.95,.98,1),Roughness=.0,IOR=1.33);ea.b.inputs['Transmission Weight'].default_value=1
        me=bpy.data.meshes.new('e');N=150;vs=[(0,0,.0026)];fs=[]
        for a in range(N):
            an=a*2*math.pi/N;r=1+.10*math.sin(3*an+1)+.07*math.sin(5*an)+.04*math.sin(9*an+2)
            for q,zz in((.94,.0026),(.98,.0020),(1,.0)):vs.append((.03+.185*r*q*math.cos(an),-.01+.125*r*q*math.sin(an),zz))
        for a in range(N):
            i=1+a*3;j=1+(a+1)%N*3;fs+=[(0,i,j),(i,i+1,j+1,j),(i+1,i+2,j+2,j+1)]
        me.from_pydata(vs,[],fs);me.polygons.foreach_set('use_smooth',[True]*len(fs));me.materials.append(ea.m);pose('e',me)
    lampe((-.35,.55,.35),(0,0,.03),.7,.4,11,(.80,.92,1));lampe((.55,.25,.25),(0,0,.03),.12,.5,5,(1,.80,.58));lampe((0,-.5,.7),(0,0,0),.5,.3,3.5)
    photo((-.03,-.47,.185),(-.022,0,.030),58,7.,(.03,-.05,.03));rendre(O+f'glace{V}.png')

def coffre():
    s=neuf(W,H,SP,.1);monde('venice_sunset_1k.hdr',.16)
    p=Mat('peint',Roughness=.38);n=p.bruit(420,3,.6);b=p.bruit(6,5);p.met(p.teinte(b,(.3,(.012,.020,.017)),(.7,(.022,.036,.030))),'Base Color');p.met(p.plage(b,.3,.7,.24,.40),'Roughness');p.bosse(n,.16,.0006);p.b.inputs['Coat Weight'].default_value=.5;p.b.inputs['Coat Roughness'].default_value=.15
    ac=simple('acier',(.58,.57,.55),Metallic=1.,Roughness=.2);n=ac.bruit(260,4,.6,(1,.04,1));ac.met(ac.plage(n,.3,.7,.14,.28),'Roughness')
    la=simple('laiton',(.78,.52,.24),Metallic=1.,Roughness=.2);n=la.bruit(200,4);la.met(la.plage(n,.3,.7,.13,.28),'Roughness')
    no=simple('noir',(.006,.006,.007),Roughness=.28)
    boite('porte',(1.9,.10,1.5),(0,.05,0),p.m,.012);boite('cadre',(1.62,.02,1.22),(0,-.005,0),p.m,.008);boite('pan',(1.50,.02,1.10),(0,-.014,0),p.m,.01)
    for x in(-.70,.70):
        for z in(-.50,-.25,0,.25,.50):front('r',[(.0001,.012),(.010,.0115),(.016,.008),(.019,0)],ac.m,(x,-.024,z),40)
    # cadran
    cx,cz=.05,.055
    front('bague',[(.118,0),(.118,.016),(.124,.022),(.134,.022),(.142,.014),(.144,0)],la.m,(cx,-.024,cz))
    front('cad',[(.0001,.030),(.066,.030),(.074,.028),(.108,.0225),(.113,.019),(.113,0)],no.m,(cx,-.024,cz))
    pf=[(.0001,.066),(.030,.066),(.036,.063),(.039,.058),(.040,.030),(.046,.028)];o=front('bouton',pf,ac.m,(cx,-.024,cz))
    for v in o.data.vertices:
        r=math.hypot(v.co.x,v.co.y)
        if r>.036 and .034<v.co.z<.060:k=1+.035*math.cos(36*math.atan2(v.co.y,v.co.x));v.co.x*=k;v.co.y*=k
    # volant
    vx,vz=.355,.055;NV=len(s.collection.objects);front('pl',[(.0001,.02),(.05,.02),(.058,.014),(.06,0)],la.m,(vx,-.024,vz));front('moy',[(.0001,.085),(.022,.085),(.032,.078),(.036,.06),(.036,.01)],ac.m,(vx,-.024,vz))
    for k in range(3):
        a=math.radians(90+120*k);d=Vector((math.cos(a),0,math.sin(a)));o=tour('br',[(.0001,0),(.013,.002),(.012,.05),(.0095,.095),(.0115,.112),(.019,.122),(.021,.134),(.018,.145),(.009,.151),(.0001,.153)],ac.m,64);o.rotation_euler=d.to_track_quat('Z','Y').to_euler();o.location=Vector((vx,-.085,vz))+d*.02
    HV=list(s.collection.objects)[NV:]
    boite('plaque',(.34,.006,.075),(.05,-.026,-.185),la.m,.004)
    for x in(-.155,.155):front('v',[(.0001,.004),(.005,.003),(.006,0)],ac.m,(.05+x,-.029,-.185),24)
    lampe((-.9,-1.1,.9),(.1,0,0),.5,.9,26,(1,.88,.72));lampe((1.3,-.8,.3),(.3,0,0),.15,1.2,13,(.66,.80,1));lampe((.1,-1.6,1.3),(.1,0,.1),1.2,.25,12)
    cam=photo((-.02,-1.62,.01),(-.02,0,.01),64);json.dump(dict(c=pts(cam,[(cx,-.05,cz)])[0],r=pts(cam,[(cx+.110,-.048,cz)])[0],ri=pts(cam,[(cx+.046,-.054,cz)])[0],v=pts(cam,[(vx,-.085,vz)])[0],p=pts(cam,[(-.10,-.029,-.185),(.20,-.029,-.185)]),vr=pts(cam,[(vx+.153,-.085,vz)])[0]),open(O+'coffre.json','w'));
    for o in s.collection.objects:
        if o.type!='MESH':continue
        if V=='v' and o not in HV:o.visible_camera=False
        if V!='v' and o in HV:o.hide_render=True
    s.render.film_transparent=V=='v';cam.data.shift_x=.30 if V=='v' else 0;rendre(O+f'coffre{V}.png')

def etampe():
    s=neuf(W,H,SP,.2);monde('venice_sunset_1k.hdr',.25);s.render.film_transparent=True
    b=bois((.10,.030,.010),(.24,.085,.030),(.38,.16,.060),2.,(9,9,1));n=simple('noir',(.008,.008,.009),Roughness=.25);l=simple('lai',(.80,.55,.25),Metallic=1.,Roughness=.18);c=simple('caout',(.16,.012,.014),Roughness=.6)
    boite('base',(.120,.052,.016),(0,0,.0125),b,.004);boite('mousse',(.116,.048,.003),(0,0,.0035),c.m,.0005);boite('ca',(.114,.046,.002),(0,0,.001),c.m,.0003)
    tour('man',spl([(.0001,.0905),(.010,.090),(.0165,.083),(.0185,.074),(.0165,.063),(.0108,.052),(.0088,.044),(.0105,.036),(.0170,.029),(.0190,.0235),(.0185,.0205)],14),b,128);tour('ba',[(.0092,.0460),(.0118,.0458),(.0122,.0440),(.0118,.0422),(.0092,.0420)],l.m,96)
    me=bpy.data.meshes.new('p');me.from_pydata([(-3,-3,0),(3,-3,0),(3,3,0),(-3,3,0)],[],[(0,1,2,3)]);o=pose('sol',me);o.hide_render=True
    lampe((-.35,.20,.50),(0,0,0),.16,.25,4.5,(1,.93,.84));lampe((.5,.3,.3),(0,0,.03),.3,.3,2,(.75,.86,1))
    cam=photo((0,-.34,.44),(0,.004,.036),100);json.dump(dict(q=pts(cam,[(-.057,-.023,0),(.057,-.023,0),(.057,.023,0),(-.057,.023,0)])),open(O+'etampe.json','w'));rendre(O+f'etampe{V}.png')

def orgue():
    s=neuf(W,H,SP,.0);monde('venice_sunset_1k.hdr',.03 if V!='b' else .10)
    e=Mat('etain',Metallic=1.,Roughness=.24);n=e.bruit(7,6,.65,(1,1,.35));k=e.bruit(260,3,.6,(1,1,.03));e.met(e.teinte(n,(.3,(.42,.41,.39)),(.7,(.66,.65,.62))),'Base Color');e.met(e.plage(n,.3,.7,.14,.34),'Roughness');e.bosse(k,.05,.0005)
    no=simple('noir',(.004,.003,.003),Roughness=.9);b=bois((.020,.008,.003),(.060,.024,.010),(.12,.052,.020),1.,(1,9,9));d=simple('or',(.86,.58,.22),Metallic=1.,Roughness=.28)
    N=15;X=[]
    for i in range(N):
        u=abs(i-7);R=.040-.0018*u;h=1.05-.085*u+.02*(u%2);x=(i-7)*.0905;y=.035*(u/7)**2*-1;z0=.19+.012*(7-u)
        cut=z0+.052
        pf=[(.006,0),(.010,.01),(R*.96,z0-.012),(R,z0)]+[(R,z0+h*j/20) for j in range(1,21)]
        o=tour('t',pf,e.m,96)
        # bouche
        bm=bmesh.new();bm.from_mesh(o.data)
        bm.free();o.location=(x,y,0)
        L=R*1.12
        m=bpy.data.meshes.new('b');zs=(z0+.006,z0+.034);m.from_pydata([(-L*.55,0,zs[0]),(L*.55,0,zs[0]),(L*.55,0,zs[1]),(-L*.55,0,zs[1])],[],[(0,1,2,3)]);m.materials.append(no.m);q=pose('b',m,(x,y-R-.0006,0))
        # levres aplaties
        for a,bb,w0,w1 in((z0-.075,z0+.005,.12,.60),(z0+.035,z0+.150,.60,.02)):
            m=bpy.data.meshes.new('l');m.from_pydata([(-L*w0,0,a),(L*w0,0,a),(L*w1,0,bb),(-L*w1,0,bb)],[],[(0,1,2,3)]);m.materials.append(e.m);pose('l',m,(x,y-R-.0012,0),(0,0,0))
        X.append((x,y-R,z0+.02))
    boite('som',(1.7,.20,.05),(0,0,-.025),b,.006);boite('mou',(1.72,.03,.012),(0,-.10,.006),d.m,.004);boite('fond',(3,.02,3),(0,.30,1),no.m,0)
    for i,(h,t) in enumerate(((1.42,.05),(1.36,.02))):pass
    if V=='b':
        lampe((-.9,-1.3,1.2),(0,0,.5),.25,1.3,34,(1,.80,.55));lampe((1.1,-1.0,.8),(0,0,.5),.12,1.5,20,(1,.68,.38));lampe((0,-1.6,.5),(0,0,.4),1.4,.2,12,(1,.86,.66))
    else:lampe((-1.3,-.7,1.5),(0,0,.5),.3,1.,16,(.55,.70,1));lampe((1.4,-.3,1.0),(0,0,.5),.1,1.2,3.5,(.9,.6,.4))
    cam=photo((-.22,-1.55,.30),(-.10,0,.43),50);json.dump(pts(cam,X),open(O+'orgue.json','w'));rendre(O+f'orgue{V}.png')

def theiere():
    s=neuf(W,H,SP,.15);monde('venice_sunset_1k.hdr',.55)
    a=Mat('argent',Metallic=1.)
    if V=='t':
        n=a.bruit(9,7,.66);f=a.bruit(60,5,.6);k=a.math('ADD',a.math('MULTIPLY',n,.75),a.math('MULTIPLY',f,.25));a.met(a.teinte(k,(.34,(.020,.017,.016)),(.46,(.070,.052,.036)),(.56,(.17,.125,.070)),(.70,(.30,.25,.19))),'Base Color');a.met(a.plage(k,.3,.7,.62,.36),'Roughness');a.bosse(f,.06,.0006)
    else:
        a.b.inputs['Base Color'].default_value=(.93,.915,.885,1);f=a.bruit(140,3);a.met(a.plage(f,.3,.7,.025,.060),'Roughness')
    bo=simple('ebene',(.010,.006,.005),Roughness=.25);bo.b.inputs['Coat Weight'].default_value=.6
    def cann(o,k,z0,z1,n=24):
        for v in o.data.vertices:
            z=v.co.z
            if z0<z<z1:
                u=math.sin(math.pi*(z-z0)/(z1-z0))**.6;q=1-k*u*abs(math.sin(n/2*math.atan2(v.co.y,v.co.x)))**.7*-1-k*u;v.co.x*=q;v.co.y*=q
    c=tour('corps',spl([(.0001,.014),(.030,.014),(.036,.010),(.040,.003),(.043,.0),(.0435,.004),(.040,.010),(.034,.018),(.036,.026),(.060,.040),(.084,.066),(.091,.094),(.083,.122),(.062,.142),(.052,.150),(.053,.155),(.056,.158)],12),a.m,384);cann(c,.045,.034,.134)
    tour('couv',spl([(.056,.1585),(.054,.163),(.044,.172),(.026,.181),(.012,.186),(.008,.190),(.0001,.190)],10),a.m,256)
    tour('bout',spl([(.006,.188),(.005,.193),(.010,.199),(.0125,.206),(.010,.213),(.0001,.2165)],10),bo.m,96)
    def tube(P,R,m,n=40):
        cu=bpy.data.curves.new('t','CURVE');cu.dimensions='3D';cu.bevel_depth=1;cu.bevel_resolution=10;cu.use_fill_caps=True;sp=cu.splines.new('BEZIER');sp.bezier_points.add(len(P)-1);cu.resolution_u=24
        for b,p,r in zip(sp.bezier_points,P,R):b.co=p;b.radius=r;b.handle_left_type=b.handle_right_type='AUTO'
        cu.materials.append(m);return pose('t',cu)
    tube([(-.074,0,.060),(-.112,0,.078),(-.128,0,.118),(-.150,0,.152),(-.168,0,.160)],[.020,.0155,.0105,.0082,.0078],a.m)
    tube([(.070,0,.134),(.105,0,.158),(.146,0,.146),(.150,0,.105),(.118,0,.070),(.084,0,.062)],[.0055,.0062,.0072,.0070,.0060,.0050],bo.m)
    for p in((.066,0,.133),(.082,0,.062)):tube([p,(p[0]+.022,0,p[2]+(.014 if p[2]>.1 else .004))],[.0085,.0075],a.m)
    # plateau
    pl=tour('plat',spl([(.0001,-.006),(.19,-.006),(.222,-.004),(.240,.004),(.247,.0065),(.250,.005),(.249,.001)],8),a.m,256)
    nap=Mat('nappe',Roughness=.85);w=nap.bruit(4,4);wv=nap.N('TexWave',i_Scale=420);nap.met(nap.teinte(w,(.3,(.022,.030,.050)),(.7,(.036,.046,.075))),'Base Color');nap.bosse(nap.bruit(900,2),.3,.0008);boite('nap',(4,4,.01),(0,0,-.0125),nap.m,0)
    lampe((-.5,-.35,.55),(0,0,.1),.30,.5,9,(1,.94,.85));lampe((.6,-.2,.4),(0,0,.1),.10,.6,6,(.75,.86,1));lampe((0,.6,.6),(0,0,.1),.8,.2,6,(1,.85,.65))
    photo((-.13,-.80,.30),(-.105,0,.088),62,9,(0,-.08,.1));rendre(O+f'theiere{V}.png')
globals()[SC]()
