// Cantine 75, maquette LVO. Ordre : outils, langue, menu, accueil, film, sections, panier.
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const reduit=matchMedia('(prefers-reduced-motion:reduce)').matches,URLC='https://order.online/store/cantine-75-street-food-sherbrooke-911285';
const petit=matchMedia('(max-width:820px)'),SC=petit.matches?true:.55; // sur ordi, la molette avance par crans : on adoucit
history.scrollRestoration='manual';gsap.registerPlugin(ScrollTrigger);
const garde=(k,v)=>{try{if(v===undefined)return localStorage.getItem('c75-'+k);localStorage.setItem('c75-'+k,v)}catch(e){return null}};
let lang=garde('lang')==='en'?'en':'fr';
const L=(f,e)=>lang==='en'?e:f;
const px=n=>lang==='en'?'$'+n.toFixed(2):n.toFixed(2).replace('.',',')+' $';
const num=s=>typeof s==='number'?s:+s.replace(',','.');

// ---------- langue
const EN={maq:'Mockup prepared by LVO<span class="lg2"> for Cantine 75</span>. This is not the official website.',n1:'Baked',n2:'Menu',n3:'Reviews',n4:'Hours and address',soir:'Night',h1:'French tacos, smash burgers and poutine in downtown Sherbrooke',cmd:'Order',appel:'Call',
fi:'A baked Crispy King, from the first squirt of sauce to the final cut',mo:'A menu with character',mo2:'Our real descriptions, written by us.',q1:'Personally, the best, the greatest, the most beautiful. My first baby, byeee.',q2:'You can get it without the heat, just let us know. Kissesss.',q3:'Chicken nugget, pretty normal… I don\'t know what else to say.',
gr1:'Get it<br>baked',gr2:'Cheddar, mozza, raclette or brie, then into the oven until golden. Add it to any taco, from $3.',c0:'Baked Crispy King',c1:'Oriental gratin',c2:'Savoyard and its poutine',c3:'At night, by the window',c4:'Sherby Love with brie',c5:'With fries',
nu1:'Approved by our nutritionist',nu2:'Our Instagram bio says “Nutritionist”. So we had to come up with some numbers.',nu3:'Nutrition Facts',nu4:'Per 1 Sherby Love',nu5:'Protein',nu6:'Love',nu7:'Tacos',nu8:'Regrets',nu9:'Source: the Cantine 75 science department. This is a joke. For allergies, talk to us at the counter.',nu10:'Approved',
sa:'It\'s on the wall, in pink: “let\'s live on love and tacos”. And 75 means Paris, where the French taco comes from. Meat, fries and homemade cheese sauce, rolled in a tortilla and grilled.',f1:'out of 5 on Google',f2:'Google reviews',f3:'when we started in Sherby',
me1:'The menu',me2:'Tap a dish, build it your way and watch the price change.',me3:'Prices and extras from Cantine 75\'s online menu, checked December 22, 2026. Percentages: Uber Eats customers, checked the same day. To be confirmed with the restaurant.',me4:'16 tacos. What do you want inside?',
av1:'Straight from the kitchen',av2:'out of 5<br>992 Google reviews',t1:'Vincent, 5 out of 5<br>Google, November 2026',t2:'Abdessalam, 4 out of 5<br>Google, November 2026',t3:'Mohamed, 5 out of 5<br>Google, December 2026',t4:'Marie-Gisèle, 5 out of 5<br>Google, November 2026',
ou1:'We\'re on King',ou2:'Order for pickup',ou3:'Directions',conf:'Privacy',par:'Mockup by LVO'},FR={};
$$('[data-i]').forEach(e=>FR[e.dataset.i]??=e.innerHTML);
// ingrédients du menu, français vers anglais
const ING={"2 sauces au choix": "2 sauces of your choice", "2 steaks de bœuf": "2 beef patties", "3 steaks de bœuf": "3 beef patties", "avec une sauce": "with one sauce", "bacon": "bacon", "bacon caramélisé au sirop d'érable": "maple-caramelized bacon", "bacon de bœuf": "beef bacon", "bbq": "BBQ sauce", "boursin": "Boursin", "bouteille": "bottle", "brie": "brie", "bœuf": "beef", "bœuf haché": "ground beef", "champignons": "mushrooms", "cheddar": "cheddar", "cheddar mature": "aged cheddar", "cornichons": "pickles", "double cheddar": "double cheddar", "escalope de poulet": "chicken cutlet", "frites maison": "homemade fries", "fromage boursin": "Boursin cheese", "fromage de chèvre": "goat cheese", "fromage en grains": "cheese curds", "fromage philadelphia": "Philadelphia cream cheese", "fromage à raclette": "raclette cheese", "galette de pomme de terre": "hash brown", "gratiné au four": "baked in the oven", "harissa": "harissa", "huile d'olive": "olive oil", "jambon de dinde fumé": "smoked turkey ham", "ketchup": "ketchup", "le petit pot en extra": "a small cup on the side", "mayo épicée": "spicy mayo", "miel": "honey", "moutarde": "mustard", "moutarde de dijon": "Dijon mustard", "mozzarella": "mozzarella", "nuggets": "nuggets", "oignons": "onions", "oignons caramélisés": "caramelized onions", "oignons caramélisés maison": "homemade caramelized onions", "oignons croustillants": "crispy onions", "oignons rouges": "red onions", "olives": "olives", "pain brioché": "brioche bun", "piment banane": "banana peppers", "piment fort": "hot peppers", "poivrons rôtis": "roasted peppers", "poulet": "chicken", "poulet frit": "fried chicken", "poulet épicé": "spicy chicken", "pour 4 personnes": "serves 4", "raclette": "raclette", "rondelles d'oignon": "onion rings", "salade": "lettuce", "sauce algérienne": "Algerian sauce", "sauce andalouse": "Andalouse sauce", "sauce au poivre": "pepper sauce", "sauce bbq": "BBQ sauce", "sauce cantine 75": "Cantine 75 sauce", "sauce forestière": "mushroom sauce", "sauce fromagère": "cheese sauce", "sauce marocaine": "Moroccan sauce", "sauce samouraï": "samurai sauce", "sauce samouraï (ça pique grave)": "samurai sauce (seriously hot)", "tabasco": "Tabasco", "taco au poulet": "chicken taco", "tomates": "tomatoes", "une sauce au choix": "one sauce of your choice", "vache qui rit": "Laughing Cow cheese", "« petite frite bien normal »": "“small fries, pretty normal”", "à la québécoise": "Quebec style", "œuf": "egg"};
const NOM={'Smash Véritable':'Real Smash','Québécois':'Québécois','Chèvre chaud':'Warm Goat Cheese','Chèvre miel':'Goat Cheese and Honey','Savoyard gratiné':'Baked Savoyard','Gratin 4 fromages':'4-Cheese Gratin','Gratin montagnard':'Mountain Gratin','Gratin oriental':'Oriental Gratin','Suprême':'Supreme','Triple steak':'Triple Steak','Escalope du chef':'Chef\'s Cutlet','Escalope forestière':'Forest Cutlet','Tortilla au poulet':'Chicken Tortilla','Poutine classique':'Classic Poutine','Poutine suprême':'Supreme Poutine','Frites pour deux':'Fries for Two',"Rondelles d'oignon":'Onion Rings','Méga frites':'Mega Fries','Petite frite':'Small Fries','4 bâtonnets de mozzarella':'4 Mozzarella Sticks','8 bâtonnets de mozzarella':'8 Mozzarella Sticks','Sauce algérienne ou andalouse':'Algerian or Andalouse Sauce','Coca-Cola, Sprite ou Fanta orange':'Coca-Cola, Sprite or Orange Fanta','Eau':'Water'};
const nom=n=>L(n,NOM[n]||n),desc=d=>lang==='en'&&d?(ING[d]||d.split(', ').map(x=>ING[x.toLowerCase()]||x).join(', ').replace(/^./,c=>c.toUpperCase())):d;

