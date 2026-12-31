# audit5 : les 5 points qui comptent, sur telephone (390 x 844). usage: AXE=chemin/axe.min.js python3 audit5.py URL [URL...]   -> tableau + audit5.json
import asyncio,sys,json,os,re
from playwright.async_api import async_playwright as P
AXE=open(os.environ.get('AXE','/home/claude/lh/node_modules/axe-core/axe.min.js')).read()
AVANT="window.__c=0;window.__cl=[];new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput){__c+=e.value;const n=e.sources&&e.sources[0]&&e.sources[0].node;__cl.push([+e.value.toFixed(3),n&&n.nodeType==1?n.tagName+'.'+n.className:''])}}).observe({type:'layout-shift',buffered:true});window.__l=null;new PerformanceObserver(l=>{const e=l.getEntries().pop();__l={t:Math.round(e.startTime),tag:e.element?e.element.tagName:'',url:(e.url||'').split('/').pop()}}).observe({type:'largest-contentful-paint',buffered:true})"
LIRE=r"""()=>{const q=s=>[...document.querySelectorAll(s)],vis=e=>{const r=e.getBoundingClientRect(),c=getComputedStyle(e);return r.width>0&&r.height>0&&r.top<innerHeight-4&&r.bottom>4&&r.left<innerWidth&&r.right>0&&c.visibility!='hidden'&&+c.opacity>.1},m=n=>(document.querySelector(`meta[name="${n}"],meta[property="${n}"]`)||{}).content||'',
 ld=q('script[type="application/ld+json"]').map(s=>{try{return JSON.parse(s.textContent)}catch{return{erreur:1}}}),ch=q('form input,form textarea,form select').filter(e=>!/hidden|submit|button|range|radio|checkbox/.test(e.type)),nom=e=>e.labels&&e.labels.length||e.getAttribute('aria-label')||e.getAttribute('aria-labelledby');
 const mix=e=>/courriel|email/i.test((e.getAttribute('aria-label')||'')+e.placeholder+[...(e.labels||[])].map(l=>l.textContent).join(''))&&/t[ée]l|num/i.test((e.getAttribute('aria-label')||'')+e.placeholder+e.name);
 const act=q('a,button').filter(vis),haut=q('h1,h2,p,a,button,b,span,strong,li').filter(vis).map(e=>e.textContent).join(' ');
 return{titre:document.title,desc:m('description'),h1:q('h1').length,h1t:(q('h1')[0]||{}).textContent||'',ld:ld.map(x=>x.erreur?'ERREUR':JSON.stringify(x['@type']||(x['@graph']||[]).map(g=>g['@type']))).join(','),adresse:JSON.stringify(ld).includes('PostalAddress'),og:!!m('og:image'),lang:document.documentElement.lang,
 tel:act.some(a=>(a.getAttribute('href')||'').startsWith('tel:')),telPage:q('a[href^="tel:"]').length,action:act.filter(a=>a.getBoundingClientRect().height>=44).map(a=>a.textContent.trim().replace(/\s+/g,' ').slice(0,28)).slice(0,4),haut:haut.slice(0,900),
 champs:ch.length,sansNom:ch.filter(e=>!nom(e)).length,sansAuto:ch.filter(e=>/nom|name|tel|mail|courriel/i.test(e.name+e.id+e.type)&&!e.autocomplete&&!mix(e)).length,telType:ch.filter(e=>/tel|phone/i.test(e.name+e.id)&&e.type!='tel'&&!mix(e)).length,
 imgSansTaille:q('img').filter(i=>!(i.getAttribute('width')&&i.getAttribute('height'))&&getComputedStyle(i).aspectRatio=='auto'&&getComputedStyle(i).position!='absolute').length,sansAlt:q('img:not([alt])').length,cls:+window.__c.toFixed(3),clsQui:window.__cl.sort((a,b)=>b[0]-a[0])[0]||null,lcp:window.__l,deborde:document.documentElement.scrollWidth>innerWidth}}"""
async def un(b,u):
    c=await b.new_context(viewport=dict(width=390,height=844),is_mobile=True,has_touch=True,device_scale_factor=2); g=await c.new_page(); err=[];po=[0]
    g.on('pageerror',lambda x:err.append(str(x)[:90])); g.on('response',lambda r:(r.status>=400 and err.append(f'{r.status} '+r.url.split('/')[-1])))
    async def fin(r):
        try: s=await r.sizes(); po[0]+=s['responseBodySize']
        except Exception: pass
    g.on('requestfinished',lambda r:asyncio.ensure_future(fin(r))); await g.add_init_script(AVANT)
    try: await g.goto(u,wait_until='load',timeout=60000)
    except Exception as e: await c.close(); return dict(url=u,mort=str(e)[:80])
    await g.wait_for_timeout(3500); d=await g.evaluate(LIRE); d['poids']=round(po[0]/1e6,2); d['erreurs']=err; await g.evaluate(AXE)
    try: a=await g.evaluate("axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa']}).then(r=>r.violations.map(v=>[v.id,v.nodes.length,v.nodes[0].html.slice(0,90)]))")
    except Exception as e: a=[['axe',0,str(e)[:80]]]
    d['axe']=a; d['url']=u; n=[]
    V=[(d['cls']>.1,f"bouge au chargement ({d['cls']}, {d['clsQui']})"),(d['poids']>3,f"lourd ({d['poids']} Mo)"),(bool(err),'erreurs: '+', '.join(err[:3]))]
    G=[(not 25<=len(d['titre'])<=65,f"titre de {len(d['titre'])} caracteres"),(not 70<=len(d['desc'])<=165,f"description de {len(d['desc'])} caracteres"),(d['h1']!=1,f"{d['h1']} h1"),(not d['adresse'],"pas de fiche d'entreprise (JSON-LD avec adresse)"),(not d['og'],'pas d image de partage'),(not d['lang'].startswith('fr'),'langue non declaree')]
    A=[(not d['tel'] and d['telPage']>0,"telephone pas au premier ecran"),(not d['action'],"aucun bouton au premier ecran"),(d['deborde'],'deborde en largeur')]
    F=[(d['champs']>6,f"{d['champs']} champs"),(d['sansNom']>0,f"{d['sansNom']} champ sans etiquette"),(d['sansAuto']>0,f"{d['sansAuto']} champ sans remplissage automatique"),(d['telType']>0,'clavier telephone absent')]
    X=[(d['sansAlt']>0,f"{d['sansAlt']} image sans alt")]+[(True,f'{i} x{k}: {h}') for i,k,h in a]
    d['v']={k:[t for c_,t in L if c_] for k,L in dict(vitesse=V,google=G,accueil=A,formulaire=F,acces=X).items()}; await c.close(); return d
async def m():
    async with P() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader']); R=[]
        for u in sys.argv[1:]:
            try: d=await asyncio.wait_for(un(b,u),110)
            except Exception as e: d=dict(url=u,mort=type(e).__name__)
            R.append(d); print('\n'+u.rstrip('/').split('/')[-1], '| INACCESSIBLE '+d['mort'] if d.get('mort') else '| '+' '.join(f"{k}:{'ok' if not v else len(v)}" for k,v in d['v'].items()),flush=True)
            if os.environ.get('LONG') and 'v' in d: [print('   ',k,'-',t) for k,v in d['v'].items() for t in v]
        json.dump(R,open('audit5.json','w'),ensure_ascii=False,indent=1); await b.close()
asyncio.run(m())
