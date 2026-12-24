/* AD Boivin : Du métal brut à la pièce juste */
LVO.scene(k=>{const{c,w,h,p,t}=k,x=seg(p,.04,.9)*w*1.04,n=80,s=w/n;k.B();for(let i=0;i<n;i++){const X=i*s;if(X+s<x)continue;const d=Math.max(0,1-(X-x)/(w*.35)),q=1+d*.16*Math.sin(t*14+i*.8);k.sub('A',X,0,s+1,h,X,h/2-h*q/2,s+1,h*q)}
 c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke();k.glow(x,h*.5,h*.22,k.acc,.7);c.strokeStyle=k.acc;c.lineWidth=3;c.beginPath();for(let a=0;a<46;a++){const r=6+a*2.1,g=a*.42-t*7;c.lineTo(x+a*3+Math.cos(g)*r*.5,h*.5+a*4+Math.sin(g)*r*.5)}c.stroke()});