// ---------- menu : [nom, description, prix, [% aimé, votes], viande, piquant]
const C=[
['Tacos',['sherby',1],[
['Sherby Love','Bœuf haché, poulet, fromage en grains, cheddar, oignons croustillants, sauce fromagère, sauce algérienne','17,99',[96,913],'pb'],
['Cheesy Easy','Poulet, bœuf haché, cheddar, sauce algérienne, sauce fromagère','15,99',[96,715],'pb'],
['Crispy King','Escalope de poulet, nuggets, oignons croustillants, cheddar, sauce samouraï (ça pique grave)','17,99',[95,283],'p',1],
['DZ','Poulet épicé, vache qui rit, oignons, olives, sauce algérienne, sauce fromagère','16,99',[96,259],'p',1],
['Boursin','Poulet, fromage Boursin, sauce andalouse, sauce fromagère','14,99',[94,221],'p'],
['Philly Steak','Bœuf haché, fromage Philadelphia, oignons caramélisés, cheddar, sauce andalouse','17,99',[93,165],'b'],
['Manhattan',"Bœuf haché, rondelles d'oignon, cheddar, cornichons, sauce andalouse",'16,99',[99,139],'b'],
['Savoyard','Poulet, fromage à raclette, champignons, bacon, sauce samouraï','16,99',[96,130],'p',1],
['Chèvre miel','Poulet, fromage de chèvre, miel, jambon de dinde fumé, sauce andalouse','15,99',[97,105],'p'],
['Bollywood','Poulet épicé, sauce samouraï, sauce fromagère','12,49',0,'p',1],
['Mr Poivre','Poulet, bœuf, cheddar, champignons, oignons caramélisés, sauce au poivre','15,99',0,'pb'],
['Parisien','Poulet, tomates, champignons, sauce andalouse','15,49',0,'p'],
['Napoli','Bœuf haché, tomates, mozzarella, sauce andalouse','15,99',0,'b'],
['Oriental','Bœuf haché, olives, œuf, oignons rouges, sauce algérienne','15,99',0,'b'],
['Casa Blanca','Bœuf haché, olives, oignons caramélisés, vache qui rit, sauce marocaine','17,99',0,'b'],
['Tunis','Bœuf haché, olives, piment fort, mozzarella, poivrons rôtis, harissa','16,99',0,'b',1]]],
['Gratins',['g-gratin',0],[['Savoyard gratiné','Taco au poulet, fromage à raclette, bacon, champignons, mozzarella, gratiné au four','19,99'],['Gratin 4 fromages','Frites maison, fromage en grains, mozzarella, cheddar, raclette, oignons rouges','20,99'],['Gratin montagnard','Frites maison, fromage à raclette, jambon de dinde fumé, sauce fromagère','19,99'],['Gratin oriental','Frites maison, bœuf haché, olives, oignons rouges, sauce algérienne','15,99']]],
['Smash burgers',['b1',1],[['O.G. Smash','Bœuf, cheddar, sauce Cantine 75, salade, tomates, cornichons, oignons rouges, ketchup, moutarde','11,99'],['Smash Bacon','Bœuf, cheddar, bacon de bœuf, sauce BBQ, sauce Cantine 75, salade, tomates, oignons rouges','14,39'],['Smash Véritable','Bœuf, cheddar, sauce Cantine 75, salade, tomates','9,90'],['Smokey Smash','Bœuf, cheddar mature, oignons caramélisés maison, salade, tomates, sauce Cantine 75','9,99'],['Spicy Smash','Bœuf, cheddar mature, salade, tomates, sauce algérienne','8,99']]],
['Burgers gourmets',['b2',1],[['Québécois',"Bœuf, brie, bacon caramélisé au sirop d'érable, sauce andalouse, moutarde de Dijon, miel",'16,99',[92,169]],['Chèvre chaud','Bœuf, fromage de chèvre, miel, oignons caramélisés, pain brioché','17,99',[98,104]],['New York','Bœuf, cheddar, cornichons, ketchup, moutarde de Dijon, miel, pain brioché','12,99',[92,90]],['Mont Blanc','Bœuf, bacon, champignons, fromage à raclette, pain brioché','17,49'],['Sherby Burger',"Bœuf, cheddar, rondelles d'oignon, champignons, oignons caramélisés, sauce Cantine 75",'17,99'],['Crispy 75','Poulet frit, bacon, galette de pomme de terre, cheddar mature, BBQ, oignons croustillants, mayo épicée','15,99']]],
['Sandwichs',['2 ou 3 steaks',2],[['Suprême','2 steaks de bœuf, œuf, double cheddar, bacon, oignons caramélisés, sauce algérienne','17,99',[95,202]],['Buffalo','3 steaks de bœuf, double cheddar, sauce andalouse, oignons caramélisés, sauce BBQ','17,99',[88,114]],['B.I.G.','2 steaks de bœuf, escalope de poulet, double cheddar, sauce algérienne','17,99',[93,112]],['Triple steak','3 steaks de bœuf, jambon de dinde fumé, cheddar, sauce algérienne','17,99'],['Escalope du chef','Escalope de poulet, Boursin, bacon, cheddar, sauce andalouse','17,99'],['Escalope forestière','Escalope de poulet, sauce forestière, champignons, oignons caramélisés, cheddar','16,99'],['Tortilla au poulet','Poulet, salade, tomates, oignons','8,99']]],
['Poutines',['g-poutine',0],[['Poutine classique','À la québécoise','12,99',[89,213]],['Poutine suprême','Bœuf haché, œuf, bacon, oignons caramélisés','16,65',[91,116]],['Poutine La Big','Bœuf haché, poulet, piment banane, oignons rouges','16,55'],['Poutine Hot Mexico','Poulet, olives, Tabasco, piment banane','15,55'],['Poutine Super Veggie',"Champignons, oignons rouges, poivrons rôtis, olives, huile d'olive",'14,49']]],
['Frites et à-côtés',['mozza',0],[['Frites pour deux','Une sauce au choix','7,99',[94,907]],["Rondelles d'oignon",'','7,99',[92,213]],['Méga frites','Pour 4 personnes, 2 sauces au choix','13,99',[91,135]],['Petite frite','« Petite frite bien normal »','4,99'],['4 bâtonnets de mozzarella','Avec une sauce','9,60'],['8 bâtonnets de mozzarella','Avec une sauce','14,50'],['6 nuggets','','9,99'],['10 nuggets','','14,49'],['20 nuggets','','19,49'],['Sauce algérienne ou andalouse','Le petit pot en extra','0,99'],['Coca-Cola, Sprite ou Fanta orange','Bouteille','3,99'],['Eau','','2,00']]]];
const plat=n=>{for(const c of C)for(const p of c[2])if(p[0]===n)return p};
const F=[['Tous','All',()=>1],['Poulet','Chicken',p=>/p/.test(p[4])],['Bœuf','Beef',p=>/b/.test(p[4])],['Ça pique','Spicy',p=>p[5]]];
const CAT=['Tacos','Gratins','Smash Burgers','Gourmet Burgers','Sandwiches','Poutines','Fries and Sides'];
const PH={'Sherby Love':'sherby','Chèvre miel':'chevre','Mr Poivre':'poivre','Savoyard':'savoyard','Philly Steak':'philly'};
const VRAI={'Crispy King':'crispy','DZ':'dz','Sherby Love':'sherby','Savoyard':'savoyard','Savoyard gratiné':'savoyard'};
let fi=0,oi=0;
$('#onglets').innerHTML=C.map((c,i)=>`<button role="tab" id="o${i}" aria-selected="false"></button>`).join('');
$('#filtre').insertAdjacentHTML('beforeend',F.map((f,i)=>`<button aria-pressed="${!i}"></button>`).join(''));
const aime=(a,n)=>L(`${a} % l'ont aimé`,`${a}% liked it`)+(n?L(`, ${n} votes`,`, ${n} votes`):'');
function liste(s){const l=C[oi][2].filter(oi?()=>1:F[fi][2]);
 $('#plats').innerHTML=l.map(p=>`<li><button data-plat="${p[0]}"><b>${nom(p[0])}</b><span class="p">${px(num(p[2]))}</span>${p[1]?`<small>${desc(p[1])}</small>`:''}${p[3]?`<span class="aime">${aime(...p[3])}</span>`:''}</button></li>`).join('');
 if(s){gsap.fromTo('#plats li',{y:24,opacity:0},{y:0,opacity:1,stagger:.025,duration:.35});ScrollTrigger.refresh()}}
function onglet(i,s){oi=i;const g=C[i][1];[...$('#onglets').children].forEach((b,j)=>b.setAttribute('aria-selected',i===j));$('#plats').setAttribute('aria-labelledby','o'+i);$('#filtre').hidden=i>0;
 $('#mfig').innerHTML=g[1]===2?`<p class="big mot-seul">${L(g[0],'2 or 3 patties')}</p>`:`<img class="${g[1]?'cut':''}" src="img/${g[0]}.webp" alt="${L(C[i][0],CAT[i])}, Cantine 75">`;liste(s);
 if(s)gsap.fromTo('#mfig>*',{scale:1.18,rotation:-7},{scale:1,rotation:0,duration:.6,ease:'back.out(1.5)'})}
const centre=b=>b.parentNode.scrollTo({left:b.offsetLeft-b.parentNode.clientWidth/2+b.offsetWidth/2,behavior:'smooth'});
const va2=y=>window.lenis?lenis.scrollTo(y):scrollTo({top:y,behavior:reduit?'auto':'smooth'});
[...$('#onglets').children].forEach((b,i)=>b.addEventListener('click',()=>{onglet(i,1);centre(b);
 if($('.corps').getBoundingClientRect().top<0){const t=$('.corps').getBoundingClientRect().top+scrollY-150;window.lenis?lenis.scrollTo(t,{immediate:true}):scrollTo(0,t)}}));
$$('#filtre button').forEach((b,i,a)=>b.addEventListener('click',()=>{fi=i;a.forEach((x,j)=>x.setAttribute('aria-pressed',i===j));liste(1)}));
$('#plats').addEventListener('pointerover',e=>{const n=PH[e.target.closest('button')?.dataset.plat],m=$('#mfig img');if(n&&m&&!m.src.endsWith('/'+n+'.webp')){m.src=`img/${n}.webp`;gsap.fromTo(m,{scale:.8,rotation:-10},{scale:1,rotation:0,duration:.45,ease:'back.out(2)'})}});

