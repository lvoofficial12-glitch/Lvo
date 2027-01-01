const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduit=matchMedia('(prefers-reduced-motion:reduce)').matches;
const CAFES={
 ethiopie:{nom:'Éthiopie',notes:['Cerises','Thé à la rose','Vanille'],prod:'Communauté Shakiso Tero',reg:'Guji, Odo Shakiso',vari:'Heirloom',alt:'1800 à 2130 m',proc:'Naturel',g:[1,0,.3,0],ton:0},
 colombie:{nom:'Colombie',notes:['Soyeux','Mélasse','Caramel'],prod:'Finca Lomo de Buey',reg:'Nariño',vari:'Caturra',alt:'1800 à 2200 m',proc:'Lavé',g:[0,.1,1,0],ton:3},
 rwanda:{nom:'Rwanda',notes:['Figues','Cassonade','Vanille'],prod:'Communauté Nova Coffee',reg:'Gicumbi, secteur Bukure',vari:'Bourbon',alt:'1800 à 2200 m',proc:'Naturel',g:[.75,0,.9,0],ton:5},
 honduras:{nom:'Honduras',notes:['Crémeux','Caramel au beurre','Choco au lait'],prod:'Coop féminine La Unión de Marcala',reg:'Marcala, La Paz',vari:'Catuai, Parainema, Ihcafe 90',alt:'1300 à 1500 m',proc:'Lavé',g:[0,.75,.95,0],ton:-2},
 perou:{nom:'Pérou',notes:['Équilibré','Orange sanguine','Choco'],prod:'Coop féminine Aproccurma',reg:'Rodriguez de Mendoza, Amazonas',vari:'Typica, Bourbon, Caturra, Catimor',alt:'1500 à 1800 m',proc:'Lavé',g:[.8,.8,0,0],ton:-4},
 guatemala:{nom:'Guatemala',notes:['Crémeux','Amandes','Chocolat'],prod:'Cerro Lancandon Chochajau',reg:'Atitlán',vari:'Bourbon, Caturra, Catuai, Typica',alt:'1600 m',proc:'Lavé',g:[0,.9,0,.9],ton:2},
 bresil:{nom:'Brésil',notes:['Cacao','Noisette','Caramel'],prod:'Communauté Aequitas',reg:'Cerrado Mineiro, São Gotardo',vari:'Catuai jaune et rouge, Mundo Novo',alt:'1130 à 1350 m',proc:'Naturel',g:[0,.6,.7,.9],ton:7}};
const NOMS=Object.keys(CAFES);let choisi='ethiopie',sac=null;
gsap.registerPlugin(ScrollTrigger);ScrollTrigger.config({ignoreMobileResize:true});history.scrollRestoration='auto';

/* ---- choisir un café, partout à la fois ---- */
const liste=$('#liste'),chC=$('#ch-cafe');
NOMS.forEach((k,i)=>{const b=document.createElement('button');b.type='button';b.textContent=CAFES[k].nom;b.dataset.k=k;b.setAttribute('role','radio');liste.append(b);
 const c=b.cloneNode(true);c.removeAttribute('role');chC.append(c);c.onclick=()=>choisir(k);
 b.onclick=()=>choisir(k);b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){clearTimeout(liste.t);liste.t=setTimeout(()=>choisir(k),90)}});
 b.addEventListener('keydown',e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();const n=liste.children[(i+d+NOMS.length)%NOMS.length];n.focus();choisir(n.dataset.k)}})});
function choisir(k,muet){const av=choisi,C=CAFES[k];choisi=k;
 $$('button',liste).forEach(b=>{const o=b.dataset.k===k;b.setAttribute('aria-checked',o);b.tabIndex=o?0:-1});$$('button',chC).forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));
 $('#f-notes').innerHTML=C.notes.map(n=>`<span>${n}</span>`).join('');$('#f-prod').textContent=C.prod;$('#f-reg').textContent=C.reg;$('#f-var').textContent=C.vari;$('#f-alt').textContent=C.alt;$('#f-proc').textContent=C.proc;
 document.documentElement.style.setProperty('--etq',`url(${new URL('tex/'+k+'.webp',document.baseURI)})`);$('#r-nom').textContent=C.nom;$('#r-notes').textContent=C.notes.map((n,i)=>i?n.toLowerCase():n).join(', ');
 if(av!==k){sac&&sac.choisir(k,NOMS.indexOf(k)>NOMS.indexOf(av)?1:-1);if(!reduit&&!muet)gsap.fromTo('#f-notes span',{yPercent:45,opacity:0},{yPercent:0,opacity:1,duration:.5,stagger:.06,ease:'power3.out',overwrite:true});son.ton()}}

