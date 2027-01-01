const pp=require('puppeteer-core');const z=ms=>new Promise(r=>setTimeout(r,ms));const slugs=process.argv.slice(2);
(async()=>{const b=await pp.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--no-proxy-server','--use-angle=swiftshader','--enable-unsafe-swiftshader','--force-prefers-no-reduced-motion']});
for(const s of slugs){const F=[];const p=await b.newPage();p.on('pageerror',e=>F.push('JS '+e.message));await p.setViewport({width:1440,height:900});await p.goto('http://127.0.0.1:8790/'+s+'/',{waitUntil:'load'});await z(4300);
// outils
const t=await p.evaluate(()=>{const R=[];document.querySelectorAll('.ot[data-o]').forEach(o=>{const r=o.querySelector('.res');o.querySelectorAll('.q button').forEach(b=>{b.click();if(/[{}]|undefined/.test(r.textContent))R.push(r.textContent)});if(!o.querySelector('.ph img.on'))R.push('pas image')});document.querySelectorAll('.ad')[0]?.click();document.querySelectorAll('.p4 button,.g4 button').forEach(b=>b.click());return{R,ch:document.querySelector('.ch').textContent,res:document.querySelector('.ot .res')?.textContent,ac:document.querySelector('.bar a:last-child').textContent}});if(t.R.length)F.push(t.R.join());if(!t.ch)F.push('sélection vide');
// boutons de l'accueil
const hb=await p.$$('.h button');for(const x of hb){await x.evaluate(e=>e.click());await z(250)}await z(1600);await p.evaluate(()=>scrollTo(0,0));await p.screenshot({path:`sh/i_${s}.jpg`,type:'jpeg',quality:65});

// formulaire
const f=await p.evaluate(()=>{const f=document.querySelector('form:not(.aj)'),b=f.querySelector('button.bt'),er=f.querySelector('.er');b.click();const e1=er.textContent;const st=f.querySelectorAll('fieldset').length;f.elements.nom.value='Test Client';if(st){b.click();f.elements.msg.value='Un essai';b.click();f.elements.tel.value='819 555-0101';b.click()}else{f.elements.tel.value='819';b.click();var e2=er.textContent;f.elements.tel.value='819 555-0101';if(f.elements.msg)f.elements.msg.value='Un essai';b.click()}return{e1,e2,ok:document.querySelector('.ok').classList.contains('on'),pre:document.querySelector('.ok pre').textContent}});if(!f.e1||!f.ok||!/Test Client/.test(f.pre))F.push('FORM '+JSON.stringify(f));
console.log(s,'|',t.res,'|',t.ac,'|',F.join(' ; ')||'OK');await p.close();
// sans mouvement
const q=await b.newPage();await q.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);const E=[];q.on('pageerror',e=>E.push(e.message));await q.setViewport({width:1440,height:900});await q.goto('http://127.0.0.1:8790/'+s+'/');await z(1200);if(E.length)console.log(s,'CALME',E);await q.close();
// partage
const o=await b.newPage();await o.setViewport({width:1200,height:630});await o.goto('http://127.0.0.1:8790/'+s+'/',{waitUntil:'load'});await o.addStyleTag({content:'.top nav,.top .mk,.top .tl{display:none!important}.h .en{display:none!important}.nom{font-size:26px!important}'});await z(s.includes('bazar')?11000:s.includes('souvenirs')?5200:s.includes('miell')?5200:4600);await o.screenshot({path:`/home/claude/lvo/${s}/partage.jpg`,type:'jpeg',quality:84});await o.close()}
await b.close()})()