// ---------- accueil : leurs vrais tacos gratinés
const T=[
 {k:'crispy',p:'Crispy King',gr:2,a:['CRISPY','KING'],bg:'#e3221b',nu:'#130a10',lu:'#ff5a1f66',fg:'#fff',v:[95,283],i:['Escalope de poulet, nuggets, cheddar, oignons croustillants, frites, sauce samouraï, sauce fromagère. Gratiné au four.','Chicken cutlet, nuggets, cheddar, crispy onions, fries, samurai sauce, cheese sauce. Baked in the oven.']},
 {k:'dz',p:'DZ',gr:2,a:['DZ','GRATINÉ'],e:['BAKED','DZ'],bg:'#ffc21a',nu:'#120d08',lu:'#ffb30066',fg:'#141414',v:[96,259],i:['Poulet épicé, vache qui rit, oignons, olives, frites, sauce algérienne, sauce fromagère. Gratiné au four.','Spicy chicken, Laughing Cow cheese, onions, olives, fries, Algerian sauce, cheese sauce. Baked in the oven.']},
 {k:'sherby',p:'Sherby Love',gr:3,a:['SHERBY','LOVE'],bg:'#141414',nu:'#0b090d',lu:'#ff1f9f66',fg:'#fff',v:[96,913],i:['Bœuf haché, poulet, fromage en grains, cheddar, oignons croustillants, frites, sauce algérienne. Gratiné au brie.','Ground beef, chicken, cheese curds, cheddar, crispy onions, fries, Algerian sauce. Baked with brie.']},
 {k:'savoyard',p:'Savoyard gratiné',gr:0,a:['SAVOYARD','GRATINÉ'],e:['BAKED','SAVOYARD'],bg:'#17375e',nu:'#080f1c',lu:'#3f8cff55',fg:'#fff',v:0,i:['Poulet, fromage à raclette, bacon, champignons, frites, sauce fromagère. Gratiné au four à la mozzarella.','Chicken, raclette cheese, bacon, mushrooms, fries, cheese sauce. Baked with mozzarella.']}];
const GR=[['Sans','None',0],['Mozza','Mozza',3],['Mix cheddar mozza','Cheddar mozza mix',3],['Brie','Brie',3.5]];
const prixT=t=>num(plat(t.p)[2])+GR[t.gr][2];
const hero=$('.hero'),tilt=$('#tilt'),scene=$('.scene'),nuit=()=>document.documentElement.classList.contains('soir');
const place=()=>{petit.matches?$('.hero .in').insertBefore(scene,$('.fiche')):hero.insertBefore(scene,$('.hero .in'))};place();petit.addEventListener('change',()=>{place();ScrollTrigger.refresh()});
tilt.innerHTML=T.map(t=>`<div class="tac" style="--im:url(img/h-${t.k}.webp)"><img class="refl" src="img/h-${t.k}.webp" alt=""><img src="img/h-${t.k}.webp" alt="${t.p}, Cantine 75"><i class="omb"></i><i class="lum"></i></div>`).join('');
$('#choix').innerHTML=T.map((t,i)=>`<button aria-pressed="false" data-i2="${i}"><img src="img/h-${t.k}.webp" alt=""><span></span></button>`).join('');
const im=[...tilt.children],bt=[...$('#choix').children];let cur=-1,tl,pl=null;
const encre=()=>'#fff';
// ---------- mur au néon : leur mur de carreaux noirs, l'enseigne s'allume, le sol mouillé la reflète.
// Un shader calcule le mur, la lumière de l'enseigne et le reflet ; le nom vient du texte de la page.
const mur=(()=>{const c=$('#mur'),g=c.getContext('webgl',{alpha:false,antialias:false,powerPreference:'high-performance'});if(!g)return null;
const VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FS=`precision highp float;uniform vec2 R;uniform float s,on,t,yf,br;uniform vec2 m;uniform vec3 cA,cB;uniform sampler2D A,B;uniform vec2 dep;uniform vec4 lz;
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,r=0.;for(int i=0;i<4;i++){r+=a*ns(p);p=p*2.03+7.1;a*=.5;}return r;}
// chaque tranche de lettre s'allume à son tour, avec un petit raté
float al(float x){float k=floor((x-dep.x)/dep.y*7.);float d=.1+.55*h2(vec2(k,3.))+k*.03;float v=smoothstep(d,d+.06,on);v*=1.-.75*step(d+.1,on)*step(on,d+.15);return v;}
vec3 tx(vec2 p){vec2 u=vec2(p.x/R.x,p.y/R.y);return texture2D(A,clamp(u,0.,1.)).rgb;}
vec3 ty(vec2 p){vec2 u=vec2(p.x/R.x,p.y/R.y);return texture2D(B,clamp(u,0.,1.)).rgb;}
vec3 wall(vec2 p,float fl){float mo=smoothstep(.1,.95,on)*br;vec2 q=p-m*vec2(9.,5.)*s;vec3 a=tx(p),b=ty(p);
 vec2 T=vec2(118.,46.)*s;float l=floor(q.y/T.y);vec2 w=vec2(q.x+mod(l,2.)*T.x*.5,q.y);vec2 id=floor(w/T);vec2 f=w-id*T;
 vec2 e=min(f,T-f);float d=min(e.x,e.y)/s;vec2 n=vec2(0.);float be=1.-smoothstep(1.8,8.,d);
 if(e.x<e.y)n.x=(f.x<T.x*.5?-1.:1.)*be;else n.y=(f.y<T.y*.5?-1.:1.)*be;
 vec2 ti=vec2(h2(id+.3)-.5,h2(id+9.1)-.5);n+=ti*.34+(vec2(ns(q/s*.045),ns(q/s*.045+31.))-.5)*.16;
 float j=smoothstep(1.2,2.4,d);
 vec2 dl=(p-lz.xy)/lz.zw;float la=1./(1.+dot(dl,dl)*1.15);vec2 dr=(p-vec2(R.x*.74,R.y*.44))/(R.x*.30);
 vec3 lu=cA*(b.b*1.3+la*.8)+cA*.30/(1.+dot(dr,dr)*2.);
 vec2 o=n*92.*s+m*22.*s;vec3 ra=tx(p+o),rb=ty(p+o);
 float br1=.55+.45*h2(id+4.);
 vec3 c=vec3(.017,.016,.021)*(1.-.35*p.y/R.y)+lu*vec3(.30,.23,.27)*mo*br1;c+=cA*la*mo*pow(max(0.,1.-length(n-normalize(lz.xy-p+.1)*.32)*1.5),3.)*.55;
 c+=(cA*(ra.g*.62+ra.r*.5)+cB*(rb.g*0.+0.))*mo*br1*.9;
 vec2 G=vec2(ty(p+vec2(26.*s,0.)).b-ty(p-vec2(26.*s,0.)).b,ty(p+vec2(0.,26.*s)).b-ty(p-vec2(0.,26.*s)).b);
 c+=cA*max(0.,dot(n,G))*be*3.2*mo;c+=vec3(.05,.052,.06)*be*max(0.,-n.y)*.8;
 c*=mix(.12,1.,j);
 return c;}
vec3 tube(vec2 p){float o=al(p.x)*br;float o2=smoothstep(.78,.84,on)*br;vec3 a=tx(p);vec3 c=cA*a.g*1.25*o;c+=mix(cA,vec3(1.,.88,.96),.78)*a.r*1.12*o+vec3(.10,.08,.09)*a.r*(1.-o);
 c+=cB*a.b*0.;return c+cB*0.*o2;}
void main(){vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec3 c;
 if(p.y<yf){c=wall(p,0.);vec3 i=ty(p);float o2=smoothstep(.78,.83,on)*(1.-.7*step(.86,on)*step(on,.9))*br;
  c+=tube(p);c+=mix(cB,vec3(1.),.72)*i.r*1.2*o2+cB*i.g*1.1*o2+vec3(.09)*i.r*(1.-o2);
  c*=1.-.55*smoothstep(yf-60.*s,yf,p.y);}
 else{float k=(p.y-yf)/(R.y-yf);float z=1./(1.02-k*.86);vec2 fp=vec2((p.x-R.x*.5)*z/s/150.,z*7.5);
  float pu=smoothstep(.40,.62,fb(fp*vec2(.85,1.25)+3.));vec2 ond=(vec2(fb(fp*5.+vec2(0.,t*.12)),fb(fp*5.+17.))-.5)*mix(74.,13.,pu)*s*(.35+k);
  vec2 q=vec2(p.x+ond.x-m.x*14.*s*k,2.*yf-p.y+ond.y*2.4);
  float o=smoothstep(.2,.9,on)*br;vec3 a=tx(q),b=ty(q);vec3 re=cA*(a.g*1.0+a.r*.9)*al(q.x)+cB*(b.g+b.r*.7)*o+cA*b.b*.35*o;
  float rg=ns(fp*46.)*.5+ns(fp*90.)*.5;
  c=vec3(.014,.013,.017)+vec3(.02)*rg*(1.-pu);float lf=1./(1.+pow((p.x-lz.x)/lz.z,2.)*1.1)+.45/(1.+pow((p.x-R.x*.74)/(R.x*.28),2.)*2.);c+=cA*lf*(.05+.13*rg)*(1.-pu*.6)*o*(1.-k*.45);
  c+=re*mix(.13,.72,pu)*(1.-.45*k)*br;c+=vec3(.02,.02,.026)*pu;
  c*=.35+.65*smoothstep(0.,.10,k);}
 vec2 v=p/R-.5;c*=1.-.5*dot(v,v);c+=(h2(p+t)-.5)/200.;gl_FragColor=vec4(pow(max(c,0.),vec3(.92)),1.);}`;
const sh=(y,x)=>{const o=g.createShader(y);g.shaderSource(o,x);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))console.warn(g.getShaderInfoLog(o));return o},P=g.createProgram();
g.attachShader(P,sh(g.VERTEX_SHADER,VS));g.attachShader(P,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS))return null;g.useProgram(P);
g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const la=g.getAttribLocation(P,'a');g.enableVertexAttribArray(la);g.vertexAttribPointer(la,2,g.FLOAT,false,0,0);
const U={};['R','s','on','t','yf','br','m','cA','cB','A','B','dep','lz'].forEach(n=>U[n]=g.getUniformLocation(P,n));
const tex=[0,1].map(i=>{const x=g.createTexture();g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,x);[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]].forEach(([a,b])=>g.texParameteri(g.TEXTURE_2D,a,b));return x});g.uniform1i(U.A,0);g.uniform1i(U.B,1);
// petits dessins en néon, un par taco (dans un carré de 100)
const ICO={crispy:'M14 78 L8 30 L32 52 L50 18 L68 52 L92 30 L86 78 Z M16 90 L84 90',dz:'M50 8 C62 30 84 38 80 64 C77 84 63 94 50 94 C35 94 20 83 20 63 C20 48 30 42 34 28 C42 34 46 40 47 48 C53 38 54 24 50 8 Z',sherby:'M50 88 C18 64 8 48 10 32 C13 12 40 10 50 32 C60 10 87 12 90 32 C92 48 82 64 50 88 Z',savoyard:'M4 86 L36 24 L54 58 L66 38 L96 86 Z M26 44 L36 52 L46 44'};
const COU={crispy:[1,.72,.08],dz:[1,.34,.06],sherby:[1,.13,.16],savoyard:[.25,.72,1]};
const S={on:0,br:1,t:0,mx:0,my:0};let cB=COU.crispy,vu=true,sale=true;
function peins(k){const r=hero.getBoundingClientRect(),W=hero.clientWidth,H=hero.clientHeight,dp=Math.min(devicePixelRatio,petit.matches?1.6:1.25);
 if(c.width!==Math.round(W*dp)||c.height!==Math.round(H*dp)){c.width=Math.round(W*dp);c.height=Math.round(H*dp);g.viewport(0,0,c.width,c.height)}
 const e=Math.min(1.25,1700/W),w=Math.round(W*e),h=Math.round(H*e),nouv=()=>{const x=document.createElement('canvas');x.width=w;x.height=h;const y=x.getContext('2d');y.fillStyle='#000';y.fillRect(0,0,w,h);y.scale(e,e);y.lineJoin=y.lineCap='round';return y};
 const sp=[...$('#nom').querySelectorAll('span')],fs=parseFloat(getComputedStyle($('#nom')).fontSize);const lig=sp.map(s=>{const b=s.getBoundingClientRect(),x=document.createElement('canvas').getContext('2d');x.font=`${fs}px Neon`;const mt=x.measureText(s.textContent),pt=parseFloat(getComputedStyle(s).paddingTop),A=mt.fontBoundingBoxAscent,D=mt.fontBoundingBoxDescent,lh=b.height-pt;return{t:s.textContent,x:b.left-r.left,y:b.top-r.top+pt+(lh-A-D)/2+A,w:mt.width}});
 const texte=y=>lig.forEach(l=>y.fillText(l.t,l.x,l.y));
 // canal rouge : le tube ; vert : le halo ; bleu : la lumière large
 const halo=(y,des,coul,b)=>{y.save();y.shadowColor=coul;y.shadowBlur=b*e;y.shadowOffsetX=5000*e;y.translate(-5000,0);des(y);y.restore()};
 const a=nouv();a.font=`${fs}px Neon`;a.globalCompositeOperation='lighter';a.fillStyle='#f00';texte(a);a.fillStyle='#0f0';halo(a,texte,'#0f0',fs*.13);halo(a,texte,'#0c0',fs*.5);
 const b=nouv();b.font=`${fs}px Neon`;b.globalCompositeOperation='lighter';b.fillStyle='#00f';for(let i=0;i<2;i++)halo(b,texte,'#00f',fs*2.1);halo(b,texte,'#00f',fs*5);
 const cl=lig.reduce((m,l)=>l.w<m.w?l:m,lig[0]),ti=fs*.72,pa=new Path2D(ICO[k]),des=y=>{y.save();y.translate(cl.x+cl.w+fs*.26,cl.y-ti*.98);y.scale(ti/100,ti/100);y.lineWidth=8.5;y.stroke(pa);y.restore()};
 if(ICO[k]){b.strokeStyle='#f00';des(b);b.strokeStyle='#0f0';halo(b,des,'#0f0',fs*.16);halo(b,des,'#0b0',fs*.6)}
 [a,b].forEach((y,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,tex[i]);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,y.canvas)});
 cB=COU[k];const x0=Math.min(...lig.map(l=>l.x)),x1=Math.max(...lig.map(l=>l.x+l.w));g.uniform2f(U.dep,x0*dp,(x1-x0)*dp+1);const ym=(lig[0].y+lig[lig.length-1].y)/2-fs*.35;g.uniform4f(U.lz,(x0+x1)/2*dp,ym*dp,Math.max(x1-x0,W*.3)*.95*dp,fs*2.5*dp);
 const sc=scene.getBoundingClientRect();S.yf=(petit.matches?sc.top-r.top+sc.height*.62:H*.735)*dp;S.dp=dp;sale=true}