/* ---- la console : curseurs ---- */
const cons=$('#console'),CX=[339,575,821,1072],val=[1,0,.3,0],caps=[],NC=['Fruits','Chocolat','Caramel','Noix'];
const haut=()=>innerWidth<=760?1.28:1;
function poser(i){const v=val[i],c=caps[i];c.style.left=(CX[i]/1460*100-5.82)*haut()+'%';c.style.top=`${((262-158*v)/583*100)-16.6}%`;c.setAttribute('aria-valuenow',Math.round(v*100));c.setAttribute('aria-valuetext',`${NC[i]} : ${Math.round(v*100)} %`)}
CX.forEach((x,i)=>{const c=document.createElement('div');c.className='curseur';c.tabIndex=0;c.setAttribute('role','slider');c.setAttribute('aria-label',NC[i]);c.setAttribute('aria-orientation','vertical');c.setAttribute('aria-valuemin',0);c.setAttribute('aria-valuemax',100);c.innerHTML='<img src="img/curseur.webp" alt="" width="252" height="286">';cons.append(c);caps.push(c);
 let y0,v0;c.addEventListener('pointerdown',e=>{c.setPointerCapture(e.pointerId);y0=e.clientY;v0=val[i];gsap.killTweensOf(val)});
 c.addEventListener('pointermove',e=>{if(y0==null)return;const h=$('img',cons).clientHeight*158/583;val[i]=Math.max(0,Math.min(1,v0+(y0-e.clientY)/h));poser(i);trouver()});
 const fin=()=>{y0=null};c.addEventListener('pointerup',fin);c.addEventListener('pointercancel',fin);c.addEventListener('dragstart',e=>e.preventDefault());
 c.addEventListener('keydown',e=>{const d={ArrowUp:.1,ArrowRight:.1,ArrowDown:-.1,ArrowLeft:-.1,Home:-1,End:1}[e.key];if(d){e.preventDefault();val[i]=Math.max(0,Math.min(1,val[i]+d));poser(i);trouver()}});poser(i)});
function trouver(){let m=9,k=choisi;for(const n of NOMS){const d=CAFES[n].g.reduce((s,g,i)=>s+(g-val[i])**2,0);if(d<m-.0001){m=d;k=n}}if(k!==choisi)choisir(k)}
function regler(k){const g=CAFES[k].g;gsap.to(val,{0:g[0],1:g[1],2:g[2],3:g[3],duration:reduit?0:.8,ease:'power3.out',onUpdate:()=>caps.forEach((c,i)=>poser(i))});choisir(k)}
const surprise=()=>{let k;do k=NOMS[Math.random()*NOMS.length|0];while(k===choisi);regler(k)};$('#surprise').onclick=surprise;$('#sourire').onclick=surprise;
addEventListener('resize',()=>caps.forEach((c,i)=>poser(i)));

