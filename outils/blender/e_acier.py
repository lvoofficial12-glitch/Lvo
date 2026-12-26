from base3d import *
s=neuf(480,360,48,.1); monde('venice_sunset_1k.hdr',.35)
a=Mat('acier',Metallic=1.,Base_Color=(.56,.55,.53,1),Roughness=.28,Anisotropic=.65); t=a.N('Tangent',direction_type='RADIAL',axis='Z'); a.l.new(t.outputs[0],a.b.inputs['Tangent']); a.met(a.plage(a.bruit(3,6),.3,.7,.17,.36),'Roughness'); a.bosse(a.bruit(6,3,.6,(1,1,40)),.05,.01)
fo=Mat('fonte',Metallic=.55,Base_Color=(.022,.021,.020,1),Roughness=.55); nb=fo.bosse(fo.bruit(26,3,.6),.55,.022); fo.bosse(fo.bruit(90,2),.25,.006,nb); fo.met(fo.plage(fo.bruit(2.4,6),.3,.7,.34,.62),'Roughness')
def ecrou(R,h,ri,mat,loc,rot):
    import bmesh; m=bpy.data.meshes.new('e'); b=bmesh.new(); n=96; L=[]
    for z,ch in((-h/2,1),(-h/2+.09,0),(h/2-.09,0),(h/2,1)):
        ro=[]
        for j in range(n):
            th=2*math.pi*j/n; k=math.pi/3; hexr=R*math.cos(k/2)/math.cos((th%k)-k/2); q=min(hexr,R*.93) if ch else min(hexr,R*.995); ro.append(b.verts.new((q*math.cos(th),q*math.sin(th),z)))
        L.append(ro)
    H=[]; T=9; S=60
    for i in range(S+1):
        ro=[]
        for j in range(n): z=h/2-h*i/S; ph=(i/S*T+j/n)%1; rr=ri+.055*abs(2*ph-1)+(.09*(1-min(i,S-i)/4) if min(i,S-i)<4 else 0); ro.append(b.verts.new((rr*math.cos(2*math.pi*j/n),rr*math.sin(2*math.pi*j/n),z)))
        H.append(ro)
    A=L+H
    for x,y in zip(A,A[1:]+[L[0]]):
        for j in range(n): b.faces.new((x[j],x[(j+1)%n],y[(j+1)%n],y[j]))
    bmesh.ops.recalc_face_normals(b,faces=b.faces); b.to_mesh(m); b.free(); m.polygons.foreach_set('use_smooth',[True]*len(m.polygons)); m.materials.append(mat); o=pose('ecrou',m,loc,rot); bpy.context.view_layer.objects.active=o; o.select_set(True)
    try: bpy.ops.object.shade_auto_smooth(angle=math.radians(28))
    except Exception as e: print('lissage',e)
    return o
ecrou(1.3,1.05,.68,a.m,(0,0,.53),(0,0,.25)); ecrou(1.3,1.05,.68,a.m,(-1.95,1.7,1.13),(math.pi/2-.02,.0,.9)); ecrou(1.3,1.05,.68,fo.m,(2.5,1.9,.53),(0,0,.8))
e=Mat('etabli',Roughness=.6); x=e.bruit(1.2,7,.6,(1,9,9)); e.met(e.teinte(x,(.3,(.030,.014,.007)),(.55,(.10,.050,.023)),(.75,(.19,.105,.052))),'Base Color'); nb=e.bosse(x,.35,.05); e.bosse(e.bruit(8,4,.6,(1,14,14)),.25,.015,nb); e.met(e.plage(e.bruit(2,5),.3,.7,.38,.7),'Roughness'); bpy.ops.mesh.primitive_plane_add(size=50); bpy.context.object.data.materials.append(e.m)
lampe((-5.5,2.5,4.5),(0,0,.5),1.8,3.4,900,(1,.92,.82)); lampe((5,-3,3.2),(0,0,.5),.5,4,130,(.70,.84,1)); lampe((.5,7,3),(0,0,.5),6,.8,260)
photo((1.6,-10.5,5.4),(.15,.55,.55),85,.55,(0,-.9,.7)); rendre('/tmp/e_acier.png')