function trace(){g.uniform2f(U.R,c.width,c.height);g.uniform1f(U.s,S.dp*Math.min(1.15,Math.max(.62,hero.clientWidth/1400)));g.uniform1f(U.on,S.on);g.uniform1f(U.br,S.br);g.uniform1f(U.t,S.t%50);g.uniform1f(U.yf,S.yf);g.uniform2f(U.m,S.mx,S.my);g.uniform3f(U.cA,1,.16,.62);g.uniform3f(U.cB,...cB);g.drawArrays(g.TRIANGLES,0,3)}
new IntersectionObserver(x=>vu=x[0].isIntersecting).observe(hero);
let der=0,av=0,lent=0,nb=0,fige=reduit; // appareil lent : on garde l'image et l'allumage, sans la boucle
gsap.ticker.add(t=>{if(!vu||!S.yf)return;if(!fige&&av&&t-av<1&&nb<90){nb++;if(t-av>.05)lent++;if(nb===90&&lent>40){fige=true;S.fige=true}}av=t;const bouge=!fige&&t-der>.05;if(bouge){der=t;S.t=t}if(sale||bouge){sale=false;trace()}});
let tr;addEventListener('resize',()=>{clearTimeout(tr);tr=setTimeout(()=>cur>=0&&peins(T[cur].k),120)});
hero.classList.add('gl');if(location.hash==='#debug')window.mur={S,sale:()=>sale=true};return{S,peins,sale:()=>sale=true,copie(d){trace();d.width=c.width;d.height=c.height;d.getContext('2d').drawImage(c,0,0)}}})();
// vapeur derrière le taco
{const c=$('#vap'),g=c.getContext('webgl',{alpha:true,premultipliedAlpha:true});if(g){c.width=240;c.height=300;g.viewport(0,0,240,300);const sh=(y,x)=>{const o=g.createShader(y);g.shaderSource(o,x);g.compileShader(o);return o},P=g.createProgram();g.attachShader(P,sh(g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
g.attachShader(P,sh(g.FRAGMENT_SHADER,`precision highp float;uniform float t;float h(vec2 p){p=fract(p*vec2(123.3,456.2));p+=dot(p,p+45.3);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float f(vec2 p){return n(p)*.5+n(p*2.1+3.)*.27+n(p*4.3+9.)*.15+n(p*8.7)*.08;}
void main(){vec2 u=gl_FragCoord.xy/vec2(240.,300.);vec2 p=vec2(u.x*5.2,u.y*1.7-t*.16);p.x+=(f(vec2(u.x*2.,u.y*2.2-t*.13)+4.)-.5)*3.2*u.y;float d=f(p);d=smoothstep(.40,.80,d);
 float m=smoothstep(.02,.4,u.y)*(1.-smoothstep(.55,1.,u.y))*smoothstep(0.,.32,u.x)*(1.-smoothstep(.68,1.,u.x));float a=d*m*.5;gl_FragColor=vec4(mix(vec3(1.,.93,.96),vec3(1.,.62,.84),u.y)*a,a);}`));
g.linkProgram(P);g.useProgram(P);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const l=g.getAttribLocation(P,'a');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);const u=g.getUniformLocation(P,'t');let vu=true,d=0;new IntersectionObserver(x=>vu=x[0].isIntersecting).observe(hero);
const v=t=>{g.uniform1f(u,t);g.drawArrays(g.TRIANGLES,0,3)};v(3);if(!reduit)gsap.ticker.add(t=>{if(vu&&!mur?.S.fige&&t-d>.04){d=t;v(t%600)}})}}
function pose(i){const t=T[i],c=encre(t)==='#fff',m=L(t.a,t.e||t.a);if(!$('#nav').classList.contains('plein'))$('#nav').style.setProperty('--nc',encre(t));
 $('#cta').className='btn '+(c?'w':'');if(!pl)$('#navcta').className='btn '+(c?'w':'');
 const n=$('#nom');n.style.setProperty('--n',Math.max(6,...m.map(x=>x.length)));n.innerHTML=m.map((x,j)=>`<span><i>${x}</i></span>`).join('');$('#ing').textContent=L(...t.i);$('#cta').textContent=L('Ajouter, ','Add, ')+px(prixT(t));
 $('#vote').innerHTML=t.v?L(`<b>${t.v[0]} %</b> l'ont aimé, ${t.v[1]} votes sur Uber Eats`,`<b>${t.v[0]}%</b> liked it, ${t.v[1]} votes on Uber Eats`):'';bt.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));mur?.peins(t.k)}