/* ---- musique : petite boucle faite ici même, aucun fichier ---- */
const son=(()=>{let A,g,an,joue=false,pas=0,prochain=0,id,tr=0;const B=92,d=60/B/4,hz=n=>440*2**((n-69)/12);
 const acc=[[57,60,64,67],[53,57,60,64],[48,55,59,64],[55,59,62,65]],bas=[33,29,36,31],arp=[0,2,1,3,2,1,3,2];
 function init(){A=new(window.AudioContext||webkitAudioContext)();g=A.createGain();g.gain.value=0;const f=A.createBiquadFilter();f.type='lowpass';f.frequency.value=5200;const c=A.createDynamicsCompressor();an=A.createAnalyser();an.fftSize=256;g.connect(f).connect(c).connect(an).connect(A.destination)}
 const env=(t,a,l,v)=>{const e=A.createGain();e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(v,t+a);e.gain.exponentialRampToValueAtTime(.0008,t+l);e.connect(g);return e};
 const osc=(t,n,ty,l,v,a=.006,cut)=>{const o=A.createOscillator();o.type=ty;o.frequency.value=hz(n+tr);o.detune.value=Math.sin(t*2.2)*7;const e=env(t,a,l,v);if(cut){const f=A.createBiquadFilter();f.type='lowpass';f.frequency.value=cut;o.connect(f).connect(e)}else o.connect(e);o.start(t);o.stop(t+l+.05)};
 const bruit=(t,l,v,f0,ty='highpass')=>{const n=A.sampleRate*l|0,b=A.createBuffer(1,n,A.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=Math.random()*2-1;const s=A.createBufferSource();s.buffer=b;const f=A.createBiquadFilter();f.type=ty;f.frequency.value=f0;s.connect(f).connect(env(t,.001,l,v));s.start(t)};
 function note(p,t){const m=(p>>4)%4,q=p&15;if(q===0||q===10){const o=A.createOscillator(),e=env(t,.002,.28,.85);o.frequency.setValueAtTime(130,t);o.frequency.exponentialRampToValueAtTime(42,t+.12);o.connect(e);o.start(t);o.stop(t+.3)}
  if(q===4||q===12)bruit(t,.19,.32,1500);if(q%2===0)bruit(t,.045,q%4===2?.13:.06,7500);if(q===0)acc[m].forEach(n=>osc(t,n,'sawtooth',d*15,.045,.12,950));
  if([0,3,6,10,14].includes(q))osc(t,bas[m]+(q===14?12:0),'triangle',.3,.42);if(q%2===1||q===8)osc(t,acc[m][arp[p%8]]+12,'square',.16,.035,.004,2600)}
 const tic=()=>{while(prochain<A.currentTime+.14){note(pas,prochain);prochain+=d*(pas%2?.9:1.1);pas++}};
 return{get joue(){return joue},niveau(){if(!joue||!an)return 0;const x=new Uint8Array(16);an.getByteFrequencyData(x);return(x[0]+x[1]+x[2])/765},ton(){tr=CAFES[choisi].ton},
  basculer(){if(!A)init();A.resume();joue=!joue;this.ton();g.gain.cancelScheduledValues(A.currentTime);g.gain.linearRampToValueAtTime(joue?.5:0,A.currentTime+.18);if(joue){prochain=A.currentTime+.06;pas=0;id=setInterval(tic,40)}else clearInterval(id);return joue}}})();
const play=$('#play');play.onclick=()=>{const j=son.basculer();play.setAttribute('aria-pressed',j);$('span',play).textContent=j?'Arrêter':'Faire jouer'};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&son.joue)play.click()});

/* ---- titre qui se construit, comme des aiguilles de niveau ---- */
const K=[];$$('.geant .l').forEach(l=>{l.innerHTML=[...l.textContent].map(c=>`<span class="k">${c}</span>`).join('');K.push(...$$('.k',l))});
if(!reduit)gsap.timeline().fromTo(K,{scaleY:.34},{scaleY:1,duration:1.05,stagger:.065,ease:'elastic.out(1,.55)'},.1);

/* ---- damier du salon ---- */
const dam=$('#damier');let dl;
function damier(){dl&&(dl.scrollTrigger.kill(),dl.kill());const c=innerWidth<760?6:12,l=Math.round(c*$('#s-cadre').clientHeight/innerWidth);dam.style.gridTemplateColumns=`repeat(${c},1fr)`;dam.style.gridTemplateRows=`repeat(${l},1fr)`;dam.innerHTML='';const T=[];for(let y=0;y<l;y++)for(let x=0;x<c;x++){const i=document.createElement('i');if((x+y)%2)i.className='n';i.style.transformOrigin=(x+y)%2?'0 50%':'100% 50%';i.o=(x*.62+(l-y))*.5+((x*7+y*13)%5)*.35;dam.append(i);T.push(i)}
 const mx=Math.max(...T.map(t=>t.o));dl=gsap.timeline({scrollTrigger:{trigger:'#s-cadre',start:'top 72%',end:'top 4%',scrub:reduit?true:.5}});T.forEach(t=>dl.fromTo(t,{scaleX:1.02,scaleY:1.02},{scaleX:0,scaleY:1.02,duration:.34,ease:'power2.in',immediateRender:true},t.o/mx*.66))}

