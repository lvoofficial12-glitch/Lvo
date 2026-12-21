import * as THREE from 'three';
import { TEX } from './textures.js';

const MK = window.MK || (window.MK = {});
const log = MK.log || (()=>{});
const sec = document.getElementById('mur');
const canvas = document.getElementById('murCanvas');

function fallback(why){ log('MUR FALLBACK '+why); document.documentElement.classList.add('no-webgl'); canvas.style.display='none'; }

let renderer;
try{ renderer = new THREE.WebGLRenderer({canvas, alpha:true, antialias:true}); }catch(e){ fallback(e.message); }
if(renderer){ renderer.debug.onShaderError = ()=>fallback('shader'); start(); }

function roundedAlpha(){
  const c=document.createElement('canvas'); c.width=200; c.height=260;
  const x=c.getContext('2d'); x.fillStyle='#000'; x.fillRect(0,0,200,260);
  x.fillStyle='#fff'; x.beginPath(); x.roundRect(2,2,196,256,22); x.fill();
  const t=new THREE.CanvasTexture(c); return t;
}

function start(){
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x1A0F0D, 10, 18);
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);

  const N = TEX.length, R = 4.3, W = 1.42, H = W*520/400;
  const ring = new THREE.Group(); ring.rotation.x = 0.1; ring.rotation.z = -0.05;
  const holder = new THREE.Group(); holder.add(ring); scene.add(holder);
  const alpha = roundedAlpha();
  const loader = new THREE.TextureLoader();
  const panels = [];
  for(let i=0;i<N;i++){
    const g = new THREE.PlaneGeometry(W, H, 20, 1);
    const p = g.attributes.position;
    for(let v=0; v<p.count; v++){
      const x=p.getX(v), a=x/R;
      p.setXYZ(v, Math.sin(a)*R, p.getY(v), Math.cos(a)*R);
    }
    g.computeVertexNormals();
    const tex = loader.load(TEX[i]); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
    const m = new THREE.MeshBasicMaterial({map:tex, alphaMap:alpha, alphaTest:0.5, side:THREE.FrontSide});
    const mesh = new THREE.Mesh(g, m);
    const pivot = new THREE.Group(); pivot.rotation.y = i/N*Math.PI*2; pivot.add(mesh);
    ring.add(pivot); panels.push(mesh);
  }

  let Wd=0, Ht=0;
  function resize(){
    const r = sec.getBoundingClientRect(); Wd = r.width; Ht = r.height;
    renderer.setSize(Wd, Ht, false);
    camera.aspect = Wd/Ht;
    const mobile = Wd < 760;
    camera.position.set(0, mobile?1.0:1.2, mobile?16:12.2);
    camera.lookAt(0, mobile?-0.2:-0.35, 0);
    camera.updateProjectionMatrix();
  }
  resize(); addEventListener('resize', resize);

  /* glisser pour tourner */
  let drag=0, vel=0, down=false, lx=0;
  canvas.addEventListener('pointerdown', e=>{ down=true; lx=e.clientX; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', e=>{ if(!down) return; const dx=e.clientX-lx; lx=e.clientX; vel=dx*0.006; drag+=vel; });
  const up=()=>{ down=false; };
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);

  let visible=false, entered=false, enterT=0;
  new IntersectionObserver(es=>{ visible = es[0].isIntersecting; if(visible && !entered){ entered=true; enterT=performance.now(); } }, {threshold:0.05}).observe(sec);

  const reduced = MK.reduced;
  let last=performance.now(), time=0;
  function frame(now){
    requestAnimationFrame(frame);
    const dt=Math.min((now-last)/1000,0.05); last=now;
    if(!visible) return;
    if(!reduced) time+=dt;
    if(!down){ vel*=0.94; drag+=vel; }
    const r = sec.getBoundingClientRect();
    const prog = Math.min(1,Math.max(0,(innerHeight - r.top)/(innerHeight + r.height)));
    /* entrée : le mur arrive en tournant */
    let e = reduced ? 1 : Math.min(1,(now-enterT)/1600);
    e = 1-Math.pow(1-e,3);
    holder.scale.setScalar(0.55+0.45*e);
    holder.rotation.y = (1-e)*-2.2;
    ring.rotation.y = time*0.09 + prog*Math.PI*1.6 + drag;
    panels.forEach((m,i)=>{ m.position.y = Math.sin(time*1.2 + i*0.8)*0.07; });
    renderer.render(scene, camera);
  }
  requestAnimationFrame(frame);
  MK.mur = {scene, camera, ring};
  log('MUR OK');
}
