// LVO m100 · petits outils communs
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t,seg=(p,a,b)=>cl((p-a)/(b-a)),ez=t=>t*t*(3-2*t);
// progression du défilement dans un bloc
const P=(s,cb,o={})=>{const e=typeof s==='string'?$(s):s;let v=-1;const f=q=>{if(q.progress!==v){v=q.progress;cb(v,q)}};const t=ScrollTrigger.create({trigger:e,start:o.start||'top top',end:o.end||'bottom bottom',onUpdate:f,onRefresh:f});cb(0,t);return t};
// boucle active seulement à l'écran
const loop=(e,fn)=>{let on=false,l=0,id;const r=n=>{if(!on)return;const t=n/1000,d=Math.min(.05,t-l||.016);l=t;fn(RM?0:t,d);id=requestAnimationFrame(r)};new IntersectionObserver(([x])=>{const w=x.isIntersecting;if(w&&!on){on=true;l=performance.now()/1000;id=requestAnimationFrame(r)}else if(!w){on=false;cancelAnimationFrame(id)}}).observe(e)};
// canvas 2D net
const cv=(c,onR)=>{const x=c.getContext('2d'),o={x,w:0,h:0};const f=()=>{const d=Math.min(devicePixelRatio||1,2),r=c.getBoundingClientRect();if(!c.offsetWidth)return;o.w=c.offsetWidth;o.h=c.offsetHeight;c.width=o.w*d;c.height=o.h*d;x.setTransform(d,0,0,d,0,0);onR&&onR(o)};new ResizeObserver(f).observe(c);f();return o};
const pos=(c,e)=>{const r=c.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
// le choix fait dans l'outil s'écrit dans la demande
const choix=(v,b)=>{const i=$('#choix');if(i)i.value=v;if(b)$$('[data-go]').forEach(x=>x.textContent=b)};
const ajuste=()=>$$('h1,h2,h3').forEach(h=>{h.style.fontSize='';const m=Math.max(0,...$$('.sw',h).map(w=>w.offsetWidth));if(h.clientWidth&&m>h.clientWidth)h.style.fontSize=parseFloat(getComputedStyle(h).fontSize)*h.clientWidth/m*.985+'px'});
document.fonts.ready.then(()=>setTimeout(ajuste,60));let _w=innerWidth;addEventListener('resize',()=>{if(innerWidth!==_w){_w=innerWidth;ajuste()}});
