# rend le grand O de métal du hero (img/m/anneau-a.webp et -b.webp : deux éclairages qu'on fond l'un dans l'autre)
import sys, base64, io; sys.path.insert(0,'/home/claude/work')
from cap import *
from PIL import Image
PG='''<!DOCTYPE html><body style="margin:0"><script type="module">
import * as T from '/lvo-site/vendor/three.min.js';
const W=1500,H=1300,r=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});r.setSize(W,H);r.setClearAlpha(0);r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.05;
const rr=(x,y,w,h,q,S=T.Shape)=>{const s=new S();s.moveTo(x+q,y);s.lineTo(x+w-q,y);s.absarc(x+w-q,y+q,q,-Math.PI/2,0);s.lineTo(x+w,y+h-q);s.absarc(x+w-q,y+h-q,q,0,Math.PI/2);s.lineTo(x+q,y+h);s.absarc(x+q,y+h-q,q,Math.PI/2,Math.PI);s.lineTo(x,y+q);s.absarc(x+q,y+q,q,Math.PI,Math.PI*1.5);return s};
const o=rr(-23.2,-19.2,46.4,38.4,11.4);o.holes.push(rr(-19,-15,38,30,7.4,T.Path));
const g=new T.ExtrudeGeometry(o,{depth:5,bevelEnabled:true,bevelSize:2.1,bevelThickness:1.7,bevelSegments:22,curveSegments:64});g.translate(0,0,-2.5);
self.rend=(B)=>{const s=new T.Scene();s.background=new T.Color('#0a1a66');const X=B?-1:1;
for(const[c,i,x,y,z,w,h]of[['#ffffff',11,-9*X,6,6,2.2,12],['#7fe9ff',7,10*X,3,4,1.6,12],['#2f86ff',3.2,0,10,-3,22,5],['#17C3DC',7,3*X,-9,5,16,1.6],['#ffffff',5,2*X,8,8,10,.8],['#1668ff',1.25,4*X,3,14,12,6],['#19c8e6',1.5,B?-5:-2.5,-4,14,1.6,14]]){const m=new T.Mesh(new T.BoxGeometry(w,h,.2),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i)}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)}
const p=new T.PMREMGenerator(r),sc=new T.Scene();sc.environment=p.fromScene(s,.012).texture;
const m=new T.Mesh(g,new T.MeshPhysicalMaterial({color:'#a9bcff',metalness:1,roughness:.19,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.1}));m.rotation.set(.13,-.36,.03);sc.add(m);
const c=new T.PerspectiveCamera(26,W/H,.1,400);c.position.set(0,0,112);r.render(sc,c);return r.domElement.toDataURL()};self.ok=1</script>'''
open('/home/claude/lvo/lvo-site/_a.html','w').write(PG)
async def f():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A);g=await b.new_page();g.on('pageerror',lambda e:print(e));g.on('console',lambda e:print(e.text[:200]))
        await g.goto(f'http://127.0.0.1:{PORT}/lvo-site/_a.html');await g.wait_for_function('self.ok',timeout=30000)
        for n in(0,1):
            im=Image.open(io.BytesIO(base64.b64decode((await g.evaluate(f'rend({n})')).split(',')[1])));print(im.size,im.getbbox());im.save(f'/home/claude/lvo/lvo-site/img/m/anneau-{"ab"[n]}.webp',quality=90,method=6)
        await b.close()
asyncio.run(f())
import os;os.remove('/home/claude/lvo/lvo-site/_a.html')