/* ---- formulaire ---- */
let q=1;$$('[data-pas]').forEach(b=>b.onclick=()=>{q=Math.max(1,Math.min(6,q+ +b.dataset.pas));$('#qte').textContent=q});
const ici=()=>new Date(new Date().toLocaleString('en-US',{timeZone:'America/Toronto'}));
(()=>{const j=$('#ch-jour'),t=ici();let n=0;for(let i=0;n<4&&i<12;i++){const e=new Date(t.getFullYear(),t.getMonth(),t.getDate()+i);if(e.getDay()<2||e.getDay()>5||(i===0&&t.getHours()>=15)||(e.getMonth()===0&&e.getDate()===1))continue;const b=document.createElement('button');b.type='button';b.textContent=e.toLocaleDateString('fr-CA',{weekday:'short',day:'numeric',month:'short'});b.setAttribute('aria-pressed',n===0);b.onclick=()=>$$('button',j).forEach(z=>z.setAttribute('aria-pressed',z===b));j.append(b);n++}
 const h=t.getHours()+t.getMinutes()/60,o=t.getDay()>=2&&t.getDay()<=5&&h>=8&&h<16&&!(t.getMonth()===0&&t.getDate()===1);$('#statut').classList.toggle('on',o);$('#statut b').textContent=o?'Ouvert':'Fermé';$(`#heures tr[data-j="${t.getDay()}"]`).classList.add('ajd')})();
$('#form').addEventListener('submit',e=>{e.preventDefault();const f=e.target;let ok=true;['nom','joindre'].forEach(n=>{const v=f[n].value.trim();f[n].classList.toggle('faux',!v);if(!v&&ok){ok=false;f[n].focus()}});const r=$('#retour');if(!ok){r.textContent='Il manque votre nom ou un moyen de vous joindre.';return}
 r.textContent=`Merci ${f.nom.value.trim()} ! ${q} sac${q>1?'s':''}, ${CAFES[choisi].nom}, pour ${$('#ch-jour [aria-pressed=true]').textContent.replace(/\.$/,'')}. (Maquette : rien n'a été envoyé.)`;f.querySelector('[type=submit]').disabled=false;if(sac&&!reduit)sac.choisir(choisi)});
$$('[data-loi]').forEach(b=>b.onclick=()=>$('#loi').showModal());$('[data-ferme]').onclick=()=>$('#loi').close();$('#loi').addEventListener('click',e=>{if(e.target.id==='loi')e.target.close()});

/* ---- menu et ambiances ---- */
const H=document.documentElement,bg=$('#burger');bg.onclick=()=>{const o=H.classList.toggle('ouvert');bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Fermer le menu':'Ouvrir le menu');lenis&&(o?lenis.stop():lenis.start())};
addEventListener('keydown',e=>{if(e.key==='Escape'&&H.classList.contains('ouvert'))bg.click()});
const COUL={mandarine:'#ff8e2b',aubergine:'#43113c',menthe:'#d3f4f2'};
const TETE=[['#accueil','mandarine'],['#cassettes','aubergine'],['#mixette','menthe'],['#salon','aubergine'],['#comptoir','mandarine'],['#eric','menthe'],['#avis','aubergine'],['#reserver','mandarine'],['#visite','aubergine'],['#faq','menthe'],['.pied','aubergine']].map(([s,c])=>[$(s),c]);
const sombre=c=>c==='aubergine';let teteC='';

/* ---- défilement ---- */
let lenis=null;if(!reduit){lenis=new Lenis({lerp:.11,wheelMultiplier:1});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const c=$(a.getAttribute('href'));if(!c)return;e.preventDefault();if(H.classList.contains('ouvert'))bg.click();lenis?lenis.scrollTo(c,{duration:1.15}):c.scrollIntoView();c.tabIndex=-1;c.focus({preventScroll:true})}));