const N=mur?mur.S:{on:0,br:1},maj=()=>mur?.sale();
// au chargement l'enseigne s'allume ; ensuite elle reste allumée et le nom passe en fondu
function va(i,d=1.5){if(i===cur)return;const old=cur;cur=i;if(tl)tl.progress(1);const n=im[i],o=im[old],fo=$('#fondu');tl=gsap.timeline({onUpdate:maj});
 if(!o){tl.add(()=>{pose(i);N.on=0;N.br=1},0).set(n,{visibility:'visible'},.01).fromTo(N,{on:0},{on:1,duration:d,ease:'none',immediateRender:false},.02);
  if(reduit)tl.fromTo(n,{opacity:0},{opacity:1,duration:.6,immediateRender:false},.02);
  else tl.fromTo(n,{opacity:0,xPercent:-16,yPercent:-10,scale:.86,rotation:-7},{opacity:1,xPercent:0,yPercent:0,scale:1,rotation:0,duration:.95,ease:'back.out(1.3)',immediateRender:false},.12);
  tl.fromTo(n,{filter:'brightness(.12) saturate(.6)'},{filter:'brightness(1) saturate(1)',duration:.75,ease:'power2.out',immediateRender:false},.75).set(n,{clearProps:'filter'});return}
 N.on=N.br=1;if(mur)mur.copie(fo);pose(i);tl.fromTo(fo,{opacity:mur?1:0},{opacity:0,duration:.4,ease:'none'},0).set(n,{visibility:'visible'},0);
 if(reduit){tl.fromTo(n,{opacity:0},{opacity:1,duration:.35},0).to(o,{opacity:0,duration:.3},.12)}
 else{tl.to(o,{xPercent:62,rotation:7,opacity:0,duration:.36,ease:'power2.in'},0).fromTo(n,{opacity:0,xPercent:-34,scale:.94,rotation:-6},{opacity:1,xPercent:0,scale:1,rotation:0,duration:.62,ease:'power3.out'},.14)}
 tl.set(o,{visibility:'hidden',opacity:1,xPercent:0,rotation:0},.45).fromTo('#ing',{opacity:0},{opacity:1,duration:.3},.05)}
let stop=false;
bt.forEach((b,i)=>b.addEventListener('click',()=>{stop=true;va(i);centre(b)}));
$('#cta').addEventListener('click',()=>{stop=true;const t=T[cur];monte(t.p,{gr:t.gr})});
if(matchMedia('(hover:hover)').matches){const rx=gsap.quickTo(tilt,'rotationX',{duration:.6}),ry=gsap.quickTo(tilt,'rotationY',{duration:.6});gsap.set(tilt,{transformOrigin:'50% 80%'});hero.addEventListener('pointermove',e=>{gsap.to(N,{mx:e.clientX/innerWidth*2-1,my:e.clientY/innerHeight*2-1,duration:.7,onUpdate:maj,overwrite:'auto'});ry((e.clientX/innerWidth-.5)*12);rx(-(e.clientY/innerHeight-.5)*7)})}
gsap.to(tilt,{yPercent:-8,ease:'none',scrollTrigger:{trigger:hero,start:'top top',end:'bottom top',scrub:SC}});

if(!reduit)gsap.to(im,{y:-13,duration:2.6,ease:'sine.inOut',yoyo:true,repeat:-1});
if(!reduit){const l=new Lenis({anchors:{offset:-70}});l.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>l.raf(t*1000));gsap.ticker.lagSmoothing(0);window.lenis=l}
const suis=()=>{const v=scrollY>70;if(v!==pl){pl=v;$('#nav').classList.toggle('plein',v);$('#nav').style.setProperty('--nc','#fff');$('#navcta').className='btn '+(v?'r':encre(T[cur])==='#fff'?'w':'')}$('#mob').classList.toggle('on',scrollY>hero.offsetHeight-300)};
// ---------- film
// film : le défilement monte le taco. [mot, phrase, début, fin, poids, ligne du ticket]
{const E=[['SAMOURAÏ','SAMURAI','La sauce d\'abord. Ça pique grave.','Sauce first. It\'s seriously hot.',0,.5,1,'Sauce samouraï','Samurai sauce'],['CHEDDAR','CHEDDAR','Direct sur la sauce, pour que ça fonde.','Right on the sauce, so it melts.',.68,1.48,1,'Cheddar','Cheddar'],['FRITES','FRIES','Dedans. Pas à côté.','Inside. Not on the side.',1.58,1.84,.9,'Frites','Fries'],['POULET','CHICKEN','De la poitrine, puis des croquettes par-dessus.','Chicken breast, then nuggets on top.',1.9,2.64,1,'Poulet et croquettes','Chicken and nuggets'],['LA|SAUCE','CHEESE|SAUCE','Fromagère, faite maison, à la louche.','Homemade, by the ladle.',2.7,3.62,1,'Sauce fromagère maison','Homemade cheese sauce'],['ON|ROULE','ROLL|IT','Bien serré.','Nice and tight.',3.74,4.1,.8],['ON|GRATINE','BAKE|IT','Cheddar et mozza, puis au four.','Cheddar and mozza, then the oven.',4.24,5.1,1.1,'Gratiné mix, 3 $','Baked mix, $3'],['BACON','BACON','Avec des oignons croustillants.','With crispy onions.',5.36,7.8,1.2,'Oignons croustillants','Crispy onions'],['ON|COUPE','CUT|IT','Doucement.','Easy now.',8.0,11.1,1.1],['À|TABLE','DIG|IN','Une dinguerie. Il t\'attend sur King.','It\'s insane. It\'s waiting for you on King.',11.4,14.6,1.5]];
const v=$('#fvid'),im=$('#fimg'),S=E.reduce((s,e)=>s+e[6],0);let q=0;E.forEach(e=>{e.a=q/S;q+=e[6];e.b=q/S});
$('#pas').innerHTML=E.map(()=>'<b></b>').join('');const pas=[...$('#pas').children];
let tk=[];const billet=()=>{$('#tk').innerHTML=E.map((e,i)=>e[7]?`<li data-i="${i}"><span><em>${L(e[7],e[8])}</em></span></li>`:'').join('')+`<li class="tot" data-i="9"><span><em>${px(20.99)}</em></span></li>`;tk=$$('#tk li')};billet();
let k=-1,but=0,cu=0,ok=false;
const mot=(i,s)=>{const e=E[i];const m=L(e[0],e[1]).split('|');$('#etape').style.setProperty('--n',Math.max(5,...m.map(x=>x.length)));$('#etape').innerHTML=m.map(x=>`<span><i>${x}</i></span>`).join('');$('#dit').textContent=L(e[2],e[3]);im.src=`img/e${i}.webp`;tk.forEach(l=>l.classList.toggle('la',+l.dataset.i<=i));if(s)gsap.fromTo('#etape i',{yPercent:s>0?115:-115},{yPercent:0,duration:.42,stagger:.05,ease:'power4.out'})};
const avance=p=>{let i=E.findIndex(e=>p<e.b);if(i<0)i=E.length-1;const e=E[i],f=Math.min(1,(p-e.a)/(e.b-e.a));but=e[4]+(e[5]-e[4])*Math.min(1,f*1.12);if(i!==k){const s=k<0?0:i-k;k=i;mot(i,s);cu=but;pousse(but)}pas.forEach((b,j)=>b.style.setProperty('--k',j<i?1:j>i?0:f))};
const pousse=t=>{if(ok&&!v.seeking&&Math.abs(v.currentTime-t)>.012)v.currentTime=t};
let blob=0;v.style.opacity=0;v.addEventListener('loadeddata',()=>{if(!blob&&(!v.seekable.length||v.seekable.end(0)<1)){blob=1;fetch(v.src).then(r=>r.blob()).then(b=>{v.src=URL.createObjectURL(b);v.load()}).catch(()=>{});return}ok=true;v.currentTime=but||.01});v.addEventListener('seeked',()=>{v.style.opacity=1;if(!auto)pousse(cu)});v.addEventListener('error',()=>{ok=false;v.style.opacity=0});
const charge=()=>{if(v.src)return;v.src=matchMedia('(max-width:820px)').matches?'vid/film-m.mp4':'vid/film.mp4';v.load()};
new IntersectionObserver((x,o)=>{if(x[0].isIntersecting){charge();o.disconnect()}},{rootMargin:'120% 0px'}).observe($('#film'));
addEventListener('touchstart',()=>{if(v.src)v.play().then(()=>v.pause()).catch(()=>{})},{once:true,passive:true}); // iPhone : débloque la lecture
// ordi : lecture continue ; la molette fait sauter plus vite, remonter recule
let auto=!petit.matches,joue=true,vu=false,iS=0;
const E2=i=>E[i+1]?E[i+1][4]:E[i][5],allure=i=>Math.min(1.15,(E2(i)-E[i][4])/.95);
const suit=(s)=>{let i=E.findIndex(e=>s.progress<e.b);if(i<0)i=E.length-1;if(i!==iS){const haut=i<iS;iS=i;if(haut&&ok&&k>i){v.currentTime=E[Math.max(i,k-1)][4]+.01;cu=but=v.currentTime}}};
const film=()=>{if(!ok||v.seeking)return;const t=v.currentTime;let i=E.findIndex((e,n)=>t<E2(n));if(i<0)i=E.length-1;
 if(i!==k){const s=i-k;k=i;mot(i,s)}pas.forEach((b,n)=>b.style.setProperty('--k',n<i?1:n>i?0:Math.min(1,(t-E[i][4])/(E2(i)-E[i][4]))));
 const ecart=E[iS][4]-t;v.playbackRate=ecart>.2?Math.min(4,1.3+ecart*1.3):Math.max(.3,allure(i));
 if(vu&&joue&&t<14.6){if(v.paused)v.play().catch(()=>{auto=false})}else if(!v.paused)v.pause()};
new IntersectionObserver(x=>{vu=x[0].isIntersecting;if(!vu&&auto){v.pause();if($('#film').getBoundingClientRect().top>0&&ok){v.currentTime=.01}}},{threshold:.7}).observe($('.fx .ecran'));
$('#pause').onclick=e=>{joue=!joue;if(joue&&v.currentTime>14.5)v.currentTime=.01;e.currentTarget.classList.toggle('non',!joue)};
window.filmLangue=()=>{billet();mot(Math.max(0,k),0)};avance(0);ScrollTrigger.create({trigger:'#film',start:'top top',end:'bottom bottom',onUpdate:s=>auto?suit(s):avance(s.progress),onRefresh:s=>auto?suit(s):avance(s.progress)});
gsap.ticker.add(()=>{if(auto)return film();if(Math.abs(but-cu)<.004){if(ok&&Math.abs(v.currentTime-cu)>.05)pousse(cu);return}cu+=(but-cu)*.28;pousse(cu)});
gsap.fromTo('.ecran',{scale:.82,rotation:-4},{scale:1,rotation:0,ease:'none',scrollTrigger:{trigger:'#film',start:'top bottom',end:'top top',scrub:SC}});
}
// pile de cartes
const M=$$('.mot');if(!petit.matches)M.forEach((m,i)=>{if(i<M.length-1)gsap.to(m,{scale:.9,ease:'none',scrollTrigger:{trigger:M[i+1],start:'top bottom',end:'top top',scrub:SC}});
 gsap.fromTo(m.querySelector('figure img'),{scale:1.22},{scale:1,ease:'none',scrollTrigger:{trigger:m,start:'top bottom',end:'top top',scrub:SC}})});
