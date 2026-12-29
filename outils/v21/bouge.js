/* l'accueil bouge-t-il encore sans y toucher? */
const pp=require('puppeteer-core'),{execSync}=require('child_process');const z=ms=>new Promise(r=>setTimeout(r,ms));(async()=>{for(const s of process.argv.slice(2)){const b=await pp.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--no-proxy-server','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage();await p.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);await p.setViewport({width:1440,height:900});await p.goto('http://127.0.0.1:8790/'+s+'/');await z(9000);for(let i=0;i<4;i++){await p.screenshot({path:`sh/b_${s}_${i}.png`});await z(1600)}await b.close();console.log(s,execSync(`python3 -c "
from PIL import Image,ImageChops
import numpy as np
a=[np.asarray(Image.open('sh/b_${s}_%d.png'%i).convert('L').resize((360,225)),float) for i in range(4)]
print([round(float((abs(a[i]-a[0])>10).mean()*100),1) for i in (1,2,3)])"`).toString().trim())}})()