/* ---- poses du sac : il voyage d'une ancre à l'autre ---- */
const ancres=$$('[data-sac]');let P=[],vh=innerHeight;
const abs=e=>{let y=0,x=0,n=e;while(n){y+=n.offsetTop;x+=n.offsetLeft;n=n.offsetParent}return{x:x+e.offsetWidth/2,y:y+e.offsetHeight/2,h:e.offsetHeight}};
function mesurer(){vh=innerHeight;P=ancres.map(a=>({...abs(a),ry:+a.dataset.ry,rx:+a.dataset.rx,rz:+a.dataset.rz}));fondu();sac&&sac.taille()}
// fond peint derrière le sac : chaque section garde sa couleur, avec un passage doux entre deux
function fondu(){const S=$$("[data-fond]"),T=[],b=Math.min(vh*.09,66),a0=0;S.forEach((s,i)=>{const c=COUL[s.dataset.fond],y=s.offsetTop,f=y+s.offsetHeight,av=S[i-1],ap=S[i+1],cA=av&&av.nextElementSibling===s,cP=ap&&s.nextElementSibling===ap;T.push(`${c} ${Math.round(y+(cA?b:0))}px`,`${c} ${Math.round(f-(cP?a0:0))}px`)});document.body.style.backgroundImage=`linear-gradient(${T.join(',')})`}
const mix=(a,b,t)=>a+(b-a)*t,dx=t=>t<0?0:t>1?1:t*t*t*(t*(t*6-15)+10);
const fiche=$('#fiche'),tCas=$('.cassettes h2');let intro={t:reduit?1:0},derY=-1,souris=0,boum=0;
if(!reduit&&matchMedia('(hover:hover)').matches)addEventListener('pointermove',e=>{souris=(e.clientX/innerWidth-.5)*.34},{passive:true});
function cadre(){const y=scrollY;
 let tc=TETE[0][1];for(const[e,c]of TETE)if(e.offsetTop<=y+36)tc=c;if(tc!==teteC){teteC=tc;H.style.setProperty('--tf',tc==='mandarine'?COUL.mandarine:COUL[tc]);H.style.setProperty('--tc',sombre(tc)?'#fff':'#25081f');H.classList.toggle('sombre',sombre(tc))}
 $('#tete').classList.toggle('posee',y>40);
 if(!sac)return;const S=sac.S,c=y+vh/2;let i=0;while(i<P.length-2&&c>P[i+1].y)i++;const A=P[i],B=P[i+1];let t=dx(((c-A.y)/(B.y-A.y)-.2)/.6);
 const saut=B.y-A.y>vh*(innerWidth<=760?1.35:2.4);let yy=mix(A.y,B.y,t)-y,xx=mix(A.x,B.x,t),h=mix(A.h,B.h,t);if(saut){const m=c-A.y<B.y-c?A:B;t=m===A?0:1;yy=m.y-y;xx=m.x;h=m.h}
 const pos=i+t,et=pos-1,voile=x=>1-dx((x-.1)/.3);if(voile.p!==pos&&cadre.p!==pos){cadre.p=pos;const g=innerWidth>760;fiche.style.opacity=g?voile(Math.abs(et)):1;tCas.style.opacity=voile(Math.max(0,-et))}
 const fd=['mandarine','aubergine','menthe','mandarine'][Math.round(pos)];if(fd!==cadre.fd){cadre.fd=fd;sac.fond(COUL[fd])}
 const e=1-Math.pow(1-intro.t,4);const nx=xx,ny=yy+(1-e)*vh*.95,ry=mix(A.ry,B.ry,t)+(1-e)*-7.2,rz=mix(A.rz,B.rz,t)+(1-e)*.5,rx=mix(A.rx,B.rx,t);
 const o=ny>-h*.7&&ny<vh+h*.7?1:0;const bo=son.joue?son.niveau():0;boum+=(bo-boum)*.35;const hh=h*(1+boum*.028);
 if(Math.abs(S.x-nx)+Math.abs(S.y-ny)+Math.abs(S.h-hh)>.05||S.op!==o||Math.abs(S.ry-ry)>.0005){S.x=nx;S.y=ny;S.h=hh;S.ry=ry;S.rx=rx;S.rz=rz;S.op=o;S.sol=.95-.55*Math.abs(Math.sin(t*Math.PI));sac.toucher()}
 const E=sac.etat;if(derY>=0&&y!==derY)E.ang+=(y-derY)*.006;derY=y;E.ecart=souris;E.vitesse=son.joue?3.4:reduit?0:(o?.9:0);
 if(son.joue&&o)K.forEach((k,n)=>k.style.transform=`scaleY(${(1+boum*.2*Math.abs(Math.sin(performance.now()/230+n*1.3))).toFixed(3)})`)}