// ---------- valeurs nutritives, pour rire
{const V=$$('#val [data-va]'),ecrit=(e,n)=>e.textContent=Math.round(n)+(e.dataset.u?L(e.dataset.u,e.dataset.u.replace(' %','%')):'');V.forEach(e=>ecrit(e,0));
let fait=0;ScrollTrigger.create({trigger:'#val',start:'top 72%',once:true,onEnter(){fait=1;V.forEach((e,i)=>{const o={n:0};gsap.to(o,{n:+e.dataset.va,duration:reduit?.01:1.1,delay:reduit?0:i*.12,ease:'power2.out',onUpdate:()=>ecrit(e,o.n)})});
 if(!reduit)gsap.fromTo('#tampon',{scale:3.4,opacity:0},{scale:1,opacity:1,duration:.32,delay:1.25,ease:'power4.in',onComplete:()=>gsap.fromTo('#val',{x:-5,y:4},{x:0,y:0,duration:.5,ease:'elastic.out(1,.3)'})})}});
gsap.fromTo('#val',{rotation:7},{rotation:-3,ease:'none',scrollTrigger:{trigger:'#nutri',start:'top bottom',end:'bottom top',scrub:SC}});
window.valLangue=()=>V.forEach(e=>ecrit(e,fait?+e.dataset.va:0))}
// ---------- gratinés : le rail glisse avec la page, les vidéos jouent quand on les voit
{const r=$('#rail');gsap.fromTo(r,{x:()=>innerWidth*.12},{x:()=>Math.min(0,innerWidth-r.scrollWidth),ease:'none',scrollTrigger:{trigger:'#gratine',start:'top 70%',end:'bottom 55%',scrub:SC,invalidateOnRefresh:true}});
const B=$$('[data-boucle]');B.forEach(v=>{v.style.opacity=0;v.addEventListener('loadeddata',()=>v.style.opacity=1)});
const io=new IntersectionObserver(x=>x.forEach(({target:v,isIntersecting:o})=>{v.vu=o;if(o&&!v.src){v.src=v.dataset.boucle;v.preload='auto';v.load()}if(!reduit)o?v.play().catch(()=>{}):v.pause()}),{rootMargin:'10% 20%'});B.forEach(v=>io.observe(v));
if(reduit)ScrollTrigger.create({trigger:'#gratine',start:'top bottom',end:'bottom top',onUpdate:s=>B.forEach(v=>{if(v.vu&&v.duration&&!v.seeking)v.currentTime=(s.progress*v.duration*1.2)%v.duration})});
gsap.from('.grat h2',{yPercent:40,rotation:-3,ease:'none',scrollTrigger:{trigger:'.grat',start:'top bottom',end:'top 25%',scrub:SC}})}
// fromage qui coule du mur jaune sur la salle : relief calculé dans un shader, éclairé par en haut à gauche
{const c=$('#coule'),g=c.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false});if(g){
const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);return o},P=g.createProgram();
g.attachShader(P,sh(g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
g.attachShader(P,sh(g.FRAGMENT_SHADER,`precision highp float;uniform vec2 R;uniform float p,s,t;
float h1(float n){return fract(sin(n*91.7)*4371.3);}
float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float seg(vec2 q,float y1,float r0,float r1){float h=clamp(q.y/max(y1,1.),0.,1.);float r=mix(r0,r1,smoothstep(.55,1.,h));return length(vec2(q.x,q.y-h*y1))-r;}
float D(vec2 q){float d=q.y-14.*s;float W=R.x/s;float n=max(5.,floor(W/118.));float w=R.x/n;
 for(int i=0;i<20;i++){float f=float(i);if(f>=n)break;float a=h1(f+1.),b=h1(f+7.3),e=h1(f+3.9);
  float x=(f+.5+(a-.5)*.55)*w;float L=R.y*(.16+.66*b*b+.12*e)*smoothstep(0.,1.,p*1.25-.25*a);L*=1.+.03*sin(t*1.3+f*2.);
  float r=s*(9.+9.*e);d=smin(d,seg(q-vec2(x,0.),L,r*1.15,r*(1.35+.35*a)),34.*s);}
 return d;}
void main(){vec2 q=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);float d=D(q);float al=clamp(.5-d,0.,1.);if(al<=0.){
  float o=D(q-vec2(5.,12.)*s);float k=.42*(1.-smoothstep(-6.*s,16.*s,o));gl_FragColor=vec4(0.,0.,0.,k);return;}
 vec2 e=vec2(1.5,0.);vec2 G=vec2(D(q+e.xy)-D(q-e.xy),D(q+e.yx)-D(q-e.yx))/3.;
 float T=clamp(-d/(17.*s),0.,1.);float z=sqrt(max(0.,1.-(1.-T)*(1.-T)));vec3 N=normalize(vec3(G*(1.-T),z+.02));
 vec3 L=normalize(vec3(-.5,-.75,.62));float df=dot(N,L);float fl=dot(vec3(0.,0.,1.),L);
 vec3 B=vec3(1.,.7608,.102);vec3 col=B*(1.+.55*(df-fl));col=mix(col,vec3(.93,.45,.02),pow(1.-z,2.)*.75);
 float sp=pow(max(0.,dot(N,normalize(L+vec3(0.,0.,1.)))),70.);col+=sp*.85*(1.-T);
 gl_FragColor=mix(vec4(0.,0.,0.,.3),vec4(clamp(col,0.,1.),1.),al);}`));
g.linkProgram(P);if(g.getProgramParameter(P,g.LINK_STATUS)){g.useProgram(P);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(P,0,'a');const al=g.getAttribLocation(P,'a');g.enableVertexAttribArray(al);g.vertexAttribPointer(al,2,g.FLOAT,false,0,0);
const U=n=>g.getUniformLocation(P,n),uR=U('R'),uP=U('p'),uS=U('s'),uT=U('t');let pr=0,vu=false,sale=true;
const taille=()=>{const s=Math.min(devicePixelRatio,1.5);c.width=Math.round(c.clientWidth*s);c.height=Math.round(c.clientHeight*s);g.viewport(0,0,c.width,c.height);g.uniform2f(uR,c.width,c.height);g.uniform1f(uS,s*Math.min(1.25,Math.max(.72,c.clientWidth/1300)));sale=true};taille();new ResizeObserver(taille).observe(c);
new IntersectionObserver(x=>{vu=x[0].isIntersecting}).observe(c);
ScrollTrigger.create({trigger:'.salle',start:'top 96%',end:'top 8%',onUpdate:x=>{pr=x.progress;sale=true},onRefresh:x=>{pr=x.progress;sale=true}});
gsap.ticker.add(t=>{if(!vu||(reduit&&!sale))return;sale=false;g.uniform1f(uP,pr);g.uniform1f(uT,reduit?0:t);g.drawArrays(g.TRIANGLES,0,3)})}else c.remove()}else c.remove()}
// ---------- néon
gsap.fromTo('[data-par]',{yPercent:-5},{yPercent:5,ease:'none',scrollTrigger:{trigger:'.salle',scrub:SC}});
$$('#neon span').forEach((s,i)=>gsap.fromTo(s,{opacity:.12},{keyframes:{opacity:[.12,1,.2,1,.45,1]},duration:.7,delay:i*.28,ease:'none',scrollTrigger:{trigger:'#neon',start:'top 78%'}}));
// billets accrochés
$$('.tick').forEach((t,i)=>gsap.fromTo(t,{rotation:[-9,8,-7,9][i],y:-24},{rotation:[-1.4,1.1,-.8,1.3][i],y:0,duration:1.5,ease:'elastic.out(1,.45)',delay:i*.12,scrollTrigger:{trigger:'.tickets',start:'top 82%'}}));
// ---------- heures, à l'heure de Sherbrooke
const H=[['Dimanche','Sunday',16,22],['Lundi','Monday',11.5,22],['Mardi','Tuesday',11.5,22],['Mercredi','Wednesday',12.5,22],['Jeudi','Thursday',11.5,23],['Vendredi','Friday',14,23],['Samedi','Saturday',12,23]];
const hm=x=>lang==='en'?`${(x|0)>12?(x|0)-12:x|0}${x%1?':30':''} ${x>=12?'p.m.':'a.m.'}`:`${x|0} h${x%1?' 30':''}`;
const ici=()=>new Date(new Date().toLocaleString('en-US',{timeZone:'America/Toronto'}));
function ouvert(){const d=ici(),J=d.getDay(),t=d.getHours()+d.getMinutes()/60,[,,a,b]=H[J],o=t>=a&&t<b,m=H[(J+1)%7][2];
 const s=o?L(`Ouvert, jusqu'à ${hm(b)}`,`Open until ${hm(b)}`):t<a?L(`Fermé, on ouvre à ${hm(a)}`,`Closed, opens at ${hm(a)}`):L(`Fermé, on ouvre demain à ${hm(m)}`,`Closed, opens tomorrow at ${hm(m)}`);
 $$('[data-ouvert]').forEach(e=>{e.textContent=e.classList.contains('de')&&petit.matches?(o?L('Ouvert','Open'):L('Fermé','Closed')):s;e.classList.toggle('non',!o)});return [J,s]}
