// LVO m100 · petits outils, suite (25 déc. 2026)
const vis=(e,a)=>{e=typeof e==='string'?$(e):e;if(!e)return;e.style.opacity=a;e.style.visibility=a>.01?'visible':'hidden'};
// groupe de boutons à choix unique
const grp=(s,A,v,cb)=>{const e=typeof s==='string'?$(s):s,r=()=>$$('button',e).forEach((b,i)=>b.setAttribute('aria-pressed',i===v));e.setAttribute('role','group');e.innerHTML=A.map((o,i)=>`<button type="button" data-i="${i}">${o}</button>`).join('');e.addEventListener('click',q=>{const b=q.target.closest('button');if(b){v=+b.dataset.i;r();cb&&cb(v)}});r();return{get v(){return v},set v(x){v=x;r();cb&&cb(v)}}};
// quantités avec moins et plus
const qte=(s,A,V,cb,max=99)=>{const e=typeof s==='string'?$(s):s;e.innerHTML=A.map((o,i)=>`<div class="qt"><div><b>${o[0]}</b>${o[1]?`<small>${o[1]}</small>`:''}</div><div class="pm"><button type="button" data-m="${i}" aria-label="Retirer : ${o[0]}">−</button><output>${V[i]}</output><button type="button" data-aj="${i}" aria-label="Ajouter : ${o[0]}">+</button></div></div>`).join('');e.addEventListener('click',q=>{const b=q.target.closest('button');if(!b)return;const p=b.dataset.aj!=null,i=+(p?b.dataset.aj:b.dataset.m);V[i]=Math.max(0,Math.min(max,V[i]+(p?1:-1)));$$('output',e)[i].textContent=V[i];cb(V,i)});return V};
const plur=(n,s,p)=>`${n} ${n>1?(p||s+'s'):s}`;