mesurer();
gsap.ticker.add(()=>{cadre();sac&&sac.image(performance.now())});
choisir('ethiopie',true);

/* ---- entrées douces, une seule fois ---- */
function entrees(){damier();if(reduit)return;
 const ap=(s,o={})=>$$(s).forEach(e=>gsap.from(e,{y:46,opacity:0,duration:.85,ease:'power3.out',scrollTrigger:{trigger:e,start:'top 90%',once:true},...o}));
 ap('.m-haut h2,.s-mots h2,.s-mots blockquote,.comptoir h2,.e-mots blockquote,.a-pile blockquote,#form h2,.v-mots h2,.faq h2');
 gsap.from('.liste button',{x:-50,opacity:0,duration:.7,stagger:.07,ease:'power3.out',scrollTrigger:{trigger:'.liste',start:'top 82%',once:true},clearProps:'transform,opacity'});
 gsap.from('.carte li',{y:26,opacity:0,duration:.6,stagger:.06,ease:'power3.out',scrollTrigger:{trigger:'.carte',start:'top 88%',once:true}});
 $$('.c1,.c2,.c3,.e-radio img,.e-vitrine img').forEach(e=>gsap.from(e,{clipPath:'inset(100% 0 0 0 round 28px)',duration:1,ease:'power3.inOut',scrollTrigger:{trigger:e,start:'top 92%',once:true},clearProps:'clipPath'}));
 gsap.fromTo('.e-photo img',{yPercent:-10},{yPercent:0,ease:'none',scrollTrigger:{trigger:'.e-photo',start:'top bottom',end:'bottom top',scrub:true}});
 const n=$('[data-compte]'),o={v:0};gsap.to(o,{v:5,duration:1.1,ease:'power3.out',onUpdate:()=>n.textContent=o.v.toFixed(1).replace('.',','),scrollTrigger:{trigger:n,start:'top 85%',once:true}})}
const polices=Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,2500))]);
function reserverHauteur(){const d=$('#fiche dl'),n=$('#f-notes'),g=choisi;d.style.minHeight=n.style.minHeight='';let a=0,b=0;for(const k of NOMS){const C=CAFES[k];n.innerHTML=C.notes.map(x=>`<span>${x}</span>`).join('');$('#f-prod').textContent=C.prod;$('#f-reg').textContent=C.reg;$('#f-var').textContent=C.vari;a=Math.max(a,d.offsetHeight);b=Math.max(b,n.offsetHeight)}d.style.minHeight=a+'px';n.style.minHeight=b+'px';choisir(g,true)}
polices.then(()=>{reserverHauteur();entrees();mesurer();ScrollTrigger.refresh()});
addEventListener('load',()=>{mesurer();ScrollTrigger.refresh()});let rz,lw=innerWidth;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{mesurer();if(innerWidth!==lw){lw=innerWidth;reserverHauteur();damier();ScrollTrigger.refresh()}},160)});
new ResizeObserver(()=>{clearTimeout(rz);rz=setTimeout(mesurer,120)}).observe(document.body);

/* ---- 3D ---- */
import('./lib/sac3d.js').then(m=>m.demarrer({canvas:$('#scene'),noms:NOMS,premier:choisi,reduit})).then(s=>{sac=s;mesurer();if(choisi!=='ethiopie')s.choisir(choisi);gsap.to(intro,{t:1,duration:reduit?0:2.3,ease:'none'});setTimeout(()=>s.precharger(),1800);H.classList.add('avec3d')}).catch(e=>{H.classList.add('sans3d')});
window.__vox={choisir,regler,val,get sac(){return sac},lenis};