const heures=()=>{const J=ouvert()[0];$('#h').innerHTML=[1,2,3,4,5,6,0].map(d=>`<li class="${d===J?'auj':''}"><span>${L(H[d][0],H[d][1])}${d===J?L(" (aujourd'hui)",' (today)'):''}</span><span>${hm(H[d][2])} ${L('à','to')} ${hm(H[d][3])}</span></li>`).join('')};heures();setInterval(ouvert,60000);
gsap.from('#h li',{x:80,opacity:0,stagger:.06,duration:.5,ease:'power3.out',scrollTrigger:{trigger:'#h',start:'top 85%'}});
gsap.fromTo('#g75',{yPercent:60},{yPercent:0,ease:'none',scrollTrigger:{trigger:'#g75',start:'top bottom',end:'bottom bottom',scrub:SC}});
$('#conf').onclick=()=>$('#dlg').showModal();

// ---------- panier de démonstration : options et prix lus sur leur menu en ligne
const TA=[['Régulier','Regular',0],['XL, double viande','XL, double meat',4.5],['XXL, triple viande','XXL, triple meat',9.99]];
const EX=[['Bacon de bœuf','Beef bacon',3],['Raclette','Raclette',2.5],['Boursin','Boursin',2],['Chèvre','Goat cheese',2],['Œuf','Egg',2],['Oignons caramélisés','Caramelized onions',2],['Vache qui rit','Laughing Cow',1.5],['Cheddar','Cheddar',1],['Miel','Honey',.75],['Champignons','Mushrooms',.75],['Olives','Olives',.75],['Sauce algérienne','Algerian sauce',.7],['Sauce andalouse','Andalouse sauce',.5],['Salade','Lettuce',.75],['Tomate','Tomato',.75],['Oignon','Onion',.75]];
const SA=[['Pas épicé','Not spicy'],['Sans oignons','No onions'],['Sans frites dedans','No fries inside'],['Sans sauce fromagère','No cheese sauce']];
const PT=[['Large','Large',0],['XL','XL',3]],PX=[['Extra fromage en grains','Extra cheese curds',3.5],['Extra sauce poutine','Extra gravy',2.5],['Sauce algérienne','Algerian sauce',.7],['Sauce andalouse','Andalouse sauce',.5]];
let P=[];try{P=JSON.parse(garde('panier')||'[]').filter(l=>plat(l.n))}catch(e){}
const pan=$('#pan'),taco=n=>C[0][2].some(p=>p[0]===n);let M1=null,fini=false;
const jeu=n=>taco(n)?{ta:TA,ex:EX,sa:SA,gr:GR}:n==='Poutine classique'?{ta:PT,ex:PX,sa:[]}:{ta:[],ex:[],sa:[]};
const prixL=l=>{const j=jeu(l.n);return num(plat(l.n)[2])+(j.ta[l.ta]?.[2]||0)+(j.gr&&l.ta<2?GR[l.gr][2]:0)+l.ex.reduce((s,i)=>s+j.ex[i][2],0)};
const detail=l=>{const j=jeu(l.n);return[l.ta&&L(...j.ta[l.ta]),j.gr&&l.gr&&l.ta<2&&L('Gratiné ','Baked, ')+L(...GR[l.gr]).toLowerCase(),...l.ex.map(i=>L(...j.ex[i])),...l.sa.map(i=>L(...SA[i]))].filter(Boolean).join(', ')};
const nb=()=>P.reduce((s,l)=>s+l.q,0),st=()=>P.reduce((s,l)=>s+l.q*prixL(l),0);
function compte(s){garde('panier',JSON.stringify(P));const n=nb();$('#navcta').textContent=n?L(`Panier (${n})`,`Cart (${n})`):L('Commander','Order');$('#mobcta').textContent=n?L(`Panier (${n}), `,`Cart (${n}), `)+px(st()):L('Commander','Order');if(s)gsap.fromTo(petit.matches&&pl?'#mobcta':'#navcta',{scale:1.22},{scale:1,duration:.5,ease:'elastic.out(1,.4)'})}
const ouvre=()=>{if(!pan.open){pan.showModal();window.lenis?.stop();if(!reduit)gsap.fromTo(pan,petit.matches?{yPercent:100}:{xPercent:100},{xPercent:0,yPercent:0,duration:.42,ease:'power4.out'})}};
pan.addEventListener('close',()=>{window.lenis?.start();fini=false;M1=null});pan.addEventListener('click',e=>{if(e.target===pan)pan.close()});
const tete=()=>`<header><span class="demo">${L('Panier de démonstration','Demo cart')}</span><button class="x" data-a="x" aria-label="${L('Fermer','Close')}">✕</button></header>`;
const photo=l=>l.gr&&l.ta<2&&VRAI[l.n]?`h-${VRAI[l.n]}`:l.n==='Savoyard gratiné'?'h-savoyard':PH[l.n]||null;
function monte(n,o={}){M1={n,ta:0,gr:0,ex:[],sa:[],q:1,...o};fini=false;dessine();ouvre();pan.querySelector('.corp').scrollTop=0}
const op=(t,nm,l,v,off,de=0,a=l.length)=>l.length?`<fieldset class="gp"><legend>${t}</legend><div class="op">${l.map((x,i)=>i<de||i>=a?'':`<label><input type="${nm==='ta'||nm==='gr'?'radio':'checkbox'}" name="${nm}" value="${i}" ${(Array.isArray(v)?v.includes(i):v===i)?'checked':''} ${off?'disabled':''}>${L(x[0],x[1])}${x[2]?` <em>+${px(x[2])}</em>`:''}</label>`).join('')}</div></fieldset>`:'';
const img=l=>{const f=photo(l);return f?`<img class="${f[1]==='-'?'':'r'}" src="img/${f}.webp" alt="">`:''};
function dessine(){if(M1){const l=M1,j=jeu(l.n),p=plat(l.n);
 pan.innerHTML=tete()+`<div class="corp">${taco(l.n)||photo(l)?`<div class="phot" ${photo(l)?'':'hidden'}>${img(l)}</div>`:''}<h2 id="pt">${nom(l.n)}</h2><p>${desc(p[1])}</p>${op(L('On part sur quoi ?','What size?'),'ta',j.ta,l.ta)}${j.gr?op(L('Gratiné au four','Baked in the oven'),'gr',GR,l.ta===2?0:l.gr,l.ta===2):''}${j.gr&&l.ta===2?`<p style="margin-top:10px">${L('Pas de gratiné sur le XXL.','No baking on the XXL.')}</p>`:''}${j.gr?op(L('Salade, tomate, oignon ?','Lettuce, tomato, onion?'),'ex',j.ex,l.ex,0,13,16)+op(L('Une sauce en plus ?','Extra sauce?'),'ex',j.ex,l.ex,0,11,13)+op(L('On rajoute quoi, chef ?','What else, chef?'),'ex',j.ex,l.ex,0,0,11):op(L('On rajoute quoi, chef ?','What else, chef?'),'ex',j.ex,l.ex)}${op(L('On enlève quoi ?','Leave something out?'),'sa',j.sa,l.sa)}</div><div class="bas"><span class="qt"><button data-a="m-" aria-label="${L('Un de moins','One less')}">−</button><b>${l.q}</b><button data-a="m+" aria-label="${L('Un de plus','One more')}">+</button></span><button class="btn r" data-a="ok">${L('Ajouter, ','Add, ')}<span id="pxm">${px(prixL(l)*l.q)}</span></button></div>`}
 else if(fini){pan.innerHTML=tete()+`<div class="corp"><h2 id="pt">${L("C'est carré, chef !",'All good, chef!')}</h2><p><b>${L("C'est une démonstration : rien n'a été envoyé ni payé.",'This is a demo: nothing was sent or paid.')}</b></p><p>${L('Sur le vrai site, ta commande arriverait directement à la cuisine du 96, rue King Ouest.','On the real site, your order would go straight to the kitchen at 96 King Street West.')}</p><p>${L("Tu as faim pour vrai ? Commande sur notre page actuelle ou appelle au 819 566-7777.",'Actually hungry? Order on our current page or call 819 566-7777.')}</p></div><div class="bas"><a class="btn r" href="${URLC}">${L('Commander pour vrai','Order for real')}</a></div>`}
 else{const s=st(),a=s*.05,b=s*.09975,sug=['Frites pour deux','Coca-Cola, Sprite ou Fanta orange','Sauce algérienne ou andalouse'].filter(n=>!P.some(l=>l.n===n));
 pan.innerHTML=tete()+(P.length?`<div class="corp"><h2 id="pt">${L('Ton panier','Your cart')}</h2>${P.map((l,i)=>`<div class="li"><b class="nm">${nom(l.n)}</b><span class="pr">${px(prixL(l)*l.q)}</span><small>${detail(l)}</small><span class="qt"><button data-a="-" data-n="${i}" aria-label="${L('Un de moins','One less')}">−</button><b>${l.q}</b><button data-a="+" data-n="${i}" aria-label="${L('Un de plus','One more')}">+</button></span></div>`).join('')}${sug.length?`<p style="margin:20px 0 0;font-weight:800">${L('Et avec ça, chef ?','Anything else, chef?')}</p><div class="av">${sug.map(n=>`<button data-a="s" data-n="${n}">${nom(n)}, ${px(num(plat(n)[2]))}</button>`).join('')}</div>`:''}<div class="tot"><div><span>${L('Sous-total','Subtotal')}</span><span>${px(s)}</span></div><div><span>${L('TPS 5 %','GST 5%')}</span><span>${px(a)}</span></div><div><span>${L('TVQ 9,975 %','QST 9.975%')}</span><span>${px(b)}</span></div><div class="t"><span>Total</span><span>${px(s+a+b)}</span></div></div><p class="pt">${L('Pour emporter, 96, rue King Ouest. ','Pickup, 96 King Street West. ')}${ouvert()[1]}</p></div><div class="bas"><button class="btn r" data-a="fin">${L('Passer la commande','Place the order')}</button></div>`
 :`<div class="corp vide"><h2 id="pt">${L("T'as pas la dalle ?","Not hungry?")}</h2><p>${L('Ton panier est vide. Ça se règle vite.','Your cart is empty. Easy fix.')}</p></div><div class="bas"><button class="btn r" data-a="menu">${L('Voir le menu','See the menu')}</button></div>`)}}
