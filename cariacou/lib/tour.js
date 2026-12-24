// La tour de rondelles : de vraies rondelles détourées, une par personne. Elles tombent, la tour encaisse et se balance.
self.Tour=function(cv,opt){
  const c=cv.getContext('2d'),ME=[[225,39,285,155],[208,159,227,93],[223,244,238,93],[214,295,376,120],[23,403,422,154],[239,450,368,145],[138,576,341,119],[208,604,316,148],[146,728,321,117]],ORD=[8,7,6,5,4,3,2,1],CY=664,AX=332;
  const im=[...Array(9)].map((_,i)=>{const x=new Image;x.src=`img/r${i}.webp`;return x}),so=new Image;so.src='img/socle.webp';
  let R=[],W,H,D,sc=.6,a=0,va=0,on=0,last=0,vis=true;
  // chaque rondelle garde sa place exacte de la photo ; au-delà de huit, on reprend la pile en miroir
  const rg=i=>{const k=ORD[i%8],cy=Math.floor(i/8),f=cy%2===1,m=ME[k],x=f?2*AX-m[0]-m[2]:m[0];return{k,f,w0:m[2],h0:m[3],x:x+m[2]/2-367,b:-389+(m[1]+m[3]-cy*CY-845)*.915,dx:0,r:cy?((i*37%11)-5)*.006:0}};
  const fit=()=>{D=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*D;cv.height=H*D;wake()};
  const ht=()=>{const l=R.filter(r=>!r.out).pop();return l?-(l.b-l.h0):500};
  const but=()=>Math.min(opt.max(W,H),(H-opt.haut()-opt.bas())/(ht()+20),W*.96/738);
  const draw=()=>{c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,W,H);c.translate(W*.5,H-opt.bas());c.scale(sc,sc);
    c.save();c.globalAlpha=.24;const g=c.createRadialGradient(0,0,60,0,0,390);g.addColorStop(0,'#5b3200');g.addColorStop(.7,'rgba(91,50,0,.7)');g.addColorStop(1,'rgba(91,50,0,0)');c.translate(16,-150);c.scale(1,.46);c.fillStyle=g;c.fillRect(-400,-400,800,800);c.restore();
    if(so.complete&&so.naturalWidth)c.drawImage(so,-367,-473);
    for(const r of R){const h=-r.b-390,q=a*Math.pow(Math.max(0,h+60)/520,1.55)*150;c.save();c.translate(r.x+r.dx+q,r.b-r.y);c.rotate(r.r+a*.16*Math.max(0,h)/600+r.w);const e=1+r.s;c.scale(r.f?-e*1.03:e*1.03,1.07/e);const m=im[r.k];if(m.complete&&m.naturalWidth)c.drawImage(m,-r.w0/2,-r.h0);c.restore()}};
  const step=t=>{if(!on)return;const d=Math.min(.034,(t-last)/1000);last=t;let m=0;
    for(let i=R.length-1;i>=0;i--){const r=R[i];if(r.att>0){r.att-=d;m=1;continue}if(r.out){r.vy-=5200*d;r.y+=r.vy*d;r.dx+=r.vx*d;r.w+=r.vx*.0012*d*10;m=1;if(r.y<-6000||r.t++>90)R.splice(i,1);continue}
      if(!r.pose){r.vy+=6200*d;r.y-=r.vy*d;m=1;if(r.y<=0){r.y=0;r.pose=1;r.vs=-Math.min(3.4,r.vy/900);va+=(i%2?1:-1)*.42;r.s=.0}}
      if(r.pose&&(Math.abs(r.s)>.001||Math.abs(r.vs)>.01)){r.vs+=(-420*r.s-22*r.vs)*d;r.s=Math.max(-.2,Math.min(.2,r.s-r.vs*d*1));m=1}}
    va+=(-26*a-2.6*va)*d;a+=va*d;const z=but();sc+=(z-sc)*(1-Math.exp(-d*6));if(Math.abs(a)+Math.abs(va)>.004||Math.abs(z-sc)>.0006)m=1;draw();if(m&&vis)requestAnimationFrame(step);else on=0};
  const wake=()=>{if(!on&&vis){on=1;last=performance.now();requestAnimationFrame(step)}};
  new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(vis)wake()}).observe(cv);
  addEventListener('resize',fit);fit();sc=.5;im.concat(so).forEach(x=>x.addEventListener('load',wake));
  return{n(v,vite){const cur=R.filter(r=>!r.out);if(v>cur.length){for(let i=cur.length;i<v;i++)R.push({...rg(i),y:vite?0:(H/sc)*1.05+(i-cur.length)*40,vy:0,s:0,vs:0,w:0,pose:!!vite,att:vite?0:(i-cur.length)*Math.min(.09,1.4/(v-cur.length))})}else for(let i=cur.length-1;i>=v;i--){const r=cur[i];r.out=1;r.vy=900;r.y=-0;r.vx=(i%2?1:-1)*(900+i*8);r.t=0;r.out=1}
      R.sort((x,y)=>(x.out?1:0)-(y.out?1:0));wake()},pousse(v){va+=v;wake()},get compte(){return R.filter(r=>!r.out).length}}};
