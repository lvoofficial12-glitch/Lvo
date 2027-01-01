import sys;sys.path.insert(0,'/home/claude/lvo/outils/blender')
from base3d import *
import base3d
W=int(sys.argv[1]);SP=int(sys.argv[2]);V=sys.argv[3]
s=neuf(W,round(W*.75),SP,.25);s.render.film_transparent=True
monde('studio_small_09_1k.hdr' if __import__('os').path.exists(HD+'studio_small_09_1k.hdr') else __import__('os').listdir(HD)[0],.22)
ac=Mat('acier',Metallic=1.,Roughness=.28);ac.b.inputs['Base Color'].default_value=(.50,.49,.47,1)
n=ac.bruit(7,6,.65);q=ac.bruit(60,4,.6,(1,1,.15));ac.met(ac.plage(n,.35,.65,.20,.44),'Roughness');ac.bosse(q,.10,.003);ac.met(ac.teinte(n,(.3,(.60,.585,.56)),(.62,(.42,.40,.37)),(.8,(.23,.18,.14))),'Base Color')
ni=Mat('nickel',Metallic=1.,Roughness=.32);k=ni.bruit(9,6,.7);ni.met(ni.teinte(k,(.32,(.50,.47,.43)),(.6,(.32,.27,.22)),(.78,(.14,.11,.09))),'Base Color');ni.met(ni.plage(k,.3,.7,.24,.5),'Roughness');ni.bosse(ni.bruit(45,5,.65),.18,.004)
po=Mat('porcelaine',Roughness=.22);z=po.bruit(1.6,3,.5,(1,1,1.6));po.met(po.teinte(z,(.30,(.82,.80,.765)),(.60,(.78,.745,.69)),(.80,(.66,.58,.47))),'Base Color');po.b.inputs['Coat Weight'].default_value=.6;po.b.inputs['Coat Roughness'].default_value=.08;po.b.inputs['Subsurface Weight'].default_value=.12;po.b.inputs['Subsurface Radius'].default_value=(.1,.07,.04)
# culot filete (unite = cm d'image)
def filet(r0,z0,z1,pas,pro):
    N=160;M=int((z1-z0)/pas*14);vs=[];fs=[]
    for i in range(M+1):
        for j in range(N):
            a=2*math.pi*j/N;z=z0+(z1-z0)*i/M;t=((z-z0)/pas-j/N)%1;h=1-abs(t*2-1);h=min(1,max(0,(h-.12)/.72));e=min(1,(z1-z)/(pas*1.3));r=r0-pro*(1-h*e);vs.append((r*math.cos(a),r*math.sin(a),z))
    for i in range(M):
        for j in range(N): fs.append((i*N+j,i*N+(j+1)%N,(i+1)*N+(j+1)%N,(i+1)*N+j))
    m=bpy.data.meshes.new('f');m.from_pydata(vs,[],fs);m.polygons.foreach_set('use_smooth',[True]*len(fs));m.materials.append(ac.m);return pose('f',m)
B=[]
B.append(filet(1.,-4.2,-.02,.30,.115))
def T(n,pf,m,lz=3):
    r=tour(n,pf,m,160,lz);return r if hasattr(r,'location') else pose(n,r)
T('levre',[(.885,-.06),(.895,-.02),(.90,.02),(.89,.05),(.86,.065),(.73,.065),(.70,.05),(.69,.02),(.685,-1.6)],ac.m)
T('nez',[(.0,.52),(.235,.52),(.275,.505),(.295,.47),(.31,.40),(.36,.0),(.44,-.6),(.50,-1.5)],po.m)
T('electrode',[(0,.86),(.14,.86),(.157,.852),(.163,.835),(.163,.40)],ni.m)
T('puce',[(0,.915),(.045,.915),(.060,.911),(.068,.902),(.070,.89),(.070,.84)],Mat('iridium',Metallic=1.,Roughness=.16).m)
# languette
P=spl([(-.79,.02),(-.79,.42),(-.785,.80),(-.74,1.08),(-.62,1.215),(-.42,1.245),(-.10,1.245),(.20,1.243)],14)
vs=[];fs=[];hw=.215;ep=.095
for i,(x,zz) in enumerate(P):
    a=P[max(0,i-1)];b=P[min(len(P)-1,i+1)];dx,dz=b[0]-a[0],b[1]-a[1];l=math.hypot(dx,dz);nx,nz=-dz/l,dx/l
    for (u,v) in((-hw,-ep),(hw,-ep),(hw,ep),(-hw,ep)): vs.append((x+nx*v,u,zz+nz*v))
for i in range(len(P)-1):
    for j in range(4): fs.append((i*4+j,i*4+(j+1)%4,(i+1)*4+(j+1)%4,(i+1)*4+j))
fs+= [(3,2,1,0),tuple((len(P)-1)*4+j for j in range(4))]
m=bpy.data.meshes.new('l');m.from_pydata(vs,[],fs);m.polygons.foreach_set('use_smooth',[True]*len(fs));m.materials.append(ni.m);L=pose('languette',m);bv=L.modifiers.new('b','BEVEL');bv.width=.028;bv.segments=4;bv.limit_method='ANGLE';L.modifiers.new('n','WEIGHTED_NORMAL')
lampe((-5,-4,5),(0,0,.5),1.6,6,520,(1,.93,.84));lampe((5.5,-2.5,2.5),(0,0,.4),1.1,6,430,(.72,.86,1));lampe((0,5,6),(0,0,.5),6,1.2,420,(1,.96,.9));lampe((0,-7,-3),(0,0,-.5),7,1,60,(1,.8,.6))
photo((1.5,-9.2,2.0),(0,0,.30),105,2.2,(0,-.25,.95))
if V=='corps': L.hide_render=True
if V=='lang':
    for o in s.collection.objects:
        if o.type=='MESH' and o is not L:o.hide_render=True
s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGBA'
rendre(f'/home/claude/w25/bo/{V}.png')