pan.addEventListener('change',e=>{const i=e.target,l=M1;if(!l)return;const k=i.name,v=+i.value;if(k==='ta'||k==='gr')l[k]=v;else l[k]=i.checked?[...l[k],v].sort((a,b)=>a-b):l[k].filter(x=>x!==v);
 if(k==='ta'){const s=pan.querySelector('.corp').scrollTop;dessine();pan.querySelector('.corp').scrollTop=s;pan.querySelector(`[name=ta][value="${v}"]`)?.focus()}
 if(k==='gr'){const f=pan.querySelector('.phot');if(f){f.hidden=!photo(l);f.innerHTML=img(l);const g=f.firstChild;if(g&&!reduit)gsap.fromTo(g,{x:180},{x:0,duration:.5,ease:'back.out(1.3)'})}}
 $('#pxm').textContent=px(prixL(l)*l.q);if(!reduit)gsap.fromTo('#pxm',{y:-9},{y:0,duration:.35,ease:'back.out(3)'})});
const ajoute=l=>{const m=P.find(x=>x.n===l.n&&detail(x)===detail(l));m?m.q+=l.q:P.push(l)};
pan.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,n=b.dataset.n;
 if(a==='x')pan.close();
 else if(a==='m+'||a==='m-'){M1.q=Math.max(1,M1.q+(a==='m+'?1:-1));pan.querySelector('.bas .qt b').textContent=M1.q;$('#pxm').textContent=px(prixL(M1)*M1.q)}
 else if(a==='ok'){ajoute(M1);M1=null;compte(1);dessine();if(!reduit)gsap.from('#pan .li:last-of-type',{x:60,opacity:0,duration:.4})}
 else if(a==='+'||a==='-'){P[n].q+=a==='+'?1:-1;if(P[n].q<1)P.splice(n,1);compte();dessine()}
 else if(a==='s'){ajoute({n,ta:0,gr:0,ex:[],sa:[],q:1});compte();dessine()}
 else if(a==='fin'){fini=true;P=[];compte();dessine()}
 else if(a==='menu'){pan.close();va2($('#menu').offsetTop-60)}});
$('#plats').addEventListener('click',e=>{const b=e.target.closest('button');if(b)monte(b.dataset.plat)});
$$('[data-ajoute]').forEach(b=>b.addEventListener('click',()=>monte(b.dataset.ajoute,b.dataset.gr?{gr:+b.dataset.gr}:undefined)));
const cta=()=>{if(P.length){M1=null;dessine();ouvre()}else va2($('#menu').offsetTop-60)};$('#navcta').onclick=$('#mobcta').onclick=cta;

// ---------- enseigne à DEL
{const c=$('#led canvas'),g=c.getContext('2d');let bande=null,W=0,pas=1,off=0,vu=true,der=0;const N=11;
const textes=()=>{const o=ouvert()[1];return[[o.toUpperCase().replace(/'/g,"'"),/^(Ouvert|Open)/.test(o)?'#3dff7a':'#ffb020'],[L("T'AS LA DALLE ?",'HUNGRY?'),'#ffb020'],['TACOS','#ff3b2a'],['SMASH','#ff3b2a'],['POUTINES','#ff3b2a'],[L('7 JOURS SUR 7','7 DAYS A WEEK'),'#ffb020'],['96 KING','#ff3b2a'],[L('VIVONS D\'AMOUR ET DE TACOS','LIVE ON LOVE AND TACOS'),'#ff5cc0']]};
window.enseigne=()=>{const s=Math.min(devicePixelRatio,2);c.width=c.clientWidth*s;c.height=c.clientHeight*s;pas=c.height/N;
 const t=textes(),tmp=document.createElement('canvas'),x=tmp.getContext('2d',{willReadFrequently:true});let n=0;t.forEach(a=>n+=a[0].length*8+20);tmp.width=n;tmp.height=N;x.font='8px LED';x.textBaseline='alphabetic';
 let q=0;t.forEach(a=>{x.fillStyle=a[1];x.fillText(a[0],q,10);q+=a[0].length*8+6;x.fillStyle='#ff3b2a';[[3,4],[4,3],[4,5],[5,4],[4,4]].forEach(([u,w])=>x.fillRect(q+u-2,w+1,1,1));q+=14});
 const d=x.getImageData(0,0,n,N).data;W=n;bande=document.createElement('canvas');bande.width=Math.ceil(n*pas);bande.height=c.height;const b=bande.getContext('2d'),R=pas*.4;
 for(let y=0;y<N;y++)for(let u=0;u<n;u++){const k=(y*n+u)*4,on=d[k+3]>110;b.beginPath();b.arc((u+.5)*pas,(y+.5)*pas,R,0,7);if(on){b.fillStyle=`rgb(${d[k]},${d[k+1]},${d[k+2]})`;b.shadowColor=b.fillStyle;b.shadowBlur=pas*.9}else{b.fillStyle='#231512';b.shadowBlur=0}b.fill()}
 trace()};
const trace=()=>{if(!bande)return;const w=W*pas;let x=-((off%W)*pas);g.fillStyle='#0a0605';g.fillRect(0,0,c.width,c.height);while(x<c.width){g.drawImage(bande,Math.round(x),0);x+=w}};
document.fonts.load('8px LED').then(()=>window.enseigne());let ta;addEventListener('resize',()=>{clearTimeout(ta);ta=setTimeout(()=>window.enseigne(),150)});
new IntersectionObserver(x=>vu=x[0].isIntersecting).observe(c);
if(reduit)addEventListener('scroll',()=>{off=Math.floor(scrollY/9);if(vu)trace()},{passive:true});else gsap.ticker.add(t=>{if(vu&&t-der>.042){der=t;off++;trace()}})}

// ---------- langue et soir
function langue(){document.documentElement.lang=lang==='en'?'en-CA':'fr-CA';$$('[data-i]').forEach(e=>e.innerHTML=(lang==='en'?EN:FR)[e.dataset.i]);
 const b=$('#lang');b.textContent=lang==='en'?'FR':'EN';b.lang=lang==='en'?'fr':'en';b.setAttribute('aria-label',lang==='en'?'Version française':'English version');
 $('#soir').setAttribute('aria-label',L('Mode soir','Night mode'));$$('.n47').forEach(e=>e.textContent=L('4,7','4.7'));$$('[data-pc]').forEach(e=>e.textContent=aime(e.dataset.pc));
 for(const [k,f,e,s_] of [['d1','DZ','DZ gratiné','Baked DZ',3],['d2','Sherby Love','Sherby Love gratiné au brie','Sherby Love baked with brie',3.5],['d3','6 nuggets','6 nuggets','6 nuggets',0]].map(x=>[x[0],x[1],L(x[2],x[3]),x[4]]))$(`[data-px=${k}]`).textContent=e+', '+px(num(plat(f)[2])+s_);
 [...$('#onglets').children].forEach((x,i)=>x.textContent=L(C[i][0],CAT[i]));$$('#filtre button').forEach((x,i)=>x.textContent=L(F[i][0],F[i][1]));
 bt.forEach((x,i)=>x.querySelector('span').textContent=L(T[i].a,T[i].e||T[i].a).join(' ').toLowerCase().replace(/(^| )\S/g,c=>c.toUpperCase()).replace('Dz','DZ').replace(/^(Baked )?(DZ|Savoyard)( Gratiné)?$/,(m,a,b)=>petit.matches?b:m));
 if(cur>=0)pose(cur);window.filmLangue();window.valLangue();onglet(oi);heures();compte();window.enseigne?.()}
$('#lang').onclick=()=>{lang=lang==='en'?'fr':'en';garde('lang',lang);langue();ScrollTrigger.refresh()};
function soir(o,anime){document.documentElement.classList.toggle('soir',o);$('#soir').setAttribute('aria-pressed',o);
 if(anime&&!reduit)gsap.fromTo('main',{opacity:.25},{opacity:1,duration:.7,ease:'power2.out'})}
{const g=garde('soir'),h=ici().getHours();soir(g?g==='1':h>=18||h<5)}
$('#soir').onclick=()=>{const o=!nuit();garde('soir',o?'1':'0');soir(o,1);ScrollTrigger.refresh()};
document.fonts.load('80px Neon').then(()=>va(0,2.1),()=>va(0,2.1));
langue();addEventListener('scroll',suis,{passive:true});suis();
addEventListener('load',()=>ScrollTrigger.refresh());document.fonts?.ready.then(()=>ScrollTrigger.refresh());
}
